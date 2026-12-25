# D025 S006 landscape v015 local hand-repair inspection

- Reviewer: Codex (nara-repair-a), producer inspection; independent check pending.
- Candidate: `artifacts/d025/s006/landscape/candidate-v015.png`; working source `/home/gehariharan/firstmate-nara/data/nara-fixes/out/d025/s006/candidate-v015.png`.
- SHA-256: `548c235392d75e1d39454a565a6d87d423a70ca5aa26efbc49179aec9bdd3d4f`; native size 1672×941.
- Base: candidate v011.
- Tool: Codex native ImageGen square crop followed by PIL resize and 2 px Gaussian soft mask.
- Per-picture ImageGen count after this output: 4/4 (limit 4). Raw output: `/home/gehariharan/.codex/generated_images/01a2aa90-a2ed-7670-9833-9bf2a0621b83/exec-69095e46-1284-4fce-9bff-ccc8669a10fd.png`.
- Edit area: hand from bracelet edge through claws, source crop (810,390)-(1080,660); zero changed pixels outside polygon mask.
- Pixel check: 12214 pixels differ from the base; zero changed pixels outside the stated mask.
- Viewing: exact candidate opened at native size; target and adjacent cuff/arm/background inspected at 4×, including the edit edges. Whole composition opened at native size.

## Check-specific observations

- **Limbs, hands and feet:** Narasimha has eight attached arms and two legs; six upper hands carry their attributes/gestures and two lower hands are claws. Both visible feet show five toes.
- **Attachment and proportions:** All eight arms connect to the torso; the edited hand reaches the bracelet boundary, but that boundary is softened.
- **Faces:** Narasimha and Hiranyakashipu faces are unchanged at native view; no face is included in the mask.
- **Duplication and fusion:** No extra hand appears. At 4× the edited wrist has a soft style/colour seam and texture discontinuity; reject v015.
- **Text artifacts:** No readable text, signature, logo or watermark is visible.
- **Scene and style continuity:** The hand shows four separate claws and a thumb, but the bracelet-side blend is worse than the base; retain v011.

## Outcome

Rejected; candidate v011 remains. The hand count is improved, but the soft blend at the bracelet edge and texture discontinuity are visible.
