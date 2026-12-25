import { longName, RANK_NAME, SUIT_NAME } from './cards.js';

// The built-in blue back stays in use unless a replacement is configured.
export const CARD_ART = {
  enabled: false,
  folder: 'art/cards/',
  ext: '.png',
  back: 'back',
};

const FACE_FOLDERS = { default: 'art/default/', bavarian: 'art/bavarian/', 'deco-tiger': 'art/deco-tiger/' };

export function normalizeCardTheme(theme) {
  return Object.hasOwn(FACE_FOLDERS, theme) ? theme : 'default';
}

export function cardFacePath(theme, id) {
  const selected = normalizeCardTheme(theme);
  // Until the remaining Deco Tiger artwork arrives, keep the original suits.
  const faceTheme = selected === 'deco-tiger' && id[1] !== 'S' ? 'default' : selected;
  return `${FACE_FOLDERS[faceTheme]}${id}.webp`;
}

export function cardBackPath(theme) {
  if (theme === 'deco-tiger') return 'art/deco-tiger/back.webp';
  return CARD_ART.enabled ? `${CARD_ART.folder}${CARD_ART.back}${CARD_ART.ext}` : null;
}

const BAVARIAN_SUITS = { C: 'acorns', S: 'leaves', H: 'hearts', D: 'bells' };
const BAVARIAN_RANKS = { A: 'Daus', K: 'König', Q: 'Ober', J: 'Unter' };

export function suitLabel(theme, suit) {
  if (suit === 'T') return 'trump';
  return (theme === 'bavarian' ? BAVARIAN_SUITS : SUIT_NAME)[suit];
}

export function cardLabel(theme, card) {
  if (theme !== 'bavarian') return longName(card);
  return `${BAVARIAN_RANKS[card[0]] ?? RANK_NAME[card[0]]} of ${suitLabel(theme, card[1])}`;
}
