import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import postcss from 'postcss';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'public');
// Explicit source-only inspection before promotion. Never silently accept stale public/.
assert.ok(process.env.NUSAWING_STAGED === undefined || ['0', '1'].includes(process.env.NUSAWING_STAGED), 'NUSAWING_STAGED must be 0, 1 or unset');
const staged = process.env.NUSAWING_STAGED === '1';
const stagedFiles = {
  'index.html': 'index.next.html', 'project.js': 'project.next.js', 'redesign.css': 'styles.next.css',
  'assets/locale.js': 'locale.next.js', 'assets/discovery.js': 'discovery.next.js', 'assets/profile.js': 'profile.next.js',
  'scripts/build.mjs': 'build.next.mjs', 'tailwind.config.cjs': 'tailwind.next.cjs'
};
const sourceFile = file => {
  assert.ok(Object.hasOwn(stagedFiles, file), `unmapped source dependency: ${file}`);
  // A missing staged dependency must fail, never fall back to root or public/.
  return staged
    ? path.join(root, '.figcraft-mcp-output/cinematic/implementation', stagedFiles[file])
    : path.join(root, file);
};
const builtOnly = { skip: staged ? 'NUSAWING_STAGED=1: generated-output checks await parent promotion/build' : false };
const readSource = file => readFile(sourceFile(file), 'utf8');
const galleryPhotos = ['bali.jpg', 'labuan-bajo.jpg', 'raja-ampat.jpg', 'lombok.webp', 'belitung.webp', 'banyuwangi.webp', 'ternate.webp', 'wakatobi.webp',
  'padang.webp', 'manado.webp', 'malang.webp', 'palembang.webp', 'semarang.webp'];
const photos = ['padar-landscape.webp', 'padar-portrait.webp', ...galleryPhotos];
const marks = ['nusawing-mark.svg', 'nusawing-mark-inverse.svg', 'nusawing-mark-ink.svg', 'nusawing-mark-badge.svg',
  'nusawing-mark-coral.svg', 'nusawing-mark-forest.svg', 'nusawing-mark-sand.svg', 'nusawing-wayfinder.svg'];
const icons = ['github-01.svg'];
const fontFiles = ['PlusJakartaSans-VF.ttf', 'plusjakartasans-OFL.txt', 'IBMPlexMono-Regular.ttf', 'ibmplexmono-OFL.txt'];

function attributesOf(source) {
  const attributes = new Map();
  for (const [, name, double, single, bare] of source.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+)))?/g)) {
    const key = name.toLowerCase();
    assert.ok(!attributes.has(key), `duplicate attribute ${key}`);
    attributes.set(key, double ?? single ?? bare ?? '');
  }
  return attributes;
}

