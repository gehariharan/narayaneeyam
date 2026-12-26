# D027 S007 v010 and S010 v015: dry-shell tail-end repairs (plain pixels)

- Status: producer candidates. Independent check: pending. The producer does not check its own work as final. 27-7 v007 and 27-10 v012 stay live until the owner has seen these and chosen.
- Follows `d027-s007-s010-landscape-dry-shell-pixel-repair-v001.md`, which records v008, v009, v013 and v014 and the construction they share.
- Order: Firstmate's review of the sheet `d027-s007-s010-dry-shell.jpg` (task inbox message 001, 26 Dec 2026): "the tail ends are not clean yet, so there is one more try each". For 27-7 v009: "horizontal streaks, and a stepped, hard-edged band of flat brown and orange rows under the last scute. The rim and lower shell there must curve and end like the neck end: one smooth black outline, the shell texture continuing, no flat strips or steps." For 27-10 v014: "the rim tip by the tail has a jagged, stair-stepped edge where it meets the water. Make it one smooth outline, with crisp sea pixels cloned from the base. Never blur." Also: "Keep everything else exactly as in v009 and v014."
- Firstmate message 196 (task inbox message 002, 26 Dec 2026): the leg-top line is accepted only if it has the same weight as the same line in 27-8 v030, with the thickness and darkness stated in the records. If this try still leaves a rough tail end, one more try each is allowed.
- Method: plain pixel work only, with no image model. Python with PIL, numpy and scipy. No blur.

## Versions

| Picture | Version | SHA-256 | Made from | Result |
|---|---|---|---|---|
| 27-7 | v009 | `61ea3309a2f291c554042e44515f380e9d0e7ab2e341a5f2ac6d4187c644ce5d` | v007 | REJECTED by Firstmate's sheet review: streaks and flat, stepped strips at the tail end |
| 27-7 | v010 | `d6bb4ae55a2c3cbedf8ca21bc027b0e89b4e171bdcff0e399e3a2a995a804a56` | v009's build, tail end redone | producer candidate |
| 27-10 | v014 | `94bbb41463a42c85ce66ddb826074b9567f01299cd4cc66d5006bf5a756006c2` | v012 | REJECTED by Firstmate's sheet review: stair-stepped rim tip at the tail |
| 27-10 | v015 | `5334f636a1172268828af3cbe6fd07482196211729bb84079ffe3bff5b4f30b8` | v014 | producer candidate |

The files are `data/nara-fixes/out/d027/s007/candidate-v010.png` and `data/nara-fixes/out/d027/s010/candidate-v015.png`. Each was written without overwriting, read back, and its SHA-256 checked. Each is the third finished candidate for its picture. The fourth try that message 196 allows was not needed.

Build scripts (external, in `data/nara-27-7-10-pixel/`):
- `make_s007-v010.py`, SHA-256 `0d77a254efff904e8f18929c0a044c81f9396cd4a0a36d35246d71e20e5f8252`.
- `make_s010-v015.py`, SHA-256 `21ce81183089b6f75512dfef50cfd77a020d48d490431a26f0fbccdedad7920b`.
- Each was run twice and gave the same file byte for byte.
- v009's build script, run again, gives v009 byte for byte, so v010 is v009's construction with only the tail end changed.

## 27-7 v010: tail end

Changed against v009: 4,932 pixels, all in x 1244–1383, y 633–699. Outside the tail-end box (x 1235–1399, y 610–704), 0 pixels differ from v009.

