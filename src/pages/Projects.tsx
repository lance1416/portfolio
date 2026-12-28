import { useReducedMotion } from 'motion/react';
import { Page } from '@/components/Page';
import { PageHeader } from '@/components/PageHeader';
import { ProjectRing } from '@/components/ProjectRing';
import { ProjectStrip } from '@/components/ProjectStrip';
import { projectsData } from '@/data/projects';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { pageMeta } from '@/utils/meta';

export const meta = () =>
  pageMeta({
    title: 'Projects',
    description:
      'Projects by Sinan Li: a study platform, a self-hosted workspace, a Rust kernel and a 3D puzzle game.',
    path: '/projects',
  });

export default function Projects() {
  // The one-screen 3D ring needs a landscape screen with room for two columns
  // and ~740px of height (its content plus the navbar and dock), which covers
  // MacBooks (~790px tall in Safari) and landscape iPads. Phones, portrait
  // tablets, short windows and reduced motion get a regular page with a swipe
  // strip instead.
  const roomyScreen = useMediaQuery(
    '(min-width: 1024px) and (min-height: 740px) and (orientation: landscape)',
  );
  const prefersReducedMotion = useReducedMotion();

  if (roomyScreen && !prefersReducedMotion) {
    return <ProjectRing projects={projectsData} />;
  }

  return (
    <Page>
      <PageHeader chapter="§ 02" title="Projects" />
      <ProjectStrip projects={projectsData} />
    </Page>
  );
}
