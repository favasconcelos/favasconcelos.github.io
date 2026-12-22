import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/blog/$slug')({
  beforeLoad: ({ params, location }) => {
    throw redirect({ href: `/en/blog/${params.slug}${location.searchStr}${location.hash}`, statusCode: 301 });
  },
});
