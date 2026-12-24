# Narayaneeyam repair A hand and foot review

The comparison sheet is `/home/gehariharan/firstmate-nara/data/nara-fixes/sheets/nara-repair-a-now-repaired.jpg`. Every candidate keeps the base image dimensions (1672x941). Pixel changes are confined to each stated mask; pixels outside the mask are identical to the base.

## Reviewed attempts and outcomes

| Picture | Base | Final candidate | Real tries | Tool and result | Anatomy and edge check |
|---|---|---|---:|---|---|
| 25-6 | v011 | none | 3 | Built-in ImageGen candidates v012, v013, v014; all rejected. Output paths: `/home/gehariharan/.codex/generated_images/01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-2c5b8fdb-c128-44c7-b48c-c7c755b343be.png`, `/home/gehariharan/.codex/generated_images/01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-8d146b4d-018a-4e4d-bd39-4b4c2e411b0a.png`, `/home/gehariharan/.codex/generated_images/01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-27d45688-5ef2-4a24-9784-490da27eecf7.png` | The right claw hand still does not read cleanly as four fingers plus thumb. Registration left soft or fused outlines. Unrepaired. |
| 25-7 | v006 | none | 3 | PIL v006 retouch and built-in ImageGen v007, v008; all rejected. ImageGen output paths: `/home/gehariharan/.codex/generated_images/01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-8eab3cc1-0fea-4bab-a00d-4bbdbe0e9d1d.png` (v007 path recorded in session output), `/home/gehariharan/.codex/generated_images/01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-6d2a1cc4-a4b0-44eb-af4e-c7353489960b.png` | Lower-left hand retained four claws; lower-right hand has four claws with no clear thumb. PIL left detached contour strokes; generated blends shifted or softened outlines. Unrepaired. |
| 25-8 | v008 | v012 | 5 reported attempts including prior v009-v011 and pixel-registration attempt | Built-in ImageGen output `/home/gehariharan/.codex/generated_images/01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-f33154bd-65f3-4682-ab89-303a19ac06b8.png`; local masked blend | Lotus hand and scroll hand visibly hold their objects; scroll is distinct. 4x crop shows attached fingers. Other limbs not rechecked here. |
| 25-9 | v006 | v008 | 2 | Built-in ImageGen v007 and v008. Output for v007: `/home/gehariharan/.codex/generated_images/01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-de81f9c7-bdf0-406f-923f-bee273df6b26.png`. Output for v008: `/home/gehariharan/.codex/generated_images/01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-84cb2b46-097e-4351-b512-cc3b1d64b370.png` | Four fingertips appear over hair plus thumb; 3x crop is clearer than original. Slight softness remains at the blend edge. |
| 27-7 | v005 | v007 | 2 | PIL v006 rejected; built-in ImageGen output `/home/gehariharan/.codex/generated_images/01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-28287100-b623-442e-8ad0-b2f579adbb0d.png`; local masked blend | Five fingers remain visible. 4x wrist crop shows crisp pink-to-blue boundary and no detached stroke. Other limbs not rechecked here. |
| 30-7 | v014 | v017 | 3 | v015 was pixel-identical; PIL v016 rejected; built-in ImageGen output `/home/gehariharan/.codex/generated_images/01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-3bf5a19e-6d5a-477e-a0e1-ee747ec32ee8.png`; local masked blend | Five toenails and five separate toe contours visible at 4x. Edges around the foot mask inspected; other limbs not rechecked here. |

## Final names

- Keep as repair candidates for owner review: `d025/s008/candidate-v012.png`, `d025/s009/candidate-v008.png`, `d027/s007/candidate-v007.png`, `d030/s007/candidate-v017.png`.
- Unrepaired and retained as-is: `d025/s006/candidate-v011.png` and `d025/s007/candidate-v006.png`. Their rejected attempts remain beside them with new version numbers.

These are review candidates only. No art approval manifest, master, source content, published preview, or book image was replaced.
