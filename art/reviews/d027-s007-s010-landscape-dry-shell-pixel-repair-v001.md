# D027 S007 v009 and S010 v014: dry turtle shell, matching 27-8 B

- Status: nothing here is selected or approved. Both are producer candidates. The independent check is pending, and the producer does not check its own work as final. The owner sees both before either is selected or goes to the site. Until then the current versions stay live: 27-7 v007 and 27-10 v012.
- 27-7 = `candidate-v009.png`. v008 was a finished try and is rejected (see the table below).
- 27-10 = `candidate-v014.png`. v013 was a finished try and is rejected (see the table below).
- Method: an image-model band plus plain pixel work.
  - Image-model band: one raw try per picture by an image-model worker (built-in ImageGen, one call per crop). Its report is `data/nara-27-7-10-img/report.md`.
  - Plain pixel work: this worker's Python with PIL, numpy and scipy. There is no blur.
  - Resampling is used in three places:
    - each try is resampled once (cubic) to fit its crop;
    - the band is moved vertically per column so that the try's rim meets the base's legs;
    - the plate ends are sampled bilinearly along their ring profiles.
- Both candidates are 1672×941 RGB. They are external files in `data/nara-fixes/out/d027/s007/` and `.../s010/`. Each file's SHA-256 was checked after writing, and each was made read-only.

## Authorization

Firstmate, message 189, 26 Dec 2026, item 2:

> He chose "Use B, and match 27-7 and 27-10". Make a clear, dry shell in 27-7 (from v007) and 27-10 (from v012), using what worked for 27-8 B; everything else pixel for pixel unchanged, shell colour as in each picture's own upper plates. New version numbers, usual try limits, independent check. He sees both before they are selected or go to the site; their current versions stay live until then.

27-8 B is `candidate-v030.png`, recorded in `d027-s008-landscape-v026-v027-pixel-repair-v001.md`. In 27-8, a band of sea water ran across the turtle's shell, so the shell looked half under water. In B the shell and its lower rim read as one dry shell. The same water band crosses 27-7 and 27-10.

Three lessons from 27-8 B were applied:

- fix both ends where the shell meets the sea;
- match the colour to lit pixels of the same object, never to a box mean that includes outlines;
- keep dry pixels that were never water exactly as they were.

## Versions

| Picture | Version | SHA-256 | Made from | Result |
|---|---|---|---|---|
| 27-7 | v008 | `d3f0c578971a4e78481986c86e6be36ca508a149423d40f61e753a34e2b92fe1` | v007 and try 1 | Rejected by the producer: at the tail end, the new rim stripes repeat a 16-pixel mirrored tile from the try's rim. At 6x this leaves a regular row of teeth on the stripe edges. |
| 27-7 | v009 | `61ea3309a2f291c554042e44515f380e9d0e7ab2e341a5f2ac6d4187c644ce5d` | v007 and try 1 | Producer candidate. It is v008 with the tail-end rim rebuilt as straight stripes. |
| 27-10 | v013 | `1d77b163281f12d3679b86dfd0477034d377398c0f9122c652561a3a1e742940` | v012 and try 1 | Rejected by the producer: 199 pixels inside the neck changed (dark neck-outline pixels freed for the rim), against "everything else pixel for pixel unchanged". |
| 27-10 | v014 | `94bbb41463a42c85ce66ddb826074b9567f01299cd4cc66d5006bf5a756006c2` | v012 and try 1 | Producer candidate. The neck interior is unchanged. |

There are two finished versions per picture, within the limit of three. Working files were not given version numbers.

## Inputs

- 27-7 base: `data/nara-fixes/out/d027/s007/candidate-v007.png`, SHA-256 `01cdafddd25a1cd2c747c9da588ca4184cfb9645da5fc8bfc61b9e660e360ef9`.
- 27-10 base: `data/nara-teen-layout/work/art-src/d027-s010-v012.png`, SHA-256 `77a01a2c1aaa290e4a8eedb388faa2931ba7a0a0a213a7304ff8d0d6f1d9255a`. This matches the v012 record.
- The image-model tries are in `data/nara-27-7-10-img/out/`. Each is 2170×725 with white bands above and below the picture. Only their shell band is used.
  - 27-7: `d027-s007-try1.png`, SHA-256 `3834543414eda5c66092b2845f807e6679241e906ab6e7355b08dc5cd38a982c`, made from crop (385,650)–(1285,870).
  - 27-10: `d027-s010-try1.png`, SHA-256 `5fa390864eb367a6e8dd45be5bdd3d8a6fa18b21fa09252d93bc60505eaa36c8`, made from crop (300,680)–(1370,925).
