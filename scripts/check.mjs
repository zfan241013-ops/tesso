#!/usr/bin/env node
// TESSO repository validation.
// Uses only Node.js built-in modules; works on Windows and Linux with Node 18+.

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

let passed = 0;
let failed = 0;

function rel(absolutePath) {
  return path.relative(root, absolutePath).split(path.sep).join('/') || '.';
}

function abs(relativePath) {
  return path.resolve(root, relativePath);
}

function fail(message) {
  throw new Error(message);
}

function section(title) {
  console.log(`\n== ${title} ==`);
}

function check(name, fn) {
  try {
    const detail = fn();
    passed += 1;
    console.log(`PASS  ${name}${detail ? ` (${detail})` : ''}`);
  } catch (error) {
    failed += 1;
    const message = error instanceof Error ? error.message : String(error);
    console.log(`FAIL  ${name}`);
    for (const line of message.split(/\r?\n/)) console.log(`      ${line}`);
  }
}

function readText(file, label = rel(file)) {
  try {
    return fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  } catch (error) {
    fail(`cannot read ${label}: ${error.code || error.message}`);
  }
}

function requireFile(file, label = rel(file)) {
  let stats;
  try {
    stats = fs.statSync(file);
  } catch (error) {
    fail(`${label}: file not found (${error.code || error.message})`);
  }
  if (!stats.isFile()) fail(`${label}: not a regular file`);
  return stats;
}

// ---------------------------------------------------------------------------
// JavaScript syntax
// ---------------------------------------------------------------------------

function checkSyntax(relativePath) {
  const source = abs(relativePath);
  requireFile(source, relativePath);
  let tempDir = null;
  let target = source;
  try {
    if (path.extname(source).toLowerCase() === '.js') {
      // The web files are ES modules. Older Node 20 releases still treat .js as
      // CommonJS for --check, so validate a temporary .mjs copy instead.
      tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tesso-check-'));
      target = path.join(tempDir, `${path.basename(source, '.js')}.mjs`);
      fs.copyFileSync(source, target);
    }
    const run = spawnSync(process.execPath, ['--check', target], {
      encoding: 'utf8',
      timeout: 60_000,
      windowsHide: true,
    });
    if (run.error) fail(`${relativePath}: unable to run node --check: ${run.error.message}`);
    if (run.status !== 0) {
      const output = `${run.stderr || ''}${run.stdout || ''}`
        .trim()
        .split(/\r?\n/)
        .map((line) => line.split(target).join(relativePath).split(tempDir || '\0').join(path.dirname(relativePath) || '.'))
        .join('\n');
      const reason = run.signal ? `terminated by ${run.signal}` : `exit code ${run.status}`;
      fail(`${relativePath}: syntax check failed (${reason})${output ? `\n${output}` : ''}`);
    }
    return tempDir ? 'ES module syntax, checked as .mjs' : '';
  } finally {
    if (tempDir) fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

section('JavaScript syntax (node --check)');
for (const file of ['web/app.js', 'web/i18n.js', 'web/serve.mjs', 'scripts/check.mjs']) {
  check(`Syntax: ${file}`, () => checkSyntax(file));
}

// ---------------------------------------------------------------------------
// JSON files
// ---------------------------------------------------------------------------

const jsonCache = new Map();

function loadJson(relativePath) {
  if (!jsonCache.has(relativePath)) {
    const text = readText(abs(relativePath), relativePath);
    try {
      jsonCache.set(relativePath, JSON.parse(text));
    } catch (error) {
      fail(`${relativePath}: invalid JSON: ${error.message}`);
    }
  }
  return jsonCache.get(relativePath);
}

section('JSON files');
for (const file of ['package.json', 'package-lock.json', 'capacitor.config.json', 'src-tauri/tauri.conf.json', 'web/version.json']) {
  check(`JSON parse: ${file}`, () => {
    loadJson(file);
    return '';
  });
}

// ---------------------------------------------------------------------------
// Configuration paths
// ---------------------------------------------------------------------------

function tokenize(command) {
  const tokens = [];
  const token = /"([^"]*)"|'([^']*)'|([^\s"']+)/g;
  let match;
  while ((match = token.exec(command))) tokens.push(match[1] ?? match[2] ?? match[3]);
  return tokens;
}

