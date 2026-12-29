import {
  index,
  layout,
  type RouteConfig,
  route,
} from '@react-router/dev/routes';
import { projects } from './data/projects';

export default [
  layout('layouts/MainLayout.tsx', [
    index('pages/Home.tsx'),
    route('projects', 'pages/Projects.tsx'),
    // One route each, so an unknown project is a 404 like any other address.
    ...projects.map(({ id }) =>
      route(`projects/${id}`, 'pages/Project.tsx', { id: `project-${id}` }),
    ),
    route('experience', 'pages/Experience.tsx'),
    route('research', 'pages/Research.tsx'),
    route('resume', 'pages/Resume.tsx'),
    route('*', 'pages/NotFound.tsx'),
  ]),
] satisfies RouteConfig;
