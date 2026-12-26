# D027 S007 v011: rim rebuilt as one rounded band (plain pixels); S010 v015 independent check

- Status: 27-7 v011 is a producer candidate. Independent check: pending. The producer does not check its own work as final. 27-7 v007 stays live until the owner has seen it and chosen.
- Follows `d027-s007-s010-landscape-dry-shell-pixel-repair-v002.md`.

## The independent check of v010 and v015

Independent check, step 14 of `data/nara-brahma-check/report.md`, with its sheet `data/nara-brahma-check/sheet-27-7-10.jpg`, 26 Dec 2026. It was relayed by Firstmate in task inbox message 004.

- **27-7 v010: FAULT, on three counts.**
  1. Tail, about x 1190–1370, y 674–698: a stack of 4–5 thin horizontal stripes with comb-edged borders, and a checkerboard of dark squares at about (1300–1340, 690–697). It reads as a flat horizontal strip, not a rounded rim.
  2. Neck, about x 422–497, y 658–691:
     - a horizontal streaked band;
     - a stair-stepped dark outline with 1 px teeth;
     - a straight vertical cut of 3–4 px at about (480–483, 688–693);
     - stray dots at (473–483, 670–673) and (483–488, 696–697).
  3. Leg-top rim line: 5 px (left) and 7 px (right), with up to 2.4x the ink, against 4 px in 27-8 v030. It must match.
- **27-10 v015: PASS (minor).**
  - Water band gone. Tail clean.
  - Neck clean at 2x and 6x. Minor: a comb of tiny light and dark ticks along the neck-to-shell outline at about (527–547, 781–791), seen from 10x up, no worse than the same note on 27-8 v030.
  - Its leg-top line is 3 px against 4 px in 27-8, which the checker accepts.
  - Everything outside the band equals v012 byte for byte.
  - Firstmate: "It is done; do not touch it."

Firstmate's order for 27-7 (message 004): one more try, v011, fixing all three counts. Only faults inside the repair band are changed, and nothing outside the turtle band changes. The rim and lower shell are to be built as a rounded curve with the base's own grain, not stacked strips. The outlines are to be smooth and anti-aliased like the rest of the picture, never blurred.

## 27-7 v011

