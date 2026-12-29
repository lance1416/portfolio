import snippets from 'virtual:snippets';
import { Fragment } from 'react';

/** A project's code snippet, in GitHub's light or dark colours. */
export function Code({ text }: { text: string }) {
  return (
    <code>
      {snippets[text].map((line, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the snippets never change
        <Fragment key={i}>
          {i > 0 && '\n'}
          {line.map(([content, style], j) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: as above
            <span key={j} style={style}>
              {content}
            </span>
          ))}
        </Fragment>
      ))}
    </code>
  );
}
