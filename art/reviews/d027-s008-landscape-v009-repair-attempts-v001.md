# D027 S008 v009 snake repair attempts

- Status: 8 ImageGen outputs in total; 7 rejected (tries 1–6 and 8); try 7 is v010, candidate, not selected. Independent check (2026-12-26): FAULT. Outcome needs-fix. By Firstmate's decision (message 182), v010 is the candidate shown to the owner beside v009. The snake and the turtle are accepted as they are (the turtle's far rear leg is hidden behind the body, as in the approved 27-7 and 27-10). The one repair ordered, the grey elder deva's hand recolour, was made in v026; see `d027-s008-landscape-v026-v027-pixel-repair-v001.md`.
- Base: external `candidate-v009.png`, SHA-256 `0f89280d672392a8e1cb08b1f10e645e79f25793ececc554a593ca9488bee18c`.
- Tool: Codex native ImageGen, eight calls total. Tries 1–4 each used a crop of v009 plus an approved D027 S010 v012 wrapping reference. No paid key or image API.
- Goal in tries 1–4: replace only the loose S with close, level, stacked Vasuki coils that pass behind the mountain edges, retaining v009’s cream/ochre snake colors.
- Result shared by tries 1–4: the coil pattern became more orderly, but the model redrew the mountain rock and nearby puller/hand details. The crops did not register to the v009 rock outlines or preserve the snake-to-hand contacts. A tight soft mask could not isolate the coils without covering changed rock or outlines. No output was composited into a candidate.

## Tries 1–4 (all rejected)

1. `/home/gehariharan/.codex/generated_images/01a2b0ee-5d51-7d33-a0f3-5bdf32351b5c/exec-4a6f8561-d90f-4d0f-93aa-eaaa4d3cdd91.png` — first 900×760 crop pass; five broad stacked coils, but full crop composition and mountain/pullers changed. Rejected.
2. `/home/gehariharan/.codex/generated_images/01a2b0ee-5d51-7d33-a0f3-5bdf32351b5c/exec-cb9dff6b-f640-4839-aeff-9edbbd30cde7.png` — tighter coil crop; stacked coils, but mountain and the nearby puller/hand were redrawn and the output framing changed. Rejected.
3. `/home/gehariharan/.codex/generated_images/01a2b0ee-5d51-7d33-a0f3-5bdf32351b5c/exec-3ef9d76e-de79-4624-87c7-bbb34b4360ad.png` — localized prompt; coils improved, but mountain rock, foliage and hand contact were altered. Rejected.
4. `/home/gehariharan/.codex/generated_images/01a2b0ee-5d51-7d33-a0f3-5bdf32351b5c/exec-6533cc40-f2c3-42fe-96b4-45f7f59ec1d0.png` — latest four-coil pass; stacked winding is clear, but rock and surrounding figure details still differ from v009 and the snake/hand join cannot be safely registered. Rejected.

Try 4 was inspected at full resolution. v009 remains unchanged.

## Authorization

Firstmate's decision, 26 Dec 2026, message 181:

> 27-8: the owner asked for this repair, so it is not left as it is. Do (a), 2 tries: only the mountain's middle band, snake ends and pullers' hands kept from v009. If (a) fails, do (c) without asking again, 2 tries: repaint 27-8 as a whole picture, starting from the approved 27-10 v012 ... snake in 27-8's orange. ... He sees it beside v009 before anything is selected.

This authorization preceded tries 5–8. It permits those tries (two for (a), two for (c)) and the whole-scene repaint, which is why v010 is not pixel-identical to v009.

Firstmate's decision after the independent check, 26 Dec 2026, message 182:

> 27-8: I looked at v010 myself. The wrapping reads the same as the approved 27-10, and it answers the owner's note, so do not redraw a crossing or touch the snake: hand-drawn joins there would do more harm. The turtle also stays; its far rear leg is hidden behind the body, the same as in the approved 27-7 and 27-10. Only one fix: recolour the grey elder deva's orange hand to his own grey skin by plain pixels, outline kept, everything else byte-identical. Then a short check of that hand. New version number. I am showing v010 to the owner now beside v009; the hand fix follows in the version that is selected.

This decision accepts the snake and the turtle as they are and orders one repair, the hand recolour. It does not name the asura puller count and orders no repair for it. v010 remains a candidate, not selected or approved, and the observed faults stay on record. The owner's later note on v010 is in `d027-s008-landscape-v026-v027-pixel-repair-v001.md` (message 184).

## Tries 5–8

5. `/home/gehariharan/.codex/generated_images/01a2b0ee-5d51-7d33-a0f3-5bdf32351b5c/exec-87e0f2b2-e76a-4eaf-8437-1c68b96a01e9.png` — (a), middle-band crop excluding the serpent ends and hands; mountain rock redrawn and edge registration lost, not composited. Rejected.
6. `/home/gehariharan/.codex/generated_images/01a2b0ee-5d51-7d33-a0f3-5bdf32351b5c/exec-4f312dc0-b196-4f92-b4ec-0a81bff4e5bb.png` — (a), second middle-band crop; same failure, not composited. Rejected.
7. `/home/gehariharan/.codex/generated_images/01a2b0ee-5d51-7d33-a0f3-5bdf32351b5c/exec-01ee5be8-a571-4944-a5fd-19c0f3f2e603.png` — (c), full-scene repaint from approved D027 S010 v012 with v009 as reference; energy rays, no rain, dark cloud or poison smoke. Two separate stacked level rings lie on the mountain, with no crossover between them. The head-side body (about x 670, y 580) and the tail-side body (about x 940, y 580) both tuck under the lower ring on the front face of the mountain; neither passes around an edge. A head-to-tail trace is not established. v010 (SHA-256 `ddb00b74bfdbc8a4c9e2cf83bce7afdb895b9127b7085f6867b6da146f7f954d`): candidate, not selected; needs-fix after the independent check.
8. `/home/gehariharan/.codex/generated_images/01a2b0ee-5d51-7d33-a0f3-5bdf32351b5c/exec-dc48832d-2d0a-42d5-a0dd-0dc55f796afa.png` — (c), full-scene repaint; the serpent returned to a loose S. Rejected.

The hand recolour was made in v026; see `d027-s008-landscape-v026-v027-pixel-repair-v001.md`. No selection, approval or publication was made.
