import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { inflateRawSync } from 'node:zlib';
import postcss from 'postcss';

// Scope: independently read native ZIP/JSON bytes plus bounded CSS source rules.
// This is not computed-style, image-pixel, native optical-material, browser,
// focus-adjacency or interaction verification. Preference tests below establish
// named CSS source declarations only, not OS preference handling or rendered optics.
const root = new URL('../', import.meta.url);
const fixture = JSON.parse(await readFile(new URL('./fixtures/cinematic-tokens.json', import.meta.url), 'utf8'));
const staging = '.figcraft-mcp-output/cinematic/';

// Explicit opt-in only: a missing/stale delivered file must never select a candidate.
function sources(mode) {
  assert.ok(mode === undefined || mode === '0' || mode === '1', 'NUSAWING_STAGED must be unset, 0, or 1');
  assert.equal(fixture.source.file, 'NusaWing.figcraft');
  assert.match(fixture.source.stagedFile, /^\.figcraft-mcp-output\/cinematic\/[^/]+\.figcraft$/);
  assert.ok(!fixture.source.stagedFile.includes('..'));
  return {
    css: new URL(mode === '1' ? `${staging}implementation/styles.next.css` : 'redesign.css', root),
    html: new URL(mode === '1' ? `${staging}implementation/index.next.html` : 'index.html', root),
    native: new URL(mode === '1' ? fixture.source.stagedFile : fixture.source.file, root)
  };
}
const selected = sources(process.env.NUSAWING_STAGED);
const [cssSource, archive, htmlSource] = await Promise.all([readFile(selected.css, 'utf8'), readFile(selected.native), readFile(selected.html, 'utf8')]);
const css = postcss.parse(cssSource);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

// Independent ZIP reader: neither the fixture generator nor a CSS-derived color table
// supplies the archive/document measurements below. No native application is invoked.
function crc32(bytes) {
  let crc = 0xFFFFFFFF;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xEDB88320 : 0);
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function zipMembers(bytes) {
  let end = -1;
  for (let offset = bytes.length - 22; offset >= Math.max(0, bytes.length - 65557); offset--) {
    if (bytes.readUInt32LE(offset) === 0x06054B50 && offset + 22 + bytes.readUInt16LE(offset + 20) === bytes.length) {
      end = offset;
      break;
    }
  }
  assert.ok(end >= 0, 'ZIP end record exists');
  assert.equal(bytes.readUInt32LE(end + 4), 0, 'single-disk ZIP');
  const count = bytes.readUInt16LE(end + 10);
  assert.equal(bytes.readUInt16LE(end + 8), count);
  assert.notEqual(count, 0xFFFF, 'ZIP64 is not silently misread');
  let offset = bytes.readUInt32LE(end + 16);
  const directoryEnd = offset + bytes.readUInt32LE(end + 12);
  assert.equal(directoryEnd, end, 'central-directory extent is exact');
  const members = new Map();
  for (let index = 0; index < count; index++) {
    assert.equal(bytes.readUInt32LE(offset), 0x02014B50, 'central-directory signature');
    const flags = bytes.readUInt16LE(offset + 8);
    const method = bytes.readUInt16LE(offset + 10);
    const expectedCRC = bytes.readUInt32LE(offset + 16);
    let size = bytes.readUInt32LE(offset + 20);
    let uncompressed = bytes.readUInt32LE(offset + 24);
    const nameLength = bytes.readUInt16LE(offset + 28);
    const name = bytes.subarray(offset + 46, offset + 46 + nameLength).toString('utf8');
    let local = bytes.readUInt32LE(offset + 42);
    if ([size, uncompressed, local].includes(0xFFFFFFFF)) {
      const extraEnd = offset + 46 + nameLength + bytes.readUInt16LE(offset + 30);
      let extra = offset + 46 + nameLength;
      while (extra + 4 <= extraEnd && bytes.readUInt16LE(extra) !== 1) extra += 4 + bytes.readUInt16LE(extra + 2);
      assert.ok(extra + 4 <= extraEnd && bytes.readUInt16LE(extra) === 1, `ZIP64 size record: ${name}`);
      const zip64End = extra + 4 + bytes.readUInt16LE(extra + 2);
      let field = extra + 4;
      const read64 = () => {
        assert.ok(field + 8 <= zip64End && zip64End <= extraEnd, 'ZIP64 field extent');
        const value = bytes.readBigUInt64LE(field);
        field += 8;
        assert.ok(value <= BigInt(Number.MAX_SAFE_INTEGER), 'ZIP64 size is exactly representable');
        return Number(value);
      };
      if (uncompressed === 0xFFFFFFFF) uncompressed = read64();
      if (size === 0xFFFFFFFF) size = read64();
      if (local === 0xFFFFFFFF) local = read64();
    }
    assert.equal(flags & 1, 0, 'archive is not encrypted');
    assert.ok(!name.startsWith('/') && !name.split('/').includes('..'), `safe member: ${name}`);
    assert.ok(!members.has(name), `unique ZIP member: ${name}`);
    assert.equal(bytes.readUInt32LE(local), 0x04034B50, `local signature: ${name}`);
    assert.equal(bytes.readUInt16LE(local + 6), flags);
    assert.equal(bytes.readUInt16LE(local + 8), method);
    const localNameLength = bytes.readUInt16LE(local + 26);
    assert.equal(bytes.subarray(local + 30, local + 30 + localNameLength).toString('utf8'), name);
    const start = local + 30 + localNameLength + bytes.readUInt16LE(local + 28);
    assert.ok(start + size <= bytes.readUInt32LE(end + 16), `member precedes directory: ${name}`);
    assert.ok(method === 0 || method === 8, `supported ZIP compression: ${method}`);
    const compressed = bytes.subarray(start, start + size);
    const data = method === 8 ? inflateRawSync(compressed) : compressed;
    assert.equal(data.length, uncompressed, `member length: ${name}`);
    assert.equal(crc32(data), expectedCRC, `member CRC: ${name}`);
    members.set(name, data);
    offset += 46 + nameLength + bytes.readUInt16LE(offset + 30) + bytes.readUInt16LE(offset + 32);
  }
  assert.equal(offset, directoryEnd, 'all central-directory entries consumed');
  return members;
}
const members = zipMembers(archive);
const documentBytes = members.get('document.json');
assert.ok(documentBytes, 'native document.json exists');
const document = JSON.parse(documentBytes.toString('utf8'));
const variables = new Map(document.variables.variables.map(variable => [variable.id, variable]));
const collections = new Map(document.variables.collections.map(collection => [collection.id, collection]));
const cinemaID = 'VariableCollectionId:4';
const cinemaMode = `${cinemaID}/mode1`;
const roleIDs = {
  '--canvas': ['VariableID:25', 'cinema/canvas'], '--surface': ['VariableID:26', 'cinema/surface'],
  '--tint': ['VariableID:33', 'cinema/soft'], '--panel': ['VariableID:35', 'cinema/panel'],
  '--ink': ['VariableID:27', 'cinema/ink'], '--muted': ['VariableID:28', 'cinema/muted'],
  '--line': ['VariableID:36', 'cinema/soft-line'], '--line-strong': ['VariableID:29', 'cinema/border'],
  '--red': ['VariableID:30', 'cinema/accent'], '--red-deep': ['VariableID:31', 'cinema/accent-hover'],
  '--on-accent': ['VariableID:32', 'cinema/on-image'],
  '--scene': ['VariableID:34', 'cinema/scene'], '--navigation-glass': ['VariableID:37', 'cinema/navigation-glass'],
  '--glass-panel': ['VariableID:38', 'cinema/glass-panel'],
  '--glass-panel-strong': ['VariableID:39', 'cinema/glass-panel-strong'],
  '--glass-outline': ['VariableID:40', 'cinema/glass-outline'],
  '--glass-highlight': ['VariableID:41', 'cinema/glass-highlight']
};
function nativeColor(id, mode = cinemaMode, seen = new Set()) {
  assert.ok(!seen.has(id), `acyclic native reference: ${id}`);
  const variable = variables.get(id);
  assert.ok(variable, `native variable exists: ${id}`);
  assert.equal(variable.resolvedType, 'color');
  const value = variable.values[mode];
  assert.ok(value, `native mode exists: ${id} / ${mode}`);
  let rgba;
  if (value.type === 'color') rgba = ['r', 'g', 'b', 'a'].map(channel => value.value[channel]);
  else {
    assert.equal(value.type, 'colorAlpha', 'only supported color aliases are resolved');
    rgba = nativeColor(value.value.variable, mode, new Set([...seen, id]));
    assert.ok(value.value.opacity >= 0 && value.value.opacity <= 1);
    rgba[3] *= value.value.opacity;
  }
  assert.ok(rgba.every(channel => Number.isFinite(channel) && channel >= 0 && channel <= 1));
  return rgba;
}
const nativeSemiglass = !fixture.source.stagedFile.endsWith('/09-borderless-glass.figcraft');
const hex = rgba => `#${rgba.map(channel => Math.round(channel * 255).toString(16).padStart(2, '0')).join('').toUpperCase()}`;

