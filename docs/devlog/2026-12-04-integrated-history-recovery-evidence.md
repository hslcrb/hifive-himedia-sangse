# P01 recovery: asset evidence follow-up (2026-12-04)

Source cutoff: 4b328abd728b908f929ac222d278a63036595beb. This is a follow-up evidence note, not a change to the tested trilingual Markdown source or generated pages. No deployment.

## Reconciled history and asset scope

The original tree ledgers contain 484 events: 453 additions, 31 modifications, zero deletions; 65 textual events and 419 visual/font paths. The latter have 418 distinct blobs (99 SVG, 302 unique raster, 17 WOFF2). The separate textual review has a per-event source/patch interpretation for all 65 events; this is not a complete semantic audit of every line or hunk. The large C06 patch was omitted by the API; both before/after sources were retrieved and reviewed by headings and selected claims (215 to 1149 lines), not fully compared line by line.

All 419 asset paths received a role index. 242 had initial catalog/manifest relationships or same-stem inference; direct SVG sources connected 164 further previously unassigned paths. Source checks in index/detail HTML, detail CSS, presentation HTML and historical slide documents supported another 12 (notes, mask, slide-00 through slide-06, favicon). One path, public/art/125-23.webp, has no confirmed role; no claim of use or disuse is made. All 99 SVG sources were retrieved and matched the cutoff SHA metadata; 213 distinct referenced media paths exist, 0 missing. This is structural evidence, not pixel comparison.

All 17 unique WOFF2 blobs were fetched via dedicated base64 retrieval and independently Git SHA-1 checked with WOFF2 header and declared length checks, all 17 passing. Glyph rendering, font license clearance, and real browser font substitution remain unverified. 21 of 302 unique rasters were independently Git SHA-1 matched, including 18 with container/header checks and 3 with initial byte probe. 281 raster byte probes remain unexecuted; not described as inaccessible. No generic UTF-8 failure is extrapolated to binary-aware retrieval.

## Additional actual rendering / decode outputs

The earlier five SVG physical outputs were rechecked against the retained local original/output files. Four additional real local outputs below were generated from Git-hash-matched original bytes using CairoSVG or Pillow; PNG hashes are the actual outputs. These are not Figma screenshot comparisons.

| Original | Git blob SHA-1 | bytes | PNG size | PNG SHA-256 |
|---|---|---:|---|---|
| 2068-30.svg | 38408f1f64daecdadc24224cb6b148e3e75e6d52 | 565 | 512x501 | 1f4c4d04e2f4ee912ade9b32cc455adf31fe6ad8bdb3db0439cb3aedab3cfe5c |
| 3177-579.webp | 08270456af03c49a6584eeb2b3fffeb6c4dd6e6b | 938 | 114x11 | ceb41190f9e3ac3969b6d0cd64be409e14a1edb07fc3fb53706f0b9cf7e2efa3 |
| 3203-1210.webp | 808444bb8224d524f3003e3d40fbf86685a3a243 | 584 | 90x213 | 6f90f74b5344d246a451cc63412279a6ec8e2b24a7931fe8194eb606c83e946d |
| unscented-mask.svg | 4a20420ca5554511c9c2264efcbab43c71956980 | 701 | 125x378 | 8b764df3776bf8227fe412203e3ed0ad2c695634f401cf8d61639333b4c0d983 |

Nine distinct blobs have actual local render/decode evidence (5 earlier + 4 new). 409 of 418 have no physical render/decode yet. Source metadata, hash, container, and actual pixel/glyph inspection are separate evidence tiers.

## Actual constraints

Full git clone failed (exit 128): fatal: unable to access 'https://github.com/hslcrb/hifive-himedia-sangse.git/': Could not resolve host: github.com.
Prior clean install errors ENOTCACHED/EAI_AGAIN remain unresolved. Browser HTTP navigation: net::ERR_BLOCKED_BY_ADMINISTRATOR. An oversized retrieval attempt returned Code Mode exceeded the maximum number of tool calls; no results counted for that attempt. Smaller batches recovered the evidence above. Generic fetch had UTF-8 HTTP 400; dedicated base64 fetch succeeded, so this is not a blanket binary restriction. Figma/screenshots not independently compared. No full WCAG certification.

The exact-source TSX/HTML generation, repeated build, mutation/restore, HTTP and offline accessibility results are in 2026-12-04-integrated-history-reverification.md. G4 passes for the tested single-source pipeline; G1/G5/G6 remain partial/blocked as applicable. Preserve issue #2 and draft PR. No generated or public asset changes in this note.
