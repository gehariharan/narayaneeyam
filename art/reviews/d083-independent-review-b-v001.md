# D083 independent landscape review

## Scope and method

I independently reviewed the three selected landscape candidates at native resolution and in focused crops saved only under the worktree scratch directory `.review-scratch/d083/`. I compared each against its stanza entry in the byte-frozen final plan, the referenced numbered intake photo, the chapter stanza, and applicable frozen character and series contracts. The image files and references were read-only. The crops were made with ImageMagick to explicit scratch output paths; no source image was modified. This review is bound to the exact candidate SHA-256 values and the plan and contract hashes below. It is a review only: all artwork remains unapproved.

Verification commands included:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d083-review-b/expected.sha256'` — all three candidate lines returned `OK`.
- `sha256sum <all frozen review-contract-b files>` — every actual digest matched the expected digest in the task brief.
- `sha256sum '<D083 reference-map.json>' '<D083 photo-captions.txt>'` — reference-map digest recorded below; the captions path was missing, so no hash could be computed.
- `magick <candidate> -crop <region>+<offset> +repage <absolute .review-scratch output>` — focused details; `view_image` used to inspect full images, crops, and mapped JPG references.
- `magick <candidate> -crop <skin-only patch> -depth 8 RGB:-` with a short Python standard-library median calculation — skin-channel medians below. Patches were chosen on visible skin, away from clothing and background.

The plan maps s005, s006, and s007 to `intake/D083/005.jpg`, `006.jpg`, and `007.jpg`. The corresponding plan entries explicitly disclose that each photo depicts a different action from the verse scene: s005's photo is the preceding battle, s006's photo is a fiery apparition without Sudakṣiṇa or fleeing attendants, and s007's photo shows Krishna actively launching the chakra rather than seated at dice with citizens reporting the threat. These disclosed deviations are present. I judged each candidate against its own canonical plan regardless of those mismatches. The numbered reference JPGs were present and viewed. `content/sources/d083/photo-captions.txt` is absent in both the specified `/10` checkout and this `/12` worktree; the reference map itself names that absent source. Its hash is therefore unavailable, and the photo captions could not be independently checked.

## Frozen contract hashes