function serveEntry(command) {
  const tokens = tokenize(command);
  if (tokens.length === 0) return null;
  const executable = path.basename(tokens[0].replace(/\\/g, '/'));
  const candidates = tokens
    .slice(/^node(?:js)?(?:\.exe)?$/i.test(executable) ? 1 : 0)
    .filter((value) => !value.startsWith('-'));
  return candidates.find((value) => /\.(?:[cm]?js)$/i.test(value)) || candidates[0] || null;
}

section('Configuration paths');

check('package.json scripts.serve entry exists', () => {
  const pkg = loadJson('package.json');
  const command = pkg?.scripts?.serve;
  if (typeof command !== 'string' || !command.trim()) fail('scripts.serve is missing or empty');
  const entry = serveEntry(command);
  if (!entry) fail(`no entry file found in scripts.serve: ${JSON.stringify(command)}`);
  const entryPath = abs(entry);
  requireFile(entryPath, `scripts.serve entry ${rel(entryPath)}`);
  return `${entry} (from "${command}")`;
});

check('capacitor.config.json webDir contains index.html', () => {
  const config = loadJson('capacitor.config.json');
  const webDir = config?.webDir;
  if (typeof webDir !== 'string' || !webDir.trim()) fail('webDir is missing or empty');
  const indexFile = path.resolve(root, webDir, 'index.html');
  requireFile(indexFile, `webDir index ${rel(indexFile)} (webDir "${webDir}")`);
  return rel(indexFile);
});

check('src-tauri/tauri.conf.json build.frontendDist contains index.html', () => {
  const config = loadJson('src-tauri/tauri.conf.json');
  const dist = config?.build?.frontendDist;
  if (typeof dist !== 'string' || !dist.trim()) fail('build.frontendDist is missing or empty');
  const indexFile = path.resolve(root, 'src-tauri', dist, 'index.html');
  requireFile(indexFile, `frontendDist index ${rel(indexFile)} (frontendDist "${dist}")`);
  return rel(indexFile);
});

check('src-tauri/tauri.conf.json bundle.icon files exist', () => {
  const config = loadJson('src-tauri/tauri.conf.json');
  const icons = config?.bundle?.icon;
  if (!Array.isArray(icons) || icons.length === 0) fail('bundle.icon must be a non-empty array');
  const missing = [];
  for (const icon of icons) {
    if (typeof icon !== 'string' || !icon.trim()) {
      missing.push(`${JSON.stringify(icon)} (invalid path)`);
      continue;
    }
    const iconPath = path.resolve(root, 'src-tauri', icon);
    let exists = false;
    try {
      exists = fs.statSync(iconPath).isFile();
    } catch {
      // Reported below.
    }
    if (!exists) missing.push(`${icon} -> ${rel(iconPath)}`);
  }
  if (missing.length) fail(`missing bundle icon file(s):\n${missing.join('\n')}`);
  return `${icons.length} icon(s): ${icons.join(', ')}`;
});

// ---------------------------------------------------------------------------
// README local images
// ---------------------------------------------------------------------------

