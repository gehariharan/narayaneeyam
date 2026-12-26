# D027 S008 v026 (A), v027 (B try 1, REJECTED), v028 (B try 2, REJECTED), v029 (B try 3, REJECTED) and v030 (B try 4) plain-pixel repairs

- Status: nothing here is selected or approved.
  - A = v026: the independent check of the hand passed (26 Dec 2026), with minor notes.
  - B try 1 = v027: REJECTED. The independent check and the pipeline review both failed its two shell ends.
  - B try 2 = v028: REJECTED. Its two ends are clean, but its lower scutes turn from A's orange to olive-gold (two-tone).
  - B try 3 = v029: REJECTED. Its scutes are right, but the rim and the belly stripes beside them still carry v028's olive-gold.
  - B try 4 = v030: producer candidate, v029 with that olive-gold undone on the rim and belly. Independent check: pending. The producer does not check its own work as final.
- Method: plain pixel work only, with no image model. Python with PIL and numpy; no blur. v026 and v027 use no resampling; v028 resamples part of the band to fit the rim to A's legs, as described below, and v029 and v030 keep that geometry.
- Candidates (1672×941 RGB, external files in `data/nara-fixes/out/d027/s008/`):
  - A = `candidate-v026.png`, SHA-256 `2e60164504539b9f2e61b066f06fd109ade94025916154a0ca37009b2a114d6c`, made from v010.
  - B try 1 (rejected) = `candidate-v027.png`, SHA-256 `c9bb0d7644d4b50c017ac732733fc7ce98997dc44b8d021b0fcb9d701bc8b052`, made from A (v026) and v016.
  - B try 2 (rejected) = `candidate-v028.png`, SHA-256 `0fba074643b4142df4605864d4948429d2abfb7adfd5f7ce4687565ccdb73d8d`, made from A (v026) and v016. Script: `data/nara-27-8-pixel/make_b-v028.py`, SHA-256 `9e36e1c4af99b0c0a5ac2f97c8e43818f23f36111756810ae3c0bc574568fd29`.
  - B try 3 (rejected) = `candidate-v029.png`, SHA-256 `2ea89c83c831edc7be4ecb49cfd4f3cee315cc5dc365fd1d87926b57a384ee24`, made from v028. Script: `data/nara-27-8-pixel/make_b-v029.py`, SHA-256 `66a212174328a64b718a7d4b06d8301619e36ccabd5657bf778b51058f1608c3`. Both external copies are in place and their hashes match.
  - B try 4 = `candidate-v030.png`, SHA-256 `98b0be285accba65a4933a4b7bc82372ba77c2d876af86a48b21f853bca52dcd`, made from v029. Script: `data/nara-27-8-pixel/make_b-v030.py`, SHA-256 `106c1acc9e8a1a8277fac10dc2cb1eee3235b7d0b2146e8ae5cf8eb78b057c8d`. Both were made in the pipeline worktree; the pipeline driver copies them to these external paths and checks the hashes.
- Bases: v010 SHA-256 `ddb00b74bfdbc8a4c9e2cf83bce7afdb895b9127b7085f6867b6da146f7f954d`; v016 SHA-256 `4c77ad5dac248094c411527986871f81f675f4aba07bd47aff19b8eba86afae8`.
- Comparison sheet (external): `data/nara-fixes/sheets/d027-s008-A-B.jpg`, SHA-256 `a779f30d644d714fe81e52192ab5b03774e81874e37d895c9eaf3d89fcf48d65`. It shows v010, A and B whole, the hand at 6x, and both turtle ends at 4x. Its B is the rejected v027; v030 has no sheet yet.
- Finished candidates: one for A and four for B. The limit was three each; Firstmate authorized v030 as one more plain-pixel version in the decision on review round 3, 26 Dec 2026. Intermediate working files were not finished candidates and were not given version numbers.

## Authorization

Firstmate's decision on 27-8, 26 Dec 2026, message 182:

> 27-8: I looked at v010 myself. The wrapping reads the same as the approved 27-10, and it answers the owner's note, so do not redraw a crossing or touch the snake: hand-drawn joins there would do more harm. The turtle also stays; its far rear leg is hidden behind the body, the same as in the approved 27-7 and 27-10. Only one fix: recolour the grey elder deva's orange hand to his own grey skin by plain pixels, outline kept, everything else byte-identical. Then a short check of that hand. New version number. I am showing v010 to the owner now beside v009; the hand fix follows in the version that is selected.

Firstmate, 26 Dec 2026, message 184, relaying the owner:

> 27-8, owner's note on v010, verbatim: "Can uou try a version with water like not on the turtle? Rest looks ok so keep the new version as is for comparison".
> So two versions, for him to compare:
> A = v010 with only the grey deva's hand recoloured, as already ordered. Nothing else.
> B = made from A: remove the band of water that runs across the turtle's body, between the patterned shell and the plain lower rim (about x 520-1190, y 755-830 of 1672x941). Show the shell and its lower rim joined as one clean, dry shell in the turtle's own style and colour. The sea stays around and in front of the feet and behind the turtle, as now. Snake, mountain, pullers, crowds, Bhagwan, turtle's head, legs and tail, and the sky stay pixel for pixel as in A.
> ... Do not change 27-7 and 27-10 (they have the same water band and are approved); I will ask him about those only if he picks B.

27-7 and 27-10 are not changed.

## A = v026: grey elder deva's hand

