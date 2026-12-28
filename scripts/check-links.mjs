/**
 * Walks dist/ and checks every local href and src resolves to a file that was
 * actually built, and that the HTML has the basics. Run: npm run test:links
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, resolve, dirname, posix } from 'node:path';

const DIST = resolve('dist');
const problems = [];
const pages = [];

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (e.name.endsWith('.html')) pages.push(p);
  }
}

const exists = async (p) => { try { await stat(p); return true; } catch { return false; } };

async function resolveTarget(href) {
  const clean = decodeURI(href.split('#')[0].split('?')[0]);
  if (!clean) return true;
  let rel = clean.replace(/^\//, '');
  const direct = join(DIST, rel);
  if (await exists(direct)) {
    return (await stat(direct)).isFile() || (await exists(join(direct, 'index.html')));
  }
  return exists(join(DIST, rel.replace(/\/$/, '') + '.html'));
}

await walk(DIST);
for (const page of pages) {
  const html = await readFile(page, 'utf8');
  const where = page.replace(DIST, '').replace(/\\/g, '/');

  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${where}: no <title>`);
  if (!/name="description" content="[^"]+"/.test(html)) problems.push(`${where}: no meta description`);
  if (!/rel="icon"/.test(html)) problems.push(`${where}: no favicon`);
  if (!/property="og:image"/.test(html)) problems.push(`${where}: no social image`);

  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt=/.test(m[0])) problems.push(`${where}: <img> with no alt — ${m[0].slice(0, 90)}`);
  }

  const urls = new Set();
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) urls.add(m[1]);
  for (const u of urls) {
    if (/^(https?:|mailto:|data:|#|tel:)/.test(u)) continue;
    if (!(await resolveTarget(u))) problems.push(`${where}: broken link → ${u}`);
  }
}

console.log(`checked ${pages.length} pages`);
if (problems.length) {
  for (const p of problems) console.error('  ✗ ' + p);
  console.error(`\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log('no broken links, every image has alt text, every page has its metadata');
