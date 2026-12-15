// The built-in blue back stays in use unless a replacement is configured.
export const CARD_ART = {
  enabled: false,
  folder: 'art/cards/',
  ext: '.png',
  back: 'back',
};

const FACE_FOLDERS = { default: 'art/default/', bavarian: 'art/bavarian/' };

export function normalizeCardTheme(theme) {
  return Object.hasOwn(FACE_FOLDERS, theme) ? theme : 'default';
}

export function cardFacePath(theme, id) {
  return `${FACE_FOLDERS[normalizeCardTheme(theme)]}${id}.webp`;
}
