import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CARD_ART, cardFacePath } from '../js/art.js';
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

test('Simple uses the original built-in faces unless custom art is enabled', () => {
  assert.equal(CARD_ART.enabled, false);
  assert.equal(cardFacePath('simple', 'QC'), null);
});
