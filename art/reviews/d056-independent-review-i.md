# Independent visual review — Daskam 56, stanza 2

Reviewed 2026-11-28 at **2026-11-28T20:58:11Z**. This is an independent visual review of the task-selected landscape candidate, bound to the exact frozen plan and character-contract bytes below. I inspected the full 1672 × 941 PNG at native resolution, then enlarged face, hands, arm/torso, both feet, serpent hoods/body, and lower-water crops. Crop outputs were written only under this worktree's `.review-scratch/d056-s002-v011/`; candidate and reference inputs were not modified. The candidate remains unapproved.

## Hash binding

The task's ready-made checksum list was checked as instructed:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d056-review-i/expected.sha256
```

All listed entries returned `OK`, including the candidate, reference map, captions, and all nine frozen contract files. Their actual contract SHA-256 values are:

| Contract | SHA-256 |
|---|---|
| `art/plans/d056.json` | `a9019066aea9a7a81836772079b0b1c2d040be377485a24e350d88d40fc2c53b` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d056-kaliya/character.json` | `39c53d882b334b1bfb76b600b8958fe05e374387dde49fdf83d3fb6abc15c7b2` |
| `art/bible/characters/d056-naga-wives/character.json` | `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

Additional input hashes recorded:

- `content/sources/d056/reference-map.json`: `ac99f403b5dcdce2c3666aa59dedb12dcde6784dc26185d923464b5796e32daf`
- `intake/D056/photo-captions.txt`: `002f7a485e56688cbb50e94bcc77e48cbcc7c84f96474b5fafad052cb71e3d36`
- Reference `intake/D056/002.jpg`: `ebf826d890c3de33e96aa4c2aa846eeb0e84cff3da804cf76407aea7c56c6a6b`; the OneDrive copy has the same hash.

Candidate `artifacts/d056/s002/landscape/candidate-v011.png` SHA-256, verified by the ready-made list and direct `sha256sum`, is `7861b5c3d70ac146de13ad45358bf4340dc975fac9b987caafeaefffb7d5c5b2`. This verdict is for that exact checksum only.

## Candidate review

**Daskam 56, stanza 2, landscape v011 — verdict: needs-fix.**

- **Anatomy:** Krishna has one youthful face, two attached arms, two attached legs, and a complete figure with both feet inside the frame. The raised-foot crop shows five toe tips; the lowered-foot crop also shows five. Each foot contacts a distinct hood as the plan asks. Kaliya reads as one continuous coiled serpent with five distinct heads/hoods; no detached serpent body or duplicated creature is visible.
- **Faces:** Krishna's face is intact and youthful, with no malformed or duplicated human face. Serpent faces are distinct from one another and coherent at the image's scale.
- **Hands/feet:** At approximately **x=947–1035, y=110–225**, Krishna's palms are pressed together in a static prayer-like pose. The foreground hand shows five digits (thumb and four fingers); on the rear hand, four fingertips can be distinguished but its thumb is obscured against the foreground palm. The pose does not read as the plan's rhythmic clap, and all ten digits are not clearly countable as required. This is visible in the full image and is a missing required action/legibility element, not a miniature-detail issue. Both feet are fully visible and have five toes each.
- **Clothing and cast:** Yellow dhoti and muted red-orange shawl are present; clothing is modest. Krishna wears painted ochre-gold ornaments. No additional human cast is required for this stanza, and no extra human figure is present.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible. I checked the full frame, image edges, foliage, water, and lower corners.
- **Scene and reference fidelity:** The image shows Krishna moving between lowered and raised hoods of one serpent. The mapped reference is `intake/D056/002.jpg` (reference-map entry at lines 23–26; chapter stanza commentary at `content/daskams/d056.json` lines 33–41). The plan discloses the reference's mismatch: the photo shows many arms and does not show clapping. That disclosed deviation is present in the photo; the candidate correctly has two arms and omits the photo's beams and tall crown, but its joined hands still read as prayer rather than a rhythmic clap. Plan requirements are at `art/plans/d056.json` lines 125–138.
- **Character/deity contract:** Krishna's skin reads as deep matte blue. A skin-only cheek patch at source pixels x=830–839, y=150–159 measured median R=93 and B=163 (B−R=70), consistent with the bound v002 deep-blue requirement. His low band and single upright peacock feather match the contract. A short pale diagonal stroke is visible on the forehead at approximately **x=844–853, y=106–116**; it is not a small U-shaped namam. The bound v002 contract permits a bare forehead or small traditional U mark only (contract lines 8–13, 48, 54–55), so this non-U mark is a visible contract defect. Kaliya's multiple hoods remain part of one connected serpent, consistent with its contract (lines 11–13).

The needs-fix verdict is based on the prayer-like hands and non-U forehead stroke. Both regions can be seen in enlarged crops; the pose is apparent at full-frame size. No approval is inferred or granted.

## Evidence and source locations

- Review input verification: `sha256sum -c` on the ready-made list above; all 12 lines printed `OK`.
- Candidate dimensions: `magick identify -format '%w %h' <candidate>` printed `1672 941`.
- Focused view files are under `.review-scratch/d056-s002-v011/`: `face.png`, `hands.png`, `hands-6x.png`, `feet.png`, `raised-foot-6x.png`, `lowered-foot-6x.png`, `torso-arms.png`, `hoods.png`, and `water-bottom.png`.
- Plan scene requirements and declared reference deviation: frozen `art/plans/d056.json`, lines 73, 109–150; stanza 2 specifics at lines 125–150.
- Reference mapping: `content/sources/d056/reference-map.json`, lines 23–26. Caption: `intake/D056/photo-captions.txt`, stanza 2 entry. Canonical stanza/commentary: `content/daskams/d056.json`, lines 33–41.
- Krishna contract: frozen `character-v002.json`, lines 8–13, 46–55. Kaliya contract: `character.json`, lines 11–15. Series mural/text rules: `series.json`, lines 6, 34–54. Skin amendment: `series-amendment-v001.json`, lines 8–12.
- The exact plan currently names landscape `candidate-v006` in its orientation metadata (lines 144–150), while this task explicitly selected v011. I reviewed the supplied v011 checksum against the current plan's scene and character requirements; no version substitution was made.

## Recommendation and captain-call inventory

Revise the rhythmic hand pose so it reads as clapping with all ten digits separately countable, and remove or replace the non-U forehead stroke with a bare forehead or the contract-permitted small U mark. Keep the current scene and serpent composition. The artwork remains unapproved. This review raises no captain decision; the pending art approval is the standing state. **Captain-call inventory: empty.**
