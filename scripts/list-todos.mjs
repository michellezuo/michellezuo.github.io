/** Lists every gap still left in the data files. Run: npm run todo */
import { readFile } from 'node:fs/promises';

const GAP = /\btodo\('((?:[^'\\]|\\.)*)'\)|\btodo:\s*'((?:[^'\\]|\\.)*)'/g;
let total = 0;

for (const file of ['src/data/projects.ts', 'src/data/research.ts']) {
  const lines = (await readFile(file, 'utf8')).split('\n');
  const found = [];
  lines.forEach((line, i) => {
    if (/^\s*(\*|\/\/|\/\*)/.test(line)) return;        // a comment explaining todo(), not a gap
    for (const m of line.matchAll(GAP)) found.push({ line: i + 1, text: (m[1] ?? m[2]).replace(/\\'/g, "'") });
  });
  total += found.length;
  console.log(`\n${file} — ${found.length} to fill in`);
  found.forEach((f, i) => console.log(`  ${i + 1}. (line ${f.line}) ${f.text}`));
}

console.log(`\n${total} in total. They show as dashed notes in \`npm run dev\` and are left out of the build.`);
