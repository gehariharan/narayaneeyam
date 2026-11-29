# D056 stanza 1 landscape candidate v010 — independent review

## Scope and method

I independently inspected `artifacts/d056/s001/landscape/candidate-v010.png` at native resolution (1672 × 941) and in focused crops of Krishna’s face, both hands, both feet, the deva group, and Kaliya’s raised hoods. Crop files were written only under this worktree’s `.review-scratch/d056-review-d-v2/` directory. I also inspected the mapped source photo `intake/D056/001.jpg` at native resolution. The image remains unapproved; this review does not confer artwork approval.

The candidate and frozen-contract hashes were checked with `sha256sum -c` against the mechanically generated manifest at `.review-scratch/d056-review-d/checksums.txt`. All seven entries returned `OK`. The plan stanza and source mapping were read directly; the reference photo’s SHA-256 matches the source intake copy in OneDrive.

Inspection commands included:

- `sha256sum -c .review-scratch/d056-review-d/checksums.txt`
- `magick <candidate> -crop ... +repage <absolute scratch output>` for face, hands, feet, devas and hoods; `magick ... -resize 200% <absolute scratch output>` for focused face and deva views
- `magick <candidate> -crop 8x8+<x>+<y> +repage txt:-`, with a Python standard-library script taking channel medians from those pixel listings
- `sha256sum <reference-map.json> <photo-captions.txt> <001.jpg> <OneDrive 001.jpg>`

## Contract file SHA-256 values

Each value below is the actual hash of the frozen file read for this review; all matched its expected checksum.

| Contract file | SHA-256 |
|---|---|
| `data/d056-production/review-contract-d/art/plans/d056.json` | `b8f3d7d539c342741c243d6ab5ccf30d7963efe848b226f5e1a40527b7d6815f` |
| `data/d056-production/review-contract-d/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `data/d056-production/review-contract-d/art/bible/characters/d056-kaliya/character.json` | `39c53d882b334b1bfb76b600b8958fe05e374387dde49fdf83d3fb6abc15c7b2` |
| `data/d056-production/review-contract-d/art/bible/characters/d056-naga-wives/character.json` | `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666` |
| `data/d056-production/review-contract-d/art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `data/d056-production/review-contract-d/art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `data/d056-production/review-contract-d/art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Additional source hashes: `content/sources/d056/reference-map.json` — `ac99f403b5dcdce2c3666aa59dedb12dcde6784dc26185d923464b5796e32daf`; `intake/D056/photo-captions.txt` — `002f7a485e56688cbb50e94bcc77e48cbcc7c84f96474b5fafad052cb71e3d36`. Mapped reference `intake/D056/001.jpg` and its OneDrive copy both hash to `66f30b09d05b55f88caf8adb3444665bcc6b85de1f1499e7443385430fcf0e62`.

## Candidate finding

