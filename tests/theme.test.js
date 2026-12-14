import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cardFacePath, normalizeCardTheme } from '../js/art.js';
import { makeDeck } from '../js/cards.js';
import { DEFAULT_SETTINGS } from '../js/rules.js';

test('Default ships a readable WebP face for every Sheepshead card', () => {
  assert.equal(DEFAULT_SETTINGS.theme, 'default');
  for (const card of makeDeck(5)) {
    const path = cardFacePath('default', card);
    const bytes = readFileSync(new URL('../' + path, import.meta.url));
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  }
});

test('old Simple and unknown preferences use the Default deck', () => {
  for (const theme of ['simple', 'unknown', null, 'constructor']) {
    assert.equal(normalizeCardTheme(theme), 'default');
    assert.equal(cardFacePath(theme, 'QC'), cardFacePath('default', 'QC'));
  }
});

test('Default is the only option in the Theme menu', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.deepEqual([...html.matchAll(/data-card-theme="([^"]+)"/g)].map((match) => match[1]), ['default']);
});
