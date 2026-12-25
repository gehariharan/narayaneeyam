# D052 S002 v008 inspection

Reviewer: Claude (review-fix worker). Inspected individually at native resolution, 1672 × 941, with 3x to 8x enlarged crops of the boys' arms, hands, feet and the upper-left boy's mouth, beside v007.
Candidate `artifacts/d052/s002/landscape/candidate-v008.png` SHA-256 `0fdee4d3fd528a6189199d403d2d44d3100c191a2934c76f67f19e56c899273e`. Durable copy `/home/gehariharan/firstmate-nara/data/nara-fixes/out/d052/s002/candidate-v008.png`.
Base `candidate-v007.png` SHA-256 `1c102b74d07ee29c33b4268b80e095b4a789299ab7ebfafe8ec533d69bc615be`, copied beside it as `original-v007.png`.
The candidate keeps the base dimensions; the native pixel dimensions remain short of 600 dpi at A5 size and were not upscaled.

Tool record: no image model was used for v008. Firstmate decided that 52-2 gets no more image tries, because the 10 Codex ImageGen outputs already made for 52-2 (see the v007 record) are over the 4-per-tool limit, which is disclosed. v008 is plain pixel work in PIL (median filter and colour shift), script `/home/gehariharan/firstmate-nara/data/nara-fix-f/pixel-clean-d052-s002.py`. Nano Banana was not used.

What the script did, on v007:
1. Orange-gold speckles inside the boys' skin were replaced by the local 7x7 median skin colour: the right boy's outstretched hand, shins and front foot (x 690-1075, y 490-790), the foreground boy's raised hand and forearm (x 290-410, y 380-520) and his bent rear foot and lower leg (x 30-300, y 640-930). The small gold bangle on the foreground boy's wrist, about x 355-372, y 428-450, was left in place.
2. The upper-left boy's pale skin was pulled to his body colour: the staff arm and hand, the back patch with the hard seam at about x 205, and the second arm from shoulder to forearm (x 150-385, y 300-450, filled outward from his back, both forearms and the elbow, never past an outline or the cream cloth). Dark outline pixels were left alone.
3. The upper-left boy's mouth (x 321-338, y 252-285): the hard-edged orange block and gold flecks on the lower lip and chin were set to his cheek colour. His lower lip is therefore plain skin colour, not a drawn lip; a single faint pink mark remains at the mouth line.

Measured: 8,818 pixels differ from v007 (0.56 percent of the picture). Zero pixels differ outside the union of the edit boxes. Size 1672 × 941 RGB, same as v007. Outlines, clothing, Krishna, forest and ground are byte-identical to v007.

Count, enlarged: four people with four heads and eight arms; seven hands visible (the upper-left boy's second hand is hidden behind the foreground boy's raised hand); six legs and feet visible. No calves, tusks or serpents. Krishna was not edited.
The right boy's lowered hand shows a thumb and four fingers and the foreground boy's lowered hand a thumb and four fingers, as before; the pale dots on the right boy's fingers are gone.
Feet are unchanged in shape. The foreground boy's front foot and the right boy's rear foot still show about four toes; v007's toe findings are not repaired, and Krishna's smaller foot is still uncertain. Armlets and bangles removed earlier stay missing, which firstmate accepted.

Skin colour (R minus B, mean of 3x3 pixels): the upper-left boy's staff-arm elbow at (190,385) went from 173 to 130 and at (195,375) from 153 to 128; his second arm at (345,400) from 174 to 130 and at (350,415) from 173 to 130. His back at (260,320) is 126 and the other boys read 116 to 125, so his arms now match his body. No hard seam is visible at x 205.
Remaining at 4x: the staff hand has a very faint tone step near its top edge, and the second arm reads a little lighter than the back near the foreground boy's hand. Both are small. Not independently checked yet.

Before/after sheet, rebuilt 2026-12-25: `/home/gehariharan/firstmate-nara/data/nara-fixes/sheets/d052-before-after.jpg`, SHA-256 `d1ec97fa02719b40f6d3500ba574d7d7434f9bba23625f4cbf3cc581d564d09f`. It shows 52-2 original v002 against v008 and 52-8 original v006 against v009. It replaces the sheet hash quoted in the 52-8 v009 record.

This is not art approval. Interim record: independent checker pending; not final.
