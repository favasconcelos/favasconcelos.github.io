const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/;

/** Splits a markdown file into its YAML frontmatter and body, or null when absent. */
export function splitFrontmatter(raw: string): { frontmatter: string; body: string } | null {
  const match = FRONTMATTER.exec(raw);
  if (!match) return null;

  const [, frontmatter, body] = match;
  return { frontmatter, body };
}
