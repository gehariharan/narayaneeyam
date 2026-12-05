# Independent visual review — Dasakam 79, stanzas 7–9

## Scope and method

I independently reviewed the selected landscape candidates at native resolution and in enlarged detail crops: stanza 7 `candidate-v004.png` (1672×941), stanza 8 `candidate-v003.png` (1672×941), and stanza 9 `candidate-v005.png` (1671×941). I compared each image to its plan entry, bound character contracts, series bible, chapter text, and the numbered reference photo mapped for that stanza. ImageGen inputs and references were read-only. Crops and enlarged detail views were written only under this worktree scratch path: `.review-scratch/d079-review-c/`.

The required checksum-list command was `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d079-review-c/expected.sha256'`; its three candidate lines all reported `OK`. The contract file hashes below matched their expected values, so the review is bound to these exact bytes, especially the frozen final plan SHA-256 `560d16da02500d0aad26585195cc41702f5b31f7d02f87434871c8d2819d1b9d`.

I measured human skin from 20×20 pixel skin-only patches on the original candidate files using ImageMagick raw RGB output and per-channel medians. R-B values are red median minus blue median. I inspected the full image and the crops for face, hand, foot, body, group, animal, ground and corner artifacts. Counts below refer to visible open hands and exposed feet of principal figures; closed grips and overlapped grasping hands are described where their digits are not presented open for counting.

## Contract and source hashes

All frozen contract hashes match the expected values supplied with this task.

| Contract file | Actual SHA-256 |
|---|---|
| `art/plans/d079.json` (final frozen plan) | `560d16da02500d0aad26585195cc41702f5b31f7d02f87434871c8d2819d1b9d` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama-dwaraka-adult/character-v001.json` | `bb1fab29c4bb31b38bd906b9775eed5522cf734f30c47d20e2782625ff99c25a` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d079-chariot-horses/character-v001.json` | `da68c2713d9a450aeb47ebe9e2b318d5e65399acc1f80df3f032bcb28516b982` |
| `art/bible/characters/d079-royal-groups/character-v001.json` | `48604d2123ec4d842a3ad6f3bb912395077ad5dc3d6db93d64a32c8d4db7325e` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/rukmi-d079/character-v001.json` | `87f657939867de440baee11facb02412fb90a42eae50133f1bc24e37884ddf33` |
| `art/bible/characters/rukmini-d079/character-v001.json` | `f86fa85e0c0ebfc27e815ae1c224fe809093caef7709189dba065d06bf355315` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/characters/uma-d029/character.json` | `10a67fe2054d31325697e899df1f9905700e4145fed6acf4a9c8bb7ed10e8d03` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

Read-only source hashes:

- `content/sources/d079/reference-map.json`: `f21a9415351aa9cfcd4f06f896820e5d518fbde23f6e66ac32e5768a0b433fd1`
- The requested path `content/sources/d079/photo-captions.txt` does not exist in the candidate worktree. The actual mapped caption source at `intake/D079/photo-captions.txt` exists, is referenced by the plan and map, and hashes to `5f62b1bb6ee99dd10fa11b6b10022b14dd6df66a35752852d7575110bbcd772a`.

## Image reviews

### Stanza 7 — `candidate-v004.png`

