# D084 landscape candidate review

**Review type:** Independent visual review bound to the exact candidate checksum and frozen D084 plan bytes. This report does not approve artwork or change an approval manifest. All candidates remain unapproved.

## Method and evidence

I verified the candidate set using the supplied list, exactly as instructed:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d084-review-a/expected.sha256
.../candidate-v002.png: OK
.../candidate-v003.png: OK
.../candidate-v003.png: OK
.../candidate-v002.png: OK
```

I read the frozen plan, series bible and amendment, and applicable cast contracts. I viewed each candidate separately at native resolution, then inspected focused crops made with `magick <input> -crop ... +repage <absolute .review-scratch output>`; every output was under this worktree's `.review-scratch/d084/`, outside `artifacts/` and `intake/`. I did not alter any input. I checked faces, limbs, visible hands and feet, clothing, scene elements, corners, ground and water for text or signature artifacts. Median RGB values below were computed from skin-only rectangular samples using ImageMagick pixel output and Python medians.

Useful source locations: frozen plan continuity and scene contracts are at `art/plans/d084.json:24-32`; stanza plan entries are at `:60-114`, `:117-172`, `:175-229`, and `:232-287`. The plan explicitly records the stanza 2 and 3 reference mismatches at `:32`, and individually at `:168-172` and `:225-229`. Canonical stanza/commentary records are `content/daskams/d084.json:17-82`. The reference map assigns `001.jpg`–`004.jpg` to stanzas 1–4 at `content/sources/d084/reference-map.json:12-53`.

The reference map SHA-256 is `39f0f1f36fa9bf3aae5a96eeb79815ff2e49b8a72efcbdb712dc68303822bbae`. `content/sources/d084/photo-captions.txt` is absent in the supplied source checkout, so it has no local hash. The same captions file exists in the stated OneDrive intake and has SHA-256 `4f5686937ed3caf73f316f344a44ce4541146a70d88045dfdfc66e59493bd1a3`. The numbered reference photos in that OneDrive intake match the source-checkout copies byte-for-byte:

| Photo | SHA-256 |
| --- | --- |
| `001.jpg` | `8319e4106293885922d51429fee93650d94837509e6c40fa0343f972c8898d28` |
| `002.jpg` | `7e5319c8b3ee6990a891fab5d5c7d01717afb33f8b442570b84f1391dc8a65ef` |
| `003.jpg` | `fd2fd94045a2707f5e295d2198cbd72a14a8f49bbe48a625b15e8869cf154fe8` |
| `004.jpg` | `043bca1673d3be986d5743f2d4bbad474fbab05033824a7db70b1369c84ca45e` |

## Frozen contract hashes

All actual hashes below match the expected values in the task brief. The plan and bible files were read as the review contracts; character sheets were checked for the cast in these four scenes, with every listed contract file hash verified.

| Frozen contract file | Actual SHA-256 |
| --- | --- |
| `art/plans/d084.json` | `dfc903835772bd33b700445bb1bd0c61d1f36553a14195337d99c818cd9a51d4` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/draupadi/character-v001.json` | `e46169f8ab32130aaab1329bdb1db83ef54ed6e845b69e6c37ac270f56c43202` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/radha/character-v001.json` | `21e18755185bcb0e69099f2b08d5e8c47f74b6e80aadd4e22650dcd9697534c5` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

## Candidate findings

### Stanza 1 — landscape v002

- **Exact candidate:** `artifacts/d084/s001/landscape/candidate-v002.png`, 1671×941; SHA-256 `e568f41118ffc7810c4ec653251ea2400b92cae30f157a3f315dbda67111f14b`.
- **Inspection finished:** `2026-12-06T03:28:42Z` (UTC).
- **Anatomy:** Krishna has one face, two attached arms and legs. The Yadava group is distinct, with ordinary proportions and no visible extra, missing, fused or duplicated limbs.
- **Faces:** Faces are distinct and readable. Krishna's forehead is bare; his low circlet and single upright feather fit the adult contract.
- **Hands/feet:** Krishna's two visible hands each show five digits; both feet show five toes. The group's visible feet and closed/resting hands show no count or attachment defect.
- **Clothing and cast:** Krishna wears yellow and restrained red-orange cloth. The women are fully clothed in opaque cream, maroon and olive garments. Bare male torsos are ordinary dress. No sexualized framing.
- **Text/signature artifacts:** None seen, including corners and the orange ground.
- **Scene and reference fidelity:** The chariot, eclipse-darkened sun, sacred pools and restrained entourage are present. Photo `001.jpg` shows Krishna at a chariot among attendants and broadly aligns with the arrival; the candidate follows the plan's context-only use and independently composes the scene.
- **Character/deity contract:** Human skin sample at `(265,420)`, 30×30 px, median RGB `(159,55,44)`, R−B **115**; it reads as natural warm brown, not orange. Krishna blue-skin sample at `(800,400)`, 20×20 px, median RGB `(63,97,164)`, B−R **101**, visibly indigo-blue. His two-arm anatomy, bare forehead, costume and restrained painted ochre ornaments comply.
- **Verdict: pass.**

### Stanza 2 — landscape v003

- **Exact candidate:** `artifacts/d084/s002/landscape/candidate-v003.png`, 1670×941; SHA-256 `dcbe24ddc53e614c29dbaeca1323ab5395b4013c29d607a592b0104ddaf03419`.
- **Inspection finished:** `2026-12-06T03:29:03Z` (UTC).
- **Anatomy:** Krishna, the two Brahmin elders and nearby friends have distinct, attached ordinary limbs. No malformed or duplicated person is visible.
- **Faces:** Faces are distinct. Krishna's forehead is bare; the elders' age and dress read clearly.
- **Hands/feet:** Krishna's fingers partly wrap and are obscured by the gift pouch; no malformed digit is visible. The receiving elder's two open palms show five digits each. The other elder's joined hands overlap naturally. Krishna and both elders' visible feet show five toes each.
- **Clothing and cast:** Opaque dhotis and upper cloths are modest. Bare male torsos are ordinary traditional dress. No sexualized framing.
- **Text/signature artifacts:** None seen, including the water, shoreline, ground and image corners.
- **Scene and reference fidelity:** The tank, gift to two distinct elders and small group of friends match the plan. The disclosed reference deviation is present: `002.jpg` depicts cosmic underwater Krishna, not this pilgrimage-tank gift/reunion scene. The candidate correctly follows the plan and canonical stanza rather than reproducing that mismatched reference.
- **Character/deity contract:** Elder skin sample at `(1120,260)`, 25×25 px, median RGB `(216,169,127)`, R−B **89**; it reads as warm brown. Krishna sample at `(730,350)`, 25×25 px, median RGB `(77,102,156)`, B−R **79**, visibly deep indigo-blue. Krishna has two arms, the bare forehead, low circlet and single feather required by his adult contract.
- **Verdict: pass.**

### Stanza 3 — landscape v003

- **Exact candidate:** `artifacts/d084/s003/landscape/candidate-v003.png`, 1670×942; SHA-256 `9d54619d5d1060af0cd956063e27259a59d2083a711ae7e2e563bb2528d4ffc9`.
- **Inspection finished:** `2026-12-06T03:30:40Z` (UTC).
- **Anatomy:** The seated women are separate people with ordinary attached limbs. The distant Krishna is one small figure and is not duplicated. No fused bodies or other visible anatomy defect.
- **Faces:** Faces and expressions are distinct. **Needs-fix finding:** a black round forehead mark (bindi) is visible on the central olive-clad Draupadi at approximately `(1060,230)`–`(1072,246)` in native image coordinates. Her plan and character contract do not disclose a forehead mark. It is clear in the face crop and visible at native size; remove it in a new candidate.
- **Hands/feet:** The speaking woman's open gesturing hand shows five digits. Draupadi's hand under her chin and lap hand are partly occluded but show no visible malformed digits. Her visible foot shows five toes.
- **Clothing and cast:** The women wear fully opaque modest saris; the conversation group is distinct and not fused. No sexualized framing.
- **Text/signature artifacts:** None seen in the image, including the ground and corners.
- **Scene and reference fidelity:** Draupadi is seated among women in conversation, with Krishna as a quiet background presence, matching the plan. The disclosed reference deviation is present: `003.jpg` is a generic two-woman conversation and does not identify Draupadi or Krishna's wives. The candidate supplies the planned cast/context.
- **Character/deity contract:** Draupadi cheek sample at `(1080,255)`, 20×20 px, median RGB `(151,84,40)`, R−B **111**; the skin reads as warm brown. The distant Krishna is blue and wears a low feathered circlet; his small scale makes fine facial details and digits unresolved, with no visible defect at that scale. The bindi is the sole defect identified.
- **Verdict: needs-fix.** The undisclosed forehead mark is the concrete defect; exact candidate checksum above.

### Stanza 4 — landscape v002

- **Exact candidate:** `artifacts/d084/s004/landscape/candidate-v002.png`, 1671×941; SHA-256 `0dfabf9329c964c4ddeff55247b1234f66ac8ef0ca59f52393be1329f4e2f2e3`.
- **Inspection finished:** `2026-12-06T03:29:34Z` (UTC).
- **Anatomy:** Krishna has exactly two attached arms and two legs; the two outstretched arms are distinct and attached. Gopas, gopikas and cattle are distinct with no visible fused or malformed bodies. The far-right peripheral figure runs naturally to the mural edge.
- **Faces:** Main faces are distinct and expressive. Krishna's forehead is bare and his single feathered circlet is low.
- **Hands/feet:** Krishna's two open hands each show five digits and both feet show five toes. The open gopika gestures show five digits each; the gopa greeting/prayer hands show no visible malformed fingers. Clearly visible main feet show five toes; small peripheral toes remain observations where too small to resolve.
- **Clothing and cast:** Gopas wear simple dhotis and shawls; gopikas wear opaque modest saris. Bare male torsos are ordinary traditional dress. No sexualized framing.
- **Text/signature artifacts:** None seen, including ground, river and corners.
- **Scene and reference fidelity:** Krishna greets the foreground gopas while a distinct group of gopikas approaches; the cattle are secondary. This matches the plan's greeting sequence. `004.jpg` broadly depicts Krishna approaching gopikas among cattle and aligns with the reunion; the candidate also gives gopas the required foreground greeting.
- **Character/deity contract:** Gopa skin sample at `(320,300)`, 25×25 px, median RGB `(177,102,47)`, R−B **130**; it reads as warm brown, not orange/copper. Krishna sample at `(825,330)`, 25×25 px, median RGB `(49,90,165)`, B−R **116**, visibly indigo-blue. Krishna has the required two arms, bare forehead, adult costume and restrained painted ochre ornaments.
- **Verdict: pass.**

## Recommendation and captain-call inventory

Keep the independent exact-checksum outcomes as **pass** for stanza 1 v002, **pass** for stanza 2 v003, **needs-fix** for stanza 3 v003, and **pass** for stanza 4 v002. Create a new stanza 3 candidate without Draupadi's forehead mark, then review that new checksum. No art is approved by this report. The pending captain art approval is the standing state; this review raises no new captain decision. **Captain-call inventory for this review: empty.**
