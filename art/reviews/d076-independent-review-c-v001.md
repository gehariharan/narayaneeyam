# D076 independent candidate review

This is an independent, read-only visual review of three landscape candidates, bound to their exact checksums and the frozen final plan and contract bytes listed below. I reviewed the full native image and enlarged detail crops for faces, hands, feet, group anatomy, clothing, scene details, grass/water, and corners. Crops and scratch files were created only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/.review-scratch/`. Candidate, reference, plan, source, and contract files were not modified. The review does not approve any artwork; all candidates remain unapproved.

## Integrity and evidence

`sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d076-review-c/expected.sha256` reported `OK` for all three candidate files. Each candidate's SHA-256 below is the checksum verified by that command. Each named frozen contract file was separately hashed; every actual hash equals the expected hash in the task brief.

| Frozen file read | Actual SHA-256 |
|---|---|
| `art/plans/d076.json` (final plan) | `bf5c51e212cb1acdec29d37a06b416ea8896bf75ad0d16ef72bf5bc518797617` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama/character.json` | `8a02d67fd36a52f70d1a1a37cc6c91e65bfd87aa32105fa424d641bd6024d6c9` |
| `art/bible/characters/d067-radha/character.json` | `b3a0003ed8c1c1977b393ef7c7abe5f010acff254f9395a889231935570f35d6` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The `/10` worktree source `content/sources/d076/reference-map.json` hashes to `c7ead10f81865d3819797f977152d1b8107248a1c49799f47cf8710821c29814`. The specifically requested `/10/content/sources/d076/photo-captions.txt` does not exist, so it has no hash to record. The plan points to `intake/D076/photo-captions.txt`; that available file hashes to `aba593ee6d489536eb5261bcd7ce73bac82f9c4ba64a02c1aef2c28786eda7f6`. The local numbered reference JPEGs and their OneDrive counterparts have matching hashes:

| Reference | SHA-256 (local and OneDrive copy) |
|---|---|
| `intake/D076/009.jpg` | `99247638903eed5c7440e7a0bc1fda23706f9b778c839577279f5b1ffbcbc2df` |
| `intake/D076/010.jpg` | `c9fde1d9857ac667088185490b8a2d64b5b2e65adf8825618dccb469bcdf0e57` |
| `intake/D076/011.jpg` | `7eb352b65d369884bf5a4c6b9c4ff5b41756c2028c39d480f35b5ac9e4f34980` |

Evidence commands included the supplied `sha256sum -c` check; `sha256sum` over every frozen contract, map, caption and numbered photo; `identify -format '%f %wx%h\\n'` for candidate dimensions; `magick ... -crop ...` to create inspection-only detail crops; and `date -u '+%Y-%m-%dT%H:%M:%SZ'` immediately after finishing each image's inspection. I viewed each full candidate and mapped reference, then the relevant enlarged detail crops. The plan's selected scene entries are `art/plans/d076.json` stanza 9 lines 577–624, stanza 10 lines 626–674, and stanza 11 lines 676 onward; candidate paths/checksums are in the landscape orientation blocks. Reference mapping and disclosed photo deviations are in the plan photo inventory: stanza 9 lines 122–124, stanza 10 lines 129–133, stanza 11 lines 140–142. Supporting contract locations include `series-amendment-v001.json` lines 8–13 (skin tolerance), `uddhava/character.json` lines 11–20, `d067-radha/character.json` lines 4–7, and `gopikas/character.json` lines 16–27. The series rendering/text rules are in `series.json` under `style` and `global_avoid`.

Skin samples were sampled from skin-only crops using ImageMagick's 8-bit `txt:-` pixel output and a small Python standard-library median calculation. Reported R−B is the median of per-pixel red minus blue values in the stated source-image rectangle; it is not a whole-image or clothing measurement. Warm-brown samples should read brown, with the captain's stated ceiling near 140–145; a value above 145 fails, as does skin that visibly reads orange/copper.

## Candidate findings

### Stanza 9 — `d076-s009`, landscape `v002`

- **Exact candidate:** `artifacts/d076/s009/landscape/candidate-v002.png`; native size 1671×941; SHA-256 `21ce2b2eb829d469d1d5ff353285718da9bb8449973f00d92808154fac865ad5`.
- **Inspection finished:** 2026-12-04T11:14:28Z.
- **Anatomy:** Uddhava and Radha each have one distinct, natural face and connected two-arm/two-leg bodies. No duplicate person, fused body, or detached prop is visible.
- **Faces:** Both faces are well formed and distinct. Radha's expression is softened and delighted as planned. No unexplained forehead mark is present.
- **Hands and feet:** Uddhava's extended open hand shows five digits; the hand resting on his knee is naturally foreshortened, with the thumb partly hidden. His visible foot shows five toes. Radha's joined hands overlap in a natural listening gesture, and her visible foot shows five toes. No visible digit defect apart from the skin finding below.
- **Clothing and cast:** Radha is an adult in opaque, modest village dress. Uddhava's bare upper torso is ordinary traditional dress and is not a defect; his cream dhoti and muted maroon shoulder cloth follow the character contract. Jewelry is restrained. The cast is exactly Uddhava and Radha; Krishna is correctly off-scene.
- **Text/signature artifacts:** No readable text, caption, signature, logo, watermark, or border artifact was visible at full size or in the inspected water, ground, foliage, and corners.
- **Scene and reference fidelity:** The quiet grove, seated conversation, Uddhava recounting Krishna's affectionate words, and Radha listening match the plan. The mapped #9 reference visibly shows Krishna and Radha together without Uddhava; this disclosed visual mismatch is present, and the candidate correctly follows the canonical plan instead.
- **Character/deity contract:** Uddhava's costume and warm-brown skin otherwise fit. Uddhava torso patch at source x245–268, y400–423 has median R−B **124**, reading warm brown. Radha cheek patch at x1295–1306, y300–311 has median R−B **146**; the enlarged face reads orange/copper rather than natural warm brown. This exceeds the stated upper limit and is a genuine visible contract defect. **Needs-fix region:** Radha cheek, approximately x1288–1320, y290–322; a viewer sees the orange cast on her face in the full image.
- **Verdict: needs-fix.** Redraw to bring Radha's skin into the warm-brown range and appearance requirement.