// Last unconditional root declaration wins, including !important. A scoped or
// conditional :root cannot accidentally replace the default palette under test.
function rootTokens(tree) {
  const result = new Map();
  for (const rule of tree.nodes) {
    if (rule.type !== 'rule' || rule.selector !== ':root') continue;
    for (const declaration of rule.nodes) {
      if (declaration.type !== 'decl' || !declaration.prop.startsWith('--')) continue;
      if (!result.get(declaration.prop)?.important || declaration.important) result.set(declaration.prop, declaration);
    }
  }
  return new Map([...result].map(([key, declaration]) => [key, declaration.value]));
}
const tokens = rootTokens(css);
function splitTopLevel(value, separator = ',') {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < value.length; index++) {
    if (value[index] === '(') depth++;
    if (value[index] === ')') depth--;
    assert.ok(depth >= 0, 'balanced source expression');
    if (value[index] === separator && depth === 0) {
      parts.push(value.slice(start, index).trim());
      start = index + 1;
    }
  }
  assert.equal(depth, 0, 'balanced source expression');
  return [...parts, value.slice(start).trim()];
}
function resolve(value, seen = new Set(), palette = tokens) {
  assert.ok(typeof value === 'string' && value.length, 'required CSS value exists');
  let resolved = '';
  let cursor = 0;
  while (value.indexOf('var(', cursor) !== -1) {
    const start = value.indexOf('var(', cursor);
    let end = start + 4;
    let depth = 1;
    for (; end < value.length && depth; end++) {
      if (value[end] === '(') depth++;
      if (value[end] === ')') depth--;
    }
    assert.equal(depth, 0, 'balanced CSS variable expression');
    const [name, ...fallback] = splitTopLevel(value.slice(start + 4, end - 1));
    assert.match(name, /^--[\w-]+$/, 'one CSS custom property name');
    assert.ok(!seen.has(name), `acyclic CSS reference: ${name}`);
    const next = palette.get(name) ?? (fallback.length ? fallback.join(',') : undefined);
    resolved += value.slice(cursor, start) + resolve(next, new Set([...seen, name]), palette);
    cursor = end;
  }
  return (resolved + value.slice(cursor)).trim();
}
function color(value) {
  const resolved = resolve(value).toLowerCase();
  if (resolved === 'transparent') return [0, 0, 0, 0];
  const match = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/.exec(resolved);
  if (match) {
    let digits = match[1];
    if (digits.length <= 4) digits = [...digits].map(digit => digit + digit).join('');
    if (digits.length === 6) digits += 'ff';
    return [0, 2, 4, 6].map(index => Number.parseInt(digits.slice(index, index + 2), 16) / 255);
  }
  const rgb = /^rgba?\(([^)]+)\)$/.exec(resolved);
  assert.ok(rgb, `supported measured CSS color, got ${resolved}`);
  const channels = rgb[1].trim().split(/[,\s/]+/);
  assert.ok(channels.length === 3 || channels.length === 4);
  const rgba = channels.slice(0, 3).map(channel => channel.endsWith('%') ? Number.parseFloat(channel) / 100 : Number(channel) / 255);
  const alpha = channels[3];
  rgba.push(alpha === undefined ? 1 : alpha.endsWith('%') ? Number.parseFloat(alpha) / 100 : Number(alpha));
  assert.ok(rgba.every(channel => Number.isFinite(channel) && channel >= 0 && channel <= 1));
  return rgba;
}
function composite(foreground, background) {
  assert.equal(background[3], 1, 'compositing background is opaque');
  return foreground.slice(0, 3).map((channel, index) => channel * foreground[3] + background[index] * (1 - foreground[3])).concat(1);
}
function luminance(rgba) {
  assert.equal(rgba[3], 1, 'contrast is measured only after resolving alpha');
  return rgba.slice(0, 3).reduce((total, channel, index) => total + [0.2126, 0.7152, 0.0722][index]
    * (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4), 0);
}
function contrast(foreground, background, minimum, label) {
  const first = luminance(composite(foreground, background));
  const second = luminance(background);
  const ratio = (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
  assert.ok(ratio >= minimum, `${label}: ${ratio.toFixed(6)}:1 < ${minimum}:1`);
  return ratio;
}
const tokenColor = name => color(tokens.get(name));
// 70% transparent liquid glass is measured over the scenic backdrop it actually
// sits on (the scene and its dark reading layer), not a hypothetical white page.
const glassBackdrops = ['#23372F', '#0A211B'];
const surfaces = ['--canvas', '--surface', '--tint', '--panel'];

// Deliberately bounded known-selector source evidence, not a browser selector or
// computed-style implementation. Only explicitly named selectors/conditions match.
const normalize = selector => selector.replaceAll('"', "'").replace(/\s+/g, ' ')
  .replace(/\s*([>,+~])\s*/g, '$1').trim();
function specificity(selector) {
  let simple = selector;
  let functional = 0;
  // :is/:not/:has carry their most specific arm; :where carries none. This
  // scores only exact allowlisted selectors, and does not match arbitrary DOM.
  for (let match; (match = /:(is|not|has|where)\(/.exec(simple));) {
    const begin = match.index + match[0].length;
    let end = begin;
    let depth = 1;
    for (; end < simple.length && depth; end++) {
      if (simple[end] === '(') depth++;
      if (simple[end] === ')') depth--;
    }
    assert.equal(depth, 0, `balanced selector: ${selector}`);
    if (match[1] !== 'where') functional += Math.max(...splitTopLevel(simple.slice(begin, end - 1)).map(specificity));
    simple = simple.slice(0, match.index) + simple.slice(end);
  }
  assert.ok(!/[()]/.test(simple), `unmodeled selector specificity: ${selector}`);
  const ids = (simple.match(/#[\w-]+/g) ?? []).length;
  const classes = (simple.match(/\.[\w-]+|\[[^\]]+\]|:(?!:)[\w-]+/g) ?? []).length;
  const tags = simple.replace(/#[\w-]+|\.[\w-]+|\[[^\]]+\]|::?[\w-]+/g, '').match(/[a-z][\w-]*/gi)?.length ?? 0;
  return functional + ids * 10000 + classes * 100 + tags;
}
function mediaApplies(query, scenario) {
  const { hover = false, width = 1440, height = 1000, reducedTransparency = false,
    moreContrast = false, forcedColors = false, reducedMotion = false, print = false } = scenario;
  // Comma branches are OR, nested @media and features within a branch are AND.
  // Unknown conditions fail rather than being silently treated as applicable.
  return splitTopLevel(query).map(branch => {
    const results = [];
    const remainder = branch.toLowerCase().replace(/\(([^()]*)\)/g, (_, feature) => {
      const [name, value] = feature.split(':').map(part => part.trim());
      const dimension = /^(min|max)-(width|height)$/.exec(name);
      if (dimension) {
        assert.match(value, /^\d+px$/, `bounded pixel query: ${feature}`);
        const actual = dimension[2] === 'width' ? width : height;
        results.push(dimension[1] === 'min' ? actual >= parseInt(value, 10) : actual <= parseInt(value, 10));
      } else {
        const supported = {
          hover: ['hover', hover], pointer: ['fine', hover],
          'prefers-reduced-transparency': ['reduce', reducedTransparency],
          'prefers-contrast': ['more', moreContrast], 'forced-colors': ['active', forcedColors],
          'prefers-reduced-motion': ['reduce', reducedMotion]
        };
        assert.ok(Object.hasOwn(supported, name), `unmodeled media feature: ${feature}`);
        assert.equal(value, supported[name][0], `unmodeled media value: ${feature}`);
        results.push(supported[name][1]);
      }
      return ' feature ';
    }).trim();
    assert.match(remainder, /^(?:(?:screen|print|all)\s*(?:and\s+)?)?feature(?:\s+and\s+feature)*$|^(?:screen|print|all)$/, `unmodeled media query: ${query}`);
    if (/^print\b/.test(remainder)) results.push(print);
    if (/^screen\b/.test(remainder)) results.push(!print);
    return results.every(Boolean);
  }).some(Boolean);
}
function conditionsApply(rule, scenario = {}) {
  for (let parent = rule.parent; parent?.type !== 'root'; parent = parent.parent) {
    assert.equal(parent.type, 'atrule');
    if (parent.name === 'supports') {
      assert.match(parent.params.replace(/\s+/g, ''), /^\(\(backdrop-filter:blur\(1px\)\)or\(-webkit-backdrop-filter:blur\(1px\)\)\)$/, 'only explicit backdrop-filter support is modeled');
      if (!scenario.glass) return false;
    } else {
      assert.equal(parent.name, 'media', `unmodeled conditional: ${parent.name}`);
      if (!mediaApplies(parent.params, scenario)) return false;
    }
  }
  return true;
}
function declaration(property, selectors, scenario = {}, fallback, tree = css) {
  const known = new Set(selectors.map(normalize));
  let winner;
  let order = 0;
  tree.walkRules(rule => {
    const matched = rule.selectors.filter(selector => known.has(normalize(selector)));
    if (!matched.length || !conditionsApply(rule, scenario)) return;
    const weight = Math.max(...matched.map(specificity));
    for (const item of rule.nodes) {
      if (item.type !== 'decl') continue;
      order++;
      let value;
      if (item.prop === property) value = item.value;
      else if (property === 'background-color' && item.prop === 'background') value = item.value;
      else if (property === 'background-image' && item.prop === 'background') value = item.value.includes('gradient(') ? item.value : 'none';
      else if (['outline-color', 'border-color'].includes(property) && item.prop === property.split('-')[0]) {
        value = /(?:var\([^)]*\)|rgba?\([^)]*\)|#[\da-f]+|transparent)\s*$/i.exec(item.value)?.[0];
      }
      if (value === undefined) continue;
      const rank = [Number(Boolean(item.important)), weight, order];
      if (!winner || rank[0] > winner.rank[0] || (rank[0] === winner.rank[0]
        && (rank[1] > winner.rank[1] || (rank[1] === winner.rank[1] && rank[2] > winner.rank[2])))) winner = { value, rank };
    }
  });
  const value = winner?.value ?? fallback;
  assert.ok(value !== undefined, `source declares ${property} for ${selectors.join(', ')}`);
  return value === 'inherit' ? fallback : value;
}

// Analytical sRGB bounds at each declared single-sheen stop, not a claim that
// a specular highlight uniformly paints the control. Backdrop optics and actual
// neighboring focus-ring pixels require the parent's native/browser checks.
function sourceBackgroundBounds(selectors, scenario, endpoint) {
  const base = composite(color(declaration('background-color', selectors, scenario)), color(endpoint));
  const image = resolve(declaration('background-image', selectors, scenario, 'none'));
  if (image === 'none') return [base];
  assert.match(image, /^linear-gradient\(/, 'only the known single glass sheen is modeled');
  assert.equal((image.match(/gradient\(/g) ?? []).length, 1);
  const stops = image.match(/#[\da-f]{3,8}|rgba?\([^)]+\)|transparent/gi) ?? [];
  assert.ok(stops.length >= 2, 'every modeled glass sheen has explicit color stops');
  return stops.map(stop => composite(color(stop), base));
}

function equalColor(actual, expected, label) {
  assert.equal(hex(actual), hex(expected), label);
}

test('source resolver requires explicit staging and never falls back from delivered roots', () => {
  for (const mode of [undefined, '0']) {
    assert.equal(sources(mode).css.href, new URL('redesign.css', root).href);
    assert.equal(sources(mode).native.href, new URL('NusaWing.figcraft', root).href);
    assert.equal(sources(mode).html.href, new URL('index.html', root).href);
  }
  assert.equal(sources('1').css.href, new URL(`${staging}implementation/styles.next.css`, root).href);
  assert.equal(sources('1').native.href, new URL(fixture.source.stagedFile, root).href);
  assert.equal(sources('1').html.href, new URL(`${staging}implementation/index.next.html`, root).href);
  for (const invalid of ['', 'true', 'yes', '01', '2']) assert.throws(() => sources(invalid), /NUSAWING_STAGED/);
});

test('default-root token resolution excludes conditional/scoped roots and respects important, aliases, and cycles', () => {
  const sample = rootTokens(postcss.parse(':root{--a:#000000!important;--b:var(--a)}@media print{:root{--a:#FFFFFF}}.panel{--a:#123456}:root{--a:#111111;--c:var(--b)}'));
  assert.equal(resolve(sample.get('--c'), new Set(), sample), '#000000');
  assert.throws(() => resolve('var(--missing)', new Set(), sample), /required CSS value/);
  assert.throws(() => resolve('var(--a)', new Set(), new Map([['--a', 'var(--b)'], ['--b', 'var(--a)']])), /acyclic CSS/);
  assert.equal(resolve('var(--missing, #fff)'), '#fff');
  assert.equal(resolve('var(--missing, var(--ink))'), resolve(tokens.get('--ink')));
  assert.equal(resolve('var(--ink, #fff)'), resolve(tokens.get('--ink')));
});

test('Cinematic evidence identifies exact delivered/candidate archive bytes and every ZIP member', () => {
  assert.equal(fixture.schemaVersion, 1);
  assert.match(fixture.source.sha256, /^[\da-f]{64}$/);
  assert.equal(sha256(archive), fixture.source.sha256, `exact native bytes: ${selected.native.pathname}`);
  assert.equal(fixture.source.documentMember, 'document.json');
  assert.equal(sha256(documentBytes), fixture.source.documentSha256);
  assert.deepEqual([...members].sort(([a], [b]) => a.localeCompare(b)).map(([name, data]) => ({ name, size: data.length, sha256: sha256(data) })), fixture.archive.members);
  assert.deepEqual({ format: document.format, version: document.version, name: document.name, pageCount: document.pages.length, nodeCount: Object.keys(document.nodes).length }, fixture.document);
  assert.equal(document.format, 'figcraft');
  assert.equal(document.version, 1);
});

test('independent native collection IDs, modes, raw variables, and alpha aliases match measured evidence', () => {
  assert.equal(collections.size, document.variables.collections.length, 'unique collection IDs');
  assert.equal(variables.size, document.variables.variables.length, 'unique variable IDs');
  assert.deepEqual(fixture.collections.map(({ id, name, modes }) => ({ id, name, modes })), document.variables.collections);
  for (const collection of fixture.collections) {
    const actual = document.variables.variables.filter(variable => variable.collection === collection.id);
    assert.deepEqual(actual.map(({ id, name, collection: owner, resolvedType, values }) => ({ id, name, collection: owner, resolvedType, values })),
      collection.variables.map(({ id, name, collection: owner, resolvedType, values }) => ({ id, name, collection: owner, resolvedType, values })));
    for (const variable of collection.variables) {
      assert.deepEqual(Object.keys(variable.values).sort(), collection.modes.map(mode => mode.id).sort());
      if (variable.resolvedType !== 'color') continue;
      for (const mode of collection.modes) {
        const rgba = nativeColor(variable.id, mode.id);
        assert.deepEqual(variable.resolvedColors[mode.id].rgba, rgba);
        assert.equal(variable.resolvedColors[mode.id].hex, hex(rgba));
      }
    }
  }
  assert.equal(collections.get(cinemaID).name, 'Cinematic / Color');
  assert.deepEqual(collections.get(cinemaID).modes, [{ id: cinemaMode, name: 'Mode 1' }]);
  assert.equal(collections.get('VariableCollectionId:1').name, 'Color');
  assert.equal(hex(nativeColor('VariableID:1', 'VariableCollectionId:1/mode1')), '#E9E3D7FF');
  assert.equal(hex(nativeColor('VariableID:25')), '#FFFCF6FF');
  assert.notDeepEqual(nativeColor('VariableID:1', 'VariableCollectionId:1/mode1'), nativeColor('VariableID:25'), 'legacy Color is not Cinematic / Color');
  assert.deepEqual(variables.get('VariableID:37').values[cinemaMode], { type: 'colorAlpha', value: { variable: 'VariableID:34', opacity: 0.2 } });
});

test('historical Atlas fixture stays byte-for-byte intact and is not the active palette', async () => {
  assert.equal(sha256(await readFile(new URL('./fixtures/atlas-tokens.json', import.meta.url))),
    '9962f41966629d81829fbc9a38d9e7bcdd3b429c22171732c9e2a530f04f6a35');
});

test('native action, glass, and opaque transaction specimens actually bind the measured Cinematic roles', () => {
  const nodes = Object.values(document.nodes);
  function paint(node, property) {
    const paints = node[property === 'fill' ? 'fills' : 'strokes'].filter(item => item.visible !== false);
    assert.equal(paints.length, 1, `one visible ${property}: ${node.name}`);
    const item = paints[0];
    assert.equal(item.type, 'solid');
    const rgba = ['r', 'g', 'b', 'a'].map(channel => item.color[channel]);
    rgba[3] *= item.opacity ?? 1;
    const binding = node.bound?.[property] ?? node.bound?.[`${property === 'fill' ? 'fills' : 'strokes'}/0/color`];
    assert.ok(binding, `${node.name} has an explicit native ${property} binding`);
    equalColor(rgba, nativeColor(binding), `${node.name} applied ${property} matches its bound variable`);
    return rgba;
  }
  for (const [state, fill, text, stroke] of [
    ['primary', 'VariableID:30', 'VariableID:32'], ['hover', 'VariableID:31', 'VariableID:32'],
    ['secondary', 'VariableID:26', 'VariableID:27', 'VariableID:29'],
    ['selected', 'VariableID:27', 'VariableID:32'],
    ['focus', 'VariableID:26', 'VariableID:27', 'VariableID:27'],
    ['glass', 'VariableID:37', 'VariableID:32', 'VariableID:32']
  ]) {
    const matches = nodes.filter(node => node.type === 'component' && node.name === `Cinematic / Journey / Button / ${state}`);
    assert.equal(matches.length, 1, `one independent native ${state} specimen`);
    const node = matches[0];
    assert.deepEqual(node.bound, { fill, ...(stroke ? { stroke } : {}) });
    const labels = node.children.map(id => document.nodes[id]).filter(child => child.type === 'text');
    assert.equal(labels.length, 1);
    assert.equal(labels[0].bound.fill, text);
    const background = paint(node, 'fill');
    const foreground = paint(labels[0], 'fill');
    const endpoints = state === 'glass' ? glassBackdrops : ['#000000', '#FFFFFF'];
    for (const endpoint of endpoints) contrast(foreground, composite(background, color(endpoint)), 4.5, `native ${state} label over ${endpoint}`);
    if (stroke) for (const endpoint of endpoints) contrast(paint(node, 'stroke'), composite(background, color(endpoint)), 3, `native ${state} boundary over ${endpoint}`);
  }
  if (!nativeSemiglass) {
    // Copy09 is immutable historical evidence, not evidence of the new exterior.
    const panels = nodes.filter(node => node.name === 'Opaque foreground booking panel / no glass');
    assert.ok(panels.length >= 4, 'copy09 discovery panels exist across its language/width set');
    for (const panel of panels) {
      assert.equal(panel.bound.fill, 'VariableID:25');
      assert.equal(paint(panel, 'fill')[3], 1, 'copy09 foreground booking panel is opaque');
    }
  } else {
    const specs = [
      ['Semi-glass foreground search shell / opaque fields', 8],
      ['Floating auth shell / semi-glass', 12],
      ['Complete results workspace / semi-glass', 20],
      ['read-only profile', 4, /^(Desktop|Mobile) \/ (EN|ID) \/ Sample account \/ Read-only profile$/],
      ['floating gallery and Explore menus', 16, /^(Desktop|Mobile) \/ (EN|ID) \/ (Floating trip gallery|Floating explore menu|Trip gallery \/ (Bali|Raja Ampat))$/],
      ['traveler material specimens', 2, /^(EN \/ Traveler chooser \/ material specification|ID \/ Penumpang \/ spesifikasi material)$/]
    ];
    for (const [name, count, pattern] of specs) {
      const shells = nodes.filter(node => pattern ? pattern.test(node.name) : node.name === name);
      assert.equal(shells.length, count, `native EN/ID desktop/mobile outer shells: ${name}`);
      for (const shell of shells) {
        const fills = shell.fills.filter(item => item.visible !== false);
        assert.equal(fills.length, 1);
        assert.equal(fills[0].type, 'solid');
        assert.equal(shell.bound?.['fills/0/color'], 'VariableID:38', `${name}: panel alpha is a semantic variable, not duplicated paint opacity`);
        assert.equal(shell.bound?.['strokes/0/color'], 'VariableID:40', `${name}: outline is bound to the shared rim role`);
        assert.equal(shell.bound?.['effects/2/color'], 'VariableID:41', `${name}: inner highlight is bound to the shared liquid rim role`);
        const background = paint(shell, 'fill');
        equalColor(background, nativeColor('VariableID:38'), `native outer ${name} uses the actual 82% warm frost without opacity multiplication`);
        equalColor(paint(shell, 'stroke'), nativeColor('VariableID:40'), `native outer ${name} uses the 72% light-catching outline`);
        const rim = shell.effects[2];
        assert.equal(rim.type, 'innerShadow');
        equalColor(['r', 'g', 'b', 'a'].map(channel => rim.color[channel]), nativeColor('VariableID:41'), `${name}: inner highlight alpha uses the shared 85% token`);
        assert.ok(shell.effects.some(effect => effect.type === 'glass' && effect.visible !== false), 'one functional native exterior material');
        for (const endpoint of glassBackdrops) {
          // Dark-green glass carries on-image white text, not dark ink.
          contrast(nativeColor('VariableID:32'), composite(background, color(endpoint)), 4.5, `${name} native on-image / ${endpoint}`);
        }
      }
    }
    const transactionNodes = nodes.filter(node => node.name === 'Explicit sample identity / opaque reading surface');
    assert.equal(transactionNodes.length, 4, 'one opaque sample identity per EN/ID and desktop/mobile profile');
    for (const node of transactionNodes) {
      assert.equal(node.bound.fill, 'VariableID:25');
      assert.equal(paint(node, 'fill')[3], 1, 'native personal reading content is not translucent');
    }
  }
});

test('effective CSS roles match actual Cinematic / Color variables, without borrowing legacy-only roles', () => {
  assert.deepEqual(Object.keys(fixture.cssMappings).sort(), Object.keys(roleIDs).sort());
  for (const [cssRole, [id, name]] of Object.entries(roleIDs)) {
    assert.deepEqual(fixture.cssMappings[cssRole], { collection: cinemaID, variable: id, name, mode: cinemaMode });
    assert.equal(variables.get(id).collection, cinemaID);
    assert.equal(variables.get(id).name, name);
    equalColor(tokenColor(cssRole), nativeColor(id), `${cssRole} matches ${name} from ${cinemaID}`);
  }
  assert.deepEqual(fixture.cssOnlyRoles, ['--red-pressed', '--red-soft', '--focus', '--success', '--danger']);
  for (const role of fixture.cssOnlyRoles) assert.equal(tokenColor(role)[3], 1, `${role} is measured CSS-only evidence, not an invented native cinematic role`);
  assert.notEqual(resolve(tokens.get('--line')), resolve(tokens.get('--line-strong')), 'decorative separators stay distinct from functional boundaries');
  for (const [role, id, name] of [['on-image', 'VariableID:32', 'cinema/on-image'], ['scene', 'VariableID:34', 'cinema/scene'], ['navigation-glass', 'VariableID:37', 'cinema/navigation-glass']]) {
    assert.deepEqual(fixture.selectorRoles[role], { collection: cinemaID, variable: id, name, mode: cinemaMode });
  }
});

test('primary/muted content and CSS-only status text meet 4.5:1 on every stable opaque surface', () => {
  for (const surface of surfaces) {
    assert.equal(tokenColor(surface)[3], 1, `${surface} is opaque`);
    for (const text of ['--ink', '--muted', '--success', '--danger']) contrast(tokenColor(text), tokenColor(surface), 4.5, `${text} / ${surface}`);
  }
  contrast(tokenColor('--on-accent'), tokenColor('--red'), 4.5, 'on-accent / brand action');
});

test('functional boundaries meet 3:1 on canvas, white, soft, and panel surfaces', () => {
  for (const surface of surfaces) contrast(tokenColor('--line-strong'), tokenColor(surface), 3, `functional border / ${surface}`);
  for (const selector of ['input', 'select', 'textarea', '.search-field', '.swap-btn', '.stepper-btn', '.seat-btn', "#booking-modal-body .payment-method"]) {
    equalColor(color(declaration('border-color', [selector])), tokenColor('--line-strong'), `${selector} uses the functional boundary`);
  }
});

test('focus rings remain source-declared and contrast at least 3:1 on stable content surfaces', () => {
  for (const selector of ['button:focus-visible', 'a:focus-visible', 'input:focus-visible', 'select:focus-visible', 'textarea:focus-visible', 'summary:focus-visible', '[tabindex]:focus-visible']) {
    assert.match(resolve(declaration('outline', [selector])), /^3px solid /, `${selector} retains a visible ring`);
    assert.equal(declaration('outline-offset', [selector]), '4px');
    equalColor(color(declaration('outline-color', [selector])), tokenColor('--focus'), `${selector} uses the content focus color`);
  }
  for (const surface of surfaces) contrast(tokenColor('--focus'), tokenColor(surface), 3, `focus / ${surface}`);
  for (const area of ['.site-header', '.scene-sidebar']) {
    const selector = `body[data-workspace='discovery'] ${area} button:focus-visible`;
    const selectors = ['button:focus-visible', selector];
    equalColor(color(declaration('outline-color', selectors)), nativeColor('VariableID:32'), `${area} declares a separate on-image focus color`);
    assert.equal(declaration('outline-offset', selectors), '4px');
    // Offset rings sit beyond the control; source token pairs cannot establish
    // contrast against those image pixels. That remains visual/runtime scope.
  }
});

test('normal and fine-pointer hover actions retain readable measured colors', () => {
  for (const selector of ['.primary', '.search-submit']) {
    for (const hover of [false, true]) {
      const selectors = ['button', selector, ...(hover ? [`${selector}:hover`] : [])];
      const scenario = { hover };
      const background = color(declaration('background-color', selectors, scenario));
      const foreground = color(declaration('color', selectors, scenario));
      equalColor(background, tokenColor(hover ? '--red-deep' : '--red'), `${selector} ${hover ? 'hover' : 'normal'} action`);
      equalColor(foreground, tokenColor('--on-accent'), 'action label');
      contrast(foreground, background, 4.5, `${selector} ${hover ? 'hover' : 'normal'}`);
    }
  }
  const flight = ['button', '.flight-actions button', '.flight-actions button:last-child'];
  contrast(color(declaration('color', flight)), color(declaration('background-color', flight)), 4.5, 'flight selection action');
  const selectedControls = [".sub-tab[aria-checked='true']", ".sort-pill[aria-pressed='true']", ".seat-btn[aria-pressed='true']", ".mobile-nav-item.is-active"];
  for (const selector of selectedControls) contrast(color(declaration('color', [selector], { width: 390 })), color(declaration('background-color', [selector], { width: 390 })), 4.5, selector);
});

test('navigation source colors match native glass and meet analytical contrast bounds at image/sheen endpoints', () => {
  const base = ['button', '.glass-clear', '.nav-tab'];
  const background = color(declaration('background-color', base, { glass: true }));
  equalColor(background, nativeColor('VariableID:38'), 'enhanced navigation uses the native dark-green glass role');
  equalColor(color(declaration('color', base, { glass: true }, 'var(--ink)')), nativeColor('VariableID:32'), 'enhanced navigation uses on-image text');
  for (const glass of [false, true]) {
    for (const current of [false, true]) {
      const selectors = [...base, ...(current ? [".nav-tab[aria-current='page']"] : [])];
      const foreground = color(declaration('color', selectors, { glass }, 'var(--ink)'));
      for (const endpoint of glassBackdrops) {
        // Each nav control owns its backdrop paint; a selected background replaces
        // that paint rather than being assumed to overlay a second glass layer.
        for (const background of sourceBackgroundBounds(selectors, { glass }, endpoint)) {
          contrast(foreground, background, 4.5, `navigation glass=${glass} current=${current} over ${endpoint}, including sheen`);
        }
      }
    }
  }
});

test('task navigation remains scenic while compact navigation uses one readable warm-frost plane', () => {
  const legacy = "body:not([data-workspace='discovery'])";
  const task = "body:is([data-workspace='results'],[data-workspace='task'])";
  for (const glass of [false, true]) {
    for (const current of [false, true]) {
      const selectors = ['button', '.glass-clear', '.nav-tab', `${legacy} .site-header .glass-clear`,
        `${task} .site-header .glass-clear`, ...(current ? [".nav-tab[aria-current='page']",
          `${legacy} .nav-tab[aria-current='page']`, `${task} .site-header .nav-tab[aria-current='page']`] : [])];
      const foreground = color(declaration('color', selectors, { glass }, 'var(--ink)'));
      equalColor(color(declaration('background-color', selectors, { glass })),
        tokenColor(current ? '--ink' : glass ? '--navigation-glass' : '--scene'), 'task navigation material');
      for (const endpoint of glassBackdrops) {
        for (const background of sourceBackgroundBounds(selectors, { glass }, endpoint)) contrast(foreground, background, 4.5, `task navigation glass=${glass} current=${current} / ${endpoint}`);
      }
    }
    const scenario = { glass, width: 390 };
    const parent = ['.glass-regular', '.mobile-bottom-nav'];
    for (const endpoint of glassBackdrops) {
      for (const background of sourceBackgroundBounds(parent, scenario, endpoint)) {
        contrast(color(declaration('color', parent, scenario)), background, 4.5, `compact navigation glass=${glass} / ${endpoint}`);
        for (const active of [false, true]) {
          const item = ['button', '.mobile-nav-item', '.mobile-bottom-nav .mobile-nav-item',
            ...(active ? ['.mobile-nav-item.is-active', ".mobile-bottom-nav .mobile-nav-item:is(.is-active, [aria-current='page'])"] : [])];
          contrast(color(declaration('color', item, scenario)), composite(color(declaration('background-color', item, scenario)), background), 4.5, `compact navigation active=${active}`);
        }
      }
    }
  }
});

const workspaceSelector = "body:is([data-workspace='results'],[data-workspace='task'])";
const modalSelector = ':is(#auth-modal, #gallery-modal, #explore-modal, #help-modal, #detail-modal, #booking-modal, #eticket-modal, #reschedule-modal)';
const outerSurfaces = [
  { label: 'desktop passenger popover', selectors: ['.glass-regular', '.passenger-panel', '.search-shell .passenger-panel', '#pax-popover'],
    solid: ["[data-solid-surfaces='true'] .glass-regular", ":where([data-solid-surfaces='true']) #pax-popover"] },
  { label: 'compact passenger sheet', selectors: ['.glass-regular', '.modal-sheet', '#pax-sheet-modal .passenger-panel', '#pax-popover'],
    solid: ["[data-solid-surfaces='true'] .glass-regular", ":where([data-solid-surfaces='true']) #pax-popover", ":where([data-solid-surfaces='true']) #pax-sheet-modal .passenger-panel"] },
  { label: 'discovery search', selectors: ['.search-shell', "body[data-workspace='discovery'] .search-shell"],
    solid: ["[data-solid-surfaces='true'] .search-shell"] },
  { label: 'mobile destination dock', selectors: ['.glass-regular', '.mobile-bottom-nav'],
    solid: ["[data-solid-surfaces='true'] .glass-regular", "[data-solid-surfaces='true'] .mobile-bottom-nav"] },
  { label: 'results/task workspace', selectors: ['#main-content', `${workspaceSelector} #main-content`],
    solid: [`:where([data-solid-surfaces='true']) ${workspaceSelector} #main-content`] },
  { label: 'profile popover', selectors: ['.modal-sheet', '#profile-modal .profile-sheet'],
    solid: ["[data-solid-surfaces='true'] #profile-modal .profile-sheet"] },
  { label: 'auth/gallery/support/transaction sheets', selectors: ['.modal-sheet', `${modalSelector} > .modal-sheet`],
    solid: [`:where([data-solid-surfaces='true']) ${modalSelector} > .modal-sheet`] }
];
function noBackdrop(selectors, scenario, label, tree = css) {
  for (const property of ['backdrop-filter', '-webkit-backdrop-filter']) {
    const value = resolve(declaration(property, selectors, scenario, 'none', tree)).toLowerCase();
    assert.equal(value, 'none', `${label}: ${property} stays off on ${selectors.join(', ')}`);
  }
}
function assertOuterMaterial(surface, scenario, opaque = false, tree = css) {
  const selectors = [...surface.selectors, ...(scenario.solidSurfaces ? surface.solid : [])];
  const label = `${surface.label} / ${JSON.stringify(scenario)}`;
  const background = color(declaration('background-color', selectors, scenario, undefined, tree));
  if (opaque) {
    equalColor(background, tokenColor('--canvas'), `${label}: opaque canvas replaces the exterior material`);
    noBackdrop(selectors, scenario, label, tree);
  } else if (!scenario.glass) {
    // Unsupported-filter baseline: opaque dark-green glass, never a light card.
    equalColor(background, tokenColor('--glass-solid'), `${label}: unsupported baseline stays solid dark green`);
    assert.equal(background[3], 1, `${label}: baseline is fully opaque`);
    noBackdrop(selectors, scenario, label, tree);
  } else {
    equalColor(background, tokenColor('--glass-panel'), `${label}: outer plane uses the dark-green glass token`);
    assert.equal(background[3], 51 / 255, `${label}: 33 alpha is exactly 51/255 (80% transparent), not compounded with a separate opacity`);
    assert.deepEqual(background.slice(0, 3), [0x0D / 255, 0x30 / 255, 0x24 / 255], `${label}: deep green glass, not a warm light frost`);
    for (const property of ['backdrop-filter', '-webkit-backdrop-filter']) {
      assert.match(resolve(declaration(property, selectors, scenario, undefined, tree)), /^blur\(28px\) saturate\(1\.(?:15|25|3|35)\)$/, `${label}: one progressive outer blur`);
    }
  }
  const foreground = opaque ? '--ink' : '--on-accent';
  assert.equal(resolve(declaration('color', selectors, scenario, undefined, tree)), resolve(tokens.get(foreground)), `${label}: content foreground is ${foreground}`);
  if (opaque) {
    assert.equal(declaration('background-image', selectors, scenario, 'none', tree), 'none', `${label}: solid mode has no transmission image`);
  } else {
    assert.equal(resolve(declaration('background-image', selectors, scenario, 'none', tree)), resolve(tokens.get('--glass-green-gradient')), `${label}: the shared green gradient is the only transmission image`);
  }
  for (const endpoint of opaque ? ['#000000', '#FFFFFF'] : glassBackdrops) {
    const texts = opaque ? ['--ink', '--muted'] : ['--on-accent'];
    for (const text of texts) contrast(tokenColor(text), composite(background, color(endpoint)), 4.5, `${label} ${text} / ${endpoint} analytical sRGB bound`);
  }
}

test('semi-glass shells target the real selected HTML source rather than a surrogate view', () => {
  for (const id of ['app-background', 'main-content', 'view-search', 'flight-results', 'compare-drawer',
    'auth-modal', 'gallery-modal', 'explore-modal', 'help-modal', 'detail-modal', 'booking-modal',
    'eticket-modal', 'reschedule-modal', 'profile-modal', 'profile-title', 'pax-popover']) {
    assert.equal((htmlSource.match(new RegExp(`\\bid=["']${id}["']`, 'g')) ?? []).length, 1, `one real #${id} in ${selected.html.pathname}`);
  }
  for (const className of ['search-shell', 'mobile-bottom-nav', 'profile-sheet']) {
    assert.ok([...htmlSource.matchAll(/\bclass\s*=\s*(["'])(.*?)\1/g)]
      .some(([, , value]) => value.split(/\s+/).includes(className)), `real .${className} in selected HTML`);
  }
});

test('semi-glass outer shells keep opaque unsupported baselines and measured dark-green enhanced alpha', () => {
  for (const surface of outerSurfaces) {
    assertOuterMaterial(surface, { glass: false });
    assertOuterMaterial(surface, { glass: true });
  }
  assert.equal(tokenColor('--glass-panel-strong')[3], 89 / 255, 'strong heading glass is measured from 59 alpha');
  assert.equal(tokenColor('--glass-outline')[3], 204 / 255, 'the 1px outer rim has a distinct 80% native outline token');
  assert.equal(tokenColor('--glass-highlight')[3], 232 / 255, 'the specular inner highlight is measured from E8 alpha');
});

test('solid, reduced-transparency and increased-contrast source modes remove every exterior blur and alpha', () => {
  for (const surface of outerSurfaces) {
    for (const scenario of [
      { glass: true, solidSurfaces: true }, { glass: true, reducedTransparency: true },
      { glass: true, moreContrast: true }, { glass: true, reducedTransparency: true, moreContrast: true }
    ]) assertOuterMaterial(surface, scenario, true);
  }
  // Both permitted attribute positions for the floating task frame are checked.
  assertOuterMaterial({ ...outerSurfaces[4], solid: [`${workspaceSelector}:where([data-solid-surfaces='true']) #main-content`] },
    { glass: true, solidSurfaces: true }, true);
});

test('forced-colors source declarations use system paints and no exterior backdrop in normal and solid modes', () => {
  for (const solidSurfaces of [false, true]) {
    const scenario = { glass: true, forcedColors: true, solidSurfaces };
    for (const surface of outerSurfaces) {
      const selectors = [...surface.selectors, ...(solidSurfaces ? surface.solid : [])];
      assert.equal(declaration('background-color', selectors, scenario), 'Canvas', `${surface.label}: system background`);
      assert.equal(declaration('color', selectors, scenario), 'CanvasText', `${surface.label}: system foreground`);
      noBackdrop(selectors, scenario, surface.label);
      assert.equal(declaration('background-image', selectors, scenario, 'none'), 'none', `${surface.label}: system mode has no scenic/sheen image`);
    }
  }
});

const opaqueSurfaces = [
  // Search fields, passenger rows and cabin choices are liquid glass now
  // (70% transparent); the opaque reading surfaces below still carry ink.
  ['results filter panel', ['.filter-panel', "body[data-workspace='results'] #main-content .filter-panel"]],
  ['flight result row', ['.flight-result', "body[data-workspace='results'] #main-content .flight-result"]],
  ['comparison reading surface', ['.compare-drawer-panel', "body[data-workspace='results'] #main-content .compare-drawer-panel"]],
  ['saved booking row', ['.booking-card', "body[data-workspace='task'] #main-content .booking-card"]],
  ['booking section', ['.booking-section']], ['booking summary', ['.booking-summary']],
  ['booking review', ['.booking-review']], ['booking progress', ['.booking-progress', '#booking-modal .booking-progress']],
  ['detail transaction content', ['#detail-modal-body']], ['booking transaction content', ['#booking-modal-body']],
  ['reschedule transaction content', ['#reschedule-modal-body']], ['e-ticket reading surface', ['#printable-ticket']],
  ['profile account name', ['#profile-modal .profile-identity-heading']],
  ['profile personal details', ['#profile-modal .profile-details']]
];
function assertOpaqueSurface(label, selectors, tree = css) {
  const scenario = { glass: true };
  const background = color(declaration('background-color', selectors, scenario, undefined, tree));
  assert.equal(background[3], 1, `${label}: only the containing exterior may transmit photography`);
  for (const text of ['--ink', '--muted']) contrast(tokenColor(text), background, 4.5, `${label} ${text}`);
  noBackdrop(selectors, scenario, label, tree);
}

test('fields, personal values and transaction records stay opaque inside one functional outer material', () => {
  for (const [label, selectors] of opaqueSurfaces) assertOpaqueSurface(label, selectors);
  for (const selector of ["body[data-workspace='results'] #main-content .hero-shell", "body[data-workspace='results'] #main-content .search-shell"]) {
    const selectors = [selector];
    assert.equal(color(declaration('background-color', selectors, { glass: true }))[3], 0, `${selector}: reused editor wrapper does not add another material`);
    noBackdrop(selectors, { glass: true }, 'flattened inner wrapper');
  }
  noBackdrop([`${modalSelector} > .modal-sheet *`], { glass: true }, 'all general sheet descendants');
});

test('transaction panels and labels remain opaque, separate from navigation glass', () => {
  const scenario = { glass: true };
  for (const [selector, role] of [['.booking-section', '--panel'], ['.booking-review', '--panel'], ['.booking-summary', '--tint'], ['.booking-progress', '--canvas']]) {
    const background = color(declaration('background-color', [selector], scenario));
    assert.equal(background[3], 1, `${selector} must not become image-dependent glass`);
    equalColor(background, tokenColor(role), `${selector} uses ${role}`);
    for (const text of ['--ink', '--muted']) contrast(tokenColor(text), background, 4.5, `${selector} ${text}`);
  }
  equalColor(color(declaration('color', ['.search-dock'])), tokenColor('--ink'), 'search content uses ink');
  equalColor(color(declaration('color', ['.modal-sheet'])), tokenColor('--ink'), 'transaction sheet uses ink');
  for (const selector of ['.search-field label', '#booking-modal-body label', '.booking-review dt']) {
    equalColor(color(declaration('color', [selector])), tokenColor('--muted'), `${selector} uses muted normal text`);
  }
  for (const current of [false, true]) {
    const selectors = ['#booking-modal-body .payment-method', ...(current ? ["#booking-modal-body .payment-method[aria-pressed='true']"] : [])];
    const background = color(declaration('background-color', selectors, scenario));
    assert.equal(background[3], 1, 'payment selection stays opaque');
    contrast(tokenColor('--ink'), background, 4.5, `payment method current=${current}`);
    contrast(color(declaration('border-color', selectors, scenario)), background, 3, `payment boundary current=${current}`);
  }
});


test('every functional menu exterior declares a complete inset liquid rim without resizing its boundary', () => {
  for (const surface of outerSurfaces) {
    const shadow = declaration('box-shadow', surface.selectors, { glass: true });
    assert.match(shadow, /inset 0 0 0 1px var\(--glass-outline\)/, `${surface.label}: complete 1px liquid-glass outline`);
    assert.match(shadow, /inset 0 1px 0 var\(--glass-highlight\)/, `${surface.label}: restrained tokenized top-light reflection`);
    assert.match(shadow, /inset 0 -1px 0 #13221C2E/i, `${surface.label}: restrained lower light absorption`);
  }
  const desktop = ["#pax-popover[data-pax-floating='true']"];
  assert.equal(declaration('position', desktop), 'fixed');
  assert.equal(declaration('overflow-y', desktop), 'auto');
  assert.match(declaration('max-height', desktop), /100dvh/);
  noBackdrop(['#pax-sheet-modal'], { glass: true }, 'passenger dimmer is not a second blur');
  noBackdrop(['#pax-popover *'], { glass: true }, 'passenger descendants never blur');
});
