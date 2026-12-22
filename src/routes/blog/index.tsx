import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/blog/')({
  beforeLoad: ({ location }) => {
    throw redirect({ href: `/en/blog${location.searchStr}${location.hash}`, statusCode: 301 });
  },
});