All actual values below matched the expected values supplied in the brief.

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d083.json` (final plan) | `2fabaf65ba16a46a2c56594bc617e73e677ecfa312b76bf37366ff046890b004` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama-dwaraka-adult/character-v001.json` | `bb1fab29c4bb31b38bd906b9775eed5522cf734f30c47d20e2782625ff99c25a` |
| `art/bible/characters/d083-krtya/character-v001.json` | `6e9e7c499ba0c36c95a0b754e1b5a47e0c199cbcaf3ad99694c46bd5a8c06f8d` |
| `art/bible/characters/d083-royal-groups/character-v001.json` | `ddb8869d57d25cb0ae657780dbed9642d6db8f186f3bdb233606fafa7d388300` |
| `art/bible/characters/dvividha/character-v001.json` | `b258b32becc25a8012d42f17a5f163d11a8a787a89e3709c8f901d1ef0acfe0d` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/paundraka/character-v001.json` | `c63a412b68a09bf7e93bb368a1a8bb5a9ced42c1ffe01a87cd4ee54cfc2a9a96` |
| `art/bible/characters/sudakshina/character-v001.json` | `472a79ab3dc01a88f8eef075fca73207605008ef9758a1763f17b34ac759f504` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

Additional source hashes:

- `/10/narayaneeyam/content/sources/d083/reference-map.json`: `7e7cbc67db841335b186afabd78edc5f3bb34b2825e3408220425ba80737348f`.
- `/10/narayaneeyam/content/sources/d083/photo-captions.txt`: missing; no hash exists to report.

## Candidate reviews

### Stanza 5 — `candidate-v002.png`

- Candidate: `artifacts/d083/s005/landscape/candidate-v002.png`
- Verified SHA-256: `f1eb90928ef669047c0fd5c3a24dd903b6817afa9fee7a2ab326e741eef199ec`
- Native image inspected; per-image inspection finished: **2026-12-06T01:52:30Z** (UTC, `date -u`).
- Anatomy: Pauṇḍraka and Krishna are separate, normally proportioned people with two attached arms and legs each. No duplicate person, fused body, or missing/extra limb is visible.
- Faces: Both faces are legible and distinct. Krishna's forehead is bare. Pauṇḍraka's chest mark reads as the ordinary burn scar allowed by his contract.
- Hands/feet: Enlarged details show Krishna's open hand with thumb and four fingers; the hanging hand is distinct and has five visible digits. Both feet show five toes each. Pauṇḍraka's joined prayer hands are coherent; his exposed foot shows five toes. Digits on the joined hands are partly occluded by the prayer pose, with no visible malformed digit.
- Clothing and cast: Modest traditional clothing. Restrained painted ochre-gold ornaments on Krishna and Pauṇḍraka are not metallic or excessively regalia-like. Pauṇḍraka remains a warm-brown mortal and Krishna remains the only blue deity. No exposed or sexualized framing.
- Text/signature artifacts: No readable text, signature, logo, or watermark visible, including the ground and corners.
- Scene and reference fidelity: The quiet surrender, compassionate Krishna, battlefield subdued in the distance, and broken counterfeit discus on the ground follow the plan. Pauṇḍraka's conch and club are laid aside as props; he is not armed in the scene. The mapped 005 photo shows the disclosed prior battle scene, not this reflective aftermath.
- Character/deity contract: Skin-only patch on Pauṇḍraka's face, approximately `(378,310)` 28×28 px, median RGB `(165,83,33)`, red-minus-blue **132**; it reads as warm brown, not orange/copper, and stays below the plan's ~145 failure boundary. Krishna skin-only patch approximately `(1170,145)` 25×25 px, median RGB `(76,96,147)`, blue-minus-red **71**, consistent with deep indigo-blue. Krishna has one low circlet and one peacock feather; his forehead is unmarked.
- **Verdict: pass.**

### Stanza 6 — `candidate-v003.png`

- Candidate: `artifacts/d083/s006/landscape/candidate-v003.png`
- Verified SHA-256: `c7bb208a7cf519be061e01beacf3191d9dd4953d637389f145569b48ba9b1424`
- Native image inspected; per-image inspection finished: **2026-12-06T01:52:40Z** (UTC, `date -u`).
- Anatomy: One Kṛtyā apparition has one head, one torso, two attached arms, two legs, and two oversized attached feet. Flames remain contour shapes rather than extra limbs. Sudakṣiṇa is distinct at the altar, and three distinct attendants retreat. No fused bodies, duplicate faces, or extra limbs are visible.
- Faces: Sudakṣiṇa and Kṛtyā have legible single faces. No stray or disallowed forehead mark is visible on the human face.
- Hands/feet: Sudakṣiṇa's two outstretched open hands each show a thumb and four fingers; his visible foot shows five toes. Kṛtyā's enlarged open hands each show five digits; both enlarged feet show five toes. Attendants are small, so their digits are not resolvable at native size; nothing visible at that scale is wrong.
- Clothing and cast: Sudakṣiṇa wears modest cream, ochre, and maroon ritual clothing; the attendants are modestly dressed. Bare upper torso is ordinary traditional dress. No sexualized framing.
- Text/signature artifacts: No readable text, signature, logo, or watermark visible, including ground and corners.
- Scene and reference fidelity: A restrained altar and prince occupy the left, the single apparition advances toward the city, and three frightened attendants retreat. No Shiva is pictured, consistent with the plan. The sky reads deep indigo, not purple. The mapped 006 photo is the disclosed fiery-apparition-only reference and omits the prince and fleeing beings.
- Character/deity contract: Sudakṣiṇa skin-only torso patch approximately `(135,465)` 20×20 px has median RGB `(171,95,45)`, red-minus-blue **126**, visibly warm brown. Kṛtyā's sampled skin patch approximately `(900,355)` 25×25 px has median RGB `(208,73,19)`, red-minus-blue **189**; this is the intended burnt-ochre fire-apparition palette, not a warm-brown human/deity skin sample. Kṛtyā is a single humanoid; no Krishna is depicted.
- **Verdict: pass.**

### Stanza 7 — `candidate-v004.png`

- Candidate: `artifacts/d083/s007/landscape/candidate-v004.png`
- Verified SHA-256: `c2a5bce637e1f2bc2c5fd2937922d004e390c200c20d3f22ea62bb1a303a05b7`
- Native image inspected; per-image inspection finished: **2026-12-06T01:52:47Z** (UTC, `date -u`).
- Anatomy: Krishna is seated at the dice board, separate from the single giant-footed Kṛtyā in the distant city view. The figures have coherent attached limbs; no duplicated Krishna, duplicate spirit, fused people, or extra/missing limbs are visible. Citizens are distinct figures.
- Faces: Krishna's face is calm and single; his forehead is bare. Kṛtyā's fierce face has one pair of eyes and one mouth. Citizen faces remain distinct at native size.
- Hands/feet: Krishna's two hands at the dice board each show a thumb and four fingers on enlarged inspection. Kṛtyā's two open hands show five digits each; both enlarged feet show five toes and remain attached to the legs. Citizens are miniatures at native size; their digits are not resolvable, an observation rather than a defect.
- Clothing and cast: Krishna and the seated court are modestly dressed in traditional clothing; the visible bare upper torsos are ordinary traditional dress. No sexualized framing.
- Text/signature artifacts: No readable text, signature, logo, or watermark visible on the board, floor, walls, or corners.
- Scene and reference fidelity: Krishna remains seated at a simple dice board while one chakra is shown in transit toward the giant-footed Kṛtyā; distant citizens flee. This conveys the plan's calm dice-game scene without an active throw or visible light beam. The mapped 007 photo's active chakra attack and posture mismatch is the disclosed deviation.
- Character/deity contract: Krishna skin-only torso patch approximately `(355,575)` 25×25 px has median RGB `(59,94,157)`, blue-minus-red **98**, consistent with deep indigo-blue. A fleeing human face patch approximately `(1040,395)` 12×12 px has median RGB `(63,44,35)`, red-minus-blue **28**, visibly warm brown. Kṛtyā is burnt ochre with a maroon garment, consistent with its contract; Krishna has one low circlet, one peacock feather, restrained painted ochre-gold jewelry, and no forehead mark.
- **Verdict: pass.**

## Recommendation and completion inventory

All three exact-checksum candidates pass independent visual review. Their plan-disclosed reference deviations are present and were judged on other criteria as required. The missing captions text prevents direct caption verification but does not make an image ambiguous because the plan, canonical stanza, reference map, and numbered reference photos were available. Keep every candidate unapproved pending the standing human art-approval step; this review does not raise a captain decision. I attest that the captain-call inventory for this review is empty.
