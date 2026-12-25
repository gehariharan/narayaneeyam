# D052 S002 v009 inspection

Reviewer: Claude (review-fix worker). Inspected individually at native resolution, 1672 × 941, with 3x to 10x enlarged crops of the boys' arms, hands, feet, cloth and the upper-left boy's mouth, beside v007 and v008.
Candidate `artifacts/d052/s002/landscape/candidate-v009.png` SHA-256 `5c797622d54debbdb14f870a36a040420e5a575a54f52f08b7e7dd1ba24d4d3b`. Durable copy `/home/gehariharan/firstmate-nara/data/nara-fixes/out/d052/s002/candidate-v009.png`.
Base `candidate-v007.png` SHA-256 `1c102b74d07ee29c33b4268b80e095b4a789299ab7ebfafe8ec533d69bc615be`, kept beside it as `original-v007.png`. v009 was made from v007, not from the rejected v008.
The candidate keeps the base dimensions; the native pixel dimensions remain short of 600 dpi at A5 size and were not upscaled.

Tool record: no image model was used for v008 or v009. 52-2 has 10 Codex ImageGen outputs in all (see the v007 record), over the 4-per-tool limit, which is disclosed. v009 is plain pixel work in PIL, script `/home/gehariharan/firstmate-nara/data/nara-fix-f/pixel-clean-d052-s002-v009.py`; rerunning it reproduces the checksum above. Nano Banana was not used.

What the script did, on v007:
1. Orange-gold speckles were replaced by the local 7x7 median colour only inside a flood-filled mask of brown skin, bounded by the outlines: the right boy's hands, shins and feet, and the foreground boy's raised hand, forearm, legs and feet.
2. The upper-left boy's staff arm, back patch and second arm were pulled to his body colour, inside his flood-filled skin only, as in v008.
3. The orange block and gold flecks on his mouth and chin (x 321-338, y 252-285) were set to his cheek colour, as in v008.

Measured on the exact files: 6,810 pixels differ from v007 (0.43 percent of the picture), and none lie outside the skin and mouth repair mask. The places v008 damaged are identical to v007: the foreground boy's cloth (x 159-245, y 686-758), the right boy's cloth (x 772-774, y 561-605, and (808,673)) and the petals (x 40-90, y 864-900).

Count, enlarged: four people with four heads and eight arms; seven hands visible (the upper-left boy's second hand is hidden behind the foreground boy's raised hand); six legs and feet visible. No calves, tusks or serpents. Krishna was not edited.
The calf note is answered: Krishna searches with the half-eaten rice ball and no calves are in the scene.

Skin colour (R minus B, mean of 3x3 pixels): the upper-left boy's staff arm at (190,385) is 130 and his second arm at (345,400) is 130, against 126 on his back at (260,320). The hard seam at x 205 is gone.

Still open:
- Orange dots remain on one finger of the right boy's lowered hand, about x 724-731, y 575-586. v008 had fewer there.
- The speckle step left small dull marks on fingertips: the right boy's outstretched hand near (1028,520), (1052,532) and (1034,543), and his lowered hand near (712,572) and (748,583). v007 has none of these.
- The foreground boy's front foot and the right boy's rear foot still show about four toes, as in v007. Krishna's smaller foot is still uncertain.
- A few pale flecks remain beside the gold bangle on the foreground boy's wrist, about x 352-368, y 425-439. The bangle remnant was kept.
- The upper-left boy's lower lip is plain skin colour with one faint pink mark, and the mouth patch leaves a faint straight edge at x 321 above the lip and on the chin.
- The staff hand has a very faint tone step near its top edge.
No lettering, signature, logo, watermark or border is visible.

Before/after sheet, rebuilt 2026-12-25: `/home/gehariharan/firstmate-nara/data/nara-fixes/sheets/d052-before-after.jpg`, SHA-256 `9a2c2c617ee4f2de1cc36028b680b6226af96b6e3130aecec04c74d292360e5b`. It shows 52-2 original v002 against v009 and 52-8 original v006 against v009.

Outcome: needs-fix for the finger dots, fingertip marks and four-toed feet; the bangle flecks, mouth and staff-hand tone are uncertain.

This is not art approval. Interim record: independent checker pending; not final.
