# D025 S006 landscape v015 local hand-repair inspection

- Reviewer: Claude (no-mistakes review-fix session); earlier producer inspection by Codex (nara-repair-a); the independent check also found no usable candidate in v015 (data/nara-recheck-book-2/report.md, section 1).
- Candidate: `artifacts/d025/s006/landscape/candidate-v015.png`; working source `/home/gehariharan/firstmate-nara/data/nara-fixes/out/d025/s006/candidate-v015.png`.
- SHA-256: `548c235392d75e1d39454a565a6d87d423a70ca5aa26efbc49179aec9bdd3d4f`; native size 1672×941.
- Base: candidate v011.
- Tool: Codex native ImageGen square crop followed by PIL resize and 2 px Gaussian soft mask.
- Per-picture ImageGen count after this output: 4/4 (limit 4). Raw output: `/home/gehariharan/.codex/generated_images/01a2aa90-a2ed-7670-9833-9bf2a0621b83/exec-69095e46-1284-4fce-9bff-ccc8669a10fd.png`.
- Edit area: hand from bracelet edge through claws, source crop (810,390)-(1080,660); zero changed pixels outside polygon mask.
- Pixel check: 12,214 pixels differ from v011, all within (888,463)-(1023,592), right and lower edges exclusive; zero changed pixels outside the stated mask.
- Viewing: the exact file was opened whole at native size, then the edited hand beside v011 was enlarged 6x.
- Inspected: 2026-12-25T00:44:47Z, logged after this file was viewed and before the next was opened. The first record used one time, 2026-12-25T00:25:15Z, for all three of 25-6 v015, 25-7 v009 and 25-7 v010.

## Check-specific observations

- **Limbs, hands and feet** (needs-fix): Narasimha has eight attached arms and two legs; six upper hands carry their attributes or gestures. The edited hand clearly shows only three full fingers and a thumb. Between the first and second fingers there is a cut-off, half-transparent grey claw with a sliver of finger behind it, about x 890-905, y 520-560, which is not a complete fourth finger. Both of Narasimha's visible feet show five toes. Narasimha has eight arms, but his character contract and the plan allow two outside stanza 4; the owner has not decided on this departure.
- **Attachment and proportions** (needs-human-review): All eight arms connect to the torso, and the edited hand meets the bracelet. The producer noted a soft bracelet boundary at 4x; at 6x it is a minor difference in texture. Narasimha has eight arms, but his character contract and the plan allow two outside stanza 4; the owner has not decided on this departure.
- **Faces** (pass): The faces of Narasimha and Hiranyakashipu read coherently at native size and look the same as in v011.
- **Duplication and fusion** (needs-fix): A cut-off, half-transparent grey claw fragment with a sliver of finger behind it remains between the first and second fingers, about x 890-905, y 520-560. No extra whole hand appears.
- **Text artifacts** (pass): No readable text, signature, logo or watermark is visible.
- **Scene and style continuity** (needs-fix): The upper gold necklace strands at Hiranyakashipu's neck, about x 957-1010, y 525-550 in v011, are gone. An extra red mark appears on the chest near (908,565). The hand is slightly smoother than the forearm. The eight-arm form also departs from the plan and character contract.

## Findings and next steps

- **D025-S006-v015-CLAW-FRAGMENT** (needs-fix): The edited hand has only three full fingers and a thumb. A cut-off, half-transparent grey claw with a sliver of finger behind it sits between the first and second fingers, about x 890-905, y 520-560. The independent checker saw a faint ghost beside the first claw and an unclear digit layout. Next step: Do not use v015; Firstmate's final choice for owner review is v016. All four image-model tries for 25-6 are used.
- **D025-S006-v015-COLLATERAL-CHANGES** (needs-fix): Compared with v011, the upper gold necklace strands at Hiranyakashipu's neck, about x 957-1010, y 525-550, are gone, and an extra red mark appears on the chest near (908,565). Next step: Do not use v015; v016 is Firstmate's final choice for owner review, though these changes remain open for the owner.
- **D025-S006-v015-ARM-COUNT** (needs-human-review): Inherited from D025-S006-v011-VISUAL-REVIEW: the picture uses the reviewer-requested eight-arm form, while the character contract specifies two arms outside stanza 4. Next step: Have the owner confirm or reject this departure on v016, Firstmate's final choice for owner review, before any approval.
- **D025-S006-v015-LIMITS** (uncertain): Inherited from D025-S006-v011-LIMITS for the parts not covered above: Hiranyakashipu's limbs, fingers, toes and proportions were not individually recorded. Next step: Record the missing counts on v016, Firstmate's final choice for owner review, before any clearance.

## Outcome

Rejected. Firstmate's final choice for owner review is v016 (`data/nara-fixes/review-19-finals-sent.md`); the owner has not decided on replacement. v015 has only three full fingers and a thumb plus a cut-off grey claw fragment, lost upper necklace strands and an extra red mark on the chest. All four image-model tries for 25-6 are used.