- Scripts and working files are external, in `data/nara-27-7-10-pixel/`:
  - `make_s007-v009.py`: SHA-256 `b08d98d1ad63422b6324c83d969433b3e7c95bd54ce68cde8d91f75e564462f7`.
  - `make_s007-v008.py`: SHA-256 `a803a7d4e5ee22ddcfd56572dff0066486cd2eafbcc7cf06514f701e9d7be94b`.
  - `make_s010-v014.py`: SHA-256 `e87ba52c62e14341c3a4210a48cc90000de5762fd3389fd3e71561d4683a810f`.
  - `make_s010-v013.py`: SHA-256 `303ffafb413e59f1f7bcb2dd0c10c05ec025b532906156f6124d8b6b3c90871a`.
  - `align.py`, `warp7.py`, `lines.py`, `protect.py`, `metrics.py` and `sheet.py`.
  - The aligned tries: `s007-tryfull-w.png` (SHA-256 `330a82e4467715bd482b638a777e737f80cd50006323b7636b027921d05e9f90`) and `s010-tryfull.png` (SHA-256 `5a615806391ec19b83fca5ac846cda195e0748d3bbad23a7c296e28d37ee592f`).
  - Re-running `make_s010-v014.py` and `make_s007-v009.py` gives the candidates byte for byte.

## Alignment of the tries

Each try's picture rows were cut out of the white bands. Each was then fitted to its crop by scale and shift, refined by gradient correlation (NCC).

- 27-10: scale 2.0280 × 2.0409, shift (−0.25, +1.5) px, NCC 0.835. The local error is 0 to +0.5 px on the head, legs, tail, sea and feet.
- 27-7: scale 2.4111 × 2.4088, shift (−1.25, +3.0) px, NCC 0.566.
  - The legs and sea are within 0.5 px.
  - The try redrew the shell's plates 7–13 px to the left of the base's plates. So the try was first moved sideways by a smooth offset field (`warp7.py`, inside the crop only). After that the remaining plate offset is about 0–1 px.

## 27-10 v014

Construction:

- **Band, x 496–1115.**
  - Each column takes the try from a top seam to the dark line under the old water (yb).
  - The top seam is a minimum-difference path just above the old water. It has a 2-row mix.
  - Each column is moved vertically so that the try's rim-bottom outline lands on yb. The column switches back to the base at the end of the try's dark run, never more than one row below yb.
- **Protection.** The turtle's neck, front leg, hind leg and tail stay base. Each is protected as a flood-filled interior plus its dark outline. The only exception is at x ≥ 552: there, dark pixels within the 2–12 rows under the old water are freed, so the rim's bottom outline can lie on them.
- **Tail end, x 1116–1196, y 758–806.** The try's shell inside its own outline is used. The try's pale grey edge pixels count as sea, and the base's sea stays outside the outline.
- **Neck end.** The one-pixel ring of new pixels against the kept neck outline is a 50/50 mix of the two images' own pixels.
- **Colour.** The target is the lit-pixel mean (R>200, G>95, B<70) of the base's upper plates (dry rows just above the seam, x 530–1110), RGB (243.9, 142.4, 20.0). A gain on R (×1.0274) and G (×1.1129) and a lift on B (+12.54) were applied, faded out on dark pixels. The new pixels' lit mean is (244.4, 143.3, 20.4).

Measured against v012 (`metrics.py`):

- 29,162 pixels changed, all in x 502–1196, y 757–827. Outside that box nothing changed. So the snake, the pullers and their feet, the mountain, Bhagwan, the sky, and the sea outside the shell are pixel for pixel as in v012.
- Changes in the turtle's parts (flood-filled from the base):