- **Outline.** The back edge is v007's own diagonal line, continued in its own direction. Below the foam, the new outline's outer edge lies on v007's own underwater shell edge: its dark-to-sea change runs from x 1385 at y 687 to x 1375 at y 698. So the outline covers that old edge and no second edge shows beside it. The line rounds the corner and, over its last 9 px of length, narrows from half width 3 to 1.2. It ends in a point at about (1376, 698), as the neck end does. Its colour is the median of v007's own back-edge core (luminance < 45).
- **Last scute.** The scute's own rings, swept along the back edge and the plate separator as in v009, now follow the rounded outline down into the corner. The scute's bottom line curves down into the same corner and no longer stops at a vertical cut.
- **Rim.** The rim takes no row median, so its flat strips are gone. Each target column samples one of the try's own rim columns (x 1200–1243, in a back-and-forth order). Each sample is placed on that column's own stripe boundaries: the scute's bottom line, the middle dark stripe and the lower dark stripe, each at its median offset. So the stripes stay lined up across columns and keep the try's own texture. Towards the corner, the rim narrows from its full depth to nothing, so its stripes converge into the outline's point. At x 1244–1256 the rim is a 12-column mix of the try's own rim and the new rim, with no seam.
- **Colour.** The colour step uses v009's exact gains (1.0748224, 1.1444672, +11.5545), so no pixel outside the tail end moves. The toned lit mean is (240.8, 146.9, 31.1), against the target of (240.8, 146.9, 31.2) from v007's upper plates.
- **Zones against v007**, measured by `metrics.py`:
  - Neck below its line: 0 changed.
  - Front leg and belly: 0 changed.
  - Hind leg: 0 changed.
  - Above y 620: 0 changed.
  - Tail and body (x > 1268, y > 697): 9 changed, all at x 1373–1378, y 698–699. This is the outline's point.
  - Sea right of the back edge (x > 1368): 286 changed, at x 1369–1383, y 671–699. This is where the new outline lies on v007's own underwater shell edge and on the sea pixels just inside it. All other sea pixels are v007's own.
  - In the changed area, 6,051 bluish pixels in v007 became 1, the same grey-blue outline pixel at (478, 671) as in v009. No pixels are foam-like.
- **Producer look.** Normal size, 4x, 6x and 15x. The tail end now curves and ends like the neck end, with one smooth dark outline and the shell's rings and rim stripes running into it. No flat strips, steps or vertical cut remain. Residuals:
  - The rim's own stripes are horizontal, as in the try's rim to the left, and they converge at the end.
  - At 15x a single bright orange pixel at (1372, 694) is the end of an orange stripe.

## 27-10 v015: tail end

Changed against v014: 411 pixels, all in x 1149–1196, y 763–806. Outside the tail-end box (x 1135–1205, y 763–806), 0 pixels differ from v014.

- **Line.** The centre line is a smooth cubic fitted through v012's own back-edge line above the band (y 751–762) and v014's line below it (y 763–803). The fit is within 1.2 px of the measured centres.
- **Drawing.** The line is drawn with half width 3, as pixel coverage of the distance to that curve. Its colour, (49, 32, 21), is the median of v012's own outline core (luminance < 45) at y 751–762.
- **Sea.** Right of the line, every pixel is v012's own sea pixel, cloned crisp. Left of it, v014 is unchanged. No blur.
- **Zones against v012:**
  - Neck interior 0; neck with outline 26.
  - Front leg interior 526; front leg with outline 1,283.
  - Hind leg interior 30; hind leg with outline 355.
  - Tail interior 0.
  - Tail with outline 7 (x 1187–1193, y 806, at most 15 levels, all dark in v012), where the new line meets the tail outline.
  - All other turtle-part counts are as in v014.
  - In the changed area, 5,606 bluish pixels in v012 became 2 and 652 foam-like pixels became 0.
  - The lit mean is (244.4, 143.4, 20.3), against the target of (243.9, 142.4, 20.0).
- **Producer look.** Normal size, 6x and 15x. The rim tip is one smooth outline with crisp sea outside. Residual: the line is one flat colour, where v012's line above has slight shading.

## Leg-top line weight against 27-8 v030 (message 196)

Script: `data/nara-27-7-10-pixel/lineweight.py`, SHA-256 `de3d3a6b12cb9beb033bda20498cb7f85bfbfb5ffa386e69d425e60313a1fd15`.

