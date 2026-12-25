# D025 S007 landscape v009 local hand-repair inspection

- Reviewer: Claude (no-mistakes review-fix session); earlier producer inspection by Codex (nara-repair-a); no independent check of v009 itself; v010, made from it, passed one and Firstmate accepted it (data/nara-recheck-book-2/report.md).
- Candidate: `artifacts/d025/s007/landscape/candidate-v009.png`; working source `/home/gehariharan/firstmate-nara/data/nara-fixes/out/d025/s007/candidate-v009.png`.
- SHA-256: `4096cf05d23af279768e58d7fa4b96d413af24ce925e3d405cea20820fcfd9de`; native size 1671×941.
- Base: candidate v006.
- Tool: Codex native ImageGen square crop followed by PIL resize and 1.7 px Gaussian soft mask.
- Per-picture ImageGen count after this output: 3/4 (limit 4). Raw output: `/home/gehariharan/.codex/generated_images/01a2aa90-a2ed-7670-9833-9bf2a0621b83/exec-91bd32fb-60b0-400b-a59c-5a20c55e9df0.png`.
- Edit area: viewer-left lower claw hand to gold cuff edge, source crop (190,235)-(470,515); zero changed pixels outside polygon mask.
- Pixel check: 6,735 pixels differ from v006, all within (286,323)-(394,408), right and lower edges exclusive; zero changed pixels outside the stated mask.
- Viewing: the exact file was opened whole at native size, then the edited hand beside v006, and the viewer-right foot were enlarged 8x.
- Inspected: 2026-12-25T00:44:57Z, logged after this file was viewed and before the next was opened. The first record used one time, 2026-12-25T00:25:15Z, for all three of 25-6 v015, 25-7 v009 and 25-7 v010.

## Check-specific observations

- **Limbs, hands and feet** (needs-human-review): Narasimha has eight attached arms and two legs; six upper hands carry their attributes or gestures. The viewer-left lower claw hand shows four digits in total; no fifth digit or thumb is shown, and none is visibly hidden behind another form. The viewer-right lower claw hand is unchanged from v006 and also shows four digits in total. The viewer-left foot shows five toes. On the viewer-right foot, about x 730-770, y 525-540, only about four toes can be made out. Narasimha has eight arms, but his character contract and the plan allow two outside stanza 4; the owner has not decided on this departure. Small limbs in the crowd overlap and cannot all be counted.
- **Attachment and proportions** (needs-human-review): The edited viewer-left lower hand meets its gold cuff and its arm stays connected. Narasimha has eight arms, but his character contract and the plan allow two outside stanza 4; the owner has not decided on this departure. Overlaps in the crowd prevent tracing every attachment.
- **Faces** (uncertain): Narasimha's lion face and the larger foreground faces are coherent; tiny crowd faces cannot be checked individually.
- **Duplication and fusion** (uncertain): The doubled lower claw and the nub beside the bangles in v006 are gone. The third claw of the viewer-left lower hand has a soft, smeared tip near (294,385). The crowd's small figures overlap, so fused or duplicated bodies there cannot be ruled out.
- **Text artifacts** (pass): No readable text, signature, logo or watermark is visible.
- **Scene and style continuity** (needs-fix): The edited hand keeps the pose and palette, but the viewer-right lower claw hand remains thin beside it. A dense foreground crowd and the defeated king are shown; the plan wants small, distant asuras and leaves the king out of the cast. The eight-arm form also departs from the plan and character contract.

## Findings and next steps

- **D025-S007-v009-RIGHT-HAND-THIN** (needs-fix): The viewer-right lower claw hand is unchanged from v006 and remains thin beside the repaired viewer-left hand. Next step: Superseded by v010, which redraws this hand. Do not use v009; it was the third of four image-model tries.
- **D025-S007-v009-DIGIT-COUNT** (needs-human-review): Each lower claw hand shows four digits in total, with no fifth digit or thumb shown or visibly hidden. The plan forbids missing digits. Next step: The owner should decide whether four-digit claw hands are acceptable. Judge this on v010, which passed one independent check, not on v009.
- **D025-S007-v009-FAR-FOOT-TOES** (uncertain): On Narasimha's viewer-right foot, about x 730-770, y 525-540, only about four toes can be made out. The edit did not touch this foot. Next step: The owner should judge this foot at print size. Judge this on v010, which passed one independent check, not on v009.
- **D025-S007-v009-CLAW-SMEAR** (open): The third claw of the viewer-left lower hand has a soft, smeared tip near (294,385). Next step: The owner should judge whether it shows at normal size. Judge this on v010, which passed one independent check, not on v009.
- **D025-S007-v009-ARM-COUNT** (needs-human-review): Outside the edited area: Narasimha has eight arms, while the character contract and plan allow two outside stanza 4. The records of the earlier versions did not raise this for 25-7. Next step: Have the owner confirm or reject this departure before any approval. Judge this on v010, the current candidate, not on v009.
- **D025-S007-v009-CROWD-ANATOMY** (needs-human-review): Inherited from D025-S007-v004-VISUAL-REVIEW: the lower crowd is dense and small figures overlap, so exact anatomy and counts need close human inspection. Next step: Have the owner inspect the crowd at native resolution before any approval. Judge this on v010, the current candidate, not on v009.
- **D025-S007-v009-SCENE-CONTRACT** (needs-human-review): Inherited from D025-S007-v004-SCENE-CONTRACT: a dense foreground asura crowd and the defeated king are shown; the plan places small, distinct asuras at a distance and omits Hiranyakashipu from this stanza's cast. Next step: Have the owner confirm or reject this departure before any approval. Judge this on v010, the current candidate, not on v009.
- **D025-S007-v009-LIMITS** (uncertain): Inherited from D025-S007-v004-LIMITS for the parts not covered above: Narasimha's proportions and the smaller faces were not individually recorded. Next step: Record the missing observations at native resolution before any clearance. Judge this on v010, the current candidate, not on v009.

## Outcome

Rejected and superseded by v010: the viewer-right lower hand is still thin. This was the third of four image-model tries. The open points above also apply to v010 and are to be judged there.
