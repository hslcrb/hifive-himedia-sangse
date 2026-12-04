# Recovery verification — 2026-12-04

Original cutoff 4b328abd728b908f929ac222d278a63036595beb; base dec28d1ee3a759ab13c0b6ae7282a8cb169f4e74. Issue #2 remains open.

R01: clone exit 128, `Could not resolve host: github.com`. Direct commit patches C21/C22 show a trailing heading space added then removed; C17 adds eight redirects (detail 301, other three route pairs 302). Three actual patches read; no new UI change in C21/C22. Remaining qualitative audit not completed.

R02: 419 visual/font paths, 418 unique blobs. Five original UTF-8 SVGs verified by Git blob SHA-1 and rendered with CairoSVG. PNG SHA-256 results:

| SVG | Git blob | PNG SHA-256 | dimensions |
|---|---|---|---|
| favicon | ca766de0a26bc34f52b3ad3db1fcffed6dabfbc5 | a58f4e05bfd7ec8e0d72c671a1094bd04e92e1265564e310f44864f557d8e4d2 | 64x64 |
| note-first | e2cf6598731650ebef98417a9fe98313f787d9a7 | eb8224b8a7d582d4090f6769e88b7a74e4d1e9bb4882739c40ae72a8e26b0c9f | 14x14 |
| note-middle | 838cc4eed3fb706edd3013e422d07633faf84f63 | af9a24400848a05b0158a645cae2ca3bb083690af8df43ac1a0ddd48e1d123bc | 14x14 |
| note-base | 0e95fa45d2971da5c8275faec0d380d3d44b27de | 6a5e1bf8fc9843b1faf35b7cc728c473c05ff8dcb4d978b632371a8aa6c9d51c | 14x14 |
| 3203-1210 | 6bc906c4a01979bd080a14a288ced532a022394e | 4309fd5f65e4f11254f39ef8d9320fc09090f4b89d328884a3819e77d64b3e29 | 90x213 |

Note center alpha 255/191/128. PNG sample and WOFF2 sample retrieval failed with HTTP 400 `GitHub Fetch only accepts UTF-8 text`. 413 unique assets still unverified; Figma and historical captures not compared. Font README and CSS read, OFL notices referenced, actual glyphs and rights not independently verified.

R03: Node v22.16.0 / npm 10.9.2 / global tsc 5.8.3. Fixed local compiler package/lock and explicit local CLI invocation committed separately. Official metadata https://registry.npmjs.org/typescript/5.8.3 supplies integrity. `npm ci --ignore-scripts --offline` exit 1 ENOTCACHED; `npm ci --ignore-scripts --fetch-retries=0 --fetch-timeout=5000` exit 1 EAI_AGAIN registry.npmjs.org. Local HTTP server started; Chromium Playwright page.goto http://127.0.0.1:38389/3203-1210.svg failed `net::ERR_BLOCKED_BY_ADMINISTRATOR`, exit 1. No actual product HTTP/keyboard/font regression PASS.

R04: S08 and S09 updated in all three languages with new facts and limitations, 9 sections/27 locales/37 evidence links retained; numeric token parity checked independently. Actual complete TSX/HTML rebuild after changes not run due to checkout/install blocks. No public/ edits, no deployment or merge. G1/G6 PARTIAL, new G5 clean installation BLOCKED, G4 output reproduction pending. Preserve historical PASS scope; issue #2 remains open.
