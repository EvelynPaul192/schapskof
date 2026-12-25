# Card art

The Default theme uses the classic faces in [default/](default/README.md).
The Bavarian theme uses historic German-suited faces in [bavarian/](bavarian/README.md).

To add another skin, put its 32 faces in a separate folder, name them by rank
and suit (for example, `QC.webp`, `TD.webp`, and `7H.webp`), and keep the
same 5:7 proportions. Register its folder in `js/art.js` and add its option
to the Theme dialog in `index.html`.

Deco Tiger uses the supplied spades and tiger back; other suits use Default.
Default and Bavarian keep the blue back. If an image is missing, its rank and suit
are drawn as a fallback.
