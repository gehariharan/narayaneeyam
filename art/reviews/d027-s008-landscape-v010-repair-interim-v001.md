# D027 S008 v010 repair inspection (INTERIM)

- Status: candidate, not selected, from step (c) authorized below. Independent check (2026-12-26): FAULT. Outcome needs-fix, pending Firstmate's decision. Owner comparison beside v009 pending. Not approved.
- Base/reference: approved D027 S010 v012 for scene, plus D027 S008 v009 for golden energy and orange Vasuki cues.
- Tool and try count: Codex native ImageGen. 8 outputs in total, 7 rejected: crop tries 1–4, step (a) middle-band tries 5–6 and step (c) whole-image try 8. This is try 7, also step (c). Exact output copied without resizing from `/home/gehariharan/.codex/generated_images/01a2b0ee-5d51-7d33-a0f3-5bdf32351b5c/exec-01ee5be8-a571-4944-a5fd-19c0f3f2e603.png`.
- Candidate: external `candidate-v010.png`, 1672×941.
- Compared to v009: whole-scene repaint, so no pixel-identity claim. Golden energy rays are present; rain, dark cloud and poison smoke are absent. Snake colour is measured below.

## Authorization

Firstmate's decision, 26 Dec 2026, message 181:

> 27-8: the owner asked for this repair, so it is not left as it is. Do (a), 2 tries: only the mountain's middle band, snake ends and pullers' hands kept from v009. If (a) fails, do (c) without asking again, 2 tries: repaint 27-8 as a whole picture, starting from the approved 27-10 v012 ... snake in 27-8's orange. ... He sees it beside v009 before anything is selected.

This authorization preceded tries 5–8. It permits those tries (two for (a), two for (c)) and the whole-scene repaint, so pixel identity with v009 is not claimed. v010 is a candidate, not selected. The independent check found faults, and the owner's comparison beside v009 is still pending.

## Focused observations

- Snake trace: Two separate stacked level rings lie on the mountain, with no crossover between them. The head-side body (about x 670, y 580) and the tail-side body (about x 940, y 580) both tuck under the lower ring on the front face of the mountain; neither passes around an edge. A head-to-tail trace is not established. The required wrapping behind the mountain at both edges and one continuous traceable body are therefore not shown.
- Hands and anatomy: Vishnu has four attached arms and four visible hands. The pulling groups are distinct; the asuras grip the head-side body and the devas the tail-side body. There are four asura pullers and five deva pullers in the foreground rows; arms are mostly paired, but several forearms/hands overlap the rope or each other. Individual finger counts and all feet cannot be verified confidently at this overview; they remain unverified.
- Scene differences: the turtle and mountain are redrawn, and both crowds and pullers have different details from v009. This follows the full repaint authorized in message 181, which supersedes the original localized target.
- Snake colour: mean RGB of the v010 body is (219, 139, 57), pooled over four rectangles that include scales, belly and scale outlines (width×height+x+y): 180×36+740+484, 180×36+740+538, 40×22+590+568 and 40×22+1490+566. The v009 file was not available in the review worktree, so its snake body was not sampled and no snake-colour match with v009 is claimed. Sample v009 the same way during the comparison.
- Whole-picture colour: Whole-picture mean RGB of v010 (SHA-256 `ddb00b74…`), measured on the exact file, is (166.2, 126.9, 68.0). The independent check found the overall style and colour of v010 and v009 consistent, but its figures were supplied as v010 (168.3, 127.8, 67.2) and v009 (166.2, 126.9, 68.0). The second set matches the measured v010 file, so the two labels appear exchanged. v009 was not available here to confirm its value.
- Output: try 7 was put forward as the candidate because try 8's snake returns to a loose S. No selection, approval or publication.

## Independent check (2026-12-26): FAULT

- The turtle has only three legs; the far rear leg is missing, as in v009.
- The grey elder deva has one orange hand on a grey arm (about x 1218–1245, y 545–590).

Outcome needs-fix, pending Firstmate's decision. No new image tries were made.

## Open findings

- `D027-S008-v010-SNAKE-TRACE` (needs-fix): Two separate stacked level rings lie on the mountain, with no crossover between them. The head-side body (about x 670, y 580) and the tail-side body (about x 940, y 580) both tuck under the lower ring on the front face of the mountain; neither passes around an edge. A head-to-tail trace is not established.
- `D027-S008-v010-TURTLE-LEG` (needs-fix): The turtle has only three legs; the far rear leg is missing, as in v009.
- `D027-S008-v010-ELDER-HAND` (needs-fix): The grey elder deva has one orange hand on a grey arm (about x 1218–1245, y 545–590).
- `D027-S008-v010-VISHNU-PRESENCE` (needs-human-review): carried forward from `D027-S008-v009-VISHNU-PRESENCE`. A four-armed Vishnu is shown, but scene contract 8 says no second Vishnu figure, the plan shows his presence only as radiance, and d027-vishnu lists four arms only for S2-S4 and S9. Have the owner confirm or reject this departure on the exact candidate before any approval.