- **Stanza / version:** Dasakam 56, stanza 1, landscape v010.
- **Candidate:** `artifacts/d056/s001/landscape/candidate-v010.png`.
- **Verified SHA-256:** `06654c0fe8d275275e93742b3da72b09510c9910707ba545603885af13f45cc7`.
- **Review time:** 2026-11-28 08:35:59 UTC (the review inspection was complete by this recorded UTC time).
- **Anatomy:** Krishna has one face and two attached arms and legs with no visible disconnection or extra limbs. His proportions read as a stylized youthful figure. Kaliya is one continuous coiled serpent with five distinct raised hoods; the multiple heads are intentional and conform to the serpent contract. No duplicated or fused people or creatures are visible.
- **Faces:** Krishna’s face is legible and youthful; no malformed facial features. The four distant devas have distinct faces. **Defect:** a pale diagonal mark is visible on Krishna’s forehead at approximately image pixels x=817–829, y=101–116. The close crop `.review-scratch/d056-review-d-v2/forehead-close.png` shows it clearly. It is a forehead mark on a large, central figure’s face, contrary to the required plain, smooth forehead, and can be seen in the full image. The character contract forbids a tilak or other mark (frozen character file lines 10–12, 48, 54); the plan says plain bare forehead (plan lines 79–82). This alone requires needs-fix.
- **Hands and feet:** In the two open Krishna hands, I count five distinct digits on each: a thumb plus four fingers on the raised hand (approximately x=585–665, y=51–119) and on the extended hand (approximately x=1038–1125, y=257–316). Each of his two visible feet has five distinct toe tips: the rear/left foot at approximately x=521–607, y=550–581 and the forward/right foot at approximately x=951–1024, y=608–646. No visible digit errors. Deva hands are occupied holding beaters or drums; their digits are too small to resolve at native image size, with no visible error at that scale.
- **Clothing and cast:** Krishna wears a yellow dhoti and red-orange shawl. He has the simple low band and one upright peacock feather; his painted ochre-gold earrings and wrist bangles are restrained, and his earrings visibly swing. Bare upper torso is ordinary traditional dress. Four distinct, modestly crowned devas wear cream, ochre/green and maroon garments. No exposed skin beyond ordinary dress or sexualized framing.
- **Text / signature artifacts:** No readable text, caption, logo, signature or watermark is visible. I checked the sky, water, ground and image corners at native size; no text-like artifact appears there.
- **Scene and reference fidelity:** The canonical stanza and frozen plan call for Krishna dancing on Kaliya’s raised hoods, moving earrings, and a distant group of devas with drums (plan lines 56–82; stanza Sanskrit and commentary in `content/daskams/d056.json` lines 16–24). The image shows Krishna balanced across the distinct raised hoods, a single serpent body below, and a compact high group of four devas with drums and beaters. The mapped source photo is `intake/D056/001.jpg` (reference map lines 12–15). The plan explicitly discloses that this photo has a halo, forehead mark, heavy jewelry and cinematic light, while omitting devas and drums; those deviations are present in the photo. The candidate omits the photo’s halo and heavy jewelry and includes the planned devas and drums. The plan’s disclosed reference mismatch is therefore present in the source, and I judged the candidate against the canonical scene and every other criterion.
- **Character / color contract:** Krishna reads as deep matte blue and his clothing and low feather band conform to the youthful cowherd identity, aside from the forehead mark noted above. The devas’ skin is visibly warm brown, not orange. My independently sampled 8×8 skin-only cheek patch medians (R−B) were: deva 1 at (1185,93), 126; deva 2 at (1320,93), 122.5; deva 3 at (1449,93), 123; deva 4 at (1582,93), 126. These are slightly above the plan’s approximate below-120 guide, but the small faces and exposed torsos visually read as brown rather than orange at native size. I found no viewer-noticeable color-contract defect. Kaliya uses matte blue-green and ochre scales; no human body, limbs, detached head or graphic wound is visible. The flat outlined mural treatment has no photographic gloss or metallic-looking ornament.
- **Verdict: NEEDS-FIX.** The verdict binds only to candidate SHA-256 `06654c0fe8d275275e93742b3da72b09510c9910707ba545603885af13f45cc7` and the exact plan and character-file hashes listed above. Remove the visible forehead mark in a new candidate version, then obtain a fresh exact-checksum review. This finding does not raise a captain decision; the standing pending art approval remains unchanged.

## Captain-call inventory

Empty. The review identifies a correctable image defect and a recommendation, not an unresolved captain choice. I attested the empty inventory with the task-authorized `fm-captain-hold.sh complete 'd056-review-d' --none` command after reviewing this report. No approval manifest was changed.

## Evidence locations

- Frozen stanza plan and candidate checksum: `art/plans/d056.json` lines 56–98.
- Krishna character contract: `art/bible/characters/krishna-vrindavan-youth/character.json` lines 7–13, 48, 54.
- Kaliya anatomy: `art/bible/characters/d056-kaliya/character.json` lines 11–15.
- Deva contract: `art/bible/characters/devas/character.json` lines 10, 13–14.
- Reference mapping: `content/sources/d056/reference-map.json` lines 12–15.
- Canonical stanza 1: `content/daskams/d056.json` lines 16–24.
- Reference caption: `intake/D056/photo-captions.txt`, section `001.jpg`, stanza 1.
