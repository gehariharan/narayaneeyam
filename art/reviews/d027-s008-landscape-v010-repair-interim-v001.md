# D027 S008 v010 repair inspection (INTERIM)

- Status: candidate, not selected, from step (c) authorized below. Independent check (2026-12-26): FAULT. Outcome needs-fix, pending Firstmate's decision. v010 must not go to the owner as currently selected. Owner comparison beside v009 pending. Not approved.
- Base/reference: approved D027 S010 v012 for scene, plus D027 S008 v009 for golden energy and orange Vasuki cues.
- Tool and try count: Codex native ImageGen. 8 outputs in total, 7 rejected: crop tries 1–4, step (a) middle-band tries 5–6 and step (c) whole-image try 8. This is try 7, also step (c). Exact output copied without resizing from `/home/gehariharan/.codex/generated_images/01a2b0ee-5d51-7d33-a0f3-5bdf32351b5c/exec-01ee5be8-a571-4944-a5fd-19c0f3f2e603.png`.
- Candidate: external `candidate-v010.png`, 1672×941.
- Compared to v009: whole-scene repaint, so no pixel-identity claim. Golden energy rays are present; rain, dark cloud and poison smoke are absent. Snake and whole-picture colour are measured below against the exact v009 file (SHA-256 `0f89280d…`).

## Authorization

Firstmate's decision, 26 Dec 2026, message 181:

> 27-8: the owner asked for this repair, so it is not left as it is. Do (a), 2 tries: only the mountain's middle band, snake ends and pullers' hands kept from v009. If (a) fails, do (c) without asking again, 2 tries: repaint 27-8 as a whole picture, starting from the approved 27-10 v012 ... snake in 27-8's orange. ... He sees it beside v009 before anything is selected.

This authorization preceded tries 5–8. It permits those tries (two for (a), two for (c)) and the whole-scene repaint, which is why v010 is not pixel-identical to v009. v010 is a candidate, not selected. The independent check found faults, and the owner's comparison beside v009 is still pending.

## Focused observations

- Snake trace: Two separate stacked level rings lie on the mountain, with no crossover between them. The head-side body (about x 670, y 580) and the tail-side body (about x 940, y 580) both tuck under the lower ring on the front face of the mountain; neither passes around an edge. A head-to-tail trace is not established. The required wrapping behind the mountain at both edges and one continuous traceable body are therefore not shown.
- Hands and anatomy: Vishnu has four attached arms and four visible hands. The pulling groups are distinct; the asuras grip the head-side body and the devas the tail-side body. There are four asura pullers and five deva pullers in the foreground rows; arms are mostly paired, but several forearms/hands overlap the rope or each other. Individual finger counts and all feet cannot be verified confidently at this overview; they remain unverified.
- Scene differences: the turtle and mountain are redrawn, and both crowds and pullers have different details from v009. v009 has five asura pullers and five deva pullers; v010 has four and five, so one asura puller was lost in the repaint. This follows the full repaint authorized in message 181, which supersedes the original localized target.
- Snake colour: mean RGB of the snake body is (218, 150, 66) in v009 and (219, 139, 57) in v010, each pooled over four rectangles that include scales, belly and scale outlines (width×height+x+y). v009: 180×36+740+606, 120×30+740+500, 40×22+630+610 and 40×22+1490+606. v010: 180×36+740+484, 180×36+740+538, 40×22+590+568 and 40×22+1490+566. The regions are comparable, not identical, because the snake lies differently in each picture; no exact colour match is claimed.
- Whole-picture colour: As supplied by Firstmate, whole-picture mean RGB is v010 (168.3, 127.8, 67.2) and v009 (166.2, 126.9, 68.0), with colour and style consistent. Measured on the exact files, the two labels are the other way round: v009 is (168.3, 127.8, 67.2) and v010 is (166.2, 126.9, 68.0). The difference is at most about 2 levels per channel.
- Output: try 7 was put forward as the candidate because try 8's snake returns to a loose S. No selection, approval or publication.

## Independent check (2026-12-26): FAULT

- The turtle has three visible legs; the far rear leg is missing, as in v009.
- The grey elder deva has one orange hand on a grey arm (about x 1218–1245, y 545–590). v009's elder has the same mismatch.

Outcome needs-fix, pending Firstmate's decision. No new image tries were made.

## Open findings

- `D027-S008-v010-SNAKE-TRACE` (needs-fix): Two separate stacked level rings lie on the mountain, with no crossover between them. The head-side body (about x 670, y 580) and the tail-side body (about x 940, y 580) both tuck under the lower ring on the front face of the mountain; neither passes around an edge. A head-to-tail trace is not established.
- `D027-S008-v010-TURTLE-LEG` (needs-fix): The turtle has three visible legs; the far rear leg is missing, as in v009.
- `D027-S008-v010-ELDER-HAND` (needs-fix): The grey elder deva has one orange hand on a grey arm (about x 1218–1245, y 545–590). v009's elder has the same mismatch.
- `D027-S008-v010-ASURA-COUNT` (needs-fix): v009 has five asura pullers and five deva pullers; v010 has four and five, so one asura puller was lost in the repaint.
- `D027-S008-v010-VISHNU-PRESENCE` (needs-human-review): carried forward from `D027-S008-v009-VISHNU-PRESENCE`. A four-armed Vishnu is shown, but scene contract 8 says no second Vishnu figure, the plan shows his presence only as radiance, and d027-vishnu lists four arms only for S2-S4 and S9. Have the owner confirm or reject this departure on the exact candidate before any approval.
