// Serves `dist` by Cloudflare Pages' rules, so that what's tested is what's
// deployed: `/projects` is projects.html, an unknown path is 404.html with a
// 404, and `_headers` applies. (`vite preview` sends the home page for all.)
//   node scripts/preview.mjs [port]
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const ROOT = path.resolve('dist');
const PORT = Number(process.argv[2] ?? 4173);
const TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.m4a': 'audio/mp4',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
};
const COMPRESSED = new Set(['.css', '.html', '.js', '.json', '.svg', '.xml']);

/** `_headers`: a path pattern on its own line, its headers indented below. */
const rules = [];
const headerFile = await readFile(path.join(ROOT, '_headers'), 'utf8');
for (const line of headerFile.split('\n')) {
  if (!line.trim() || line.trim().startsWith('#')) continue;
  if (!/^\s/.test(line)) {
    rules.push({ prefix: line.trim().replace(/\*$/, ''), headers: {} });
  } else {
    const [name, ...value] = line.trim().split(':');
    rules.at(-1).headers[name] = value.join(':').trim();
  }
}

const read = (file) => readFile(file).catch(() => null);

createServer(async (request, response) => {
  let { pathname } = new URL(request.url, 'http://localhost');
  try {
    pathname = decodeURIComponent(pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }
  if (pathname.length > 1 && pathname.endsWith('/')) {
    const Location = pathname.replace(/^\/+|\/+$/g, '');
    response.writeHead(308, { Location: `/${Location}` }).end();
    return;
  }
  const target = path.join(ROOT, pathname);
  const inside = target === ROOT || target.startsWith(ROOT + path.sep);
  let file = pathname.endsWith('/') ? path.join(target, 'index.html') : target;
  let body = inside ? await read(file) : null;
  if (!body && inside && !path.extname(file)) {
    file = `${file}.html`;
    body = await read(file);
  }
  let status = body ? 200 : 404;
  if (!body) {
    file = path.join(ROOT, '404.html');
    body = await read(file);
  }
  const ext = path.extname(file);
  const headers = { 'Content-Type': TYPES[ext] ?? 'application/octet-stream' };
  for (const rule of rules)
    if (pathname.startsWith(rule.prefix)) Object.assign(headers, rule.headers);
  if (
    COMPRESSED.has(ext) &&
    request.headers['accept-encoding']?.includes('gzip')
  ) {
    body = gzipSync(body);
    headers['Content-Encoding'] = 'gzip';
  }
  // Safari only plays audio that can be asked for in parts.
  const range = request.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  if (range && status === 200 && ext === '.m4a') {
    const last = body.length - 1;
    const from = Math.min(Number(range[1]), last);
    const to = range[2] ? Math.min(Number(range[2]), last) : last;
    status = 206;
    headers['Content-Range'] = `bytes ${from}-${to}/${body.length}`;
    body = body.subarray(from, to + 1);
  }
  response.writeHead(status, headers).end(body);
}).listen(PORT, '127.0.0.1', () =>
  console.log(`dist is at http://127.0.0.1:${PORT}`),
);
