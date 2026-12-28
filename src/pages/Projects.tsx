import { Cabinet } from '@/components/Cabinet';
import { projects, smallProjects } from '@/data/projects';
import { pageMeta } from '@/utils/meta';

export const meta = () =>
  pageMeta({
    title: 'Projects by Sinan Li',
    description:
      'A study platform with 379 users, a self-hosted workspace, a Rust kernel’s storage code and a 3D puzzle game, with the decisions behind each.',
    path: '/projects',
  });

export default function Projects() {
  return (
    <div className="cabinet-page bg-wall">
      <div className="container-page pt-10 md:pt-16">
        <h1 className="heading-page">Projects</h1>
        <p className="lead mt-4 mb-8 md:mb-12">
          The shelves hold projects with a story. Open a drawer for the smaller
          ones.
        </p>
        <Cabinet projects={projects} smallProjects={smallProjects} />
      </div>
    </div>
  );
}