- **Version / checksum:** v004; SHA-256 `1ff6eca529ca498a03d8c6dac9b15320e6fb06bda8a925bc62c17729cf4a098c` (verified by the supplied checksum list).
- **Finished inspection:** `2026-12-05T03:18:45Z`.
- **Anatomy:** The figures have connected limbs and distinct bodies. The two white horses are separate; I can distinguish four attached legs and hooves on each horse (eight total), with no shared body or visibly detached leg. The overlap makes the middle legs crowded but not visibly malformed. Rukmini’s visible bare foot has five toes. Her hand and Krishna’s hand overlap in a grasp; that contact is visible and does not show an extra or disconnected digit.
- **Faces:** Krishna, Rukmini, and the protesting men have distinct, recognizable faces; no malformed or duplicated person is visible. Krishna’s forehead is bare, and his low circlet and single upright peacock feather follow the adult Dwaraka contract.
- **Hands / feet:** Rukmini’s grasping hand and Krishna’s offered hand are connected and readable at the crop scale. Their fingers are partly overlapped by the grasp, so they are not open-hand poses for an independent digit count. Rukmini’s one exposed foot shows five toes; the other is covered. Krishna’s feet are hidden by his seated position and chariot.
- **Clothing and cast:** Traditional, modest garments; the bare male upper torsos are ordinary traditional dress. The image includes Rukmini boarding, Krishna, protesting onlookers, a chariot, and the required paired horses. No sexualized framing.
- **Text / signature artifacts:** No readable text, caption, signature, logo or watermark found, including along the ground and corners.
- **Scene and reference fidelity:** The mapped `intake/D079/007.jpg` (reference-map stanza 7, line 78; plan stanza 7, lines 369–417) broadly depicts Krishna and Rukmini leaving by chariot. The candidate shows the hand-to-hand boarding and protest called for by the canonical stanza and plan. The source photo’s missing dialogue and protest detail are not a mismatch in this candidate.
- **Character / deity contract:** Krishna reads as matte indigo-blue, adult, two-armed, with bare forehead and low crown. Rukmini’s skin is a genuine defect: skin-only patch `(x=535,y=390,w=20,h=20)` has median RGB `(212,113,43)`, R-B `169`. It visibly reads orange/copper and is above the amendment’s approximately 140 tolerance and the stated 145 ceiling. The prominent red-minus-blue value is not a borderline reading.
- **Verdict: NEEDS-FIX.** The Rukmini’s exposed skin is visibly orange/copper and measures R-B 169, a viewer-noticeable deviation from the warm-brown contract.

### Stanza 8 — `candidate-v003.png`

- **Version / checksum:** v003; SHA-256 `65dd2cfe157a14f4aeeee9c87bb163f3cebee234250629b8a47585d00c3e8deb` (verified by the supplied checksum list).
- **Finished inspection:** `2026-12-05T03:17:21Z`.
- **Anatomy:** Main figures have connected, separate limbs and no visible duplicated or malformed person. Krishna’s exposed feet each show five toes, but both soles/toe ends meet and are cut by the bottom frame edge: approximately `x=392–728, y=915–940` in the 1672×941 image. The blue feet visibly continue into the canvas boundary. This is a clear key-extremity crop, not a miniature-resolution observation. Digits of the small kneeling kings are too small to resolve at native size; that is an observation only and no defect is visible at that scale.
- **Faces:** Krishna and the distinct defenders and defeated kings have recognizable, non-malformed faces. No accidental duplicate person is visible. Krishna has a bare forehead, low circlet and upright peacock feather.
- **Hands / feet:** Krishna’s hands rest at his waist rather than presenting open palms; no visible extra or missing fingers in the resolved hand details. His two visible feet show five toes apiece, although the bottoms are clipped as stated above. The supporting figures’ small digits are not resolvable at native size, with no visible error at that scale.
- **Clothing and cast:** Traditional and modest. Bare male torsos are ordinary traditional dress. Krishna, Balarama, a small defender line, and defeated kings lowering or setting down weapons are present; no gore or sexualized framing.
- **Text / signature artifacts:** No readable text, caption, signature, logo or watermark found, including ground and corners.
- **Scene and reference fidelity:** The mapped `intake/D079/008.jpg` (reference-map stanza 8, line 89; plan stanza 8, lines 422–469) repeats the chariot abduction associated with stanza 7. **The plan’s disclosed mismatch is present.** This candidate follows the canonical battle instead: calm Krishna in front, defenders, and defeated kings in the distance. The departure from the photo is therefore expected under the plan.
- **Character / deity contract:** Krishna reads as matte indigo-blue with the correct adult two-armed form and bare forehead. A skin-only shoulder patch on Balarama `(x=690,y=250,w=20,h=20)` has median RGB `(169,97,69)`, R-B `100`, and reads as warm brown. The visible defect in this candidate is the crop of Krishna’s feet at the coordinates above.
- **Verdict: NEEDS-FIX.** Krishna’s two key feet are visibly cut by the lower frame edge.

