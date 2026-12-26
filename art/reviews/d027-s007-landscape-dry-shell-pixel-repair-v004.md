# D027 S007 v011: independent check PASS (minor)

- Status: the independent check passed 27-7 v011 with minor notes. Nothing is selected or deployed by this record. 27-7 v007 stays live until the owner has seen v011 and chosen.
- Follows `d027-s007-landscape-dry-shell-pixel-repair-v003.md`, which records how v011 was made.
- Candidate: `data/nara-fixes/out/d027/s007/candidate-v011.png`, SHA-256 `cf43bdf3ff460740c9781622add0d8d0be56c0349c5142e15825f3d1a6178fc3`.

## The check

Independent check, step 15 of `data/nara-brahma-check/report.md`, 26 Dec 2026, relayed by Firstmate in task inbox message 008.

- Sheet: `data/nara-brahma-check/sheet-27-7-v011.jpg`, SHA-256 `bb21a82e569343a72c54b581fa0595102987b538df2a222334c0337fe11a29e6`. It shows the base (v007), v010 and v011 side by side, with both ends at 3.75x and 10x.
- The checker judged from the pictures only and did not read the repair report.

**Verdict: PASS (minor).** The three counts of the step 14 FAULT on v010 are fixed.

1. **Tail** under the last scute (about x 1190–1370, y 674–698): fixed. The stacked comb-edged stripes and the dark checkerboard are gone. The rim is one smooth orange band with a plain dark outline above and below, and it narrows to a clean wedge at the tip. No comb edges, flat strip or checkerboard at 6x and 13x.
   - Minor: a tiny nub where the upper outline meets the tip outline, at about (1373–1377, 694–696), seen only at 13x.
2. **Neck** (about x 422–497, y 658–691): fixed. The streak band and the 1 px stair-steps are gone, and the outline curves smoothly. The vertical cut at (480–483, 688–693) is gone.
   - Minor: 3–4 tiny orange and brown specks at about (482–488, 695–697), at the join with the leg skin, seen at 6x and 13x.
   - Minor: a few pixels of speckle at about (435–445, 656).
3. **Leg-top rim line**, measured the same way as in step 14:

   | Picture | Thickness, median (p25–p75) | Min luminance | Ink |
   |---|---|---|---|
   | 27-8 v030 (reference) | left 4, right 4 | 37, 42 | 132, 113 |
   | 27-7 v010 (faulted) | left 5, right 7 | 48, 34 | 167, 275 |
   | 27-7 v011 | left 4 (3–4), right 4 (4–4) | 47, 47 | 123, 121 |

   Thickness and ink match the 27-8 reference. The line is slightly lighter (min luminance 47 against 37–42) and reads as a soft dark brown, not black. The checker accepts it.
4. **Colour.**
   - Whole picture: (157.752, 120.989, 67.665) in v007, (159.258, 120.579, 65.755) in v011.
   - New orange pixels average (225.6, 131.5, 27.2), against (214.6, 122.1, 25.5) for the upper plates. The brightest 15% are (255.0, 175.9, 42.2) against (247.5, 172.8, 54.0).
   - The lift is about +11 in R and +9 in G, smaller than v010's +13 and +13. There is no two-tone: strips from top to bottom run smoothly from (235.6, 143.9, 30.5) through (225.0, 128.5, 26.2) to (201.3, 108.7, 22.4).
5. **Changed pixels:** 60,703, in one cluster at x 385–1390, y 616–755, all in the turtle band (the old water band, the shell rim and the leg-top line). No blue is left in the changed area (4,823 in the base). Everything else equals the base byte for byte: Bhagwan, the mountain, sea and sky, and the head and legs below the band.
6. **Whole picture at normal size:** the turtle's own orange and the same style. The shell reads as one dry shell with a plain rim, and no longer looks busier than the plates.

Other minor notes, all small and seen only at 3x and up:

- **Belly stripe stubs** at about (733, 740), (835, 742), (810, 743) and (913, 738). There, the repaint cuts through the tops of the belly stripes, leaving small dark squares and a pale blocky patch of 4–6 px. About half of each 12 × 12 patch is in the changed area. These were also in v010; 27-8 v030 does not have them.
- **Left leg top**, about (585–635, 703–713): 430 of 500 pixels changed. The texture is ragged and speckled, a little broken at 6x, but not a stripe or a step.

The check does not mention the rim grain's mirrored repeat, which the producer noted in v003 (finding `D027-S007-v011-GRAIN-REPEAT`). That finding stays open for the owner.

## Findings on the v011 record

- `D027-S007-v011-DRY-SHELL`: pass (minor), with the minor notes above.
- `D027-S007-v011-RIM-OUTLINE-DEVIATION`: resolved. The line matches 27-8 v030 by the checker's measure.
- `D027-S007-v011-INDEPENDENT-CHECK`: pass (minor), step 15.
- `D027-S007-v011-GRAIN-REPEAT`: stays needs-human-review, as the check does not mention it.
- `D027-S007-v011-VISHNU-PRESENCE` and `D027-S007-v011-LIMITS` are carried from v007 and unchanged. The record's outcome stays needs-human-review.