How each column is measured, across the repaired band:
- Find the lowest changed row, yb.
- The line is the run of rows darker than T that has a pixel within rows yb−6 to yb+1, searched only in rows yb−12 to yb+6. This keeps the dark leg skin and the rim's own dark stripes out of the count.
- Thickness is the number of rows in the run. Darkness is the run's mean luminance and its darkest pixel.

| T = 50 | Columns with a line | Thickness, median (p10–p90) | Mean thickness | Run mean luminance, median (p10–p90) | Darkest pixel, median |
|---|---|---|---|---|---|
| 27-8 v030 (vs v026), x 501–1190 | 619 of 690 | 4 px (3–7) | 4.82 | 24.6 (17.8–31.9) | 12.8 |
| 27-7 v010 (vs v007), x 480–1268 | 696 of 789 | 4 px (2–6) | 4.21 | 37.7 (33.0–42.5) | 31.6 |
| 27-10 v015 (vs v012), x 502–1196 | 692 of 692 | 5 px (4–8) | 5.50 | 25.8 (21.5–34.5) | 16.4 |

With T = 60 the thickness medians are 27-8: 5, 27-7: 5 and 27-10: 6. The mean luminance medians are 26.5, 41.5 and 27.9.

- **27-10:** the same darkness as 27-8, and about 1 px thicker at the median.
- **27-7:** the same thickness as 27-8, but lighter, at mean luminance 37.7 against 24.6. 27-7's own outlines are lighter than 27-8's. On the same measure in each picture's untouched leg area, the median darkest outline pixel is 45.7 in v007, 43.7 in 27-10 v012 and 30.3 in 27-8 v026. So the 27-7 line is darker than 27-7's own leg outlines, but not as dark as 27-8's line.
- **Not changed:** it was not darkened to 27-8's value. That would make it darker than every other outline in 27-7 and would change pixels outside the tail end. Firstmate decides whether this meets the condition.

Pixel counts for the deviation:
- 27-7 v010: 6,301 pixels that were dark in v007 (luminance < 75) changed within 10 rows above the shell's bottom line, 1,563 of them by more than 40 levels. In v009 the figures were 6,208 and 1,519; the difference is the tail end.
- 27-10 v015: the counts in the zone list above, as in v014, plus the 7 tail-outline pixels.

## Sheet

`data/nara-fixes/sheets/d027-s007-s010-dry-shell-2.jpg`, SHA-256 `03fda887ca448404cffd413338a7049bbde0de8bdb0f4141746973f1be85ff24`, 2270 × 3954. Script: `sheet2.py`, SHA-256 `618761135cf8771c8cf068ca572471fb1f0ece854151fd68fb790674b51d5b03`.

For each picture the sheet shows:
- base and new whole;
- the tail end at 4x in base, the rejected candidate and the new one;
- the new tail tip at 12x;
- the neck end at 4x, unchanged from the rejected candidate.

27-8 B v030 and its tail end come last, for comparison.

## Findings

- `D027-S007-v009-DRY-SHELL`, `D027-S010-v014-DRY-SHELL` (needs-fix): rejected for their tail ends. Superseded by v010 and v015.
- `D027-S007-v010-DRY-SHELL`, `D027-S010-v015-DRY-SHELL` (uncertain): producer candidates, independent check pending.
- `D027-S007-v010-RIM-OUTLINE-DEVIATION`, `D027-S010-v015-RIM-OUTLINE-DEVIATION` (needs-human-review): accepted by Firstmate as a recorded deviation, on condition of the same line weight as 27-8 v030. The numbers are above. 27-7's line is lighter than 27-8's.
- `D027-S007-v010-INDEPENDENT-CHECK`, `D027-S010-v015-INDEPENDENT-CHECK` (needs-human-review).
- Carried: VISHNU-PRESENCE (needs-human-review) and LIMITS (uncertain), outside the edited area.
