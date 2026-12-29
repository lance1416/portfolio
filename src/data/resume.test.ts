import { readFile } from 'node:fs/promises';
import { extractText } from 'unpdf';
import { expect, it } from 'vitest';
import { resumeProfile, resumeSections, resumeSkills } from './resume';

/** Only the characters that matter: a PDF has its own spaces and ligatures. */
const plain = (text: string) =>
  text
    .normalize('NFKC')
    .replaceAll('’', "'")
    .replace(/\*\*|\s/g, '');

it('says what the PDF says, and nothing is missing', async () => {
  const pdf = await readFile('public/resume.pdf');
  const { text } = await extractText(new Uint8Array(pdf), { mergePages: true });

  const parts = [
    resumeProfile,
    ...resumeSections.flatMap(({ entries }) =>
      entries.flatMap((entry) => [
        entry.about ? `${entry.title}: ${entry.about}` : entry.title,
        entry.detail,
        entry.period,
        entry.tag,
        ...entry.bullets,
      ]),
    ),
    ...resumeSkills.map(([area, skills]) => `${area}: ${skills}`),
  ].map(plain);

  // Take each part out of the PDF, longest first: what's left is its header
  // and section titles.
  let left = plain(text);
  for (const part of parts.sort((a, b) => b.length - a.length)) {
    expect(left).toContain(part);
    left = left.replace(part, '|');
  }
  expect(left.replace(/[|▶]+/g, ' ')).toMatch(
    /^SinanLiOxford,UK .+PROFILE EXPERIENCE PROJECTS EDUCATION TECHNICALSKILLS $/i,
  );
});
