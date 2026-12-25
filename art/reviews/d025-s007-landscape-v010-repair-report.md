# D025 S007 landscape v010 local hand-repair inspection

- Reviewer: Claude (no-mistakes review-fix session); earlier producer inspection by Codex (nara-repair-a); one independent check passed (data/nara-recheck-book-2/report.md).
- Candidate: `artifacts/d025/s007/landscape/candidate-v010.png`; working source `/home/gehariharan/firstmate-nara/data/nara-fixes/out/d025/s007/candidate-v010.png`.
- SHA-256: `8e032098a3f33a90f6ddd58d17fa17e16f50c2fe03cd13ae0c110e03818846d5`; native size 1671×941.
- Base: candidate v006, through v009: v010 was made from v009, which already carries the viewer-left hand repair.
- Tool: Codex native ImageGen square crop followed by PIL resize and 1.7 px Gaussian soft mask; layered after v009.
- Per-picture ImageGen count after this output: 4/4 (limit 4). Raw output: `/home/gehariharan/.codex/generated_images/01a2aa90-a2ed-7670-9833-9bf2a0621b83/exec-01cb9c8f-e460-4c5b-9eee-7b58933ca9a1.png`.
- Edit area: against v006, two areas: the viewer-left lower claw hand, (286,323)-(394,408), source crop (190,235)-(470,515), carried over from v009; and the viewer-right lower claw hand to its gold cuff edge, (718,325)-(844,432), source crop (620,235)-(900,515), new in v010. Right and lower edges are exclusive.
- Pixel check: 16,396 pixels differ from v006, in the two areas above; 9,661 pixels differ from v009, all in the viewer-right area. No pixel outside these two areas differs from v006.
- Viewing: the exact file was opened whole at native size, then both edited hands beside v006 or v009, and both feet were enlarged 7x to 10x.
- Inspected: 2026-12-25T00:45:08Z, logged after this file was viewed and before the next was opened. The first record used one time, 2026-12-25T00:25:15Z, for all three of 25-6 v015, 25-7 v009 and 25-7 v010.

## Check-specific observations

- **Limbs, hands and feet** (needs-human-review): Narasimha has eight attached arms and two legs; six upper hands carry their attributes or gestures. The viewer-left lower claw hand shows four digits in total; no fifth digit or thumb is shown, and none is visibly hidden behind another form. The viewer-right lower claw hand was redrawn in this version and also shows four digits in total, with no fifth digit or thumb shown or visibly hidden. The viewer-left foot shows five toes. On the viewer-right foot, about x 730-770, y 525-540, only about four toes can be made out. Narasimha has eight arms, but his character contract and the plan allow two outside stanza 4; the owner has not decided on this departure. Small limbs in the crowd overlap and cannot all be counted.
- **Attachment and proportions** (needs-human-review): Both lower claw hands meet their gold cuffs and both arms stay connected. Narasimha has eight arms, but his character contract and the plan allow two outside stanza 4; the owner has not decided on this departure. Overlaps in the crowd prevent tracing every attachment.
- **Faces** (uncertain): Narasimha's lion face and the larger foreground faces are coherent; distant crowd faces are too small for individual review.
- **Duplication and fusion** (uncertain): The doubled lower claw and the nub beside the bangles in v006 are gone. The third claw of the viewer-left lower hand has a soft, smeared tip near (294,385). No ghost, hard seam or colour patch was seen at the viewer-right hand, which is slightly smoother than its forearm. The crowd's small figures overlap, so fused or duplicated bodies there cannot be ruled out.
- **Text artifacts** (pass): No readable text, signature, logo or watermark is visible.
- **Scene and style continuity** (needs-human-review): Both claw hands keep the pose and palette. A dense foreground crowd and the defeated king are shown; the plan wants small, distant asuras and leaves the king out of the cast. The eight-arm form also departs from the plan and character contract.

## Findings and next steps

- **D025-S007-v010-INDEPENDENT-CHECK** (open): INTERIM: one independent check passed v010 (data/nara-recheck-book-2/report.md), and Firstmate accepted it. Not final. Next step: The owner's decision on before and after; v006 stays until then. All four image-model tries for 25-7 are used, so another image-model try needs a new decision by Firstmate or the owner.
- **D025-S007-v010-DIGIT-COUNT** (needs-human-review): Each lower claw hand shows four digits in total, with no fifth digit or thumb shown or visibly hidden. The plan forbids missing digits. The independent checker reads each as a thumb-like digit and three clawed fingers, and Firstmate accepts them. Next step: The owner should decide whether four-digit claw hands are acceptable.
- **D025-S007-v010-FAR-FOOT-TOES** (uncertain): On Narasimha's viewer-right foot, about x 730-770, y 525-540, only about four toes can be made out. The edit did not touch this foot. The independent checker also counted four, with the rest hidden by the side view. Next step: The owner should judge this foot at print size.
- **D025-S007-v010-CLAW-SMEAR** (open): The third claw of the viewer-left lower hand has a soft, smeared tip near (294,385). The independent checker passed the picture and noted only a soft inner edge on this hand's lowest claw. Next step: The owner should judge whether it shows at normal size.
- **D025-S007-v010-ARM-COUNT** (needs-human-review): Outside the edited area: Narasimha has eight arms, while the character contract and plan allow two outside stanza 4. The records of the earlier versions did not raise this for 25-7. Next step: Have the owner confirm or reject this departure before any approval.
- **D025-S007-v010-CROWD-ANATOMY** (needs-human-review): Inherited from D025-S007-v004-VISUAL-REVIEW: the lower crowd is dense and small figures overlap, so exact anatomy and counts need close human inspection. Next step: Have the owner inspect the crowd at native resolution before any approval.
- **D025-S007-v010-SCENE-CONTRACT** (needs-human-review): Inherited from D025-S007-v004-SCENE-CONTRACT: a dense foreground asura crowd and the defeated king are shown; the plan places small, distinct asuras at a distance and omits Hiranyakashipu from this stanza's cast. Next step: Have the owner confirm or reject this departure before any approval.
- **D025-S007-v010-LIMITS** (uncertain): Inherited from D025-S007-v004-LIMITS for the parts not covered above: Narasimha's proportions and the smaller faces were not individually recorded. Next step: Record the missing observations at native resolution before any clearance.

## Outcome

Current repair candidate, not approved. One independent check passed and Firstmate accepted it; the owner's decision is still needed, and v006 stays until then. All four image-model tries for 25-7 are used.