// A deliberately small static structural check, not an HTML5/browser DOM implementation.
// No selector engine, layout, event simulation, or manufactured missing mount nodes.
function documentNodes(html) {
  const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  const document = { tag: '#document', children: [] };
  const stack = [document];
  const nodes = [];
  for (const [raw, name, attributes] of html.matchAll(/<!--[\s\S]*?-->|<![^>]*>|<\/?([a-z][\w:-]*)\b((?:[^"'<>]|"[^"]*"|'[^']*')*)>/gi)) {
    if (!name) continue;
    const tag = name.toLowerCase();
    if (raw.startsWith('</')) {
      assert.equal(stack.at(-1).tag, tag, `unbalanced closing ${tag}`);
      stack.pop();
      continue;
    }
    const node = { tag, attributes: attributesOf(attributes.replace(/\/\s*$/, '')), parent: stack.at(-1), children: [] };
    node.parent.children.push(node);
    nodes.push(node);
    if (!voidTags.has(tag) && !/\/\s*>$/.test(raw)) stack.push(node);
  }
  assert.equal(stack.length, 1, 'all non-void source elements close');
  return nodes;
}

function within(node, ancestor) {
  for (let parent = node.parent; parent; parent = parent.parent) if (parent === ancestor) return true;
  return false;
}

function assertDocumentContract(html) {
  const nodes = documentNodes(html);
  const byId = new Map();
  for (const node of nodes) {
    const id = node.attributes.get('id');
    if (id !== undefined) {
      assert.match(id, /^\S+$/, 'IDs are nonempty and contain no whitespace');
      assert.ok(!byId.has(id), `duplicate ID ${id}`);
      byId.set(id, node);
    }
    for (let parent = node.parent; parent; parent = parent.parent) {
      if (node.tag === 'form') assert.notEqual(parent.tag, 'form', 'forms cannot nest');
      if (['a', 'button', 'input', 'select', 'textarea', 'summary'].includes(node.tag)) {
        assert.notEqual(parent.tag, 'button', `interactive ${node.tag} cannot nest in a button`);
      }
    }
  }
  const mount = id => {
    assert.ok(byId.has(id), `required live mount ${id}`);
    return byId.get(id);
  };
  const background = mount('app-background');
  const profile = mount('profile-modal');
  const search = mount('flight-search');
  assert.equal(search.attributes.get('role'), 'dialog', 'the flight form opens as a named floating dialog');
  assert.equal(search.attributes.get('aria-labelledby'), 'flight-search-title');
  assert.equal(search.attributes.get('aria-modal'), 'false');
  assert.ok(search.attributes.get('class').split(/\s+/).includes('hidden'), 'the search dialog starts closed');
  assert.ok(within(search, background), 'the search dialog retains the single live form inside the app');
  const searchForms = nodes.filter(node => node.tag === 'form' && node.attributes.get('onsubmit') === 'handleSearchSubmit(event)');
  assert.equal(searchForms.length, 1, 'one working search form serves discovery and results');
  assert.ok(within(searchForms[0], search), 'the search form belongs to its actual mount');
  for (const [id, tag] of [['origin-select', 'select'], ['dest-select', 'select'], ['depart-date', 'input'], ['return-date', 'input'], ['pax-toggle', 'button']]) {
    const control = mount(id);
    assert.equal(control.tag, tag, id);
    assert.ok(within(control, searchForms[0]), `${id} is in the live search form`);
  }
  for (const id of ['pax-popover', 'count-adult', 'count-child', 'count-infant', 'trip-oneway', 'trip-roundtrip', 'flight-results', 'route-title', 'route-subtitle', 'trip-badge', 'airline-filters', 'flight-list-container', 'compare-drawer', 'view-search', 'view-promo', 'view-bookings', 'promo-cards-grid', 'bookings-list-container', 'auth-area']) mount(id);
  const reveal = mount('search-reveal');
  assert.equal(reveal.attributes.get('aria-controls'), 'flight-search');
  assert.equal(reveal.attributes.get('aria-expanded'), 'false');
  assert.ok(within(reveal, mount('view-search')));
  const skipLink = nodes.find(node => node.tag === 'a' && node.attributes.get('class')?.split(/\s+/).includes('skip-link'));
  assert.ok(skipLink, 'keyboard users can skip to the main content');
  assert.equal(skipLink.attributes.get('href'), '#main-content', 'skip link reaches the main region in every workspace');
  assert.equal(mount('main-content').attributes.get('tabindex'), '-1', 'the main region can receive programmatic skip-link focus');
  assert.equal(mount('flight-search-title').tag, 'span');
  assert.equal(nodes.filter(node => within(node, search) && node.attributes.get('onclick') === 'toggleSearchDock(false)').length, 1, 'the popup includes its own close action');
  for (const view of ['search', 'promo', 'bookings']) for (const prefix of ['nav-', 'm-nav-']) {
    const control = mount(`${prefix}${view}`);
    assert.equal(control.tag, 'button');
    assert.ok(within(control, background), 'desktop and mobile navigation share background isolation');
  }
  for (const node of nodes) {
    if (['header', 'main', 'footer', 'nav'].includes(node.tag)) {
      assert.ok(within(node, background) || (node.tag === 'nav' && within(node, profile)),
        `${node.tag} belongs to the application background or the named profile dialog's navigation`);
    }
    if (node.attributes.has('for')) {
      const target = mount(node.attributes.get('for'));
      assert.ok(['input', 'select', 'textarea'].includes(target.tag), 'labels name actual form controls');
    }
    for (const attribute of ['aria-controls', 'aria-labelledby', 'aria-describedby']) {
      if (node.attributes.has(attribute)) for (const id of node.attributes.get(attribute).split(/\s+/)) mount(id);
    }
    const href = node.attributes.get('href');
    if (href?.startsWith('#')) mount(href.slice(1));
  }
  for (const id of ['detail-modal', 'booking-modal', 'eticket-modal', 'auth-modal', 'help-modal', 'reschedule-modal', 'explore-modal', 'gallery-modal', 'profile-modal']) {
    const dialog = mount(id);
    assert.equal(dialog.attributes.get('role'), 'dialog', id);
    assert.equal(dialog.attributes.get('aria-modal'), 'true', id);
    assert.ok(dialog.attributes.get('aria-label') || dialog.attributes.get('aria-labelledby'), `${id} has a name`);
    assert.ok(dialog.attributes.get('class').split(/\s+/).includes('hidden'), `${id} starts closed`);
    assert.ok(!within(dialog, background), `${id} is outside the inert background`);
    assert.equal(dialog.parent, background.parent, `${id} is a sibling of the inert background`);
  }
  for (const id of ['detail-modal-body', 'booking-modal-body', 'printable-ticket', 'auth-form', 'help-message', 'reschedule-modal-body', 'toast-container']) mount(id);
  assert.doesNotMatch(html, /hero-aircraft|hero-airport-count|id=["']profile-(?:origin|dest|distance|duration)["']|aircraft-viewer|initializeFlightScroll|updateHeroRouteProfile/i, 'retired hero hooks are removed, not hidden');
  return { nodes, mount };
}

function declarations(ast, selector, condition = null) {
  const values = new Map();
  ast.walkRules(rule => {
    if (!rule.selectors.includes(selector) || (condition ? !condition(rule) : rule.parent !== ast)) return;
    for (const node of rule.nodes ?? []) if (node.type === 'decl') values.set(node.prop, node.value);
  });
  return values;
}
function underMedia(rule, query) {
  for (let parent = rule.parent; parent; parent = parent.parent) {
    if (parent.type === 'atrule' && parent.name === 'media' && parent.params.replace(/\s+/g, '') === query) return true;
  }
  return false;
}
// Static audit of explicit selectors at representative screen media sizes, not
// browser layout/geometry. Unknown preference/print media is deliberately inactive.
function screenDeclarations(ast, selectors, width, height) {
  const active = rule => {
    for (let parent = rule.parent; parent; parent = parent.parent) {
      if (parent.type !== 'atrule' || parent.name !== 'media') continue;
      const matches = parent.params.split(',').some(query => {
        const features = [...query.matchAll(/\(\s*(min|max)-(width|height)\s*:\s*(\d+(?:\.\d+)?)px\s*\)/g)];
        const remainder = query.replace(/\(\s*(?:min|max)-(?:width|height)\s*:\s*\d+(?:\.\d+)?px\s*\)/g, '').replace(/\b(?:and|screen|all)\b|\s/g, '');
        return !remainder && features.every(([, bound, axis, value]) => bound === 'min' ? (axis === 'width' ? width : height) >= Number(value) : (axis === 'width' ? width : height) <= Number(value));
      });
      if (!matches) return false;
    }
    return true;
  };
  const values = new Map();
  // Callers list the known selectors in increasing specificity; declarations
  // of the same selector then use source order, including active media overrides.
  for (const selector of selectors) ast.walkRules(rule => {
    if (!rule.selectors.includes(selector) || !active(rule)) return;
    for (const node of rule.nodes ?? []) if (node.type === 'decl') values.set(node.prop, node.value);
  });
  return values;
}
const compactViewports = [[1440, 900], [1280, 720], [900, 900], [768, 1024], [640, 740], [393, 852], [320, 568], [852, 393]];

function contrast(first, second) {
  const luminance = value => {
    assert.match(value, /^#[\da-f]{6}$/i);
    const [red, green, blue] = [1, 3, 5].map(index => Number.parseInt(value.slice(index, index + 2), 16) / 255)
      .map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
    return .2126 * red + .7152 * green + .0722 * blue;
  };
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + .05) / (darker + .05);
}

function* markupReferences(markup) {
  for (const [, attributes] of markup.matchAll(/<(?:script|link|img|source|audio|video)\b((?:[^"'<>]|"[^"]*"|'[^']*')*)>/gi)) {
    const attrs = attributesOf(attributes.replace(/\/\s*$/, ''));
    for (const name of ['src', 'href', 'poster']) if (attrs.has(name)) yield attrs.get(name);
    if (attrs.has('srcset')) for (const candidate of attrs.get('srcset').split(',')) yield candidate.trim().split(/\s+/)[0];
  }
}
function* cssReferences(css) {
  for (const [, double, single, bare] of css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/g)) yield (double ?? single ?? bare).trim();
}
function galleryPhotoFiles(discovery) {
  return [...discovery.matchAll(/\bfile\s*:\s*['"]([^'"]+)['"]/g)].map(([, file]) => file);
}
function admittedReference(reference, owner) {
  const url = new URL(reference, `https://nusawing.test/${owner}`);
  assert.equal(url.origin, 'https://nusawing.test', `runtime resource must be local: ${reference}`);
  const admitted = new Set([
    '/project.js', '/redesign.css', '/assets/tailwind.css', '/assets/locale.js', '/assets/discovery.js', '/assets/profile.js',
    '/assets/vendor/lucide-0.468.0.min.js', ...[...photos, ...marks, ...icons, ...fontFiles.map(file => `fonts/${file}`)].map(file => `/assets/${file}`)
  ]);
  assert.ok(admitted.has(decodeURIComponent(url.pathname)), `${owner}: resource is outside the independent allowlist: ${reference}`);
  return url;
}
async function assertLocalReference(reference, owner) {
  const url = admittedReference(reference, owner);
  const file = path.resolve(output, decodeURIComponent(url.pathname).replace(/^\/+/, ''));
  assert.ok(file.startsWith(`${output}${path.sep}`), `resource cannot escape public/: ${reference}`);
  assert.ok((await stat(file)).isFile(), `${owner}: ${reference}`);
}

test('source resolution is explicit for every staged companion and never redirects to generated output', () => {
  for (const [file, stagedName] of Object.entries(stagedFiles)) {
    assert.equal(sourceFile(file), staged
      ? path.join(root, '.figcraft-mcp-output/cinematic/implementation', stagedName)
      : path.join(root, file), file);
  }
  for (const file of ['assets/missing.js', 'public/assets/profile.js', '../assets/profile.js', 'toString']) {
    assert.throws(() => sourceFile(file), /unmapped source dependency/, file);
  }
});

test('source resources and dynamic gallery photos use only the admitted local asset set before a build', async () => {
  for (const owner of ['index.html', 'project.js', 'assets/discovery.js', 'assets/profile.js']) {
    for (const reference of markupReferences(await readSource(owner))) admittedReference(reference, owner);
  }
  for (const reference of cssReferences(await readSource('redesign.css'))) admittedReference(reference, 'redesign.css');
  const discovery = await readSource('assets/discovery.js');
  const files = galleryPhotoFiles(discovery);
  assert.deepEqual(files, galleryPhotos, 'runtime photo choices agree with the independently admitted destinations');
  for (const file of files) admittedReference(`/assets/${file}`, 'assets/discovery.js');
  for (const companion of ['assets/discovery.js', 'assets/profile.js']) {
    assert.doesNotMatch(await readSource(companion), /\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon)\s*\(|(?:local|session)Storage/, `${companion} delegates to the existing controller without its own network/storage layer`);
  }
  assert.throws(() => admittedReference('/assets/unadmitted-photo.jpg', 'regression'), /outside the independent allowlist/);
  assert.throws(() => admittedReference('https://example.test/remote.jpg', 'regression'), /must be local/);
});

test('GitHub repository link sits immediately beside Profile and centers the admitted SVG at exact sizes', async () => {
  const html = await readSource('index.html');
  const nodes = documentNodes(html);
  const github = nodes.find(node => node.tag === 'a' && node.attributes.get('class')?.split(/\s+/).includes('github-button'));
  assert.ok(github, 'the header exposes a GitHub link');
  assert.equal(github.attributes.get('href'), 'https://github.com/KikiProjecto/nusawing');
  assert.equal(github.attributes.get('target'), '_blank');
  assert.equal(github.attributes.get('rel'), 'noopener noreferrer');
  assert.equal(github.attributes.get('aria-label'), 'GitHub');
  assert.ok(github.attributes.has('data-i18n-ignore'), 'the GitHub brand label stays invariant across locales');
  const actions = nodes.find(node => node.attributes.get('class')?.split(/\s+/).includes('header-actions'));
  assert.ok(actions && github.parent === actions, 'GitHub is a direct header action');
  const profileControl = actions.children.find(node => node.attributes.get('id') === 'auth-area');
  assert.ok(profileControl, 'the live profile/login mount remains present');
  assert.equal(actions.children.indexOf(github) + 1, actions.children.indexOf(profileControl), 'GitHub is immediately left of Profile');
  const icon = github.children.find(node => node.tag === 'img');
  assert.equal(icon.attributes.get('src'), '/assets/github-01.svg');
  assert.equal(icon.attributes.get('width'), '24');
  assert.equal(icon.attributes.get('height'), '24');
  assert.equal(icon.attributes.get('alt'), '');

  const css = postcss.parse(await readSource('redesign.css'));
  for (const [selector, icon, iconSize] of [['.site-header .github-button', 'img', '24px'], ['#auth-area .auth-trigger', 'svg', '20px']]) {
    const iconStyle = declarations(css, `${selector} ${icon}`);
    assert.equal(iconStyle.get('width'), iconSize);
    assert.equal(iconStyle.get('height'), iconSize);
    for (const [width, height] of compactViewports) {
      const button = screenDeclarations(css, [selector], width, height);
      const size = width < 768 ? '44px' : '48px';
      assert.equal(button.get('width'), size);
      assert.equal(button.get('height'), size);
      assert.equal(button.get('border-radius'), 'var(--radius-pill)');
      assert.equal(button.get('align-items'), 'center');
      assert.equal(button.get('justify-content'), 'center');
    }
  }
});

test('build source admits the exact distribution assets and Tailwind scans both companion controllers', async () => {
  const build = await readSource('scripts/build.mjs');
  const copy = build.match(/for\s*\(const file of \[([^\]]+)\]\)\s*await cp\(path\.join\(root, 'assets', file\), path\.join\(output, 'assets', file\)\)/);
  assert.ok(copy, 'the asset copy is an explicit file allowlist, not an asset-directory copy');
  assert.deepEqual([...copy[1].matchAll(/'([^']+)'/g)].map(([, file]) => file).sort(), [...photos, ...marks, ...icons, 'ATTRIBUTION.md', 'locale.js', 'discovery.js', 'profile.js'].sort());
  const config = { exports: {} };
  vm.runInNewContext(await readSource('tailwind.config.cjs'), { module: config }, { filename: 'tailwind.config.cjs' });
  assert.deepEqual(Array.from(config.exports.content).sort(), ['./index.html', './project.js', './assets/locale.js', './assets/discovery.js', './assets/profile.js'].sort());
});

test('production source copies and every HTML/srcset/CSS/runtime asset reference resolve locally', builtOnly, async () => {
  for (const file of ['index.html', 'project.js', 'redesign.css', 'assets/locale.js', 'assets/discovery.js', 'assets/profile.js']) {
    assert.deepEqual(await readFile(path.join(output, file)), await readFile(path.join(root, file)), `${file} is current, not hand-patched output`);
  }
  const html = await readFile(path.join(output, 'index.html'), 'utf8');
  assert.doesNotMatch(html, /https?:\/\/(?:cdn\.tailwindcss\.com|unpkg\.com)|tailwind\.config/i);
  for (const owner of ['index.html', 'project.js', 'assets/discovery.js', 'assets/profile.js']) {
    for (const reference of markupReferences(await readFile(path.join(output, owner), 'utf8'))) await assertLocalReference(reference, owner);
  }
  const discovery = await readFile(path.join(output, 'assets/discovery.js'), 'utf8');
  for (const file of galleryPhotoFiles(discovery)) await assertLocalReference(`/assets/${file}`, 'assets/discovery.js');
  for (const owner of ['redesign.css', 'assets/tailwind.css']) {
    const css = await readFile(path.join(output, owner), 'utf8');
    assert.doesNotMatch(css, /@import\b|Syne|BricolageGrotesque|IBMPlexMono-(?:Medium|SemiBold)/i);
    for (const reference of cssReferences(css)) await assertLocalReference(reference, owner);
  }
});

test('cinematic distribution contains only admitted photos, wing identity assets, two font binaries and their notices', builtOnly, async () => {
  const expectedAssets = [...photos, ...marks, ...icons, 'ATTRIBUTION.md', 'locale.js', 'discovery.js', 'profile.js', 'tailwind.css', 'fonts', 'vendor'];
  assert.deepEqual((await readdir(path.join(output, 'assets'))).sort(), expectedAssets.sort());
  assert.deepEqual((await readdir(path.join(output, 'assets/fonts'))).sort(), [...fontFiles].sort());
  assert.deepEqual((await readdir(path.join(output, 'assets/vendor'))).sort(), ['lucide-0.468.0.min.js', 'lucide-LICENSE'].sort());
  for (const asset of [...photos, ...marks, ...icons, 'ATTRIBUTION.md', 'locale.js', 'discovery.js', 'profile.js', ...fontFiles.map(file => `fonts/${file}`)]) {
    assert.deepEqual(await readFile(path.join(output, 'assets', asset)), await readFile(path.join(root, 'assets', asset)), `${asset} retains source bytes`);
  }
  for (const [font, notice, copyright] of [
    ['PlusJakartaSans-VF.ttf', 'plusjakartasans-OFL.txt', /Plus Jakarta Sans Project Authors/],
    ['IBMPlexMono-Regular.ttf', 'ibmplexmono-OFL.txt', /IBM Corp\./]
  ]) {
    assert.ok((await stat(path.join(output, 'assets/fonts', font))).size > 1000, font);
    const license = await readFile(path.join(output, 'assets/fonts', notice), 'utf8');
    assert.match(license, /SIL OPEN FONT LICENSE Version 1\.1/);
    assert.match(license, copyright);
  }
  for (const [from, to] of [['dist/umd/lucide.min.js', 'lucide-0.468.0.min.js'], ['LICENSE', 'lucide-LICENSE']]) {
    assert.deepEqual(await readFile(path.join(output, 'assets/vendor', to)), await readFile(path.join(root, 'node_modules/lucide', from)), to);
  }
  assert.ok((await stat(path.join(output, 'assets/vendor/lucide-0.468.0.min.js'))).size > 1000);
  assert.match(await readFile(path.join(output, 'assets/vendor/lucide-LICENSE'), 'utf8'), /ISC License/);
});

test('compiled utility bridge includes the responsive, interaction and generated-template variants still in use', builtOnly, async () => {
  const selectors = new Set();
  postcss.parse(await readFile(path.join(output, 'assets/tailwind.css'), 'utf8')).walkRules(rule => rule.selectors.forEach(selector => selectors.add(selector)));
  for (const selector of ['.hidden', '.grid-cols-2', '.bg-tealbrand', '.border-tealbrand', '.text-coral', '.sm\\:grid-cols-2', '.md\\:flex-col', '.hover\\:bg-tealbrand-dark:hover', '.focus\\:border-tealbrand:focus']) {
    assert.ok(selectors.has(selector), selector);
  }
});

test('replacement source keeps unique live controls, associated labels and dialogs outside the shared inert background', async () => {
  const html = await readSource('index.html');
  assertDocumentContract(html);
  // In-memory regressions prove that missing/duplicate hooks cannot hide behind the VM fixture.
  for (const mutated of [html.replace('id="origin-select"', 'id="missing-origin"'), html.replace('id="dest-select"', 'id="origin-select"')]) {
    assert.throws(() => assertDocumentContract(mutated), /required live mount|duplicate ID/);
  }
  const controller = await readSource('project.js');
  assert.doesNotMatch(controller, /updateHeroRouteProfile|initializeFlightScroll|hero-aircraft|profile-distance/);
});

test('compact discovery authors thirteen photo cards and gives the gallery dialog two named navigation controls', async () => {
  const html = await readSource('index.html');
  const { nodes, mount } = assertDocumentContract(html);
  const hasClass = (node, name) => node.attributes.get('class')?.split(/\s+/).includes(name);
  const explore = mount('explore-modal');
  const gallery = mount('gallery-modal');
  for (const id of ['recent-routes', 'favorite-destinations']) {
    assert.ok(within(mount(id), explore), `${id} is in the live Explore menu, not a below-fold or duplicate mount`);
  }
  for (const id of ['recent-routes', 'favorite-destinations']) assert.equal(mount(id).attributes.get('aria-live'), 'polite');
  for (const id of ['gallery-image', 'gallery-place', 'gallery-airport', 'gallery-description', 'gallery-save']) assert.ok(within(mount(id), gallery), id);
  assert.equal(mount('gallery-image').tag, 'img');
  assert.equal(mount('gallery-image').attributes.get('src'), '/assets/labuan-bajo.jpg');
  assert.ok(mount('gallery-image').attributes.get('alt')?.trim(), 'the main gallery photo has a descriptive alternative');
  assert.equal(mount('gallery-save').attributes.get('onclick'), 'saveGalleryDestination()');
  assert.equal(mount('gallery-save').attributes.get('aria-pressed'), 'false');
  assert.ok(nodes.some(node => within(node, gallery) && node.tag === 'button' && node.attributes.get('onclick') === 'searchGalleryRoute()'), 'the current gallery photo has a working route action');
  const tracks = nodes.filter(node => hasClass(node, 'scene-photo-track'));
  assert.equal(tracks.length, 1, 'the source authors one track');
  const [track] = tracks;
  assert.ok(hasClass(track.parent, 'scene-photo-strip'));
  assert.equal(track.attributes.has('aria-hidden'), false);
  const scenePhotos = nodes.filter(node => hasClass(node, 'scene-photo'));
  assert.equal(scenePhotos.length, galleryPhotos.length);
  for (const [index, photo] of scenePhotos.entries()) {
    assert.equal(photo.tag, 'button');
    assert.equal(photo.parent, track);
    assert.ok(within(photo, mount('view-search')) && !within(photo, mount('flight-search')), 'photos are independent of the sole booking form');
    assert.equal(photo.attributes.get('aria-haspopup'), 'dialog');
    assert.equal(photo.attributes.get('aria-controls'), 'gallery-modal');
    assert.equal(photo.attributes.get('onclick'), `openTripGallery(${index})`);
    const image = photo.children.find(node => node.tag === 'img');
    assert.equal(image?.attributes.get('src'), `/assets/${galleryPhotos[index]}`);
    assert.equal(image.attributes.get('alt'), '');
  }
  for (const [id, label] of [['gallery-prev', 'Foto sebelumnya'], ['gallery-next', 'Foto berikutnya']]) {
    const control = mount(id);
    assert.ok(within(control, gallery), id);
    assert.equal(control.tag, 'button');
    assert.equal(control.attributes.get('type'), 'button');
    assert.equal(control.attributes.get('aria-controls'), 'gallery-image');
    assert.equal(control.attributes.get('aria-label'), label);
  }
  assert.ok(nodes.every(node => !node.attributes.has('data-gallery-index') && !hasClass(node, 'gallery-choices')));
  assert.match(html, /<aside class="place-context">\s*<span class="eyebrow">\s*Nusantara menunggu\s*<\/span>/);
  assert.match(html, /<h2\b[^>]*\bid="scene-gallery-title"[^>]*>\s*Galeri perjalanan\s*<\/h2>/);
  assert.deepEqual(nodes.filter(node => node.tag === 'script').map(node => node.attributes.get('src')), [
    '/assets/vendor/lucide-0.468.0.min.js', '/assets/locale.js', '/project.js', '/assets/discovery.js', '/assets/profile.js'
  ], 'the declared companion is a local runtime dependency, not a fixture-only feature');
  for (const id of ['recent-routes', 'favorite-destinations', 'gallery-image']) {
    assert.throws(() => assertDocumentContract(html.replace(`id="${id}"`, 'id="origin-select"')), /duplicate ID/, `${id} cannot hide a duplicate behind fixture stubs`);
  }
});

test('profile is a named floating account dialog with editable fields and protected data mounts', async () => {
  const { nodes, mount } = assertDocumentContract(await readSource('index.html'));
  const profile = mount('profile-modal');
  assert.equal(profile.attributes.get('aria-labelledby'), 'profile-title');
  const content = nodes.filter(node => within(node, profile));
  const hasClass = (node, name) => node.attributes.get('class')?.split(/\s+/).includes(name);
  const sheet = content.find(node => hasClass(node, 'profile-sheet'));
  assert.ok(sheet && sheet.parent === profile && hasClass(sheet, 'modal-sheet'), 'profile uses the real modal sheet boundary');
  assert.ok(content.some(node => hasClass(node, 'profile-content') && within(node, sheet)));
  for (const id of ['profile-avatar', 'profile-name', 'profile-email', 'profile-phone', 'profile-booking-count']) {
    const field = mount(id);
    assert.ok(within(field, profile), `${id} is private sheet content`);
    assert.ok(field.attributes.has('data-i18n-ignore'), `${id} cannot be rewritten by the locale presenter`);
  }
  const edit = mount('profile-edit');
  const form = mount('profile-form');
  assert.equal(edit.tag, 'button');
  assert.equal(edit.attributes.get('aria-controls'), 'profile-form');
  assert.equal(edit.attributes.get('aria-expanded'), 'false');
  assert.equal(form.tag, 'form');
  assert.ok(within(form, profile));
  assert.ok(hasClass(form, 'hidden'), 'profile form starts closed');
  assert.equal(form.attributes.get('aria-labelledby'), 'profile-form-title');
  assert.equal(form.attributes.get('onsubmit'), 'saveProfile(event)');
  for (const [id, label] of [['profile-edit-name', 'Nama Lengkap'], ['profile-edit-phone', 'Telepon']]) {
    const input = mount(id);
    assert.equal(input.tag, 'input');
    assert.ok(within(input, form));
    const linkedLabel = content.find(node => node.tag === 'label' && node.attributes.get('for') === id);
    assert.equal(linkedLabel?.attributes.get('data-i18n'), label);
  }
  const profileFeedback = mount('profile-feedback');
  assert.ok(within(profileFeedback, form));
  assert.equal(profileFeedback.attributes.get('role'), 'status');
  assert.equal(profileFeedback.attributes.get('aria-live'), 'polite');
  assert.equal(content.some(node => node.attributes.has('contenteditable')), false, 'profile remains a validated form, not an editable document');
  const actions = content.filter(node => node.tag === 'button');
  for (const action of actions) assert.ok(['button', 'submit'].includes(action.attributes.get('type')));
  assert.equal(content.filter(node => within(node, form) && node.tag === 'button').length, 2);
  assert.equal(content.filter(node => node.tag === 'button' && node.attributes.get('type') === 'submit').length, 1);
  for (const handler of ["closeModal('profile-modal')", "navigateProfile('bookings')", 'profileOpenExplore()', 'profileOpenGallery()', 'profileOpenHelp()', "profileSetLanguage('en')", "profileSetLanguage('id')", 'profileLogout()']) {
    assert.equal(actions.filter(node => node.attributes.get('onclick') === handler).length, 1, `${handler} is declared exactly once in the actual sheet`);
  }
  const languages = actions.filter(node => node.attributes.has('data-profile-language'));
  assert.deepEqual(languages.map(node => node.attributes.get('data-profile-language')), ['en', 'id']);
  for (const button of languages) assert.equal(button.attributes.get('aria-pressed'), 'false');
  const status = mount('profile-status');
  assert.ok(within(status, profile));
  assert.equal(status.attributes.get('role'), 'status');
  assert.equal(status.attributes.get('aria-live'), 'polite');
  const entry = nodes.filter(node => node.tag === 'button' && within(node, mount('explore-modal')) && node.attributes.get('onclick') === 'openProfileMenu()');
  assert.equal(entry.length, 1, 'Explore exposes the actual account entry');
  assert.equal(entry[0].attributes.get('aria-controls'), 'profile-modal');
  assert.equal(entry[0].attributes.get('aria-haspopup'), 'dialog');
  const scripts = nodes.filter(node => node.tag === 'script');
  for (const file of ['/project.js', '/assets/discovery.js', '/assets/profile.js']) {
    assert.ok(scripts.find(node => node.attributes.get('src') === file)?.attributes.has('defer'), `${file} executes in declared deferred order`);
  }
});

test('trip and cabin choices expose radio state and a single tab stop; sorting remains a pressed-button group', async () => {
  const { nodes, mount } = assertDocumentContract(await readSource('index.html'));
  const trip = ['trip-oneway', 'trip-roundtrip'].map(mount);
  const cabin = nodes.filter(node => node.attributes.has('data-cabin'));
  assert.deepEqual(cabin.map(node => node.attributes.get('data-cabin')), ['Ekonomi', 'Bisnis', 'First Class']);
  for (const choices of [trip, cabin]) {
    assert.equal(choices[0].parent.attributes.get('role'), 'radiogroup');
    assert.ok(choices[0].parent.attributes.get('aria-label') || choices[0].parent.attributes.get('aria-labelledby'));
    assert.deepEqual(choices.map(node => node.attributes.get('role')), choices.map(() => 'radio'));
    assert.deepEqual(choices.map(node => node.attributes.get('aria-checked')), choices.map((_, index) => String(index === 0)));
    assert.deepEqual(choices.map(node => node.attributes.get('tabindex')), choices.map((_, index) => index === 0 ? '0' : '-1'));
    assert.ok(choices.every(node => !node.attributes.has('aria-pressed')));
  }
  const sort = ['sort-cheapest', 'sort-earliest', 'sort-fastest'].map(mount);
  assert.equal(sort[0].parent.attributes.get('role'), 'group');
  assert.equal(sort[0].parent.attributes.get('aria-labelledby'), 'sort-group-label');
  assert.deepEqual(sort.map(node => node.attributes.get('aria-pressed')), ['true', 'false', 'false']);
});

test('cinematic semantic colors, opaque transaction surfaces, footer contrast and font fallbacks are explicit', async () => {
  const ast = postcss.parse(await readSource('redesign.css'));
  const tokens = declarations(ast, ':root');
  for (const [token, color] of Object.entries({ '--canvas': '#FFFCF6', '--surface': '#FFFFFF', '--ink': '#202A26', '--muted': '#4B534B', '--red': '#AD3C2B', '--red-deep': '#8D2E20', '--line-strong': '#7D8278' })) {
    assert.equal(tokens.get(token)?.toUpperCase(), color, token);
  }
  const resolve = value => value?.replace(/var\((--[\w-]+)\)/g, (_, token) => tokens.get(token));
  // Only the functional search exterior may transmit scenery; fields, fares,
  // booking bodies and all non-enhanced material fallbacks remain opaque.
  for (const selector of ['.search-field', '.modal-sheet', '.booking-section', '.booking-summary', '.booking-review', '.flight-result', '.compare-drawer-panel', '.booking-card', '.glass-clear', '.glass-regular']) {
    assert.match(resolve(declarations(ast, selector).get('background')), /^#[\da-f]{6}$/i, `${selector} has an opaque base/fallback`);
  }
  for (const surface of ['--canvas', '--surface']) {
    for (const foreground of ['--ink', '--muted', '--red', '--red-deep']) assert.ok(contrast(tokens.get(foreground), tokens.get(surface)) >= 4.5, `${foreground} text on ${surface}`);
    assert.ok(contrast(tokens.get('--line-strong'), tokens.get(surface)) >= 3, `functional border on ${surface}`);
  }
  const hover = declarations(ast, '.site-footer .footer-link:hover', rule => underMedia(rule, '(hover:hover)and(pointer:fine)'));
  assert.equal(hover.get('color'), 'var(--red-deep)');
  assert.ok(contrast(resolve(hover.get('color')), tokens.get('--canvas')) >= 4.5);
  assert.match(tokens.get('--font-ui'), /system-ui[\s\S]*sans-serif/);
  assert.match(tokens.get('--font-code'), /ui-monospace[\s\S]*monospace/);
  const families = [];
  ast.walkAtRules('font-face', rule => {
    const values = new Map(rule.nodes.filter(node => node.type === 'decl').map(node => [node.prop, node.value]));
    families.push(values.get('font-family').replace(/["']/g, ''));
    assert.equal(values.get('font-display'), 'swap');
  });
  assert.deepEqual(families.sort(), ['IBM Plex Mono', 'Plus Jakarta Sans']);
});

test('search frost is bounded to functional exteriors; inner fields and transaction bodies remain opaque', async () => {
  const ast = postcss.parse(await readSource('redesign.css'));
  const tokens = declarations(ast, ':root');
  const resolve = value => value?.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]+))?\)/g, (_, token, fallback) => tokens.get(token) ?? fallback ?? '');
  assert.equal(tokens.get('--glass-panel')?.toUpperCase(), '#0D302433');
  assert.equal(tokens.get('--glass-outline')?.toUpperCase(), '#F5FFFBCC');
  assert.equal(tokens.get('--glass-highlight')?.toUpperCase(), '#FFFFFFE8');
  assert.equal(tokens.get('--glass-panel-strong')?.toUpperCase(), '#08271F59');
  const exterior = "body[data-workspace='discovery'] .search-shell";
  const baseline = declarations(ast, exterior);
  assert.match(resolve(baseline.get('background')) ?? '', /^#[\da-f]{6}$/i, 'no-filter fallback is opaque');
  assert.equal(baseline.get('backdrop-filter'), 'none');
  const enhanced = declarations(ast, exterior, rule => rule.parent.name === 'supports' && /backdrop-filter/.test(rule.parent.params));
  const frost = resolve(enhanced.get('background'));
  assert.match(frost ?? '', /^#0D3024[\da-f]{2}$/i, 'only enhanced exterior is dark-green semi-translucent glass');
  for (const preference of ['prefers-reduced-transparency:reduce', 'prefers-contrast:more', 'forced-colors:active']) {
    const fallback = declarations(ast, exterior, rule => {
      for (let parent = rule.parent; parent; parent = parent.parent) {
        if (parent.name === 'media' && parent.params.replace(/\s+/g, '').split(',').includes(`(${preference})`)) return true;
      }
      return false;
    });
    assert.equal(fallback.get('backdrop-filter'), 'none', `${preference} removes exterior blur`);
    assert.match(resolve(fallback.get('background')) ?? '', preference === 'forced-colors:active' ? /^Canvas$/ : /^#[\da-f]{6}$/i, `${preference} restores solid reading contrast`);
  }
  const alpha = Number.parseInt(frost.slice(-2), 16) / 255;
  assert.ok(alpha >= .18 && alpha <= .22, 'exterior is 80% transparent (alpha 0.20) liquid glass');
  for (const property of ['backdrop-filter', '-webkit-backdrop-filter']) assert.match(enhanced.get(property) ?? '', /^blur\(28px\) saturate\([\d.]+\)$/);
  for (const selector of ["body[data-workspace='results'] #main-content .flight-result", '#detail-modal-body', '#booking-modal-body', '#printable-ticket', '#reschedule-modal-body']) {
    const content = screenDeclarations(ast, [selector], 1440, 900);
    assert.match(resolve(content.get('background')) ?? '', /^#[\da-f]{6}$/i, `${selector} remains opaque`);
    for (const property of ['backdrop-filter', '-webkit-backdrop-filter']) assert.equal(content.get(property) ?? 'none', 'none', `${selector} cannot nest blur`);
  }
});

test('compact swap wrapper resets the retired stacked-field transform and cannot cover passenger controls', async () => {
  const ast = postcss.parse(await readSource('redesign.css'));
  for (const width of [320, 390, 640]) {
    const wrapper = screenDeclarations(ast, ['.sf-swap'], width, 844);
    assert.equal(wrapper.get('width'), '44px', `swap wrapper remains one target at ${width}px`);
    assert.equal(wrapper.get('height'), '44px');
    assert.equal(wrapper.get('right'), 'auto', 'retired right offset cannot stretch the wrapper');
    assert.equal(wrapper.get('transform'), 'none', 'two-column chooser must not retain the stacked-field quarter turn');
    const pressed = screenDeclarations(ast, ['.sf-swap', '.sf-swap:active'], width, 844);
    assert.equal(pressed.get('transform'), 'none', 'press cannot reintroduce the retired rotation');
  }
});

test('compact flight actions wrap as whole controls rather than splitting their labels', async () => {
  const ast = postcss.parse(await readSource('redesign.css'));
  const selector = "body[data-workspace='results'] #main-content .flight-actions button";
  for (const width of [320, 390, 640]) {
    const action = screenDeclarations(ast, [selector], width, 844);
    assert.equal(action.get('white-space'), 'nowrap', `action labels stay whole at ${width}px`);
    assert.equal(action.get('min-width'), 'max-content', 'a narrow action moves to the next flex line instead of crushing its text');
  }
});

test('compact discovery yields real content tracks and header wrapping under text enlargement and short screens', async () => {
  const ast = postcss.parse(await readSource('redesign.css'));
  for (const [width, height] of [[320, 568], [320, 844], [390, 740], [640, 844]]) {
    const screen = (...selectors) => screenDeclarations(ast, selectors, width, height);
    const hero = screen('.hero-shell');
    assert.match(hero.get('grid-template-rows'), /max-content/, 'the copy track cannot collapse below its text');
    assert.match(hero.get('overflow-y') ?? hero.get('overflow'), /auto/, 'content growth gets a bounded vertical scroller');
    assert.match(hero.get('padding'), /max\(80px,\s*5rem\)/, 'the compact padding shorthand reserves room for a wrapped header');
    if (height <= 760) assert.match(hero.get('padding-top'), /max\(76px,\s*5rem\)/, 'the short-screen longhand retains the text-aware reserve');
    assert.equal(screen('.header-inner').get('flex-wrap'), 'wrap');
    assert.equal(screen('.header-actions').get('flex-shrink'), '0');
    const passengerText = screen('.sf-pax .pax-toggle>span');
    assert.equal(passengerText.get('min-width'), '0');
    assert.equal(passengerText.get('overflow-wrap'), 'anywhere', 'passenger text reflows instead of pushing its chevron out of the field');
  }
});

test('source target rules keep seats bounded at 44px without shrinking every pending or disabled button', async () => {
  const ast = postcss.parse(await readSource('redesign.css'));
  for (const [selector, props] of [
    ['button', ['min-height']], ['.stepper-btn', ['width', 'height', 'min-height']],
    ['.language-switcher button', ['min-width']], ['.swap-btn', ['width', 'height']],
    ['.cabin-btn', ['min-height']], ['.sort-pill', ['min-height']], ['.flight-actions button', ['min-height']],
    ['.seat-btn', ['width', 'height', 'min-width', 'min-height']], ['#finalize-booking', ['min-height']]
  ]) for (const prop of props) {
    const value = declarations(ast, selector).get(prop);
    assert.match(value ?? '', /^\d+(?:\.\d+)?px$/, `${selector} ${prop} is an explicit target dimension`);
    assert.ok(Number.parseFloat(value) >= 44, `${selector} ${prop} is at least 44px`);
  }
  const map = declarations(ast, '.seat-map');
  assert.match(map.get('overflow'), /^(?:auto|scroll)$/);
  assert.match(map.get('max-height'), /^\d+px$/);
  assert.ok(Number.parseFloat(map.get('max-height')) > 44);
  const geometry = /^(?:(?:min|max)-)?(?:width|height)$|^padding(?:-|$)|^font-size$|^line-height$/;
  ast.walkRules(rule => {
    if (!rule.selectors.some(selector => /^(?:button)?(?::disabled|\[disabled\])$/.test(selector))) return;
    for (const node of rule.nodes) if (node.type === 'decl') assert.ok(!geometry.test(node.prop), `blanket ${rule.selector} cannot override ${node.prop}`);
  });
  ast.walkRules(rule => {
    if (!rule.selectors.some(selector => ['html', 'body', ':root'].includes(selector))) return;
    for (const node of rule.nodes) if (node.type === 'decl' && ['overflow', 'overflow-x'].includes(node.prop)) {
      assert.doesNotMatch(node.value, /hidden|clip/, 'document-wide clipping cannot conceal narrow-layout overflow');
    }
  });
});

test('compact scene, gallery and navigation targets retain 44px authored bounds across screen media overrides', async () => {
  const ast = postcss.parse(await readSource('redesign.css'));
  const failures = [];
  for (const [width, height] of compactViewports) for (const selector of ['.swap-btn', '.gallery-more', '.gallery-save', '.scene-photo', '.scene-caption button', '.modal-close', '.mobile-nav-item', '.language-switcher button']) {
    const parent = selector === '.scene-caption button' ? '.scene-caption' : selector === '.mobile-nav-item' ? '.mobile-bottom-nav' : null;
    if (parent && screenDeclarations(ast, [parent], width, height).get('display') === 'none') continue;
    const props = screenDeclarations(ast, ['button', selector], width, height);
    for (const axis of ['width', 'height']) {
      const pixels = property => /^\d+(?:\.\d+)?px$/.test(props.get(property) ?? '') ? Number.parseFloat(props.get(property)) : null;
      const fixed = pixels(axis), minimum = pixels(`min-${axis}`), maximum = pixels(`max-${axis}`);
      if (fixed === null && minimum === null && maximum === null) continue; // Content-driven dimensions need browser verification.
      const bound = Math.max(minimum ?? 0, Math.min(fixed ?? minimum ?? maximum, maximum ?? Infinity));
      if (bound < 44) failures.push(`${selector} ${axis} ${bound}px at ${width}x${height}`);
    }
  }
  assert.deepEqual(failures, [], 'active responsive declarations must not undo usable target sizes');
});

test('viewport shell can shrink discovery and scroll real results/tasks without enforcing a long page', async () => {
  const ast = postcss.parse(await readSource('redesign.css'));
  for (const [width, height] of compactViewports) {
    const screen = (...selectors) => screenDeclarations(ast, selectors, width, height);
    const background = screen('#app-background');
    assert.match(background.get('height') ?? '', /^100(?:dvh|svh)$/, `viewport-height shell at ${width}x${height}`);
    assert.equal(screen('#main-content').get('min-height'), '0', 'main content can shrink inside the shell');
    assert.equal(screen('#view-search').get('min-height'), '0', 'the actual discovery/results view can shrink');
    assert.equal(screen('.hero-shell').get('min-height'), '0', `discovery must not regain a long-page minimum at ${width}x${height}`);
    assert.match(screen('.hero-shell').get('height') ?? '', /%|dvh|svh/, 'discovery height remains relative to its viewport shell');
    const tasks = screen('.task-page');
    assert.match(tasks.get('overflow-y') ?? tasks.get('overflow') ?? '', /^(?:auto|scroll)$/, 'real task content can scroll');
    const results = screen('.results-section', '#flight-results', "body[data-workspace='results'] #flight-results");
    const resultsView = screen('#view-search', "body[data-workspace='results'] #view-search");
    assert.notEqual(results.get('display'), 'none', 'result content is not hidden in the results workspace');
    assert.ok([results, resultsView].some(props => /^(?:auto|scroll)$/.test(props.get('overflow-y') ?? props.get('overflow') ?? '')), 'results or their real view provide a bounded scroll surface');
  }
});

test('reduced transparency, solid display preference, contrast, forced colors and reduced motion have real fallbacks', async () => {
  const ast = postcss.parse(await readSource('redesign.css'));
  for (const selector of ['.glass-clear', '.glass-regular']) {
    const reduced = declarations(ast, selector, rule => underMedia(rule, '(prefers-reduced-transparency:reduce)'));
    assert.equal(reduced.get('background'), 'var(--canvas)');
    assert.equal(reduced.get('backdrop-filter'), 'none');
    assert.equal(declarations(ast, selector, rule => underMedia(rule, '(prefers-contrast:more)')).get('background'), 'var(--canvas)');
  }
  const forced = declarations(ast, 'button', rule => underMedia(rule, '(forced-colors:active)'));
  assert.equal(forced.get('background'), 'Canvas');
  assert.equal(forced.get('color'), 'CanvasText');
  const motion = declarations(ast, '*', rule => underMedia(rule, '(prefers-reduced-motion:reduce)'));
  assert.equal(motion.get('scroll-behavior'), 'auto');
  assert.equal(motion.get('animation'), 'none');
  assert.equal(motion.get('transition'), 'none');
});

test('public output excludes private code, credentials, tests, databases, design history and obsolete aircraft artifacts', builtOnly, async () => {
  assert.deepEqual((await readdir(output)).sort(), ['.nusawing-generated', 'assets', 'index.html', 'project.js', 'redesign.css'].sort());
  assert.match(await readFile(path.join(output, '.nusawing-generated'), 'utf8'), /Generated by scripts\/build\.mjs/);
  const walk = async directory => {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      assert.ok(!entry.isSymbolicLink(), `unexpected symlink ${entry.name}`);
      assert.doesNotMatch(entry.name, /^(?:\.env(?:\..*)?|server\.js|package(?:-lock)?\.json|node_modules|tests|docs|artifacts|\.planning)$|\.(?:db|sqlite|sqlite3)(?:-wal|-shm)?$|\.(?:figcraft|fig|bak)$|aircraft|three|nusawing-(?:plane|sky|atlas|hero|pattern|arch-grid|wing-diagram|routes)|syne|bricolage/i);
      if (entry.isDirectory()) await walk(path.join(directory, entry.name));
      else assert.ok(entry.isFile(), `unexpected special file ${entry.name}`);
    }
  };
  await walk(output);
});
