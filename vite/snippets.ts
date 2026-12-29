import { codeToTokens } from 'shiki';
import type { Plugin } from 'vite';
import { projects } from '../src/data/projects.ts';

const ID = 'virtual:snippets';

/**
 * Colours the projects' code snippets in GitHub's themes while building, so
 * visitors download the colours and not the highlighter. The module maps each
 * snippet's text to its tokens; src/snippets.d.ts has its type.
 */
export function snippets(): Plugin {
  return {
    name: 'snippets',
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    async load(id) {
      if (id !== `\0${ID}`) return;
      const codes = projects.flatMap(({ sections }) =>
        sections.flatMap(({ code }) => code ?? []),
      );
      const entries = codes.map(async ({ text, lang }) => {
        const { tokens } = await codeToTokens(text, {
          lang,
          themes: {
            light: 'github-light-default',
            dark: 'github-dark-default',
          },
          defaultColor: false,
        });
        const lines = tokens.map((line) =>
          line.map(({ content, htmlStyle }) => [content, htmlStyle]),
        );
        return [text, lines];
      });
      const map = Object.fromEntries(await Promise.all(entries));
      return `export default ${JSON.stringify(map)}`;
    },
  };
}
