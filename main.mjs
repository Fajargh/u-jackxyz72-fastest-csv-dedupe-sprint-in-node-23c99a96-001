import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Whole lines compared as-is. One pass, one Set, one join: keep the
// header and each data row's first occurrence, in original order.
for (const file of readdirSync('/input')) {
  if (!file.endsWith('.in')) continue;
  const lines = readFileSync(`/input/${file}`, 'utf8').split('\n');
  if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line
  if (!lines.length) { writeFileSync(`/output/${file.slice(0, -3)}.out`, ''); continue; }
  const seen = new Set();
  const kept = [lines[0]]; // header, once, unchanged
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i];
    if (!seen.has(row)) { seen.add(row); kept.push(row); }
  }
  writeFileSync(`/output/${file.slice(0, -3)}.out`, kept.join('\n') + '\n');
}
