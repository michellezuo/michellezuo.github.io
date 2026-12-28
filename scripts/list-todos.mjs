/** Lists every todo() left in the data files. Run: npm run todo */
import { readFile } from 'node:fs/promises';
for (const file of ['src/data/projects.ts', 'src/data/research.ts']) {
  const src = await readFile(file, 'utf8');
  const found = [...src.matchAll(/\btodo\('((?:[^'\\]|\\.)*)'\)|\btodo:\s*'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1] ?? m[2]);
  console.log(`\n${file} — ${found.length} to fill in`);
  found.forEach((t, i) => console.log(`  ${i + 1}. ${t.replace(/\\'/g, "'")}`));
}