| Part | Interior pixels changed | Interior plus outline pixels changed |
|---|---|---|
| Neck | 0 | 26 |
| Front leg | 526 | 1,283 |
| Hind leg | 30 | 355 |
| Tail | 0 | 0 |

- Every changed pixel in these parts was dark in v012 (luminance < 75). The changed pixels are the dark strip under the old water, where the rim's bottom outline now lies. See the recorded deviation below.
- In the changed area, the base has 5,591 bluish pixels (blue > red + 15) and 649 foam-like pixels (all channels > 170, chroma < 90). v014 has none of either.

Producer look at normal size, 2x and 6x:

- The water band is gone, and the shell and its rim read as one dry shell.
- At the neck end, the plates meet the neck outline with no foam or cut.
- At the tail end, the try's back edge and corner sit against crisp base sea.
- Residuals: small stair steps along the neck outline at 6x, and a slightly uneven rim bottom at about x 600–650.

## 27-7 v009

Construction:

- **Band, x 480–1268.** This works as in 27-10, from the sideways-corrected try. The top seam is never above y 652, because the try starts at the crop top, y 650.
- **Neck end, x 392–616 (from the old water top down to the try's rim-top line).**
  - The two front lower plates are closed down to the try's rim-top line, which is redrawn smooth. Each new pixel takes its plate's ring profile at its distance from the plate's outlines:
    - plate A from its own top rows in v007;
    - plate B from the try's own lower half of that plate.
  - Plate interiors come from the try's plain interior of the next plate.
  - Each fill's colour is matched to its own plate's lit pixels just above the old water. For plate A, v007 has (234.3, 139.0, 29.2) and the fill has (233.2, 138.1, 29.0). For plate B, v007 has (235.7, 138.5, 27.0) and the fill has (241.4, 144.5, 24.4) before matching.
  - The fills are mixed with v007 over the 6 rows above the old water top. The cream foam flecks there are replaced.
  - The separator between the two plates is drawn on to the rim. The neck below its outline is untouched.
- **Tail end, x 1235–1370.** This lies outside the try's crop past x 1285, so it is drawn from the picture's own pixels.
  - The shell's back edge is continued from v007's own line down to the rim bottom at about (1365, 698).
  - The last plate is closed with rings swept from v007:
    - along the back edge (from edge rows 626–630);
    - along the plate separator (from separator rows 644–650);
    - mitred where the two sets of rings meet.
  - The plate's bottom line is at y 673.5.
  - Below it, the try's own rim (columns 1228–1240, each column's stripes aligned) runs on to the back edge. Each pixel is a 60/40 mix of the rows' median and the sampled pixel.
  - The sea right of the back edge and the body below y 697 are v007's own pixels.
- **Colour.**
  - The target is the lit-pixel mean of v007's upper plates (just above the old water, x 480–1268), RGB (240.8, 146.9, 31.2).
  - The try-derived pixels (band and rims) get a gain on R (×1.0748) and G (×1.1445) and a lift on B (+11.55), faded out on dark pixels. Their lit mean is now (240.8, 146.9, 31.2).
  - The plate-end fills are not toned, because they are already matched to their own plates.

Measured against v007 (`metrics.py`):

- 60,437 pixels changed, all in x 391–1368, y 622–748. None of these regions changed:
  - the neck below its outline line;
  - the front leg, belly and hind leg below the dark line under the old water;
  - the tail and body (x > 1268, y > 697);
  - the sea right of x 1368;
  - everything above y 620, which includes the sky, sea, mountain and Bhagwan.
- Vishnu's hand, repaired in v007, is unchanged.
- Within the 10 rows above the shell's bottom line, 6,208 pixels that were dark in v007 (luminance < 75) changed. 1,519 of them changed by more than 40 levels. This is the old dark line under the water, now the rim and its bottom outline. See the recorded deviation below.
- In the changed area, v007 has 6,042 bluish pixels and v009 has 1. That pixel is a dark grey-blue outline pixel from the try, at (478, 671), RGB (49, 61, 65). There are no foam-like pixels in either.
- Lit mean per 100-pixel column strip:

| x from | Changed pixels (v009) | Upper plates (v007) |
|---|---|---|
| 390 | (228.3, 131.6, 25.6) | (234.8, 140.1, 29.7) |
| 490 | (234.3, 136.3, 25.7) | (237.8, 140.7, 27.2) |
| 590 | (239.8, 144.5, 29.5) | (242.9, 151.1, 33.7) |
| 690 | (239.7, 145.5, 30.7) | (240.4, 145.0, 29.4) |
| 790 | (244.8, 152.4, 32.6) | (238.7, 143.9, 29.2) |
| 890 | (241.2, 146.2, 31.0) | (243.7, 153.5, 34.0) |
| 990 | (239.4, 144.3, 30.8) | (241.0, 146.1, 30.1) |
| 1090 | (240.7, 146.6, 30.4) | (239.7, 144.9, 31.2) |
| 1190 | (238.2, 143.0, 28.3) | (235.8, 137.4, 27.9) |
| 1290 | (229.0, 130.5, 23.5) | (228.1, 126.5, 22.5) |

- v008 differs from v009 in 2,677 pixels in the tail-end rim (x 1244–1365, y 670–697). Elsewhere, 2,746 toned pixels differ by at most 1 level, because the colour gains were solved again.

Producer look at normal size, 2x and 6x:

- The water band is gone, and the lower plates and the rim read as one dry shell with the upper plates.
- At the neck end, the two front plates close with their own rings, and the rim narrows to the neck tip. No foam or cut was seen.
- At the tail end, the last plate's rings follow the back edge down to its bottom line, and the rim stripes run straight to the back edge. The sea outside is crisp.
- Residuals:
  - The tail-end rim is straighter and smoother than the try's rim left of x 1244.
  - The lower middle of the last plate is plain orange.
  - The new part of the back edge is more upright than the edge line above it.
  - Along the neck the rim stripes have small stair steps at 6x.

## Recorded deviation: the dark line under the old water

The order keeps everything except the shell "pixel for pixel unchanged". Both candidates change dark pixels along the top of the legs, where the old water band ended in a dark line. The try's rim bottom outline now lies there.

- 27-10 v014 changes 1,664 such pixels: front leg 1,283 (526 of them in the flood interior's dark strip), hind leg 355 and neck 26. The neck interior is unchanged.
- 27-7 v009 changes 6,208 dark pixels within 10 rows above the shell's bottom line. Nothing below that line changed.
- In both pictures the legs' lit pixels, their scale patterns and the number of visible legs are unchanged.
- 27-8 B had the same kind of deviation (328 pixels), and Firstmate accepted it. These counts are larger, so they are recorded for Firstmate's decision and the independent check.

## Comparison sheet

The sheet is external: `data/nara-fixes/sheets/d027-s007-s010-dry-shell.jpg`, SHA-256 `c06f63b9f87d207a3dc5f8ed1f019c221a16efbe7a5a9f7043487311205773ac`.

- For each picture it shows the base and the new candidate whole, with both shell ends at 4x.
- It also shows 27-8 B v030 whole, with its two ends at 4x, for comparison.

## Findings on record

Carried forward from the base, outside the edited area:

- `D027-S007-v009-VISHNU-PRESENCE` and `D027-S010-v014-VISHNU-PRESENCE` (needs-human-review): as on v007 and v012.
- `D027-S007-v009-LIMITS` and `D027-S010-v014-LIMITS` (uncertain): as on v007 and v012.

New on these versions:

- `D027-S007-v009-DRY-SHELL` and `D027-S010-v014-DRY-SHELL` (uncertain): the producer reports one dry shell, clean ends, and the shell in its own upper plates' colour.
- `D027-S007-v009-RIM-OUTLINE-DEVIATION` and `D027-S010-v014-RIM-OUTLINE-DEVIATION` (needs-human-review): the dark line under the old water was redrawn, as counted above.
- `D027-S007-v009-INDEPENDENT-CHECK` and `D027-S010-v014-INDEPENDENT-CHECK` (needs-human-review): the independent check of both ends, the foam, the seams and the colour is still to come. After that the owner compares each with its current version.
