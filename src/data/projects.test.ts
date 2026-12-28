import { describe, expect, it } from 'vitest';
import { experienceData } from './experience';
import { projects } from './projects';

const previews = Object.keys(import.meta.glob('/public/og/*.png'));

describe('projects', () => {
  it('has unique ids, which are their addresses', () => {
    const ids = projects.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z-]+$/);
  });

  it.each(projects.map(({ id }) => id))('%s has a link preview', (id) => {
    expect(previews).toContain(`/public/og/${id}.png`);
  });

  it('exists for every project a job points to', () => {
    const ids: string[] = projects.map(({ id }) => id);
    for (const { project } of experienceData)
      if (project) expect(ids).toContain(project);
  });
});
