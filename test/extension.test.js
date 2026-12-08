const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const readJson = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));

test('extension configuration files contain valid JSON', () => {
  assert.doesNotThrow(() => readJson('package.json'));
  assert.doesNotThrow(() => readJson('language-configuration.json'));
  assert.doesNotThrow(() => readJson('syntaxes/txt.tmLanguage.json'));
});

test('Markdown headings are matched before line comments', () => {
  const grammar = readJson('syntaxes/txt.tmLanguage.json');
  const headingIndex = grammar.patterns.findIndex((pattern) => pattern.name === 'markup.heading.txt');
  const commentIndex = grammar.patterns.findIndex((pattern) => pattern.name === 'comment.line.txt');
  const markdownHeading = new RegExp(grammar.patterns[headingIndex].match);

  assert.notEqual(headingIndex, -1);
  assert.notEqual(commentIndex, -1);
  assert.ok(headingIndex < commentIndex);
  assert.match('## Markdown subtitle', markdownHeading);
  assert.match('###### Deep heading', markdownHeading);
  assert.doesNotMatch('# A single hash is a comment', markdownHeading);
});

test('uppercase headings exclude key/value lines', () => {
  const grammar = readJson('syntaxes/txt.tmLanguage.json');
  const heading = grammar.patterns.find((pattern) =>
    pattern.name === 'markup.heading.txt' && pattern.comment.includes('ALL CAPS'),
  );
  const headingPattern = new RegExp(heading.match);

  assert.match('ALL CAPS TEXT EXAMPLE', headingPattern);
  assert.doesNotMatch('ENVIRONMENT=PRODUCTION', headingPattern);
  assert.doesNotMatch('MODE: PRODUCTION', headingPattern);
});

test('folding configuration supports section markers with any capitalization', () => {
  const configuration = readJson('language-configuration.json');
  const start = new RegExp(configuration.folding.markers.start);
  const end = new RegExp(configuration.folding.markers.end);

  for (const marker of ['Section General', 'sEcTiOn Mixed Case', 'REGION Database', 'Step Deploy']) {
    assert.match(marker, start);
  }
  assert.match('[folding-section]', start);
  assert.match('---', end);
  assert.doesNotMatch('----', end);
});

test('grammar folding markers support case-insensitive starts and exact ends', () => {
  const grammar = readJson('syntaxes/txt.tmLanguage.json');
  const start = grammar.patterns.find((pattern) => pattern.comment === 'Folding start markers');
  const end = grammar.patterns.find((pattern) => pattern.comment === 'Folding end marker');
  const toJavaScriptRegex = (source) => new RegExp(source.replace(/^\(\?i\)/, ''), source.startsWith('(?i)') ? 'i' : '');

  assert.match('sEcTiOn Mixed Case Marker', toJavaScriptRegex(start.match));
  assert.match('region Database', toJavaScriptRegex(start.match));
  assert.match('---', toJavaScriptRegex(end.match));
  assert.doesNotMatch('----', toJavaScriptRegex(end.match));
});
