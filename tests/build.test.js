import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import postcss from 'postcss';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'public');

test('production assets are local, current, and contain runtime UI variants', async () => {
  const html = await readFile(path.join(output, 'index.html'), 'utf8');
  assert.doesNotMatch(html, /https?:\/\/(?:cdn\.tailwindcss\.com|unpkg\.com)/i);
  assert.doesNotMatch(html, /tailwind\.config/);
  for (const file of ['index.html', 'project.js', 'redesign.css', 'assets/locale.js', 'assets/aircraft-viewer.js']) {
    assert.deepEqual(await readFile(path.join(output, file)), await readFile(path.join(root, file)), file);
  }
  for (const match of html.matchAll(/(?:src|href)="(\/[^"?#]+)"/g)) {
    assert.ok((await stat(path.join(output, match[1]))).isFile(), match[1]);
  }
  const css = await readFile(path.join(output, 'assets/tailwind.css'), 'utf8');
  const selectors = new Set();
  postcss.parse(css).walkRules(rule => rule.selectors.forEach(selector => selectors.add(selector)));
  for (const selector of [
    '.hidden', '.grid-cols-2', '.bg-tealbrand', '.bg-tealbrand-light\\/40',
    '.bg-tealbrand-light\\/50', '.border-tealbrand', '.text-coral',
    '.hover\\:border-slate-300:hover', '.lg\\:flex'
  ]) assert.ok(selectors.has(selector), selector);
  assert.ok((await stat(path.join(output, 'assets/vendor/lucide-0.468.0.min.js'))).size > 1000);
  assert.match(await readFile(path.join(output, 'assets/vendor/lucide-LICENSE'), 'utf8'), /ISC License/);
});

test('public output excludes private code, credentials, tests, and databases', async () => {
  const entries = await readdir(output);
  assert.deepEqual(entries.sort(), ['.nusawing-generated', 'assets', 'index.html', 'project.js', 'redesign.css'].sort());
  const assets = await readdir(path.join(output, 'assets'));
  assert.ok(!assets.includes('nusawing-plane.png'));
  assert.ok(!assets.includes('nusawing-sky.jpg'));
  const walk = async directory => {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      assert.ok(!entry.isSymbolicLink(), `unexpected symlink ${entry.name}`);
      assert.doesNotMatch(entry.name, /^(?:\.env|server\.js|package(?:-lock)?\.json|node_modules|tests)$|\.(?:db|sqlite|sqlite3)(?:-wal|-shm)?$/i);
      if (entry.isDirectory()) await walk(path.join(directory, entry.name));
    }
  };
  await walk(output);
});