### Stanza 10 — `d076-s010`, landscape `v001`

- **Exact candidate:** `artifacts/d076/s010/landscape/candidate-v001.png`; native size 1672×941; SHA-256 `f50a3678ad7634c801e48a6b78af79678cd6388e69c3e4acc3ebb860dc5cd9f5`.
- **Inspection finished:** 2026-12-04T11:15:30Z.
- **Anatomy:** Uddhava and the five gopikas have connected, ordinary proportions, distinct bodies, and no malformed or duplicated person. No fused or detached anatomy is visible.
- **Faces:** Faces are distinct and well formed. The women's calm, attentive expressions and Uddhava's speaking expression read as reassurance rather than unresolved grief. No unexplained face or forehead mark is visible.
- **Hands and feet:** Uddhava's open speaking hand shows five digits; his lap hand is naturally posed. Both fully visible Uddhava feet show five toes each. Namaste hands in the group overlap as expected, and some gopika toes are small or partly hidden by sari hems, with no visible error at their image scale.
- **Clothing and cast:** The five women wear modest, opaque village saris in muted colors with restrained jewelry; Radha is a distinct veiled listener among them. Uddhava wears a cream dhoti and muted maroon shoulder cloth. His bare upper torso is ordinary traditional dress. The small group remains distinct and does not duplicate or fuse.
- **Text/signature artifacts:** No readable text, caption, signature, logo, watermark, or border artifact is visible, including around water, ground, and corners.
- **Scene and reference fidelity:** Uddhava speaks to Radha and the gopikas in a peaceful setting; the group appears relieved and engaged, and the scene supplies the required reassurance. The mapped #10 photo shows grieving gopikas but omits Uddhava and Krishna's reassuring message; this disclosed omission is present in the reference, while the candidate follows the plan. Distant pavilions and water are background details and do not displace the required scene.
- **Character/deity contract:** No deity is depicted, so Krishna's identity contract is not implicated. Uddhava cheek patch at x1320–1331, y300–311 has median R−B **134**; gopika face patch at x175–186, y380–391 has median R−B **126**. Both read as natural warm brown, within the captain's allowance. Clothing, adult modesty, group identity, and restrained ornaments comply.
- **Verdict: pass.** No genuine full-image-visible defect found. This is an independent visual pass only; it does not approve the artwork.

### Stanza 11 — `d076-s011`, landscape `v001`

- **Exact candidate:** `artifacts/d076/s011/landscape/candidate-v001.png`; native size 1672×941; SHA-256 `e54c34114d7884c2d4daec5f913cfded0c84c153eb06eb6002ef5b709b968232`.
- **Inspection finished:** 2026-12-04T11:18:25Z.
- **Anatomy:** Uddhava bows before five distinct gopikas; their faces and bodies are connected and ordinarily proportioned. The distant two-horse chariot is a required scene element; its small figures are too small for detailed digit inspection, and no visible malformed anatomy appears at that scale. No duplicated or fused person is visible.
- **Faces:** The bowed Uddhava and the women have distinct, well-formed faces. No unexplained forehead mark is visible.
- **Hands and feet:** The lead gopika's open hand shows five digits; Uddhava's joined hands are a natural namaste. The visible gopika feet resolve as five toes where not occluded by neighboring feet or sari hems. **Defect:** Uddhava's visible foot at source coordinates approximately x1380–1455, y845–878 has only **four** separately drawn toes in the enlarged detail; the four toe tips remain visible in the full image. This is a viewer-noticeable digit error on the main figure. Other tiny or occluded extremities are not treated as defects.
- **Clothing and cast:** Gopikas are modestly dressed in opaque muted saris and simple jewelry; flowers in their hair are ordinary adornment. Uddhava's cream dhoti and maroon shoulder cloth fit the contract; the bare upper torso is ordinary traditional dress. No palace-like regalia is present.
- **Text/signature artifacts:** No readable text, caption, signature, logo, watermark, or border artifact is visible, including at water, ground, foliage, or corners.
- **Scene and reference fidelity:** Uddhava bows humbly before the gopikas and a modest chariot waits in the distance, matching the plan; no extra person is used to depict the poet's prayer. The mapped #11 photo shows Krishna instructing a kneeling male devotee and no gopikas; this disclosed scene mismatch is present, and the candidate correctly follows the plan rather than copying it.
- **Character/deity contract:** No deity is depicted. Uddhava arm patch at x1190–1213, y450–473 has median R−B **100.5**; gopika face patch at x155–166, y210–221 has median R−B **128**. These skin patches read as natural warm brown. The four-toe defect above violates ordinary human foot anatomy.
- **Verdict: needs-fix.** Correct the visible four-toe foot on Uddhava; no other genuine defect was found.

## Recommendation and captain-call inventory

Revise stanza 9 for Radha's orange/copper skin and stanza 11 for Uddhava's four-toe foot, then obtain fresh independent checksum-bound reviews of the new candidates. Stanza 10 passed this review. Do not mark or treat any image as approved; all remain unapproved.

The captain-call inventory raised by this independent review is empty. The pending captain art approval remains the standing state and was not raised or decided by this review.
