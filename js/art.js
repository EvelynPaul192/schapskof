// Card artwork.
//
// The Default theme uses the classic cards in art/default/.
// To customize Simple, put one image per card in art/cards/ and set
// `enabled: true` below. Name each file after the card id: rank + suit, e.g.
//   QC.png  (queen of clubs)     TD.png (ten of diamonds)     7H.png (seven of hearts)
// Ranks: A T K Q J 9 8 7   Suits: C S H D   Card back: back.png
// Any card whose image is missing falls back to the built-in drawing.
export const CARD_ART = {
  enabled: false,
  folder: 'art/cards/',
  ext: '.png',
  back: 'back',
};

export function cardFacePath(theme, id) {
  if (theme === 'default') return `art/default/${id}.webp`;
  return CARD_ART.enabled ? `${CARD_ART.folder}${id}${CARD_ART.ext}` : null;
}
