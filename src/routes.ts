import {
  index,
  layout,
  type RouteConfig,
  route,
} from '@react-router/dev/routes';

export default [
  layout('layouts/MainLayout.tsx', [
    index('pages/Home.tsx'),
    route('experience', 'pages/Experience.tsx'),
    route('projects', 'pages/Projects.tsx'),
    route('research', 'pages/Research.tsx'),
    route('*', 'pages/NotFound.tsx'),
  ]),
] satisfies RouteConfig;
