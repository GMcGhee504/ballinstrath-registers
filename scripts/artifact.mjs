// Turns the single-file build into page content for publishing as a Claude artifact:
// the host adds its own doctype, html, head and body, so only their contents are kept.
//
// The app's own code contains "<head>" and "<body>" in templates for the files it
// downloads, so the page's real tags are found as the last ones in the file: the
// program sits inside the head, before them.
import { readFileSync, writeFileSync } from 'node:fs';

const html = readFileSync('dist/index.html', 'utf8');
const headStart = html.indexOf('<head>');
const headEnd = html.lastIndexOf('</head>');
const bodyStart = html.lastIndexOf('<body>');
const bodyEnd = html.lastIndexOf('</body>');
if (headStart < 0 || headEnd < headStart || bodyStart < headEnd || bodyEnd < bodyStart) {
  throw new Error('dist/index.html is not laid out as expected: head, then body');
}
const keep = html
  .slice(headStart + '<head>'.length, headEnd)
  .replace(/<meta charset[^>]*>/i, '')
  .replace(/<meta name="viewport"[^>]*>/i, '')
  .trim();
const body = html.slice(bodyStart + '<body>'.length, bodyEnd).trim();
const out = `${keep}\n${body}\n`;

// Guard: the whole program must be in the output, ending with exactly one closing script tag.
const scripts = (out.match(/<\/script>/g) ?? []).length;
if (scripts !== 1 || !body.includes('<div id="root">') || out.length < html.length * 0.95) {
  throw new Error(`artifact.html looks incomplete (${scripts} closing script tags, ${out.length} of ${html.length} characters)`);
}
writeFileSync('dist/artifact.html', out);
console.log(`wrote dist/artifact.html (${out.length} characters)`);
