# Independent D083 candidate review (v2a)

## Scope and method

I independently inspected the three specified landscape candidates at native resolution, then examined enlarged crops of faces, torsos, hands, feet, the group figures, the distant messenger, ground, and image edges. The candidate files and reference photos remained read-only. Scratch crops were saved under `.review-scratch/` in this worktree. No generated image or approval manifest was changed.

The exact ready-made checksum list was checked with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d083-review-v2a/expected.sha256'
```

All three candidate lines returned `OK`. Dimensions were read with `identify`; pixel crops were made with ImageMagick `magick ... -crop ... +repage -resize ...` to absolute paths under this worktree's `.review-scratch/`. Skin medians were computed from 8-bit RGB crop bytes with Python `statistics.median`, reporting R−B. I inspected samples visually to ensure the selected patches were skin, not cloth or jewelry.

The selected source photo hashes were generated from `content/sources/d083/reference-map.json` and checked with `sha256sum -c`; `001.jpg`, `003.jpg`, and `004.jpg` each returned `OK`. The reference-map actual SHA-256 is recorded below. The requested `content/sources/d083/photo-captions.txt` does not exist in this worktree, so it has no hash to report. I used the frozen plan's stanza-specific caption assessments and the source map for the disclosed mappings; this absence did not prevent visual comparison against the photos or plan.

The frozen plan and all listed contract files matched their expected SHA-256 values. Plan line anchors: skin and Krishna contracts at `art/plans/d083.json:30-31`; stanza 1 at `:55` and assessment at `:65`; stanza 3 at `:154` and assessment at `:163`; stanza 4 at `:203` and assessment at `:212`. Source-map photo entries are at `content/sources/d083/reference-map.json:12`, `:34`, and `:45`. The sourced stanza text and commentary are at `content/daskams/d083.json:16-24` (stanza 1), `:50-58` (stanza 3), and `:67-75` (stanza 4). Character contract anchors include Balarama skin/clothing/anatomy in `balarama-dwaraka-adult/character-v001.json:14-18`, Pauṇḍraka skin/costume/emblems/anatomy in `paundraka/character-v001.json:11-17`, and adult Krishna skin/costume/crown/forehead/anatomy in `krishna-dwaraka-adult/character-v001.json:14-26`. The series forbids beams, distorted hands, text, signatures, and watermarks in `art/bible/series.json:51-62`; the bound skin amendment is `art/bible/series-amendment-v001.json:5-14`.

## Frozen contract and source hashes

| File | Actual SHA-256 |
|---|---|
| `art/plans/d083.json` (frozen final plan) | `2fabaf65ba16a46a2c56594bc617e73e677ecfa312b76bf37366ff046890b004` |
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
| `content/sources/d083/reference-map.json` | `7e7cbc67db841335b186afabd78edc5f3bb34b2825e3408220425ba80737348f` |
| `content/sources/d083/photo-captions.txt` | Absent; no SHA-256 available |

## Candidate reviews

### Stanza 1 — `candidate-v005.png` — concept `d083-s001`

- **Exact candidate:** `artifacts/d083/s001/landscape/candidate-v005.png`
- **SHA-256:** `2d5a8cc4d77ba9e3553d1e3455a067803228951d5ae6790e68d03fc6824f0676` (verified by the supplied checksum list)
- **Dimensions:** 1672 × 941
- **Inspection finished:** 2026-12-06T02:48:51Z (`date -u`)
- **Anatomy:** Balarama's limbs attach naturally, and both hands are wrapped around the plough without visible extra fingers. His left foot resolves to five toe tips; the right foot near the lower center-right (about x=870–910, y=850–890) resolves to only three separated toe ends in the enlarged crop. This is a digit defect. The three Gopikas have distinct faces and bodies; no duplicated or fused person is visible.
- **Faces:** Balarama has one mature face and moustache. The Gopikas have separate faces. No face is malformed or cut by the frame.
- **Hands/feet:** The Gopika's extended open hand shows five digits; the joined greeting hands are partly overlapped but show no visibly wrong digit. The main foot issue is described above.
- **Clothing and cast:** Balarama's bare upper torso is ordinary traditional male dress. The women wear modest village saris and jewelry. The small messenger/court figures remain separate, though their digits are too small to resolve at native size; that scale is an observation, not a defect. The scroll is blank.
- **Text/signature artifacts:** No readable writing, caption, signature, logo, or watermark was visible, including in ground, water, and corners.
- **Scene and reference fidelity:** The composition contains the primary Yamuna/plough scene and a separate distant messenger departing a court, as the plan requires. The plan discloses that reference photo 001 (SHA-256 `2053c7a89f5afaeb553a5a4e4094055d03f3c89cd60d50b8160280c9a3d7eb52`) shows Balarama, the women, and Yamuna but omits Pauṇḍraka and the messenger; that mismatch is present. The image follows the stanza and plan rather than treating the photo as a single-moment template.
- **Character/deity contract and skin:** Balarama has the contracted adult build, cream dhoti, muted blue-green shoulder cloth, and restrained painted ochre ornaments. A skin-only 18×18 patch at x=828, y=370 has median RGB (177, 101, 43), R−B **134**. Although the value is near the amendment's upper tolerance, his skin visibly reads copper-orange, not natural warm brown. A 14×14 skin-only patch on a Gopika's palm at x=420, y=365 has median RGB (221, 130, 50), R−B **171**, above the brief's ceiling and visibly orange. These are genuine contract defects.
- **Verdict: needs-fix.** Redraw human skin to visibly read warm brown and correct Balarama's right-foot toe count.

### Stanza 3 — `candidate-v006.png` — concept `d083-s003`

- **Exact candidate:** `artifacts/d083/s003/landscape/candidate-v006.png`
- **SHA-256:** `7bdb59c1cc93235013f8da521fcc112dc27a4e1131f062d37160612efed6c90b` (verified by the supplied checksum list)
- **Dimensions:** 1670 × 941
- **Inspection finished:** 2026-12-06T02:48:54Z (`date -u`)
- **Anatomy:** Krishna and Pauṇḍraka each have one head, two attached arms, and two legs. The soldiers remain distinct and are not visibly cloned or fused. Krishna's extended open hand shows one thumb and four fingers; his lowered hand and feet show no definite digit defect at the enlarged views. The supporting figures' smallest digits are not resolvable at native size, which is an observation only.
- **Faces:** Krishna has one serene blue face. Pauṇḍraka has a distinct moustached human face; he is not painted blue and is not a second Krishna.
- **Hands/feet:** No definite malformed hand or foot is visible on either principal figure. Pauṇḍraka's hands hold the counterfeit discus and conch; their smaller digit details do not reveal an extra or fused digit.
- **Clothing and cast:** The scene has Krishna with a small Yādava group and Pauṇḍraka before a court. Pauṇḍraka wears yellow, counterfeit divine emblems, and a dark chest burn mark; the false royal costume remains distinct from Krishna. Clothing is traditional and covers the figures appropriately.
- **Text/signature artifacts:** No text, signature, logo, or watermark was visible in the image, including the ground and corners.
- **Scene and reference fidelity:** The plan discloses that reference photo 003 (SHA-256 `0bef617f0f1cb5ec8b8d45f9f6fcbc024c4b0f2b34e15cb40ec803144159d34c`) depicts Pauṇḍraka imitating Krishna's emblems and uses a Krishna-like face; that mismatch is present in the reference. This candidate instead distinguishes the two men, as required. The approach, court, and recognition moment fit the stanza plan.
- **Character/deity contract and skin:** Krishna's measured cheek patch at x=600, y=210 (20×20) has median RGB (55, 98, 146), blue-minus-red **91**, satisfying the deep indigo-blue threshold. A skin-only 14×14 chest patch on Pauṇḍraka at x=1242, y=396 has median RGB (177, 92, 33), R−B **144**. His skin reads orange/copper in both the native image and crop rather than warm brown, so it fails the appearance condition even though the value is near the stated tolerance. Krishna has the adult Dwaraka circlet and one peacock feather. The narrow orange forehead streak is visible; the task brief says this specific S003 streak was already captain-accepted, so I record it without treating it as a defect.
- **Verdict: needs-fix.** Redraw Pauṇḍraka's skin so it visibly reads warm brown. This verdict is based on that defect; the accepted forehead streak is not a reason for the verdict.

### Stanza 4 — `candidate-v005.png` — concept `d083-s004`

- **Exact candidate:** `artifacts/d083/s004/landscape/candidate-v005.png`
- **SHA-256:** `c1571b2ff6a996873ca3c014d35f153697286ebd6745c23a91f7851b43c36ddc` (verified by the supplied checksum list)
- **Dimensions:** 1672 × 941
- **Inspection finished:** 2026-12-06T02:49:02Z (`date -u`)
- **Anatomy:** The principal figures have attached limbs and one face each. Pauṇḍraka's screen-right foot near x=1490–1555, y=840–880 has only three separated toe ends in the enlarged crop; this is a visible digit defect. Krishna's open left hand shows five digits. His pointing hand is posed with curled fingers; I saw no additional limb or fused-body defect there. The background fighters are small enough that their individual digits are not resolvable at native size.
- **Faces:** Krishna has one face, and Pauṇḍraka has a separate moustached face. Krishna's forehead at about x=350–375, y=215–245 contains a long pale stroke from the hairline toward the brow. The adult Dwaraka contract requires a bare, unmarked forehead; the stroke is a clear undisclosed mark and a defect.
- **Hands/feet:** The open Krishna hand has five digits. The pointing gesture is not an open hand. Pauṇḍraka's prop-gripping hands are connected and show no definite digit defect; his screen-right foot's three visible toe ends are noted above.
- **Clothing and cast:** Both figures wear traditional yellow garments. Krishna's red-orange upper cloth, low circlet, and single feather fit the adult contract. Pauṇḍraka's crown and shield read as counterfeit royal emblems; the scene remains bloodless. No sexualized framing or inappropriate exposure is present.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark was visible in the ground, sky, corners, or other areas.
- **Scene and reference fidelity:** The reference photo 004 (SHA-256 `b2adaac73e02b7b84717d798a83e292607b9655f69d785ccb082ed06ce0b835e`) depicts a chariot battle and a violent attack; the plan discloses that it is contextual and requires a bloodless two-discus instant. The candidate preserves the non-graphic battle setting, but it does not show Pauṇḍraka's dark iron discus travelling toward Krishna: the dark disc is resting on the ground at about x=865–1015, y=735–795. Two bright horizontal beam-like streaks run from Krishna toward the impact at about x=600–1270, y=245–315, against the explicit plan and series prohibitions on beams/rays. The chakra at the shield/crown is visible, but the required two-weapon action is not legible as planned.
- **Character/deity contract and skin:** Krishna's skin-only cheek patch at x=345, y=260 (22×22) has median RGB (81, 110, 181), blue-minus-red **100**, meeting the indigo-blue threshold. Pauṇḍraka's skin-only cheek patch at x=1330, y=380 (14×14) has median RGB (210, 114, 32), R−B **178**; it reads strongly orange/copper and exceeds the brief's ceiling. Krishna's crown and clothing are otherwise consistent with the adult Dwaraka contract, except for the forehead mark noted above.
- **Verdict: needs-fix.** Redraw Pauṇḍraka's skin and foot, remove Krishna's forehead stroke and beam-like streaks, and show the incoming iron discus in flight toward Krishna while his chakra reaches Pauṇḍraka's shield or crown.

## Recommendation and approval state

All three exact candidate checksums need new versioned revisions for the specific issues above; do not overwrite these files. The discrepancies between photos and scenes are already disclosed in the frozen plan and were judged against that plan and the Sanskrit. No artwork is approved by this report, and `art/approved/` remains untouched.

Captain-call inventory for this review: **empty**. The pending human art approval remains the standing state; this review raises no new captain decision. These are direct, evidence-backed revision findings, not unresolved product choices.