function stripFencedCode(markdown) {
  const kept = [];
  let fence = null;
  for (const line of markdown.split(/\r?\n/)) {
    const marker = /^[ \t]*(`{3,}|~{3,})/.exec(line);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length) fence = null;
      continue;
    }
    if (marker) {
      fence = marker[1];
      continue;
    }
    kept.push(line);
  }
  return kept.join('\n');
}

function imageSources(markdown) {
  const sources = [];
  let match;
  const htmlImage = /<img\b[^>]*>/gi;
  while ((match = htmlImage.exec(markdown))) {
    const src = /\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i.exec(match[0]);
    if (src) sources.push((src[1] ?? src[2] ?? src[3]).trim());
  }
  const markdownImage = /!\[[^\]]*\]\(\s*(<[^>\n]+>|[^)\s]+)(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/g;
  while ((match = markdownImage.exec(markdown))) {
    let target = match[1].trim();
    if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1);
    sources.push(target);
  }
  return sources;
}

section('README images');

check('README local image sources exist', () => {
  const readme = readText(abs('README.md'), 'README.md').replace(/<!--[\s\S]*?-->/g, '');
  const sources = imageSources(stripFencedCode(readme));
  const missing = [];
  let localCount = 0;
  let remoteCount = 0;
  for (const original of sources) {
    const src = original.trim();
    if (/^(?:https?:)?\/\//i.test(src)) {
      remoteCount += 1;
      continue;
    }
    if (/^data:/i.test(src)) continue;
    localCount += 1;
    const withoutQuery = src.split('#')[0].split('?')[0];
    let decoded = withoutQuery;
    try {
      decoded = decodeURIComponent(withoutQuery);
    } catch {
      // Keep the raw path; the missing-file report below will show it.
    }
    const imagePath = path.resolve(root, decoded.replace(/^\/+/, ''));
    let exists = false;
    try {
      exists = fs.statSync(imagePath).isFile();
    } catch {
      // Reported below.
    }
    if (!exists) missing.push(`"${original}" -> ${rel(imagePath)}`);
  }
  if (missing.length) fail(`missing local image file(s):\n${missing.join('\n')}`);
  return `${localCount} local reference(s) resolved${remoteCount ? `; ${remoteCount} remote skipped` : ''}`;
});

// ---------------------------------------------------------------------------
// Brand favicon
// ---------------------------------------------------------------------------

function paintValues(svg, record) {
  let match;
  const attribute = /\b(fill|stroke)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
  while ((match = attribute.exec(svg))) record(match[1], match[2] ?? match[3], 'attribute');
  const styleAttribute = /\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
  while ((match = styleAttribute.exec(svg))) {
    for (const declaration of (match[1] ?? match[2]).split(';')) {
      const property = /^\s*(fill|stroke)\s*:\s*(.+?)\s*$/i.exec(declaration);
      if (property) record(property[1], property[2], 'style attribute');
    }
  }
  const styleBlock = /<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi;
  while ((match = styleBlock.exec(svg))) {
    const css = match[1].replace(/\/\*[\s\S]*?\*\//g, '');
    const property = /(?:^|[;{\s])(fill|stroke)\s*:\s*([^;{}]+)/gi;
    let declaration;
    while ((declaration = property.exec(css))) record(declaration[1], declaration[2], '<style>');
  }
}

section('Brand favicon');

check('web/favicon.svg exists and has no gradients or <text>', () => {
  const svg = readText(abs('web/favicon.svg'), 'web/favicon.svg').replace(/<!--[\s\S]*?-->/g, '');
  const problems = [];
  if (/<\s*(?:[A-Za-z_][\w.-]*:)?(?:[A-Za-z_][\w.-]*)?gradient\b/i.test(svg)) problems.push('found a gradient element');
  if (/<\s*(?:[A-Za-z_][\w.-]*:)?text\b/i.test(svg)) problems.push('found a <text> element');
  if (problems.length) fail(problems.join('; '));
  return '';
});

check('web/favicon.svg fill/stroke colors are only #000000 and #FFFFFF', () => {
  const svg = readText(abs('web/favicon.svg'), 'web/favicon.svg').replace(/<!--[\s\S]*?-->/g, '');
  const counts = new Map();
  const invalid = [];
  paintValues(svg, (property, raw, where) => {
    const value = raw.trim();
    const normalized = value.toUpperCase();
    counts.set(normalized, (counts.get(normalized) || 0) + 1);
    if (normalized !== '#000000' && normalized !== '#FFFFFF') invalid.push(`${where}: ${property}="${value}"`);
  });
  if (invalid.length) fail(`disallowed paint value(s):\n${invalid.join('\n')}`);
  const summary = [...counts].map(([color, count]) => `${color} x${count}`).join(', ');
  return summary || 'no fill/stroke declarations';
});

// ---------------------------------------------------------------------------
// Android launcher PNGs
// ---------------------------------------------------------------------------

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function readPngSize(file, label) {
  let buffer;
  try {
    buffer = fs.readFileSync(file);
  } catch (error) {
    fail(`cannot read ${label}: ${error.code || error.message}`);
  }
  if (buffer.length < 24 || !buffer.subarray(0, 8).equals(PNG_SIGNATURE)) fail(`${label}: not a PNG file (bad signature)`);
  if (buffer.toString('latin1', 12, 16) !== 'IHDR') fail(`${label}: PNG does not start with an IHDR chunk`);
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

section('Android launcher PNGs');

const DENSITIES = ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi'];
const LAUNCHER_SIZES = [48, 72, 96, 144, 192];
const FOREGROUND_SIZES = [108, 162, 216, 324, 432];

DENSITIES.forEach((density, index) => {
  check(`Android mipmap-${density}: launcher ${LAUNCHER_SIZES[index]}px, foreground ${FOREGROUND_SIZES[index]}px`, () => {
    const directory = `android/app/src/main/res/mipmap-${density}`;
    const expected = [
      ['ic_launcher.png', LAUNCHER_SIZES[index]],
      ['ic_launcher_round.png', LAUNCHER_SIZES[index]],
      ['ic_launcher_foreground.png', FOREGROUND_SIZES[index]],
    ];
    const problems = [];
    for (const [name, size] of expected) {
      const label = `${directory}/${name}`;
      try {
        const { width, height } = readPngSize(abs(label), label);
        if (width !== size || height !== size) problems.push(`${label}: expected ${size}x${size}, found ${width}x${height}`);
      } catch (error) {
        problems.push(error.message);
      }
    }
    if (problems.length) fail(problems.join('\n'));
    return '3 PNGs match';
  });
});

// ---------------------------------------------------------------------------
// Windows ICO
// ---------------------------------------------------------------------------

section('Windows icon');

check('src-tauri/icons/icon.ico contains 16, 24, 32, 48, 64, 128 and 256px entries', () => {
  const label = 'src-tauri/icons/icon.ico';
  let buffer;
  try {
    buffer = fs.readFileSync(abs(label));
  } catch (error) {
    fail(`cannot read ${label}: ${error.code || error.message}`);
  }
  if (buffer.length < 6) fail(`${label}: truncated ICO header`);
  const reserved = buffer.readUInt16LE(0);
  const type = buffer.readUInt16LE(2);
  const count = buffer.readUInt16LE(4);
  if (reserved !== 0 || type !== 1) fail(`${label}: not an ICO file (reserved=${reserved}, type=${type})`);
  if (count === 0) fail(`${label}: ICO directory is empty`);
  if (buffer.length < 6 + count * 16) fail(`${label}: truncated ICO directory (${count} entries declared)`);

  const sizes = [];
  const problems = [];
  for (let index = 0; index < count; index += 1) {
    const offset = 6 + index * 16;
    const width = buffer[offset] || 256;
    const height = buffer[offset + 1] || 256;
    const bytes = buffer.readUInt32LE(offset + 8);
    const imageOffset = buffer.readUInt32LE(offset + 12);
    sizes.push(width);
    if (width !== height) problems.push(`entry ${index}: non-square ${width}x${height}`);
    if (bytes === 0 || imageOffset + bytes > buffer.length) problems.push(`entry ${index} (${width}px): image data is outside the file`);
  }
  const missing = [16, 24, 32, 48, 64, 128, 256].filter((size) => !sizes.includes(size));
  if (missing.length) problems.push(`missing size(s): ${missing.join(', ')}`);
  if (problems.length) fail(problems.join('\n'));
  return `${count} entries: ${sizes.join(', ')} px`;
});

// ---------------------------------------------------------------------------
// Android XML resource references
// ---------------------------------------------------------------------------

const ANDROID_RES = 'android/app/src/main/res';
const ANDROID_MANIFEST = 'android/app/src/main/AndroidManifest.xml';

function listXmlFiles(directory) {
  const found = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...listXmlFiles(fullPath));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.xml')) found.push(fullPath);
  }
  return found;
}

function xmlAttribute(attributes, name) {
  const match = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]+)"|'([^']+)')`).exec(attributes);
  return match ? match[1] ?? match[2] : null;
}

function stripXmlComments(xml) {
  return xml.replace(/<!--[\s\S]*?-->/g, '');
}

function readAndroidResources() {
  const resDir = abs(ANDROID_RES);
  if (!fs.existsSync(resDir)) fail(`${ANDROID_RES}: directory not found`);
  const colors = new Set();
  const files = { color: new Set(), drawable: new Set(), mipmap: new Set() };

  const valuesDir = path.join(resDir, 'values');
  if (fs.existsSync(valuesDir)) {
    for (const entry of fs.readdirSync(valuesDir, { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.toLowerCase().endsWith('.xml')) continue;
      const xml = stripXmlComments(readText(path.join(valuesDir, entry.name), `${ANDROID_RES}/values/${entry.name}`));
      for (const match of xml.matchAll(/<color\b([^>]*)>/g)) {
        const name = xmlAttribute(match[1], 'name');
        if (name) colors.add(name);
      }
      for (const match of xml.matchAll(/<item\b([^>]*)>/g)) {
        if (xmlAttribute(match[1], 'type') === 'color') {
          const name = xmlAttribute(match[1], 'name');
          if (name) colors.add(name);
        }
      }
    }
  }

  for (const entry of fs.readdirSync(resDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const type = entry.name.split('-')[0];
    if (!Object.prototype.hasOwnProperty.call(files, type)) continue;
    const directory = path.join(resDir, entry.name);
    for (const file of fs.readdirSync(directory, { withFileTypes: true })) {
      if (!file.isFile()) continue;
      // Nine-patch files (foo.9.png) are referenced as @drawable/foo.
      const name = file.name.endsWith('.9.png') ? file.name.slice(0, -6) : file.name.replace(/\.[^.]+$/, '');
      files[type].add(name);
    }
  }
  return { colors, files };
}

section('Android XML resources');

check('Android @color/@drawable/@mipmap references resolve', () => {
  const resDir = abs(ANDROID_RES);
  const resources = readAndroidResources();
  const xmlFiles = listXmlFiles(resDir);
  const manifest = abs(ANDROID_MANIFEST);
  requireFile(manifest, ANDROID_MANIFEST);
  xmlFiles.push(manifest);

  const unresolved = [];
  let references = 0;
  for (const file of xmlFiles) {
    const label = rel(file);
    const xml = stripXmlComments(readText(file, label)).replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '');
    const seen = new Set();
    for (const match of xml.matchAll(/@(color|drawable|mipmap)\/([A-Za-z0-9_.]+)/g)) {
      const type = match[1];
      const name = match[2];
      const key = `${type}/${name}`;
      if (seen.has(key)) continue;
      seen.add(key);
      references += 1;
      const found = type === 'color'
        ? resources.colors.has(name) || resources.files.color.has(name)
        : resources.files[type].has(name);
      if (!found) unresolved.push(`${label}: @${key}`);
    }
  }
  if (unresolved.length) fail(`unresolved resource reference(s):\n${unresolved.join('\n')}`);
  return `${references} reference(s); ${resources.colors.size} color name(s) in values/*.xml`;
});

console.log(`\nResult: ${passed} passed, ${failed} failed.`);
if (failed > 0) {
  console.log('Repository checks FAILED.');
  process.exitCode = 1;
} else {
  console.log('All TESSO repository checks passed.');
}
