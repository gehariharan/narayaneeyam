# Independent exact-checksum visual review — D084 landscapes

## Scope and method

I independently inspected the five selected landscape candidates at native resolution, then made face, body, extremity, and scene-detail crops under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch/`. Crops and enlargements were written only there; no candidate, reference, contract, source, or approval file was changed. I checked the full frames, faces, hands, feet, body connections, clothing, the horse team where present, ground/foliage/water, and frame corners for text or signature artifacts. Visible skin patches were sampled on the original pixels; the report gives the sampled region, median RGB, and R−B (or B−R for adult Krishna). A sample above the bound limit is not averaged away by a second, cooler patch.

The review is bound to plan bytes SHA-256 `dfc903835772bd33b700445bb1bd0c61d1f36553a14195337d99c818cd9a51d4` and separately to each candidate checksum below. The frozen plan's landscape `candidate_path` fields still point to earlier candidate versions (S005/S006/S008 v003, S009 v001, S011 v004; see `art/plans/d084.json:327,384,499,557,672`). The review scope is the later, explicitly selected versions named by the task and verified below; this report binds those exact bytes to the frozen plan's scene and character contracts.

## Integrity and reference evidence

The required candidate check was run as `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d084-review-v2/expected.sha256'`; all five lines returned `OK`.

Actual SHA-256 values of the read-only contract files:

| Contract file | SHA-256 |
|---|---|
| Frozen final plan `art/plans/d084.json` | `dfc903835772bd33b700445bb1bd0c61d1f36553a14195337d99c818cd9a51d4` |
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

Source-file hashes: `content/sources/d084/reference-map.json` is `39f0f1f36fa9bf3aae5a96eeb79815ff2e49b8a72efcbdb712dc68303822bbae`. The requested `content/sources/d084/photo-captions.txt` is absent at the specified path. The plan points to `intake/D084/photo-captions.txt`; that file exists and hashes to `4f5686937ed3caf73f316f344a44ce4541146a70d88045dfdfc66e59493bd1a3`.

Reference mapping was checked through the final plan, chapter content, and map. The map's numbered photo entries are at `content/sources/d084/reference-map.json:58,69,91,102,124`; the chapter stanza entries are at `content/daskams/d084.json:85,102,136,153,187`; the corresponding plan entries and disclosed assessments are at `art/plans/d084.json:290-344,347-401,462-516,519-574,635-689`. Each mapped local JPG exists and its actual SHA-256 matches the map: S005/005.jpg `f67da2570ae1d48a1fad3994937f50516ae5b7ec2ba3c5eef2ddaf81d80850df`; S006/006.jpg `a5068adb11bdbc0ae1fbab4fd85a988314930821132c65383b1ee1e0957ed0a6`; S008/008.jpg `c5b74f988b1a599dd95b1effea66ef078059bc8d9b671bf7e608e2ea383b9563`; S009/009.jpg `e76487b520c3edb71b152c9a5ba47476d4e0105df27b6bbadd16aa34b2209722`; S011/011.jpg `2748e6751ab3bb4780a4e4b6ae619f0c9702dcffb06abf09d0d7cf79c9b42a62`.

Relevant contract text is in the frozen character files: warm brown gopika skin and modest village saris (`gopikas/character.json:19,22`); warm-brown, not orange/copper Radha skin and ordinary adult anatomy (`radha/character-v001.json:8,11`); adult Krishna's matte indigo requirement, bare forehead, restrained painted ochre ornaments, and two-arm/two-leg anatomy (`krishna-dwaraka-adult/character-v001.json:15,19-21`); warm-brown sages (`sages/character.json:10-12`); warm medium-brown Vasudeva and plain attire (`vasudeva/character.json:20,23`). The amendment says human skin should remain visibly warm brown and accepts up to about R−B 140 only when appearance remains brown (`series-amendment-v001.json:8-14`). The task-specific captain rule used here allows values up to about 140–145 only when the image visibly reads warm brown; values above about 145 fail, and orange/copper appearance fails at any value.

