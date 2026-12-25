# D052 S002 v009 inspection

Reviewer: Claude (review-fix worker). Inspected individually at native resolution, 1672 × 941, with 3x to 10x enlarged crops of the boys' arms, hands, feet, cloth and the upper-left boy's mouth, beside v007 and v008.
Candidate `artifacts/d052/s002/landscape/candidate-v009.png` SHA-256 `5c797622d54debbdb14f870a36a040420e5a575a54f52f08b7e7dd1ba24d4d3b`. Durable copy `/home/gehariharan/firstmate-nara/data/nara-fixes/out/d052/s002/candidate-v009.png`.
Base `candidate-v007.png` SHA-256 `1c102b74d07ee29c33b4268b80e095b4a789299ab7ebfafe8ec533d69bc615be`, kept beside it as `original-v007.png`. v009 was made from v007, not from the rejected v008.
The candidate keeps the base dimensions; the native pixel dimensions remain short of 600 dpi at A5 size and were not upscaled.

Tool record: no image model was used for v008 or v009. 52-2 has 10 Codex ImageGen outputs in all (see the v007 record), over the 4-per-tool limit, which is disclosed. v009 is plain pixel work in PIL, script `/home/gehariharan/firstmate-nara/data/nara-fix-f/pixel-clean-d052-s002-v009.py`; rerunning it reproduces the checksum above. Nano Banana was not used.

What the script did, on v007:
1. Orange-gold speckles were replaced by the local 7x7 median colour only inside a flood-filled mask of brown colour: the right boy's hands, shins and feet, and the foreground boy's raised hand, forearm, legs and feet. The mask is not only skin: some of the script's start points sit on ground of a similar brown, so it also covers patches of ground and plants beside the foreground boy's legs.
2. The upper-left boy's staff arm, back patch and second arm were pulled to his body colour, inside his flood-filled skin only, as in v008.
3. The orange block and gold flecks on his mouth and chin (x 321-338, y 252-285) were set to his cheek colour, as in v008.

Measured on the exact files: 6,810 pixels differ from v007 (0.43 percent of the picture), and zero pixels differ outside the repair mask. Inside the mask, 83 of the changed pixels are ground or plants, not skin (listed below). The places v008 damaged are identical to v007: the foreground boy's cloth (x 159-245, y 686-758), the right boy's cloth (x 772-774, y 561-605, and (808,673)) and the petals (x 40-90, y 864-900).

Count, enlarged: four people with four heads and eight arms; seven hands visible (the upper-left boy's second hand is hidden behind the foreground boy's raised hand); six legs and feet visible. No calves, tusks or serpents. Krishna was not edited.
The calf note is answered: Krishna searches with the half-eaten rice ball and no calves are in the scene.

Skin colour (R minus B, mean of 3x3 pixels): the upper-left boy's staff arm at (190,385) is 130 and his second arm at (345,400) is 130, against 126 on his back at (260,320). The hard seam at x 205 is gone.

Still open:
- Orange dots remain on one finger of the right boy's lowered hand, about x 724-731, y 575-586. v008 had fewer there.
- The speckle step left small dull marks on fingers and toes, none of them in v007. Right boy: outstretched hand near (1028,520), (1052,532) and (1034,543), lowered hand near (712,572) and (748,583), and front toe near (919,758). Foreground boy: raised fingers at about x 299-322, y 414-431, rear toes at about x 98-110, y 854-866, and front toes at about x 256-276, y 905-911.
- The speckle step also dulled 83 pixels of ground and plants beside the foreground boy's legs: x 32-45, y 752-769 (25 pixels) and x 62-65, y 758-759 (6), left of the bent leg; x 124-131, y 827-830 (11), between the legs; and x 246-282, y 860-875 (41), above the front foot. For example, (125,828) went from (224,131,71) to (191,106,56). The marks are hard to see at normal size.
- The foreground boy's front foot and the right boy's rear foot still show about four toes, as in v007; the foreground boy's rear foot (about x 95-115, y 850-865) and the right boy's front foot (about x 900-922, y 745-765) each show about three. The independent checker counted five on each foot, so the counts disagree and the owner should judge them. Krishna's smaller foot is still uncertain.
- A few pale flecks remain beside the gold bangle on the foreground boy's wrist, about x 352-368, y 425-439. The bangle remnant was kept.
- The foreground boy's upper lip near (321,471) and the right boy's near (934,361) each still have a small greyish mark from the earlier recolour. The pixels are identical to v007, and v003 has no such marks.
- A small peach sliver below the upper-left boy's cloth, about x 185-200, y 486-501, may be cloth or skin; unchanged from v007.
- The rice grip hides its thumb, and the staff grip, forehead-shading hand and right boy's outstretched hand have overlapped or small digits whose exact counts are not clear, as in v007.
- The upper-left boy's lower lip is plain skin colour with one faint pink mark, and the mouth patch leaves a faint straight edge at x 321 above the lip and on the chin.
- The staff hand has a very faint tone step near its top edge.
No lettering, signature, logo, watermark or border is visible.

Before/after sheet, rebuilt 2026-12-25: `/home/gehariharan/firstmate-nara/data/nara-fixes/sheets/d052-before-after.jpg`, SHA-256 `9a2c2c617ee4f2de1cc36028b680b6226af96b6e3130aecec04c74d292360e5b`. It shows 52-2 original v002 against v009 and 52-8 original v006 against v009.

Outcome: needs-fix for the greyish marks on the two boys' upper lips, the finger dots, finger and toe marks, ground and plant pixels and the two boys' four feet, which show about three or four toes each; the bangle flecks, peach sliver, upper-left boy's mouth, staff-hand tone, overlapping finger counts and Krishna's smaller foot are uncertain.

Record correction, 2026-12-25: the first version of this report said only skin and the mouth were changed, and listed fingertip marks on the right boy only. Both are corrected above. A later correction the same day added the two lip marks, the peach sliver and the overlapping finger counts, which are carried over from v007 and had been left out.

This is not art approval. The independent check failed v009 (data/nara-recheck-book-2/report.md, section 1) for gold specks round the foreground boy's wrist, a striped gold patch on a finger of the right boy, flat skin without paper texture, and jagged outlines on the rear and right boys. Firstmate's final choice is v011, which replaces nothing until the owner decides.
