# D052 S002 v008 inspection

Reviewer: Claude (review-fix worker). Inspected individually at native resolution, 1672 × 941, with 3x to 8x enlarged crops of the boys' arms, hands, feet and the upper-left boy's mouth, beside v007.
Candidate `artifacts/d052/s002/landscape/candidate-v008.png` SHA-256 `0fdee4d3fd528a6189199d403d2d44d3100c191a2934c76f67f19e56c899273e`. Durable copy `/home/gehariharan/firstmate-nara/data/nara-fixes/out/d052/s002/candidate-v008.png`.
Base `candidate-v007.png` SHA-256 `1c102b74d07ee29c33b4268b80e095b4a789299ab7ebfafe8ec533d69bc615be`, copied beside it as `original-v007.png`.
The candidate keeps the base dimensions; the native pixel dimensions remain short of 600 dpi at A5 size and were not upscaled.

Tool record: no image model was used for v008. Firstmate decided that 52-2 gets no more image tries, because the 10 Codex ImageGen outputs already made for 52-2 (see the v007 record) are over the 4-per-tool limit, which is disclosed. v008 is plain pixel work in PIL (median filter and colour shift), script `/home/gehariharan/firstmate-nara/data/nara-fix-f/pixel-clean-d052-s002.py`. Nano Banana was not used.

What the script did, on v007:
1. Orange-gold speckles were replaced by the local 7x7 median colour over whole rectangles, not only the boys' skin, so bright cloth, petals, leaves and ground beside dark outlines were changed too. The rectangles cover the right boy's outstretched hand, shins and front foot (x 690-1075, y 490-790), the foreground boy's raised hand and forearm (x 290-410, y 380-520) and his bent rear foot and lower leg (x 30-300, y 640-930). The small gold bangle on the foreground boy's wrist, about x 355-372, y 428-450, was left in place.
2. The upper-left boy's pale skin was pulled to his body colour: the staff arm and hand, the back patch with the hard seam at about x 205, and the second arm from shoulder to forearm (x 150-385, y 300-450, filled outward from his back, both forearms and the elbow, never past an outline or the cream cloth). Dark outline pixels were left alone.
3. The upper-left boy's mouth (x 321-338, y 252-285): the hard-edged orange block and gold flecks on the lower lip and chin were set to his cheek colour. His lower lip is therefore plain skin colour, not a drawn lip; a single faint pink mark remains at the mouth line, and the patch leaves a faint straight edge at x 321 above the lip and on the chin.

Measured: 9,846 pixels differ from v007 (0.63 percent of the picture). Zero pixels differ outside the union of the edit boxes. Size 1672 × 941 RGB, same as v007. Only the pixels outside the boxes are byte-identical to v007; clothing, plants, flowers and ground inside the boxes did change.

Damage from step 1, none of it in v007:
- Foreground boy's cream cloth: brown smudges within about x 159-172, y 712-758 and x 235-245, y 686-742. For example, (244,740) went from (255,220,155) to (122,76,44).
- Right boy's cream cloth: dark flecks at about x 772-774, y 561-605, and at (808,673).
- Flower petals at about x 40-90, y 864-900, with nearby leaves and ground. For example, (86,897) went from (255,220,129) to (106,89,47).
- Edges of the orange and red cloth, and some toe and finger tips.
- Foreground boy's face: 18 pixels dulled at the eye (x 302-303, y 452), nose (x 326-327, y 458-460), upper lip (x 317-321, y 471-473) and lower lip and chin (x 320-321, y 477-480). The small greyish mark v007 had on his upper lip became a dull brown patch; for example, (321,472) went from (167,139,98) to (93,60,40).

Carried over from v007, not repaired:
- The right boy's upper lip still has a small greyish mark near (934,361); his face is identical to v007.
- A small peach sliver below the upper-left boy's cloth, about x 185-200, y 486-501, may be cloth or skin.
- A few pale flecks remain beside the gold bangle on the foreground boy's wrist, about x 352-368, y 425-439.
- The rice grip hides its thumb, and the staff grip, forehead-shading hand and right boy's outstretched hand have overlapped or small digits whose exact counts are not clear, as in v007.

Count, enlarged: four people with four heads and eight arms; seven hands visible (the upper-left boy's second hand is hidden behind the foreground boy's raised hand); six legs and feet visible. No calves, tusks or serpents. Krishna was not edited.
The right boy's lowered hand shows a thumb and four fingers and the foreground boy's lowered hand a thumb and four fingers, as before; most pale dots on the right boy's fingers are gone, but some remain on one finger at about x 725-731, y 575-581.
Feet are unchanged in shape. The foreground boy's front foot and the right boy's rear foot still show about four toes, and the foreground boy's rear foot (about x 95-115, y 850-865) and the right boy's front foot (about x 900-922, y 745-765) each show about three; v007's toe findings are not repaired, and Krishna's smaller foot is still uncertain. Armlets and bangles removed earlier stay missing, which firstmate accepted.

Skin colour (R minus B, mean of 3x3 pixels): the upper-left boy's staff-arm elbow at (190,385) went from 173 to 130 and at (195,375) from 153 to 128; his second arm at (345,400) from 174 to 130 and at (350,415) from 173 to 130. His back at (260,320) is 126 and the other boys read 116 to 125, so his arms now match his body. No hard seam is visible at x 205.
Remaining at 4x: the staff hand has a very faint tone step near its top edge, and the second arm reads a little lighter than the back near the foreground boy's hand. Both are small. Not independently checked yet.

The earlier before/after sheet that showed v008 (SHA-256 `d1ec97fa02719b40f6d3500ba574d7d7434f9bba23625f4cbf3cc581d564d09f`) was replaced on 2026-12-25; the v009 report gives the current sheet.

Outcome: needs-fix. v008 is a rejected try because of the cloth and plant damage, and v009 was made in its place. v009 failed the independent check; Firstmate's final choice is v011, and nothing is replaced until the owner decides. The foreground boy's dulled face, the right boy's lip mark, the leftover finger dots and the toe findings also need fixing. The mouth patch, arm tone, wrist flecks, peach sliver, overlapping finger counts and Krishna's smaller foot are uncertain.

Record correction, 2026-12-25: the changed-pixel count, the claim that clothing and ground were untouched, and the claim that the finger dots were gone were wrong in the first version of this report and are corrected above. A later correction the same day added the foreground boy's face damage and the items carried over from v007, which this report had left out.

This is not art approval. The independent check did not judge this version; it failed v009, made from v007 (data/nara-recheck-book-2/report.md, section 1). Firstmate's final choice is v011, which replaces nothing until the owner decides.
