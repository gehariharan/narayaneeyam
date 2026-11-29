# Independent visual review — D056 stanza 2 landscape v010

**Review time:** 2026-11-28 20:41:06 UTC  
**Scope:** One selected image, independently inspected at native 1672 × 941 resolution and in focused crops. The candidate and all references/contracts were read-only. Scratch crops were written only under this worktree’s `.review-scratch/d056-s002-v010/`. No image was generated or edited, and no approval manifest was touched. The artwork remains unapproved.

## What I reviewed and how

I read `STUDIO.md`, the frozen D056 plan and its bound series amendment and character contracts, the chapter content, reference map and captions. I mapped stanza 2 through the plan to `intake/D056/002.jpg`; the map identifies that photo as stanza 2’s primary reference. I opened the candidate and that reference individually. For detailed inspection I made separate hand, face, torso, feet, serpent, and corner crops with ImageMagick from the original candidate, writing them under the scratch directory above; I did not modify either input.

The plan explicitly says the stanza 2 photo conflicts with the canonical action: its many-armed Krishna does not clap. It directs the artist to omit the photo’s extra arms, tall crown, beams, gloss and unrelated props, and to make canonical clapping legible. I applied that disclosed mismatch as context and judged the candidate against the canonical plan and bound contracts. The candidate has the required two arms and omits those photo deviations.

The frozen plan’s stanza 2 landscape metadata currently names v006 (`art/plans/d056.json:144–146`); this task specifically selected v010. I reviewed the supplied v010 file against the exact frozen plan bytes and do not claim the plan selects v010.

## Checksum evidence

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d056-review-h/expected.sha256'` exactly as supplied. All 12 listed lines reported `OK` (candidate, reference map, captions, frozen plan, series bible, six character files, and series amendment); there were no failures.

The candidate’s SHA-256 is **`3e42a6076bfab19dc8fd1c1c937ac831e2c10ef95aaf777d71f965315fa95d81`**, verified with `sha256sum`. The stanza 2 reference’s SHA-256 is **`ebf826d890c3de33e96aa4c2aa846eeb0e84cff3da804cf76407aea7c56c6a6b`**. The same-numbered OneDrive photo exists and has the same SHA-256. The candidate is a 1672 × 941 PNG, matching the plan’s landscape dimensions.

### Contract and source hashes actually read

