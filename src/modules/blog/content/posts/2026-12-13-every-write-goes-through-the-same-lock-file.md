---
title: 'Every write goes through the same lock file'
date: 2026-12-13
summary: 'Building skills-ui: the two ways to reach the skills CLI, one mutex for every write, and what a server on localhost still has to defend.'
tags: [cli, ui, tooling]
draft: false
---

I keep a lot of agent skills. Each project I touch ends up with a handful: one for the framework, one for the house test style, one for the deploy process, one for commit messages. The [`skills`](https://github.com/vercel-labs/skills) CLI installs, lists, updates and removes them, and it does that well. What it does not do is show me the whole set at once, with descriptions, sources, agents and update state, before I decide what to remove.

[`skills-ui`](https://github.com/favasconcelos/skills-ui) is a local browser UI for that. `npx skills-ui` starts a server on `127.0.0.1`, prints a URL with a per-launch token and opens a table of installed skills: name, description, source, agents, last update, and whether a newer version exists. A drawer shows the `SKILL.md` and the files next to it. An add page searches `skills.sh`, previews a repository, and installs selected skills into selected agents. Every install, update and check runs as a job whose log streams into an activity panel.

A skill is a folder with a `SKILL.md` and optional supporting files, copied or linked into each agent's skills directory. The CLI already knows where those directories are; `skills-ui` does not reimplement that. The screenshot part of this project is a table in React. The rest is three decisions: which side of the process boundary each operation runs on, who is allowed to write at the same time, and what a server on localhost still has to defend.

## The lock file is the second list

An installed skill directory does not remember where it came from. `SKILL.md` has a name and a description, not a repository or a commit. That information lives in a lock file: `~/.agents/.skill-lock.json` for global skills (or under `$XDG_STATE_HOME`), and `skills-lock.json` in the project for local ones.

Listing merges the two sources:

```ts
const [{ skills }, lock] = await Promise.all([
  lib.listSkills({ cwd, scope, config: { telemetry: false } }),
  readLock(scope, cwd),
]);

return skills.map((skill) => {
  const entry = lock.get(skill.name);
  return {
    name: skill.name,
    description: skill.description,
    scope: skill.scope,
    path: skill.path,
    agents: [...skill.agents],
    status: entry ? 'tracked' : 'untracked',
    source: skill.source ?? entry?.source ?? null,
    commit: entry?.commit ?? null,
    installedAt: entry?.installedAt ?? null,
    updatedAt: entry?.updatedAt ?? null,
  };
});
```

The mapper is trimmed; the real one also carries `sourceType`, `sourceUrl`, `renamedFrom` and `pluginName`, and sorts by name.

A skill with no lock entry is `untracked`: copied by hand, installed by an older tool, or edited into place. The table still lists it and it can still be removed, but it has no source, no commit and no timestamps. The timestamps matter more than they look. `installedAt` and `updatedAt` are what make the update badge honest, and they exist only in the lock file.

The read is best effort: the outer schema is loose, each entry is validated on its own, and a missing or unreadable file yields an empty map, so the list still works. The cost is that a broken lock file makes every skill look untracked until a write fixes it.

## Three ways to call the same tool

| Operation        | Path                                                |
| ---------------- | --------------------------------------------------- |
| list, remove     | library API, merged with the lock file              |
| search           | `skills.sh/api/search`, proxied by the server       |
| preview, install | library API (`resolveSource`, then `installSkills`) |
| check, update    | the pinned `skills` CLI as a child process          |

One CLI, three transports, because the `skills` package exposes a library but not for everything.

`list`, `detail` and `remove` use the library. The results are structured, there is nothing to parse, and a removal comes back as removed, not-found and failed per skill.

`search` calls `skills.sh` from the server, not from the browser. That keeps the page on one origin, puts the ten-second timeout in one place, and means the upstream response is validated with zod before the UI sees it.

`check` and `update` run the pinned `skills` CLI as a child process, because the library has no equivalent. `check` is the awkward one: it exits 1 when there is something to report, so exit code 1 is a result, not a failure, and the output is human text with no JSON mode.

```ts
const OUTDATED = /^↑ (.+) has an update$/;
const MODIFIED = /^✎ (.+) has local changes$/;
```

Those two lines own the update badge. `↑ name has an update` and `✎ name has local changes` are the only signals; every other line is ignored, and an unrecognised format yields an empty result. The child runs with `NO_COLOR=1` and `FORCE_COLOR=0`, and the reader strips ANSI anyway, so colour is not part of the contract.

The cost is a badge that depends on wording. If `skills` changes those strings, the badges silently disappear while updating keeps working. I would rather have that failure than reimplement the check, but it is a failure mode to know about.

Install goes through the library, in two steps. The add page first resolves a source into a temporary clone, lists the skills inside it, and gets back an id. The install request carries that id, not a URL. The server installs from the clone it already made.

That means the page cannot make the server fetch a repository the user has not previewed, and the preview and the install are the same commit. The cost is an expiring id: the clone is disposed after ten minutes of idle time, so leave the add page open over lunch and install answers "resolve it again".

## One mutex for every write

Every write touches the same lock file. Two installs at once are a read-modify-write race: each reads the current JSON, adds its entry, writes the whole file back, and the second write drops the first. There is no transaction to lean on.

So all writes go through one FIFO mutex:

```ts
export function createMutex(): Mutex {
  let tail: Promise<unknown> = Promise.resolve();

  return {
    run<T>(task: () => Promise<T>): Promise<T> {
      const result = tail.then(task, task);
      tail = result.catch(() => undefined);
      return result;
    },
  };
}
```

`tail.then(task, task)` runs the next task whether the previous one resolved or rejected; `tail = result.catch(...)` keeps the chain alive after a failure. Installs, updates and removes queue instead of racing.

The cost is latency. A slow clone blocks the update you wanted to run next, and there is no way to cancel the queue. For a tool you use for a few minutes at a time, one queue is easier to reason about than per-file locking, and the operations are not independent anyway: they all rewrite the same JSON.

`remove` is the exception in shape, not in rule. It is one library call that returns per-skill results, so it runs inside the mutex and answers the request directly. `install`, `update` and `check` are jobs.

## A job is a 202 and a stream

A request handler is a bad place for a git clone. Install can take seconds; update shells out to the CLI. Holding the HTTP request open gives the user a spinner and no output, and the browser is a poor place to keep a process alive.

So those three operations submit a job and return `202` with an id. The page opens an `EventSource` on `/api/jobs/:id/events`, and the server streams log lines and status changes as they happen.

```ts
const source = new EventSource(`/api/jobs/${jobId}/events`);

if (event.type === 'status' && ['succeeded', 'failed'].includes(event.job.status)) {
  source.close();
  void queryClient.invalidateQueries({ queryKey: queryKeys.skills.root });
  void queryClient.invalidateQueries({ queryKey: queryKeys.jobs });
}
```

That is the handler with the state update and the error paths removed; `event` is parsed from the SSE message before it.

The job manager keeps the last 2,000 lines of each job and the last 50 jobs in memory. `subscribe` replays the buffer and the current status before forwarding live events, so opening a job that has already finished shows the same log as one still running. The SSE handler writes queued events and closes on a terminal status or a client abort.

The invalidation is the other half. The stream is progress, not data: when the job succeeds or fails, the UI refetches the skills and jobs queries and the table picks up the result. One source of truth on the server, two ways of reading it.

The cost is memory. Jobs live in memory, so a restart forgets what the server just did, and the stream has no resume token: if the connection drops, the client closes it, and reopening the job replays from the buffer. A job id in the URL and `Last-Event-ID` would fix that; it is on the list.

## The update badge is a snapshot

Most of the UI is obvious. The one piece I had to think about is the update badge, because the data is stale the moment the check finishes.

```ts
export function getUpdateState(skill: Skill, status: UpdateStatus): UpdateState {
  if (skill.status === 'untracked') return 'untracked';
  if (!status.checkedAt) return 'unchecked';
  if (skill.installedAt && skill.installedAt > status.checkedAt) return 'unchecked';

  if (status.outdated.has(skill.name)) {
    return skill.updatedAt && skill.updatedAt > status.checkedAt ? 'current' : 'outdated';
  }
  return status.modified.has(skill.name) ? 'modified' : 'current';
}
```

Three timestamps decide it. `checkedAt` is when the last check for that scope finished. A skill installed after that moment cannot be covered by the check, so it is `unchecked`. A skill updated after the check, in another window or with the CLI, is `current` even if the check listed it as outdated, because the later timestamp wins. A skill with local changes is `modified`, which is a warning, not a state to update through: the update would replace edits the user made.

`installedAt` and `updatedAt` come from the lock file, which is why the merge in the first section matters. The check runs when a scope with tracked skills is first opened, at most once every ten minutes. Any check inside that window counts, even a failed one: retrying on every reload would re-clone every source, and the failure would be the same.

The honest limitation is that the badge is what the last check said, not live truth. There is no poller; a repository can be updated while the table says current. `checkedAt` and the `unchecked` state are how the UI admits it.

## A local server is still a server

Binding to `127.0.0.1` keeps the network out. It does not keep the browser out. Any page you have open can send a request to localhost. CORS stops that page from reading the response, not from sending the request, and DNS rebinding can make an attacker's hostname resolve to `127.0.0.1` so that its own origin matches. A local UI that installs code from repositories needs an authentication story, not just a loopback binding.

The token is random per launch, 24 bytes in base64url, and it is printed in the URL. Opening that URL sets an HttpOnly, SameSite=Strict cookie and redirects to the clean path, so the token does not stay in the address bar:

```ts
const given = c.req.query('t');
if (c.req.method === 'GET' && given !== undefined) {
  if (safeEqual(given, token)) {
    setCookie(c, cookieName(token), token, {
      httpOnly: true,
      sameSite: 'Strict',
      path: '/',
    });
  } else {
    deleteCookie(c, cookieName(token), { path: '/' });
  }
  return c.redirect(new URL(c.req.url).pathname);
}
```

The API accepts the token from that cookie or from an `x-skills-ui-token` header, and compares it with `timingSafeEqual`. The cookie name includes the first eight characters of the token because cookies are shared across ports on the same host; without that, two running instances would fight over one cookie and every request from the other page would come back 401.

The `Host` header must be a loopback name, and any `Origin` must equal `Host`; `Origin: null` is rejected and no CORS headers are sent. Binding and origin checks cover different things: the bind keeps the LAN out, the origin check keeps other pages out.

The server is started with a scope: `-g` for global, `-l` for the current project, both for both. The API rejects a scope that was not enabled, so a page opened for global skills cannot be used to remove project skills with a crafted request. Skill names passed to the child process are rejected if they start with `-`, and the process is spawned with an argument array, not a shell string.

Two smaller conditions: telemetry is disabled for library calls and in the child environment, and a root `overrides` entry forces `tar` to v8. The pinned `skills` still depends on `tar@^7`, which has unpatched path-traversal advisories in extraction. Neither is a feature; both are conditions for running this against my own `$HOME`.

One more: the drawer renders a `SKILL.md` from a repository someone else wrote. React Markdown does not render raw HTML by default, and links open with `rel="noreferrer"`. That is not a sandbox, but it is why the page can show a stranger's markdown without inviting script into the cookie's origin.

## Five packages, one tarball

| Package             | Owns                                                                        |
| ------------------- | --------------------------------------------------------------------------- |
| `@skills-ui/shared` | zod schemas and types shared by the API and the UI                          |
| `@skills-ui/core`   | the `skills` wrapper, lock reader, mutex, job manager, search, source cache |
| `@skills-ui/server` | Hono app: guarded JSON API, SSE streams, static UI                          |
| `@skills-ui/ui`     | React, Tailwind v4, TanStack Query                                          |
| `skills-ui` (CLI)   | the published package; bundles shared, core and server, and serves the UI   |

`shared` holds the zod schemas for skills, jobs, sources and requests. The API validates request bodies with them; the UI parses responses with the same schemas. A field added on the server and forgotten in the UI is a type error or a failed response parse, not a silent `undefined` on the page.

The other rule is direction. Dependencies point one way, `cli → server → core → shared` and `ui → shared`, and each package imports its own files through a `#src/*` subpath declared in its `package.json`. That is what lets the CLI bundle the server and core sources without rewriting relative paths, and it keeps the UI from reaching into server code for a type it should be getting from `shared`.

There is one published package. `npm run build` builds the UI, builds the CLI bundle, and copies the UI into `dist/ui`, so the tarball is self-contained; install scripts are off, so nothing is built during `npm publish`. Releases are published from GitHub with trusted publishing, and the workflow rejects a tag that does not match `packages/cli/package.json`.

## What I'd add next

- **A contract test for the check parser.** The regexes are a bet on upstream wording. Bumping `skills` should run the parser against captured output from the pinned version and fail loudly when a line stops matching.
- **A resumable job stream.** A job id in the URL plus `Last-Event-ID` would let a reload or a dropped connection reattach to a running install instead of reopening the panel.
- **Persist the last jobs.** Restarting the server currently erases the log of what it just installed. The last few jobs on disk would make the activity panel useful after a crash.
- **A diff before update.** The drawer shows `SKILL.md`; the `modified` badge says there are local changes, but not what they are. Showing the diff would make update safe to press.
- **A UI dev server.** Proxy `/api` to the running server, handle the token bootstrap once, and keep HMR. This is the first thing I would do if I used the UI every day, which I now do.

## Try it

```sh
npm install -g skills-ui
skills-ui
skills-ui -l
skills-ui -g -l
```

Node.js 24 or newer. `npx skills-ui` works without installing.

`skills-ui` is MIT, on [npm](https://www.npmjs.com/package/skills-ui), and the source is at [favasconcelos/skills-ui](https://github.com/favasconcelos/skills-ui). The code above is from 1.0.0, December 2026; the README is the authority on the flags and the security model if it has moved.

The page is a table and three dialogs. What makes it safe to click is a lock file that is never written twice at once and a token that a random website does not have. Neither shows up in a screenshot, which is probably why they took most of the time.

---

_This is part of a series about small tools I built for repetitive tasks. The others: [Git doesn't record that you pushed](/blog/git-doesnt-record-that-you-pushed), [The hard part of a delete command is saying no](/blog/the-hard-part-of-a-delete-command) and [One login at a time](/blog/one-login-at-a-time)._
