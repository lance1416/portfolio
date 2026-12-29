/** Made by vite/snippets.ts: each snippet's text, to its lines of tokens. */
declare module 'virtual:snippets' {
  const snippets: Record<
    string,
    [content: string, style: Record<string, string>][][]
  >;
  export default snippets;
}
