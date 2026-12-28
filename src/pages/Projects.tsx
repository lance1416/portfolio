import { PageTop } from '@/components/PageTop';
import { ProjectRow } from '@/components/ProjectRow';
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
    <>
      <PageTop title="Projects" />
      <div className="container-page pt-6 md:pt-10">
        <h2 className="sr-only">Main projects</h2>
        <ul className="[&>li:first-child]:border-t-0">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </ul>

        <section
          aria-labelledby="smaller"
          className="grid gap-x-8 gap-y-6 pt-16 md:grid-cols-12 md:pt-24"
        >
          <h2 id="smaller" className="heading-section md:col-span-4">
            Smaller projects
          </h2>
          <ul className="md:col-span-8">
            {smallProjects.map((p) => (
              <li
                key={p.title}
                className="border-t border-rule py-7 first:border-t-0 first:pt-0 md:first:pt-1"
              >
                <h3 className="heading-item">{p.title}</h3>
                <p className="meta mt-1">
                  {p.year}, {p.stack.join(', ')}
                </p>
                <p className="mt-3 max-w-[60ch]">{p.description}</p>
                {p.link && (
                  <a
                    href={p.link.url}
                    className="link mt-1 inline-flex min-h-11 items-center"
                  >
                    {p.link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