## Candidate findings

### D084 stanza 5 — landscape v004

- **SHA-256:** `269c66544f3c6c17f3079b7b929cac5f544bd2da196eb00284901acabba01842`
- **Inspection finished:** `2026-12-06T06:10:24Z`
- **Anatomy and faces:** Krishna has one face and two attached arms and legs. The four gopikas have distinct faces and separate bodies; no malformed face, fused body, duplicate person, extra limb, or missing limb is visible. On the visible open hands I count five digits on each unobscured palm; the other hands overlap the embrace or are joined in prayer, with no anomalous digit visible. I count five toes on each clearly visible foot, including Krishna's two feet; skirt edges partly cover some women's feet but do not conceal a visibly wrong extremity.
- **Clothing and cast:** Four women and Krishna form the planned small reunion group. Saris are opaque and modest. Krishna's exposed upper torso is ordinary traditional attire under a draped red-orange cloth; no sexualized framing. Ochre-painted necklaces/armlets have no metallic shine and do not read as palace-like regalia.
- **Text/signature artifacts:** No readable text, logo, signature, or watermark in the foliage, river, ground, or corners.
- **Scene and reference fidelity:** The embrace and surrounding gopikas satisfy the plan. The numbered reference 005.jpg is a glossy, much more crowded forest gathering; the plan discloses that difference and asks for restrained affection. This candidate uses the same broad forest/reunion context but does not copy the reference composition.
- **Character/deity contract:** Gopika skin-only median samples: left gopika patch `(300,255)-(311,266)` RGB `(180,99,40)`, R−B `140`; second gopika `(510,220)-(519,229)` RGB `(186,106,45)`, R−B `141`; embraced gopika `(847,225)-(858,236)` RGB `(178,102,43)`, R−B `135`; right gopika `(1190,235)-(1199,244)` RGB `(174,101,44)`, R−B `130`. All read warm brown in the full frame and detailed crops. Krishna's blue skin patch `(740,270)-(751,281)` has RGB `(51,102,179)`, B−R `128`, reading matte indigo-blue. No visible forehead mark.
- **Verdict: PASS.**

### D084 stanza 6 — landscape v005

- **SHA-256:** `6e3013c19edc11ebbebf66cb3a7590c2950d72c922f543b1b067a7a64afe1f94`
- **Inspection finished:** `2026-12-06T06:10:32Z`
- **Anatomy and faces:** Krishna and Radha each have one well-formed face, two attached arms, and two legs. Krishna's explanatory open palm has five visible digits; Radha's hand held near his chest has five visible digits; the arm around her shoulder is partly overlapped, with four fingers visible and the thumb naturally occluded. Both figures' visible feet show five toes each. No extra or fused limb, malformed feature, or duplicate person is visible.
- **Clothing and cast:** The pair is fully clothed in opaque traditional garments; Krishna's bare upper torso is ordinary traditional dress. The embrace is devotional and non-erotic. No flute, combat, or additional Krishna form is present. A small residual forehead mark is visible on Krishna; it is recorded only as the captain-accepted residual specified for this review, not raised as a defect.
- **Text/signature artifacts:** No text, caption, signature, logo, or watermark in the ground, river, foliage, or corners.
- **Scene and reference fidelity:** The candidate depicts the required reassuring embrace and Krishna's explanatory gesture. Reference 006.jpg shows the pair with a flute and a much more ornate, glossy presentation; the plan discloses that mismatch and explicitly excludes the flute/reference pose. The candidate follows that direction.
- **Character/deity contract:** Radha face patch `(850,235)-(861,246)` RGB `(172,91,43)`, R−B `129`; forearm patch `(785,440)-(796,451)` RGB `(176,101,38)`, R−B `138`. Both read warm brown, including the forearm in the full frame. Krishna patch `(660,340)-(671,351)` RGB `(54,107,182)`, B−R `128`, reads matte indigo-blue. The restrained ochre-painted jewelry has no metallic reflection or excessive crown/regalia.
- **Verdict: PASS.**

