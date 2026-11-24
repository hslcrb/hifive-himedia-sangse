# Self-hosted project typefaces

These assets are served locally; the website does not request Google Fonts or a third-party CDN at runtime.

- **Instrument Serif**: regular and italic, Latin and Latin Extended subsets, served by Google Fonts from the Instrument Serif project.
- **Noto Serif KR**: Medium (500), Google Fonts text subsets covering the Korean and other characters in the Figma catalog plus all Korean characters in the current HTML edition and site navigation. The declarations in `../css/fonts.css` use matching Unicode ranges. If new editorial Korean headings introduce characters outside this set, regenerate/add the relevant subset; the body font has full Korean coverage.
- **Pretendard Variable**: the original, unmodified WOFF2 distributed by the upstream project. It retains its variable weight range (45–930), including 400, 500, and 600.

Sources:

- https://github.com/google/fonts/tree/main/ofl/instrumentserif
- https://github.com/google/fonts/tree/main/ofl/notoserifkr
- https://github.com/orioncactus/pretendard/tree/main/packages/pretendard/dist/web/variable

The original SIL Open Font License notices are retained in the three `*-OFL.txt` files. File sizes, SHA-256 hashes, sources, and Noto subset codepoints are recorded in `sources.json`.
