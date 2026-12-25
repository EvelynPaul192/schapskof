import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cardFacePath, normalizeCardTheme, cardLabel, cardBackPath } from '../js/art.js';
import { makeDeck } from '../js/cards.js';
import { DEFAULT_SETTINGS } from '../js/rules.js';

for (const theme of ['default', 'bavarian', 'deco-tiger']) {
  test(`${theme} ships 32 distinct WebP faces`, () => {
    assert.equal(normalizeCardTheme(theme), theme);
    const seen = new Set();
    for (const card of makeDeck(5)) {
      const path = cardFacePath(theme, card);
      assert.equal(path, `art/${theme}/${card}.webp`);
      const bytes = readFileSync(new URL('../' + path, import.meta.url));
      assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
      seen.add(bytes.toString('base64'));
    }
    assert.equal(seen.size, 32);
  });
}

test('old Simple and unknown preferences use the Default deck', () => {
  for (const theme of ['simple', 'unknown', null, 'constructor']) {
    assert.equal(normalizeCardTheme(theme), 'default');
    assert.equal(cardFacePath(theme, 'QC'), cardFacePath('default', 'QC'));
  }
});

test('Default is the starting theme and Bavarian is optional', () => {
  assert.equal(DEFAULT_SETTINGS.theme, 'default');
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.deepEqual([...html.matchAll(/data-card-theme="([^"]+)"/g)].map((match) => match[1]), ['default', 'bavarian', 'deco-tiger']);
});

test('Bavarian names match the artwork without French-suit translations', () => {
  assert.equal(cardLabel('bavarian', 'QC'), 'Ober of acorns');
  assert.equal(cardLabel('bavarian', 'JS'), 'Unter of leaves');
  assert.equal(cardLabel('bavarian', 'AH'), 'Daus of hearts');
  assert.equal(cardLabel('bavarian', 'KD'), 'König of bells');
  assert.equal(cardLabel('default', 'QC'), 'queen of clubs');
  const pips = readFileSync(new URL('../art/bavarian/pips.svg', import.meta.url), 'utf8');
  assert.deepEqual([...pips.matchAll(/<symbol id="([CSHD])"/g)].map((m) => m[1]), ['C', 'S', 'H', 'D']);
});

test('Deco Tiger uses French names, its own back and an olive table', () => {
  assert.equal(normalizeCardTheme('deco-tiger'), 'deco-tiger');
  for (const card of makeDeck(5)) {
    const path = cardFacePath('deco-tiger', card);
    assert.equal(path, `art/deco-tiger/${card}.webp`);
    const bytes = readFileSync(new URL('../' + path, import.meta.url));
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    assert.equal(cardLabel('deco-tiger', card), cardLabel('default', card));
  }
  assert.equal(cardBackPath('deco-tiger'), 'art/deco-tiger/back.webp');
  assert.equal(cardBackPath('default'), null);
  assert.equal(cardBackPath('bavarian'), null);
  const css = readFileSync(new URL('../css/style.css', import.meta.url), 'utf8');
  assert.match(css, /body\[data-card-theme="deco-tiger"\] #table/);
  const ui = readFileSync(new URL('../js/ui.js', import.meta.url), 'utf8');
  assert.match(ui, /document\.body\.dataset\.cardTheme = settings\.theme/);
  const bytes = readFileSync(new URL('../' + cardBackPath('deco-tiger'), import.meta.url));
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
});
