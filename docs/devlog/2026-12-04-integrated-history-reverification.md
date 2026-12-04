# Recovery re-verification — 2026-12-04

Target: exact recovery PR #3 head 8281ac82db0ee3b579af148999eba3d4711131c0; original cutoff 4b328abd728b908f929ac222d278a63036595beb. This supplements rather than replaces the previous recovery log. Issue #2 is not closed.

## Environment and provenance

`git clone https://github.com/hslcrb/hifive-himedia-sangse.git /tmp/p01-recheck` failed exit 128: `fatal: unable to access 'https://github.com/hslcrb/hifive-himedia-sangse.git/': Could not resolve host: github.com`.

Source mirror at /tmp/p01-verify: Node v22.16.0, npm 10.9.2, TypeScript 5.8.3. The installed compiler was copied from the local Node installation into scratch node_modules/typescript; this is not a clean registry install. The build uses only the exact original :root block from public/css/detail.css, not the whole CSS; fonts and original product assets are absent from this mirror.

Actual git hash-object comparisons, all seven exact source blobs matched:
- package.json 585dc78c8cd96e2627c226403067581b47d03df7
- docs/history-site/build.mjs 5f1daf216503f15b133440f0f0085c27672cb04f
- docs/history-site/history.css 3d5f2009b50e6edfe0505100799b150221d3a694
- docs/history-site/history.mjs e3373b0d777065c5d3a9cd126d93eeb4de09b4ae
- docs/history-site/runtime.ts a505809c64d224ed2ec3a66b63518e9f5f6e241e
- docs/history-site/test.mjs 3c07b60837f7e15e00204bb83e8eea1ded245a04
- docs/devlog/integrated-history.md 982dc69b2d13c815a4a26f8076bd17fea3c824cd

Initial manual transcription of Japanese S04 had a container-units phrase difference, hash c37b29b599f9a5854b2e9a55f8bcc3b2b9c08ec3. Compared line lengths against GitHub and refetched line 45; corrected to コンテナ単位 and verified exact original SHA before official test run. Earlier mismatched mirror results are excluded.

## Actual regeneration

Commands: npm test (exit 0, 5 tests/5 pass/0 fail); npm run build twice (exit 0 both). Output: `History build: 9 sections, 37 evidence links, 3 TSX-rendered pages; original product untouched.` SHA-256 check of all eight generated files passed 8/8 after second build.

| Artifact | SHA-256 |
|---|---|
| docs/history-site/.generated/.history-generated | 9f5936ff15d3a2ba7d3d8f21858338a6c1e2adc9fe34c685c7de5b4a00caa29a |
| docs/history-site/.generated/audit.json | b4e68c9606cb7b1e2078c88d2810f64bf129a3551443031071d2c33deabd1652 |
| docs/history-site/.generated/history.tsx | b67673c02d59cd6e684f060a5a712016bfee09dd44ff67b1380816d88294b62e |
| public/development-history/.history-generated | 99b3fe03c674b1a9a073aa8c2a0304a9e289dcc4a0603fe6b8cb18aaa7abe6b3 |
| public/development-history/en/index.html | e025d2b3368dffd1ed8688a7144e083942634cbec69482a3d20e570316109b4e |
| public/development-history/history.css | d1d1023115a2191483323191ccf9169516adfcf452def210492a47c5547f41d3 |
| public/development-history/index.html | 8a12c1bdb780c38776debc0cb52306108bd0cc3c355eb717a13cad8232b27ab4 |
| public/development-history/ja/index.html | 48e49c49d5e9a055d331601ad0619f19fb1aa9246dbbfb01c06e5e896a32118f |

Changed English heading "readable artifact" to "accessible artifact" in scratch: npm run build exit 0, 2 matches in EN HTML (heading and contents), cmp of KO/JA HTML both exit 0 (unchanged). Restored original and rebuilt, 8/8 hashes restored. Changed EN "C02 added 360 files" to 361: npm run build exit 1, `Error: Numeric parity mismatch in S01`; prior eight files unchanged. Restored original Markdown SHA. No generated files added to Git or deployed.

## Actual HTTP and accessibility checks

Python ThreadingHTTPServer bound loopback and served the exact generated three HTML files; urllib GET:
- /development-history/ 200, 17030 bytes
- /development-history/en/ 200, 16292 bytes
- /development-history/ja/ 200, 16630 bytes

Chromium Playwright page.goto for all three routes failed: `net::ERR_BLOCKED_BY_ADMINISTRATOR`. No policy bypass. Separately, offline page.set_content with the generated HTML and exact generated CSS inlined, three locales x widths 320/768/1440, reduced motion enabled: 9/9 passed the checked assertions. Each case had one h1, one main, nine history sections, 71 anchors, zero empty anchor text, zero unresolved fragment links, zero duplicate IDs, no horizontal overflow, exactly one selected locale; first Tab focused skip link and Enter focused main. Computed body foreground #312823 and background #faf6ef; WCAG contrast formula gives 13.37:1, muted #73665c 5.15:1, focus outline #88613f 5.09:1 against cream. This is not a full WCAG audit, real font verification, screen reader, online link check, or original product regression test. Relative URL destinations are not exercised in offline mode.

## Remaining checks

G4 current exact-source document generation and mutation/reproducibility check PASS within partial mirror. G5 full clean checkout/install still BLOCKED; G6 partial (9/9 offline and HTTP response evidence, actual Chromium HTTP and font rendering unresolved). G1 full historical semantic and visual coverage remains incomplete. The generic UTF-8-only GitHub fetch limitation does not apply universally: dedicated fetch_file base64 returned WebP, WOFF2 and a large SVG; do not describe all remaining binary assets as inaccessible. Per-asset deeper verification remains necessary. No merge or deployment authorized.