### D084 stanza 8 — landscape v004

- **SHA-256:** `430469feab44a2302368e3e420cc5cc433ba86e6066b48458b1dda3b6317607e`
- **Inspection finished:** `2026-12-06T06:10:40Z`
- **Anatomy and faces:** One Krishna is present, with one face, two attached arms and legs; no supernatural double or malformed body. Four gopikas are distinct and their faces are individually shaped. Krishna's lowered open hand shows five digits; the hand supporting his cheek is partly occluded but has no visible digit defect. Prayer hands are too overlapped to count individually at native scale, which is an observation only. Krishna's two visible feet show five toes each. No malformed, fused, or duplicated figure is visible.
- **Clothing and cast:** All figures wear opaque saris or dhoti and traditional jewelry. No exposed or sexualized framing. Krishna's ochre-painted ornaments remain matte.
- **Text/signature artifacts:** No text, watermark, signature, or logo is visible in the river, ground, leaves, or corners.
- **Scene and reference fidelity:** The quiet, inward-looking gopikas and one calm Krishna match the plan; no Uddhava, halo, beam, or visible text was added. The source 008.jpg is a portrait with sorrowful faces; the plan discloses that it is cast/context evidence only. This candidate instead shows the planned tranquil contemplation.
- **Character/deity contract:** Gopika skin-only medians: upper-left `(305,220)-(314,229)` RGB `(180,98,38)`, R−B `142`; lower-left `(250,520)-(259,529)` RGB `(175,94,35)`, R−B `140`; upper-right `(1240,235)-(1249,244)` RGB `(185,104,41)`, R−B `144`; lower-right gopika cheek `(1450,380)-(1459,389)` RGB `(195,107,43)`, R−B `152`. The last patch is skin-only and visibly reads orange/copper in the enlarged face crop, and exceeds the bound limit. Krishna patch `(640,330)-(649,339)` RGB `(68,113,178)`, B−R `110`, reads indigo-blue. The other sampled gopikas read warm brown.
- **Verdict: NEEDS-FIX.** The lower-right gopika's cheek region at native pixels x=1450–1459, y=380–389 is a localized, viewer-visible orange/copper skin defect (median R−B 152). The other inspected areas show no visible anatomy, clothing, text, or scene defect.

### D084 stanza 9 — landscape v005

- **SHA-256:** `bfca0e1c3ea491ba4ce5fcb3d00ebcb582f0a8179e2021ab7870b3bc187e8aa5`
- **Inspection finished:** `2026-12-06T06:10:53Z`
- **Anatomy and faces:** Krishna, Vasudeva, and three sages have distinct faces and normally attached limbs; no fused or duplicated figure is visible. The sage's open explanatory palm has five digits. Vasudeva's joined hands and the other lap-level hands overlap naturally without a visible digit error. Krishna's two visible feet and Vasudeva's visible foot each show five toes. The sages' crossed feet are partly covered by robes and small in the frame; nothing visible is malformed.
- **Clothing and cast:** Vasudeva appears as a mature adult in plain ivory/cream cloth, not elderly or royal. The sages are a distinct small group in cream/saffron and orange ascetic cloth. Krishna's exposed chest with draped orange cloth is ordinary traditional attire. The altar is modest and the flame is small.
- **Text/signature artifacts:** No readable text, logo, signature, or watermark on the courtyard, ground, foliage, or corners.
- **Scene and reference fidelity:** Vasudeva consults the sages with Krishna quietly present and a prepared altar, as required. The numbered reference 009.jpg shows sages around a fire but omits Vasudeva and Krishna; this absence is disclosed in the plan and is present in the source. The candidate includes the canonical participants and only uses the source's ritual context.
- **Character/deity contract:** Vasudeva face patch `(640,250)-(649,259)` RGB `(166,97,46)`, R−B `120`; sage patches: first `(1070,245)-(1089,264)` RGB `(169,98,45)`, R−B `124`; second `(1300,230)-(1309,239)` RGB `(176,102,45)`, R−B `131`; third `(1480,255)-(1489,264)` RGB `(170,96,43)`, R−B `127`. All read warm brown. Krishna patch `(160,315)-(171,326)` RGB `(58,107,180)`, B−R `122`, reads matte indigo-blue. The foreground sage's bare upper torso is ordinary ascetic attire, not exposed-body framing. No visible Krishna forehead mark.
- **Verdict: PASS.** The previously problematic sage patch at x=1070–1089, y=245–264 now reads warm brown at R−B 124; no new visible defect is introduced.