| File | SHA-256 |
| --- | --- |
| Frozen final plan `art/plans/d056.json` | `a9019066aea9a7a81836772079b0b1c2d040be377485a24e350d88d40fc2c53b` |
| Frozen series bible `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Kaliya `art/bible/characters/d056-kaliya/character.json` | `39c53d882b334b1bfb76b600b8958fe05e374387dde49fdf83d3fb6abc15c7b2` |
| Naga wives `art/bible/characters/d056-naga-wives/character.json` | `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666` |
| Devas `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Gopas `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| Krishna base `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Bound Krishna v002 `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Bound series amendment `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d056/reference-map.json` | `ac99f403b5dcdce2c3666aa59dedb12dcde6784dc26185d923464b5796e32daf` |
| `intake/D056/photo-captions.txt` | `002f7a485e56688cbb50e94bcc77e48cbcc7c84f96474b5fafad052cb71e3d36` |

## Findings for this image only

- **Anatomy:** Krishna has one face, two attached arms, and two attached legs. His proportions and facial features read as a youthful figure. Kaliya reads as one connected coiling serpent with four distinct raised hood-heads; the hoods connect to the same body, with no detached or duplicated serpent. No malformed or fused figure is visible.
- **Faces:** Krishna’s face is legible and not malformed. His forehead is bare. No accidental duplicate person appears.
- **Hands and feet:** Both hands are visible and individually countable: five digits on the upper hand and five on the lower hand (four fingers plus thumb each). Both bare feet are fully inside frame; I count five toes on each. The feet are attached and contact the serpent from above. **Defect:** the hands do not touch. In the focused hand crop and at native size, a visible orange gap remains between the hands. The focused review crop showing it is the exact rectangle **x=875–1030, y=140–305 px** (the gap lies near x=940–970, y=215–250 px). The plan requires both palms to meet for a readable rhythmic clap (`art/plans/d056.json:126, 129, 138`). The separation is apparent in the full image, so the required clapping action is not legible as specified. This is a needs-fix, not a miniature-scale ambiguity.
- **Clothing and cast:** Krishna wears a yellow dhoti and muted red-orange shawl. His low band and single upright peacock feather match the youthful contract. The necklace, armlets/wrist ornaments are restrained painted ochre-gold and within the stated allowance; they are not palace-like regalia. No exposed or sexualized framing. The scene contains Krishna and Kaliya, as planned.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark is visible in the full image or inspected corners. The repeated ground/water ornament is decorative patterning, not text.
- **Scene and reference fidelity:** The dance on Kaliya’s hoods and the transition between a lower coil/hood and a raised hood are present, and both feet remain in frame. The source photo’s disclosed many arms, tall crown, beams, gloss, and absent clapping are not copied. The candidate does show Krishna’s hands apart, which is the single scene requirement defect noted above. No other missing required scene element is apparent.
- **Character/deity contract:** Krishna reads as deep matte indigo-blue, with dark curly hair, a simple low band and one feather, youthful face, and ordinary two-arm/two-leg anatomy; no forehead mark or tall tiered crown. Kaliya’s multiple heads are intentional hoods belonging to a continuous serpent, not malformed extra heads. No warm-brown human character is depicted, so a human-skin red-minus-blue sample is not applicable. The visible treatment reads matte rather than metallic or glossy.

## Verdict

**needs-fix** for exact candidate SHA-256 `3e42a6076bfab19dc8fd1c1c937ac831e2c10ef95aaf777d71f965315fa95d81` only. The palms remain visibly apart in the required clapping action. All other reviewed areas above are observations for this image and do not add defects. This independent review does not approve the artwork; the image remains unapproved.

## Evidence commands and outputs

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d056-review-h/expected.sha256'` — all 12 expected lines: `OK`.
- `sha256sum '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/artifacts/d056/s002/landscape/candidate-v010.png' '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/intake/D056/002.jpg'` — respectively `3e42a6076bfab19dc8fd1c1c937ac831e2c10ef95aaf777d71f965315fa95d81` and `ebf826d890c3de33e96aa4c2aa846eeb0e84cff3da804cf76407aea7c56c6a6b`.
- `sha256sum` on the nine frozen files and two source files listed in the hash table — outputs are the exact values recorded there; each frozen contract hash matches the expected value in the brief. The two source-file values are actual hashes, not expected-value claims. The full absolute paths are the table's identified files under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d056-production/review-contract-h/` and `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/`.
- `file '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/artifacts/d056/s002/landscape/candidate-v010.png'` — `PNG image data, 1672 x 941, 8-bit/color RGB, non-interlaced`.
- Example focused crop command: `magick '<absolute candidate path above>' -crop 155x165+875+140 +repage -filter point -resize 500% '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/13/narayaneeyam/.review-scratch/d056-s002-v010/hands-tight.png'`. The same read-only-input pattern created separate face, torso, feet, serpent, and corner crops under that absolute scratch directory; no crop was written to `artifacts/` or `intake/`.
- Visual inspection: opened the full candidate at native resolution, each focused crop, and the mapped stanza 2 photo. The plan and source mapping evidence is at `art/plans/d056.json:109–138`, `content/sources/d056/reference-map.json:23–31`, and `content/daskams/d056.json:33–45`. Character rules are at frozen `character-v002.json:7–14` and `d056-kaliya/character.json:10–20`.

## Captain-call inventory

Empty. The identified defect is an evidence-backed repair recommendation, not an unresolved captain choice. The pending art approval remains the standing state; this review does not raise or confer an approval decision.