- Region: the hand's skin inside its black outline, found by a flood fill from inside the hand over pixels lighter than the outline (luminance > 60). The region closes on the outline: the same box (x 1211–1243, y 564–595) comes out at thresholds 60–120. A one-pixel ring of outline pixels touching the skin is included so that its warm anti-aliased fringe is recoloured too.
- Recolour: each pixel is modelled as the dark outline colour mixed with a full skin colour, with the mix weight read from the red channel (the orange skin's red is about 252 throughout). The skin's lightness is matched by quantile into the grey range of his own right forearm and his other grey hand, and the pixel is rebuilt with the same mix weight. So each pixel keeps its own shading and its outline share. There is no blur and no blob mask. Pixels that are almost pure outline (weight < 0.06) are left exactly as they were.
- Measured against v010: 725 pixels changed, all in x 1210–1244, y 563–595 and all inside the hand region. Every other pixel is byte-identical to v010. Of the changed pixels, 75 are dark outline pixels (v010 luminance < 60) whose orange anti-aliasing became grey; their luminance changed by at most 15.7 levels, so the outline stays dark. The finger lines, both gold bangles and the snake scales the hand grips are not changed.
- Producer look at normal size, 6x and 12x: no orange is left on the hand, including its left side, top and wrist. No grey lies on the snake or the bangles. There is no hard recolour edge, and the hand keeps its own shape and finger lines and reads as his own hand.
- Faults of the earlier tries v011–v025 (round grey blob, orange fringe at left side, top and wrist, hard edges, grey on the snake) were checked for and not seen.

Independent check, 26 Dec 2026 (`data/nara-brahma-check/report.md`, step 12): PASS, with minor notes. The grey follows the whole hand, with no orange fringe, no grey on the snake and no hard edge. Minor note: the new grey has a fine crosshatch texture that the smooth arm does not have, seen at 6x and 8x but not at normal size.

## B try 1 = v027: dry shell across the turtle (REJECTED)

Built from A. Inside v016's pasted band (x 521–1188, y 756–828), v016's pixels are used: the dry shell with its full lower row of scutes and the plain lower rim. A's own turtle parts there stay A, each as its interior plus its black outline, found by flood fill on A: the neck (head side), the front leg, the hind leg and the tail. Then both ends of the band were rebuilt by hand-masked pixel work:

- Left end (neck side): v016 left a soft pink-white streak where the cream rim stripe along the neck met the shell. Rows 768–787 above A's neck outline are cloned from A's own clean stripe 12 rows upstream, shifted along the outline, up to the solid core of v016's scute outline. The result failed: see "Why v027 is rejected". In the join of neck, scute and rim (x 533–556, y 786–802), bluish water pixels and light specks walled in by outline (9 pixels) take the colour of the outline next to them.
- Right end (tail side): v016 left a smeared strip of water and foam. A's shell back-edge line was fitted on A's rows 745–774 (x = 1.2122·y + 229.24, residual under 1.3 px). For rows 779–805 it is continued, with its cream highlight, by cloning A's own clean edge rows (24 rows up and 29 px left for rows up to 802, 43 up and 52 left below), down to A's tail outline. Right of the highlight, the sea is A's own pixels in place. Inside the corner, v016's rim stripes are continued to the edge line by repeating v016's own 14-pixel run of columns x 1141–1154. That run was chosen because its next column matches its first (mean RGB difference 7.5 over rows 788–805), but the repeat still left small steps at x 1154/1155 and 1168/1169.
- Leg tops: where a kept leg outline is cut out of A's wider dark band shadow, its one-pixel edge is a 50/50 mix of the two images' own pixels (118 pixels), with no blur.

Measured against A (v026):

- 41,274 pixels changed, all in rows 756–828 and columns 521–1214: 39,722 from v016, 1,425 cloned, and 127 mixed join or edge pixels.
- 282 of them lie outside v016's band, all at x 1189–1214, y 785–805: the shell's back edge and highlight, continued over the old band's water.
- None of the 6,971 pixels of A's neck, legs and tail inside the band changed.
- No pixel changed outside x 521–1214, y 756–828. So the snake, mountain, pullers, crowds, Bhagwan, the turtle's head, legs and tail, and the sky are pixel for pixel as in A.
- The hand area (x 1195–1260, y 545–600) of B equals A exactly.

Leftover water inside the shell (from v016's band to the back-edge line), counted as bluish pixels (blue > red + 15) and as foam-like pixels (all channels > 170, chroma < 90): A has 6,166 bluish and 2,399 foam-like pixels there, B has 0 and 0.

Colour: in the shell's row just above the old band (x 600–1100, y 740–762), mean orange is RGB (223, 118, 8) in A and (223, 117, 7) in B. The new lower scute row in B (y 765–795) is RGB (239, 125, 3), with the same hue as A's scutes (30.9° against 30.7°). It is slightly lighter and more saturated, because it is a whole scute where A's was shaded beside the water. At whole-picture size the middle of B's shell reads a little deeper orange than A's. This is v016's colour, kept as v016 drew it.

### Why v027 is rejected

The producer first recorded v027 as having no seam at either end. That was wrong, and the claim is withdrawn.

Pipeline review (2x, 7.5x and 15x):

- Left end (about x 521–550, y 768–787): the cloned patch cuts the scute's rings off along a jagged diagonal, with a flat orange wedge and a doubled cream and brown streak against them.
- Right end (about x 1160–1178, y 779–788): the scute's rings stop at a horizontal cut near y 788, with a stray yellow sliver above the rim stripes. The 14-pixel column repeat leaves steps at x 1154/1155 and 1168/1169, where the column-to-column difference is 6.8 against about 1–3 beside them.

Independent check, 26 Dec 2026 (`data/nara-brahma-check/report.md`, step 12): FAULT.

- Left end: a pale stepped foam wedge with a staircase edge at about (518–548, 767–782); the neck outline ends in a small wedge at (545–555, 790–800).
- Right end: a jagged stair-stepped edge with foam bits at about (1165–1210, 777–805); a ragged step at (1085–1125, 795–797) where the new rim meets the leg outline; rim scutes that end against the legs with a hard cut and no outline.
- Shell colour: the new scute band (x 560–1150, y 765–812) has mean RGB (206.0, 102.4, 3.7) against the upper plates' (181.9, 109.0, 14.0), so it is redder and more saturated.
- Good: the water band is gone and the shell reads as one shape; the fault is the finish of the two ends.

## B try 2 = v028: both ends redrawn (REJECTED for colour)

Built again from A, not from v027. v016's dry shell is used inside its band; the ends, the leg tops and the colour are new:

- Rim over the legs: v016 drew the legs 2–5 px lower than A, so v027's rim was cut by A's leg outlines. In v028 v016's band is shifted up smoothly by that amount near each leg (cubic resampling, only there), so the whole rim passes over each leg. A's legs lie on top, each with its own black outline and an antialiased outer edge.
- Left end: the streak above the neck is replaced by carrying the scute's own rings on along their own direction until they meet the neck outline. A's cream stripe along the neck narrows to nothing by y 774. The outer edge of the neck outline, where A's outline was mixed with foam, is redrawn as one dark line round to the start of the rim.
- Right end: the shell's black back edge follows A's line to about y 780 and then curves down to A's tail outline at about (1188, 806). The last scute's outline and outer rings are swept round its corner, and the rim stripes run on between that outline and the back edge, narrowing upward. No columns are repeated. Right of the back edge the sea, and below the rim the body and tail, are A's own pixels.
- Colour: red is scaled by 0.879, and green and blue are raised in the mid-tones and lights, fading in over y 757–773, on the new shell pixels only. Dark outlines get no green or blue lift.

Measured against A (v026):

- 40,815 pixels changed, all in x 501–1190, y 756–828. 215 lie outside v016's band: the foam-tinted edge left of x 521, and x 1189–1190 on the back edge.
- No pixel changed outside that box, so the snake, mountain, pullers, crowds, Bhagwan, the turtle's face and the sky are pixel for pixel as in A.
- The hand area (x 1195–1260, y 545–600) has 0 changed pixels.
- Inside the outlines of the front leg (12,061 px), hind leg (12,591 px) and tail (4,021 px), 0 pixels changed. On the neck, only pixels of its dark outline changed. The outline fringe did change; see the recorded deviation below.

| Measure | A | v027 | v028 |
|---|---|---|---|
| Foam-like pixels (all channels > 170, chroma < 90) in the changed shell area | 2,531 | 32 | 0 |
| Bluish pixels (blue > red + 15) there | 6,138 | 0 | 1, in A's dark neck outline at (544, 788) |
| Mean RGB of the band x 560–1150, y 765–812 | (154.1, 124.3, 79.3) | (205.2, 102.0, 3.7) | (182.0, 109.0, 14.0) |
| Mean RGB of the upper plates x 640–1000, y 712–745 | (181.6, 108.1, 13.8) | same | same |
| Largest jump of one column step over its two neighbours, left end (x 515–560, y 764–805) | 3.9 | 5.5 at x 545 | 4.6 at x 552 |
| The same, right end (x 1140–1200, y 776–805) | 1.6 | 4.9 at x 1182 | 7.8 at x 1185 |
| The same, hind leg top (x 1085–1126, y 790–799) | 1.3 | 11.0 at x 1110 | 3.8 at x 1119 |

The right-end value in v028 is the drawn black back edge itself, which is nearly upright there, against the sea. The left-end value at x 552 is the neck tip's drawn outline.

Producer look at normal size, 2x, 6x and 15x:

- No cut, repeat or stair-stepped patch was seen at either end, and no foam or cream fleck on the shell. The rings meet the neck outline, and the rim runs unbroken over both legs to the tail end.
- The lower scutes turn from A's orange to olive-gold; see "Why v028 is rejected".
- At 12x and 15x, the body stripes beside the legs, just under the rim, are slightly more olive than A's; the neck tip looks blunt; and a faint navy tint remains inside A's own neck outline at about (540–550, 787–790).

### Recorded deviation from "pixel for pixel as in A": 328 outline pixels

Message 184 asks for the turtle's head, legs and tail to stay pixel for pixel as in A. v028 departs from that in 328 dark outline pixels (luminance under 50 in A) that v027 had kept; 81 of them change by more than 40 levels, up to 179. v029 has the same 328 pixels with the same values. v030 has the same 328 pixels; 77 of them, on the rim side of the outlines, take the rim's restored orange, so 82 now differ from A by more than 40 levels, up to 205.

- Where: neck outline, 48 pixels (x 506–536, y 762–785); front leg outline, 142 (main cluster x 560–653, y 797–819); hind leg outline, 129 (main cluster x 1066–1110, y 795–801); tail outline and the line above it, 9 (x 1169–1190, y 804–807).
- Why: these pixels were mixed with the foam and shadow of the removed water band, and had to be redrawn for the shell to meet the outlines cleanly.
- Unchanged: the interiors of the neck, both legs and the tail, and the number of visible legs.
- Firstmate accepted this deviation in the decision on review round 2, 26 Dec 2026.

### Why v028 is rejected

The colour target, the upper plates' mean (182, 109, 14), was wrong: that box includes the plates' olive frames and black outlines. Matching it turned each lower scute from A's orange to olive-gold across y 757–773. The pipeline review saw the two-tone at 2x across the whole row. The scutes no longer matched A's own scute tops.

## B try 3 = v029: v028 with its lower scutes in A's orange (REJECTED for the rim and belly)

Made from v028 by Firstmate's decision on review round 2 (26 Dec 2026): keep v028's ends and outlines exactly, and recolour only the lower scutes to A's own lower-scute orange.

- Pixels: inside the seven lower scutes, v028's colour step is undone, which gives back v016's own shading. Then green and blue are corrected by smooth factors that depend only on the row, fitted so that the lit pixels follow A's lit scute pixels (fitted on y 758–782, held level below). No blur and no resampling.
- Changed against v028: 31,245 pixels, all in x 503–1174, y 758–824, and none outside v028's changed area. No outline pixel (luminance under 50 in v028) changed. The rim, the belly, both ends' drawn lines, the neck, the legs and the tail are exactly v028's.
- Changed against A: 40,805 pixels, all in x 501–1190, y 756–828. The hand area (x 1195–1260, y 545–600) has 0 changed pixels. The 328-pixel outline deviation above is inherited.
- In the changed shell area there are 0 foam-like pixels and 1 bluish pixel, the same one as in v028.

Lit-pixel colour, mean RGB. For the single rows, lit means luminance over 80 with the warm scute hue; for the row ranges, red > 200, green > 100 and blue < 60:

| Where | A | v027 | v028 | v029 |
|---|---|---|---|---|
| Central scute, x 790–880, y 760 | (217, 112, 5) | (218, 111, 2) | (216, 112, 3) | (218, 112, 6) |
| Central scute, x 790–880, y 770 | (239, 137, 10) | (239, 136, 5) | (212, 141, 18) | (239, 142, 12) |
| All scutes, x 560–1150, y 757–775 | (249, 151, 13) | (250, 146, 7) | (232, 152, 16) | (250, 151, 12) |
| All scutes, x 560–1150, y 776–815 | mostly water | (243, 124, 3) | (216, 133, 16) | (241, 136, 10) |

Producer look at 2x and 10x:

- The scutes read as one orange from top to bottom, with no olive-gold turn, and match A's scute tops beside them.
- The ends look as in v028: no cut, repeat, foam or cream fleck.
- The rim and the belly stripes still carry v028's colour step; see "Why v029 is rejected". As in v028, the neck tip looks blunt, and a faint navy tint remains inside A's own neck outline at about (540–550, 787–790).

### Why v029 is rejected

The recolour stopped at the scutes, so the mismatch moved to the border between scutes and rim. The producer first called it "a little more golden" and "slightly more olive", which understated it. The pipeline review saw at 2x and 6x:

- Rim over both legs and at the tail corner (about x 555–660 and x 1060–1188, y 785–806): golden-olive against orange scutes. Lit rim pixels at x 1160 are about (182, 106, 12), against (204, 94, 1) in v027.
- Belly stripes between the neck and the front leg (x 535–565, y 810–825): these were A's own dry pixels, not water. At y 813 their mean went from (168, 92, 16) in A to (117, 69, 13), visibly olive and darker.

## B try 4 = v030: rim and belly back in the turtle's own colours

Made from v029 by Firstmate's decision on review round 3 (26 Dec 2026):

- v028's colour step is undone everywhere outside the seven scutes: 4,117 pixels on the rim over both legs, the tail corner and the belly take back the shell's own colour from before that step, each with its own shading.
- The belly stripes between the neck and the front leg are A's own pixels again, byte for byte, in y 810–828 up to the leg outline. In the ordered box (x 535–565, y 810–825), 486 of 496 pixels equal A; the other 10 are the front leg's redrawn outline, which stays. Going past the ordered box avoids a visible step at x 565. In the row above, y 809, 37 pixels are a 50/50 mix with A, so the stripes meet the rim's shadow softly.
- v029's scutes, drawn ends and outlines are kept exactly. No blur and no resampling.

Measured:

- Against v029: 4,218 pixels changed, all in x 531–1190, y 780–828. Against A: 40,291 pixels, all in x 501–1190, y 756–828. The hand area (x 1195–1260, y 545–600) has 0 changed pixels.
- The outline deviation is still 328 pixels, as stated above.
- In the changed shell area there are 0 foam-like pixels and 1 bluish pixel, the same one as in v028.

| Mean RGB | A | v027 | v029 | v030 |
|---|---|---|---|---|
| Belly stripes, y 813, x 535–565 | (167.4, 91.3, 16.7) | (128.8, 63.0, 8.3) | (116.1, 68.5, 12.5) | (167.4, 91.3, 16.7) |
| Rim, x 1160, y 798–803 | water and shadow | (201.3, 93.5, 1.3) | (179.5, 106.3, 12.7) | (204.0, 96.5, 0.8) |

Producer look at 2x and 6x, and at 15x on the belly stripes:

- The rim and the scutes read as one orange shell, with no olive-gold left on the rim or between the neck and the front leg.
- No step, cut or foam fleck was seen where the restored stripes meet the rim and the outlines.
- Residuals: the rim is a slightly deeper orange than the scutes above it, as v016 drew it; the neck tip looks blunt; the faint navy tint inside A's own neck outline remains.

## Earlier tries v011–v025 (rejected)

These tries are by another worker. The facts below are quoted from its inventory `/home/gehariharan/firstmate-nara/data/nara-repair-f/tries-v011-v025.md` (26 Dec 2026). Each SHA-256 was re-checked against its file in `data/nara-fixes/out/d027/s008/` and matches.

| Version | SHA-256 | Base | Method | Aim | Why rejected |
|---|---|---|---|---|---|
| v011 | `e315b881f905d2c1acd9b16d7dbbaf5a7e24656582798c47165e66cd8013dd54` | v010 | plain pixels | A hand | near-twin of v012 with a round grey blob and orange hand pixels remaining |
| v012 | `c4c66f140b9e98dec532b59901b2041a1e9f6fd7a1bead38a09203571884b9fe` | v010 | plain pixels | A hand | independent check: round grey blob, orange fringe on the hand, and grey spill onto the snake |
| v013 | `fd46c6d1ae23cf2714a149f60f33bab7e2ffe4339bb21e22f5f9af85bdaf7683` | v012 | ImageGen-assisted turtle-band composite | B turtle band | hard/visible patch seams at the turtle-band edges |
| v014 | `355c19a0d4f6879cafbdb779741311cacef82fedbbd083a150ce9cb6ab0f91ee` | v010 | plain pixels | A hand | hand mask/recolor incomplete and left orange fringe; superseded by v015 |
| v015 | `911619e99643adf2e0eff749feca3363f0a7d1e09633cb28b2570757012bc279` | v010 | plain pixels | A hand | independent check: orange fringe on the hand's left side, top, and wrist |
| v016 | `4c77ad5dac248094c411527986871f81f675f4aba07bd47aff19b8eba86afae8` | v015 | ImageGen try 4 plus pixel composite | B turtle band | blurred band and white streak at the left join, and smeared water/foam at the right join |
| v017 | `cda5a1eaaf94b0d3877fe6683be9bcd6564230e1a7949133dc442d8f0820f461` | v015 | ImageGen try 4 plus pixel composite | B turtle band | ghosting and soft/blurred joins at the turtle-band edges |
| v018 | `c44928295862ec9b6930ebaa798388023e8785287aff84a5c4d67b2fdf5eca65` | v015 | plain pixels | A hand | orange fringe remained and the recolor still missed parts of the hand |
| v019 | `cbab6082cc9cd3ad153d243955e4bbe930d7f4c9624071aff0fefa051a67ec58` | v015 | plain pixels | A hand | orange fringe remained and the recolor still missed parts of the hand |
| v020 | `073323147cb97f0088b7f3c353b7571ff960446970eff3e2d44534376dec5c1b` | v015 | plain pixels | A hand | orange fringe remained and the recolor still missed parts of the hand |
| v021 | `ca964efafe9a968152847e96eb8fbd1ac3c5b00634d074d1f8f6cef787e603dc` | v015 | plain pixels | A hand | the small recolor pass did not remove the orange fringe |
| v022 | `fddf473cdbc2988639064c9c3bce4e385c4289f9c33cc83070ec3e54ef9bf0e5` | v015 | plain pixels | A hand | orange fringe remained at the hand edge/wrist |
| v023 | `032c84035327cc41e5cb091650521f7f01414b17f518fa314bebaeb8e292b5cc` | v015 | plain pixels | A hand | orange fringe remained at the hand edge/wrist |
| v024 | `3ed4c0f89bc1d3a1df73dad3af154cfb1327c5accf8d933b5cb21b82f0703153` | v010 | plain pixels | A hand | hand recolor had a visible hard boundary and left orange skin at the wrist |
| v025 | `7674d6924281519e7bd132aeef4820b3bd6f75dbedcbd2e43057ed25725b559f` | v010 | plain pixels | A hand | hand recolor had a visible hard boundary and left orange skin at the wrist |

v016 is rejected as a finished picture. Its band pixels are the base of all B tries by Firstmate's order.

## Findings on record

Carried forward from v010 into v026, v027, v028, v029 and v030. The snake, asura and Vishnu areas are byte-identical to v010 in all five. The turtle's legs are too in v026 and v027; in v028, v029 and v030 the leg interiors are unchanged, only outline-fringe pixels changed, and the visible leg count is the same:

- `SNAKE-TRACE` and `TURTLE-LEG`: accepted as they are in message 182; no repair.
- `ASURA-COUNT`: no repair ordered.
- `VISHNU-PRESENCE`: needs the owner's review.

New on these versions:

- `D027-S008-v026-ELDER-HAND` (pass): the independent check passed the hand, with the minor texture note above.
- `D027-S008-v027-DRY-SHELL` (needs-fix): rejected for its two ends and its colour. Do not use v027; v030 replaces it.
- `D027-S008-v027-HAND`, `D027-S008-v028-HAND`, `D027-S008-v029-HAND` and `D027-S008-v030-HAND` (pass): the hand area of each equals A exactly, so each carries A's hand result.
- `D027-S008-v028-DRY-SHELL` (needs-fix): rejected for the two-tone in its lower scutes. Do not use v028; v030 replaces it.
- `D027-S008-v028-OUTLINE-DEVIATION`, `D027-S008-v029-OUTLINE-DEVIATION` and `D027-S008-v030-OUTLINE-DEVIATION` (resolved): 328 outline-fringe pixels differ from A; accepted by Firstmate.
- `D027-S008-v029-DRY-SHELL` (needs-fix): rejected for the olive-gold left on the rim and belly. Do not use v029; v030 replaces it.
- `D027-S008-v030-DRY-SHELL` (uncertain): producer reports one dry shell, clean ends as in v028, and scutes, rim and belly in the turtle's own colours.
- `D027-S008-v030-INDEPENDENT-CHECK` (needs-human-review): the independent check of v030's ends, foam, seams and colour is still to come.