### D084 stanza 11 — landscape v005

- **SHA-256:** `2386f2a2646c926e10f51cf566891fc737f87ffa17e296f60bbf40c073169328`
- **Inspection finished:** `2026-12-06T06:11:03Z`
- **Anatomy and faces:** Krishna and Radha have one face each, two attached arms, and two legs. I count five digits on Radha's hand at Krishna's chest; Krishna's two embracing hands each show four fingers while the thumbs are naturally hidden by the embrace. Both figures' visible feet show five toes each. The two horses remain distinct; their heads and legs are separately attached, with no fused body or malformed limb. The small chariot attendants' digits are not reliably resolvable at native size; no visible anatomy error is present.
- **Clothing and cast:** Radha's green sari is opaque and modest. Krishna's bare upper torso under the draped cloth is ordinary traditional dress. The two attendants wear simple clothing. Affection is a respectful embrace without a kiss or erotic framing. The distant chariot and city support the return journey.
- **Text/signature artifacts:** No text, logo, signature, or watermark appears in the foliage, road, ground, chariot, or corners.
- **Scene and reference fidelity:** The candidate shows the peaceful farewell embrace and return context. Reference 011.jpg is an intimate starry portrait; the plan discloses the mismatch and calls for a modest farewell and road context. The candidate follows the plan rather than copying that portrait.
- **Character/deity contract:** Radha face/cheek patch `(780,260)-(799,279)` RGB `(199,111,44)`, R−B `155`, visibly reads orange/copper in the enlarged crop. Her forearm patch `(740,305)-(751,316)` RGB `(182,106,44)`, R−B `138`, reads brown; the face patch remains over the bound limit and cannot be averaged with the cooler forearm. Krishna patch `(650,270)-(661,281)` RGB `(72,116,182)`, B−R `110`, reads matte indigo-blue. A small ochre forehead fleck on Krishna remains; it is noted only as the captain-accepted residual required by the review brief.
- **Verdict: NEEDS-FIX.** Radha's face at native pixels x=780–799, y=260–279 is visibly orange/copper and measures R−B 155, above the stated limit. Other inspected anatomy, clothing, cast, text, and scene areas show no visible defect.

## Disposition

This is an independent exact-checksum review only; none of the artwork is approved. Two candidates need a localized human-skin correction (S008 lower-right gopika; S011 Radha). S005, S006, and S009 pass this review. The captain-call inventory raised by this review is empty: the pending captain art approval is the standing state, not a decision this review raises.

## Commands and inspection artifacts

- Candidate integrity: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d084-review-v2/expected.sha256'` (all five `OK`).
- Contract/source hashes: `sha256sum <the exact contract and source paths listed above>`; all contract files matched their expected SHA-256 values. The source captions path absence is recorded above.
- Reference photo integrity: a Python `hashlib.sha256` check against the `images[]` entries in `reference-map.json`; all five selected numbered photos matched.
- Image dimensions and crop scratch outputs were inspected with `magick identify` and `magick -crop ... +repage`; source paths were never used as outputs. Skin medians were computed from original RGB pixels using ImageMagick's raw `RGB:-` output and Python's per-channel median. Example S011 measurement: `magick <candidate> -crop 20x20+780+260 +repage -depth 8 RGB:-`, then channel medians `(199,111,44)` and R−B `155`.
- Five full candidate frames and their numbered JPG references were opened individually with `view_image`; face/limb crops were opened separately for each candidate. Scratch crops reside only under `.review-scratch/` in the disposable worktree.
