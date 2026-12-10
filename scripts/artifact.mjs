// Turns the single-file build into page content for publishing as a Claude artifact:
// the host adds its own doctype, html, head and body, so only their contents are kept.
import { readFileSync, writeFileSync } from 'node:fs';

const html = readFileSync('dist/index.html', 'utf8');
const head = html.match(/<head>([\s\S]*?)<\/head>/i)?.[1] ?? '';
const body = html.match(/<body>([\s\S]*?)<\/body>/i)?.[1] ?? '';
const keep = head
  .replace(/<meta charset[^>]*>/i, '')
  .replace(/<meta name="viewport"[^>]*>/i, '')
  .trim();
writeFileSync('dist/artifact.html', `${keep}\n${body.trim()}\n`);
console.log('wrote dist/artifact.html');