- File: `data/nara-fixes/out/d027/s007/candidate-v011.png`, SHA-256 `cf43bdf3ff460740c9781622add0d8d0be56c0349c5142e15825f3d1a6178fc3`. It was written without overwriting, read back, and its SHA-256 checked.
- Made from v010.
- Script: `data/nara-27-7-10-pixel/make_s007-v011.py`, SHA-256 `5c1ab31787c63797478d4ccc629bfea863da3d3de30ea057977cb895362c5286`. It was run twice and gave the same file byte for byte.
- Method: plain pixel work only, with no image model. Python with PIL, numpy and scipy. No blur.
- Finished candidates for 27-7 in this task: v008 (rejected by the producer), v009 (rejected by Firstmate's sheet review), v010 (rejected by the independent check) and v011. Message 196 allowed four in all, so v011 is the last.

### What changed

v011 differs from v010 in 20,637 pixels, all in x 417–1377, y 652–743. The rim under the lowest scutes is rebuilt from the neck tip (x 417) to the tail tip (x 1377).

- **Lines located.** In each column, v010's own two lines are found:
  - the scutes' bottom outline (the rim top);
  - the core of the leg-top line.

  Both are smoothed as curves. Where v010's lines are ambiguous, the producer set them by hand from v010's own dark runs:
  - the neck, where the top is v010's plate-bottom line from the neck tip and the bottom is the top of the neck's outline;
  - the tail side from x 1140, where the scute line rises to the last scute's bottom line;
  - the corner, where the top is the last scute's bottom line curving into the tail corner.
- **Rim.** Between the two lines, the rim is one band shaded like a rounded edge: light just under the scutes, darker towards the legs. Its grain is v007's own, taken from the two cleanest lit 12 × 48 windows of v007's plates, at (644, 661) and (939, 659), as each pixel's luminance ratio to its window's fitted plane. The grain runs along the rim, alternating the two windows. The tail rim narrows into the tail corner and the neck rim into the neck tip. No stacked stripes remain. The bottom edge is anti-aliased by its fractional position.
- **Top outline.** The scutes' bottom outline is redrawn as one smooth line:
  - half width 1.8 px, with a 1.5 px anti-aliased edge;
  - colour (66, 42, 24), the median of v010's own line core;
  - a little of the same grain.

  Old line pixels that stuck out above it are replaced by the plate's own pixel mirrored about a row just above. These were dark or bluish pixels within 6 rows, 170 pixels in all.
- **Leg-top line.** It is redrawn as one smooth line 4 px wide: half width 2.0, with a 1.5 px anti-aliased edge. Its colour is (47, 24, 8): v007's own back-edge outline colour, darkened to the 27-8 line's core. The line fades out between x 468 and 498, where the neck's own outline takes over as the rim's lower edge.
- **Old line's soft fringe.** Under the new line, up to 5 rows of the old line's soft lower fringe (luminance < 70) are replaced by the pixels mirrored from the rows just below it.
- **Tail side.** On the tail side (x 1150–1267), the band's leftover pixels under the new line go back to v007's own pixels: 349 pixels, all non-bluish. This is the body's own stripes, which lie above v007's water there. It removes the dark squares.
- **Neck–leg junction.** At x 480–509 under the leg line, the band's own pixels, which ended at x 480 in a straight vertical cut, are mixed with v007's own pixels mirrored about x 479.5. The weight rises smoothly from 0 to 1 over 30 columns. This removes the cut and the stray dots there.

### Measured against v007 (`metrics.py`)

- Changed: 60,703 pixels, all in x 391–1383, y 622–748. Above y 620 (sky, sea, mountain, Bhagwan): 0.
- Neck below its line: 8 changed, all dark in v007, at most 21 levels (x 473–479, y 686–689). This is the rim's anti-aliased edge.
- Front leg and belly: 9 changed.
- Hind leg: 44 changed (x 1148–1256, y 697–707), on the tail side's v007 restore and the line's edge.
- Tail and body (x > 1268, y > 697): 112 changed, at x 1269–1378, y 698–699. This is the bottom line's anti-aliased lower edge on the body; 103 were dark in v007 and 5 change by more than 40 levels.
- Sea right of the back edge: 290 changed, at the outline, as in v010.
- Bluish pixels in the changed area: 6,051 in v007, 0 in v011. Foam-like pixels: 0.
- Lit mean of changed pixels: (237.2, 141.3, 28.6).

### Leg-top line weight

Script: `data/nara-27-7-10-pixel/lw2.py`, SHA-256 `817095774473f37cd8433262fc252f12fe0e14f909d6c947488332954ac5db1b`.

The checker's exact script was not available, so this is the producer's version of its method. Per column over the leg tops, it takes the dark run (luminance < T) that contains the lowest changed row, or lies within 3 rows above it. Thickness is the run's length. It also gives the run's darkest pixel and its ink, the sum over the run of (90 − luminance). Medians are over each span. The same method is applied to all pictures.

| T = 50 | Front leg span | Hind leg span |
|---|---|---|
| 27-8 v030 (x 600–760 / 1040–1110) | 5 px, darkest 14, ink 302 | 5 px, darkest 14, ink 333 |
| 27-7 v010 (x 560–900 / 1000–1200) | 5 px, darkest 31, ink 241 | 5 px, darkest 32, ink 254 |
| 27-7 v011 (same spans) | 4 px, darkest 29, ink 242 | 4 px, darkest 29, ink 243 |
| 27-10 v015 (x 560–760 / 1045–1110), passed | 5 px, darkest 15, ink 331 | 8 px, darkest 15, ink 480 |

With T = 60:
- 27-8 v030: 5 / 5 px, ink 322 / 338.
- 27-7 v011: 5 / 5 px, ink 274 / 272.

This method gives larger numbers than the checker's: the checker found 3 px for 27-10 v015, where this method gives 5–8 px. By this one method, v011's leg-top line is about 4 px, the same or thinner than 27-8 v030's, and a little lighter (darkest pixel 29 against 14, ink about 240 against 300–340). It is no heavier than the 27-8 line.

### Producer look

The producer looked at the working file, which is byte-identical to v011, at normal size, 3x, 4x, 5x, 6x, 7x, 10x, 12x and 15x. The written v011 file itself was viewed at 4x, both ends, at 2026-12-26T12:55:14Z.

- **At normal size:** one dry shell with a rounded rim.
- **Neck end:** the rim narrows to the neck tip under one smooth top outline and meets the neck outline with an anti-aliased edge. No vertical cut or teeth.
- **Tail end:** one rounded rim band between the last scute's bottom line and the bottom line, narrowing into the tail corner at the back-edge outline. No stacked stripes or dark squares.

Residuals:
- **Grain repeat.** The rim's grain is a mirrored repeat of two 48-px windows, so faint arc and X shapes repeat about every 47 px along the rim. It shows from about 4x, most clearly on the tail side at 6–7x. This could not be changed after v011 was written: it was the last allowed try, and no further version was made.
- **Tail tip:** one orange pixel at (1374, 695).
- **Neck–leg junction** (x 480–509, under the leg line): a mix of the band's and v007's own pixels, slightly mottled at 15x.

## Findings

- `D027-S007-v010-DRY-SHELL` (needs-fix): rejected by the independent check (FAULT, step 14). Superseded by v011.
- `D027-S007-v011-DRY-SHELL` (uncertain): producer candidate, independent check pending.
- `D027-S007-v011-GRAIN-REPEAT` (needs-human-review): the mirrored grain repeat described above.
- `D027-S007-v011-RIM-OUTLINE-DEVIATION` (needs-human-review): leg-top line weight as measured above, for the independent check.
- `D027-S007-v011-INDEPENDENT-CHECK` (needs-human-review).
- `D027-S010-v015-INDEPENDENT-CHECK`: PASS (minor) recorded from step 14.
