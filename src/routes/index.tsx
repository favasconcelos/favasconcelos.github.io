import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  beforeLoad: ({ location }) => {
    throw redirect({ href: `/en${location.searchStr}${location.hash}`, statusCode: 301 });
  },
});