### Stanza 9 — `candidate-v005.png`

- **Version / checksum:** v005; SHA-256 `b998aaa19577ab2c47dcea8d38795c3b6d44fa7bb1f9de55bab252e82cba363c` (verified by the supplied checksum list).
- **Finished inspection:** `2026-12-05T03:17:34Z`.
- **Anatomy:** The principal figures have distinct, connected adult bodies, with no extra or fused limb, malformed face or duplicated person visible. Rukmi’s sparse, uneven hair is the required shorn appearance, not a scalp wound. The visible open hands of Rukmini (two), Balarama (one), and Krishna (one) each show five digits. On the exposed principal feet, the visible toes resolve as five per foot; no malformed toe is apparent.
- **Faces:** Krishna, Rukmini, Balarama and Rukmi remain individually distinct and their facial features read cleanly in the enlargement. Krishna’s forehead is bare, and he has a low circlet with one upright peacock feather.
- **Hands / feet:** Rukmini’s two appeal gestures, Balarama’s speaking gesture, and Krishna’s roadward gesture are anatomically connected; five digits are visible on each of those four open hands. The exposed principal feet are inside the frame and show five toes each. Rukmi’s joined hands are not an open-hand pose; they show no obvious digit defect.
- **Clothing and cast:** Traditional modest sari and dhoti clothing; the bare male upper torsos are ordinary traditional dress. All four named characters are present, including Balarama’s intervention. No gore, blade touching a person, torture or sexualized framing.
- **Text / signature artifacts:** No readable text, caption, signature, logo or watermark found, including ground and corners.
- **Scene and reference fidelity:** The mapped `intake/D079/009.jpg` (reference-map stanza 9, line 100; plan stanza 9, lines 474–521) partially shows subdued, shorn Rukmi and pleading Rukmini but does not clearly show Balarama or the departure. The candidate supplies Balarama speaking and Krishna turning toward the road as the plan requires; the disclosed partial alignment is present.
- **Character / deity contract:** Krishna has matte indigo-blue skin, one adult body with two arms, bare forehead and restrained low crown. Rukmini’s skin is visibly orange/copper and fails: her skin-only upper-arm patch `(x=530,y=460,w=20,h=20)` has median RGB `(224,126,61)`, R-B `163`. Balarama’s chest patch `(x=875,y=270,w=20,h=20)` has median RGB `(198,115,52)`, R-B `146`, also above the stated 145 ceiling and copper-orange in appearance. Rukmi’s face sample `(x=190,y=260,w=20,h=20)` is RGB `(191,111,53)`, R-B `138`; that patch remains below the ceiling and reads brown. The other contract details for Rukmi’s shorn hair and Krishna’s forehead/crown are followed.
- **Verdict: NEEDS-FIX.** Rukmini’s exposed skin is orange/copper at R-B 163. Balarama’s skin is copper-orange and measures R-B 146, also over the stated ceiling.

## Evidence commands and references

Commands run included:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d079-review-c/expected.sha256'
sha256sum <frozen contract files> <reference-map.json> <caption source>
identify <three candidate PNGs> <numbered reference JPEGs>
magick <candidate PNG> -crop <region> +repage -resize <enlargement> <absolute scratch PNG>
magick <candidate PNG> -crop <20x20 skin patch> +repage -depth 8 RGB:-  # median computed per channel
```

Plan references: final frozen `art/plans/d079.json`, stanza 7 lines 369–417, stanza 8 lines 422–469, stanza 9 lines 474–521. Reference mapping: `content/sources/d079/reference-map.json` lines 78, 89, and 100. Caption anchors are `intake/D079/photo-captions.txt` lines 47, 54, and 61. Chapter source: `content/daskams/d079.json`, stanza objects 7–9. Character contract files are listed above with their byte hashes.

## Recommendation and approval state

Revise all three selected candidates for the image-specific findings above, then obtain fresh checksum-bound reviews. This report is an independent review only: it does not approve any artwork and does not update `art/approved/d079.json`. All three images remain unapproved.

Captain-call inventory for this review is empty. The pending captain art approval remains the standing approval state and is not a decision raised by this review.
