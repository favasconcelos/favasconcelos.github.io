import { index, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  route(':locale', './routes/locale-layout-route.tsx', [
    index('./routes/home-route.tsx'),
    route('blog', './routes/blog-index-route.tsx'),
    route('blog/:slug', './routes/blog-post-route.tsx'),
    route('*', './routes/not-found-route.tsx'),
  ]),
  route('*', './routes/fallback-route.tsx'),
] satisfies RouteConfig;
