'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const FILES = ['README.md', 'README.es.md'];
const ENTRY = /^- \[[^\]]+\]\(https?:\/\/[^)\s]+\) - .+\.$/;
const MAX_ENTRIES = 40;
// Sections that hold entries. Other headings (contents, contributing, license) are skipped.
const NON_ENTRY = new Set(['contents', 'contenidos', 'contributing', 'contribuir', 'license', 'licencia']);

function parse(file) {
  const lines = fs.readFileSync(path.join(root, file), 'utf8').split('\n');
  const sections = [];
  let current = null;
  for (const line of lines) {
    const h = /^## (.+)$/.exec(line);
    if (h) {
      current = NON_ENTRY.has(h[1].trim().toLowerCase()) ? null : { name: h[1].trim(), lines: [] };
      if (current) sections.push(current);
      continue;
    }
    if (current && /^\s*[-*+] /.test(line)) current.lines.push(line);
  }
  return sections;
}

const data = Object.fromEntries(FILES.map((f) => [f, parse(f)]));
const urlsOf = (sections) => sections.flatMap((s) => s.lines.map((l) => /\]\(([^)]+)\)/.exec(l)[1]));
const nameOf = (l) => /^- \[([^\]]+)\]/.exec(l)[1];

for (const f of FILES) {
  test(f + ': has sections and respects the entry limit', () => {
    assert.ok(data[f].length >= 6, 'expected at least 6 sections');
    const n = urlsOf(data[f]).length;
    assert.ok(n > 0 && n <= MAX_ENTRIES, 'entries: ' + n);
  });

  test(f + ': every entry matches "- [Name](https://...) - Description."', () => {
    for (const s of data[f]) {
      for (const l of s.lines) assert.match(l, ENTRY, 'bad entry in ' + s.name + ': ' + l);
    }
  });

  test(f + ': no duplicate links', () => {
    const urls = urlsOf(data[f]);
    const dup = urls.filter((u, i) => urls.indexOf(u) !== i);
    assert.deepEqual(dup, []);
  });

  test(f + ': entries sorted alphabetically inside each section', () => {
    const key = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const cmp = (a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0);
    for (const s of data[f]) {
      const names = s.lines.map(nameOf);
      const sorted = [...names].sort(cmp);
      assert.deepEqual(names, sorted, 'unsorted section: ' + s.name);
    }
  });

  test(f + ': has awesome badge and contents', () => {
    const text = fs.readFileSync(path.join(root, f), 'utf8');
    assert.match(text, /\[!\[Awesome\]\(https:\/\/awesome\.re\/badge\.svg\)\]\(https:\/\/awesome\.re\)/);
    assert.match(text, f === 'README.md' ? /^## Contents$/m : /^## Contenidos$/m);
  });
}

test('both READMEs list the same URLs in the same sections', () => {
  const [a, b] = FILES.map((f) => data[f]);
  assert.equal(a.length, b.length, 'different number of sections');
  assert.deepEqual([...urlsOf(a)].sort(), [...urlsOf(b)].sort());
  a.forEach((s, i) => {
    assert.deepEqual([...urlsOf([s])].sort(), [...urlsOf([b[i]])].sort(), 'section ' + (i + 1) + ' differs');
  });
});

// GitHub settings that awesome-lint checks (awesome-github rule) once the repo is public.
// package.json holds them so `gh repo edit` can copy them at publish time.
test('package.json carries the GitHub description, topics and license', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.ok(pkg.description && pkg.description.length <= 350);
  assert.ok(pkg.keywords.includes('awesome') && pkg.keywords.includes('awesome-list'));
  assert.equal(pkg.license, 'CC0-1.0');
  assert.match(fs.readFileSync(path.join(root, 'LICENSE'), 'utf8'), /^CC0 1\.0 Universal/);
});

// Contents links must match GitHub's heading anchors (accents are kept, as in github-slugger).
const slug = (h) => h.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');
for (const f of FILES) {
  test(f + ': contents links point to existing headings', () => {
    const text = fs.readFileSync(path.join(root, f), 'utf8');
    const anchors = new Set([...text.matchAll(/^#{2,} (.+)$/gm)].map((m) => slug(m[1])));
    const links = [...text.matchAll(/^- \[[^\]]+\]\(#([^)]+)\)$/gm)].map((m) => m[1]);
    for (const a of links) assert.ok(anchors.has(a), f + ': broken anchor #' + a);
    for (const s of data[f]) assert.ok(links.includes(slug(s.name)), f + ': not in contents: ' + s.name);
  });
}
