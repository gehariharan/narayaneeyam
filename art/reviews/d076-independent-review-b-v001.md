# D076 independent visual review — landscape candidates

**Review scope:** Dasakam 76, landscape candidates for stanzas 5–8 only. This is an independent, read-only visual review bound to the exact candidate checksums and frozen plan/contract bytes below. Each verdict applies only to its listed SHA-256. This report does not approve artwork; all four candidates remain unapproved.

## Method and source binding

I read the frozen final plan and all listed series/character contracts, mapped each selected stanza through the final plan and `content/daskams/d076.json` to `intake/D076/005.jpg` through `008.jpg`, and inspected each candidate at its native dimensions and in focused enlargements. Crops were written only beneath my worktree's `.review-scratch/`; no input image or project file was modified. The matching numbered OneDrive photos were also present and byte-identical to the worktree references for 005–008.

Checksum gate: ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d076-review-b/expected.sha256'`. Output: all four candidate paths reported `OK`.

All frozen contract files actually read matched their expected hashes:

| Frozen contract | SHA-256 |
|---|---|
| `art/plans/d076.json` | `bf5c51e212cb1acdec29d37a06b416ea8896bf75ad0d16ef72bf5bc518797617` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama/character.json` | `8a02d67fd36a52f70d1a1a37cc6c91e65bfd87aa32105fa424d641bd6024d6c9` |
| `art/bible/characters/d067-radha/character.json` | `b3a0003ed8c1c1977b393ef7c7abe5f010acff254f9395a889231935570f35d6` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Additional source hashes:

- `content/sources/d076/reference-map.json`: `c7ead10f81865d3819797f977152d1b8107248a1c49799f47cf8710821c29814`.
- The requested `content/sources/d076/photo-captions.txt` does not exist. The preserved file is `intake/D076/photo-captions.txt`, SHA-256 `aba593ee6d489536eb5261bcd7ce73bac82f9c4ba64a02c1aef2c28786eda7f6`.
- Reference mapping/hash evidence: `reference-map.json:56-64` maps stanza 5 to 005; `:67-75` stanza 6 to 006; `:78-86` stanza 7 to 007; `:89-97` stanza 8 to 008. The same four SHA-256 values appear in the map and matched both intake copies.
- Canonical stanza context: `content/daskams/d076.json:84-98`, `:101-115`, `:118-132`, and `:135-149`.
- Frozen plan entries: `art/plans/d076.json:381-428` (S005), `:430-477` (S006), `:479-526` (S007), and `:528-575` (S008). The plan documents source-scene deviations for S005, S006, and S008; I judged those candidates against the canonical scene briefs as directed.
- Relevant contract clauses: series style/no text at `series.json:3-6`; warm-brown acceptance at `series-amendment-v001.json:8-13`; gopika skin, distinct faces, body, and clothing at `gopikas/character.json:14-28`; Uddhava skin/anatomy/clothing at `uddhava/character.json:10-23`; Krishna identity/forehead/anatomy at `krishna-vrindavan-youth/character-v002.json:6-14`.

For skin checks, I sampled skin-only 10×10 pixel patches from enlarged face/arm areas using ImageMagick raw RGB output and computed channel medians with Python's standard-library `statistics.median`; coordinates below are in the original candidate's pixel space. Red-minus-blue (R−B) values are reported as measured. The bound amendment accepts approximately 140 only when skin still reads warm brown; above that needs redraw.

Focused crops were made with `magick <candidate> -crop ... +repage -resize ... <absolute .review-scratch output>`. The inspected crop outputs are `s005_group.png`, `s005_uddhava.png`, `s005_hands.png`; `s006_group.png`, `s006_uddhava.png`, `s006_forehead.png`, `s006_face.png`; `s007_group.png`, `s007_uddhava.png`; `s008_group.png`, `s008_uddhava.png`. Full candidate files were also opened directly at their native dimensions.

## Stanza 5 — landscape v003

- **Candidate:** `artifacts/d076/s005/landscape/candidate-v003.png`, 1672×941.
- **Verified SHA-256:** `d7a2ec860ffefbfedfbb54289af81c934f6eaaaae12426d4bb77a805db1b1dd2` (`expected.sha256`: `OK`).
- **Inspection finished:** `2026-12-04T11:16:54Z` (`date -u`).
- **Anatomy:** Five gopikas and Uddhava have ordinary connected proportions. No extra, missing, fused, or duplicated people or detached props are visible; no main face or extremity is cut off.
- **Faces:** Faces are distinct and readable at the candidate's native size. No malformed face or undisclosed facial mark is visible.
- **Hands/feet:** The clearly visible open, raised, chest-resting, and lap hands each show five digits on enlargement. Uddhava's visible foot shows five toes. The gopikas' feet are covered or hidden, so no digit count is claimed for them.
- **Clothing and cast:** The adult women wear opaque village saris and blouses. Uddhava wears a cream dhoti and muted maroon shoulder cloth; his bare upper torso is ordinary traditional dress. Ornaments are restrained painted gold/ochre, not palace regalia.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark is visible, including ground, water, and corners.
- **Scene and reference fidelity:** The candidate shows the planned gopikas speaking to Uddhava about Krishna's absence. The mapped photo 005 instead shows physical Krishna among the women and no Uddhava; this disclosed source-scene deviation is present in the reference. The candidate follows the canonical scene plan rather than copying that mismatch.
- **Character/deity contract:** No Krishna is depicted, so Krishna-specific features do not apply. Skin-only face patches: gopikas at `(165,250)`, `(430,170)`, `(815,255)` measured R−B `121.5`, `131`, and `138`; Uddhava at `(1360,255)` measured `129`. They read as warm brown in the matte mural palette, not orange/copper. No contract-breaking mark or ornament is visible.
- **Verdict: PASS.**

## Stanza 6 — landscape v003

- **Candidate:** `artifacts/d076/s006/landscape/candidate-v003.png`, 1670×941.
- **Verified SHA-256:** `3fdbfe15715fbf8b3210595e08d0db8c9dc531b0ce34d40c089c0f28676da403` (`expected.sha256`: `OK`).
- **Inspection finished:** `2026-12-04T11:14:04Z` (`date -u`).
- **Anatomy:** The four gopikas and Uddhava have connected ordinary proportions. No extra or missing main limbs, fusion, duplicate person, or detached prop is visible. The circular rasa-dance motif contains tiny figures; their digits are below useful resolution and no visible miniature error is present.
- **Faces:** Main faces are distinct and readable. A small red forehead dot is visible on the upper-left gopika around `(230,143)` (roughly 7×7 px). It is an undisclosed human forehead mark under the bound plan/contract rule and is reportable.
- **Hands/feet:** The main gopikas' open gesture and joined prayer hands each show five digits on enlargement; Uddhava's visible lap hand shows five. His other hand is curled under his chin, not an open hand. The visible foot shows five toes. Miniature dance figures' digits are too small to resolve and are not defects.
- **Clothing and cast:** The gopikas are modestly dressed in village saris/blouses with restrained painted ornaments. Uddhava wears a cream dhoti and maroon shoulder cloth; the bare male torso is ordinary traditional dress. There is no second physical Krishna.
- **Text/signature artifacts:** No readable text or signature artifact appears in the candidate.
- **Scene and reference fidelity:** The candidate follows S006's plan: gopikas ask Uddhava to carry their longing, with the rasa memory shown as a circular painted dance and no second physical Krishna. The mapped photo 006 depicts Krishna alone playing flute; that disclosed visual mismatch is present in the reference, while the candidate follows the canonical plan.
- **Character/deity contract:** No Krishna is depicted. A skin-only 10×10 patch on the gesturing gopika's forearm at `(870,405)` measures R−B `147`, above the plan's approximately 145 ceiling; the enlarged forearm visibly reads orange/copper rather than warm brown. Uddhava's face at `(1245,222)` measures `136.5` and arm at `(1280,420)` measures `140`. The gopika sample alone is a clear threshold and appearance failure.
- **Verdict: NEEDS-FIX.** The visible orange/copper forearm at approximately `x=870–879, y=405–414` and the undisclosed forehead dot near `x=230–236, y=140–146` are genuine viewer-visible defects.

## Stanza 7 — landscape v002

- **Candidate:** `artifacts/d076/s007/landscape/candidate-v002.png`, 1672×941.
- **Verified SHA-256:** `4f0e1f999c720d0ba8d00924fffeb0fe4a017af1e08ee4ea362d2f2af638f2c0` (`expected.sha256`: `OK`).
- **Inspection finished:** `2026-12-04T11:14:50Z` (`date -u`).
- **Anatomy:** The gopikas and Uddhava have ordinary connected proportions. No malformed or duplicated person, fused body, extra/missing main limb, or main figure cut off by the frame is visible. Background cattle are small; no visible anatomy error can be identified at their scale.
- **Faces:** Main faces are distinct. The crying and softened/joyful expressions support the planned transition. No malformed face or undisclosed forehead mark is visible.
- **Hands/feet:** Uddhava's open teaching hand and lap hand each show five digits. The clearly visible joined/prayer and resting gopika hands show five digits each on enlargement; partially covered fingers in the face-wiping gesture are obscured by cloth/pose, not visibly malformed. The exposed foreground gopika foot and Uddhava's visible foot each show five toes.
- **Clothing and cast:** Adult gopikas wear modest village saris and blouses with modest jewelry. Uddhava wears a cream dhoti and maroon shoulder cloth with restrained ornaments; his bare upper torso is ordinary traditional dress. No Krishna is physically depicted.
- **Text/signature artifacts:** There is no readable text, caption, signature, logo, or watermark in the candidate. The source reference's written manuscript is absent from the candidate.
- **Scene and reference fidelity:** Uddhava shares Krishna's wisdom with grief-struck gopikas whose expressions soften; the image fits the plan. Reference 007 broadly shows Uddhava facing women with a manuscript, and its scene context is compatible; the candidate avoids readable writing and conveys consolation through gesture.
- **Character/deity contract:** No Krishna is depicted. Skin-only face patches: gopika at `(550,370)` measured R−B `106.5`; Uddhava at `(1300,250)` measured `122`. They read as warm brown. No disallowed mark or ornament is visible.
- **Verdict: PASS.**

## Stanza 8 — landscape v001

- **Candidate:** `artifacts/d076/s008/landscape/candidate-v001.png`, 1672×941.
- **Verified SHA-256:** `98ded88887e6480c97217174003a38e70612a9dd2f4fbb7fb137201a5d106404` (`expected.sha256`: `OK`).
- **Inspection finished:** `2026-12-04T11:17:44Z` (`date -u`).
- **Anatomy:** The village group and Uddhava show connected ordinary proportions; no extra/missing main limbs, fused people, malformed creature, or accidental duplicate is visible. The partial peripheral woman at the far left runs naturally off the mural edge. Uddhava's feet and key extremities remain inside the frame.
- **Faces:** Main faces are distinct and readable. Two small red forehead dots/bindis are visible on the seated cream-sari gopika near `(652,286)` and standing lavender-sari gopika near `(960,150)`. Neither mark is disclosed by the plan or character contract.
- **Hands/feet:** The main open gesture and visible working/resting hands show five digits each where unobscured; the flower-string hands are small but show no visible digit error. The visible feet of the women and both Uddhava feet show five toes where resolved.
- **Clothing and cast:** The women wear opaque village saris/blouses suitable for household work. Uddhava wears a cream dhoti and maroon shoulder cloth, modest jewelry, and an ordinary bare upper torso. No palace-like regalia or sexualized framing is present.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible. The white waves and dots on the house wall are a decorative motif, not writing.
- **Scene and reference fidelity:** The single village view shows women working, singing/talking, and Uddhava watching with wonder, matching the canonical plan. The mapped photo 008 is a montage of physical Krishna-and-gopika moments and omits Uddhava; this disclosed source-scene mismatch is present in the reference. The candidate correctly keeps Krishna off-scene.
- **Character/deity contract:** No Krishna is depicted. Skin-only face patches: seated cream-sari gopika `(657,300)` R−B `127`; standing lavender-sari gopika `(970,160)` `118`; Uddhava `(1470,260)` `118`; Uddhava forearm `(1400,425)` `115`. All read as warm brown, not orange/copper. The two forehead dots remain undisclosed character marks.
- **Verdict: NEEDS-FIX.** The red dots are visible in enlarged face crops, at approximately `x=648–656, y=282–290` and `x=956–964, y=146–154`; they are not part of the bound contracts.

## Recommendation and captain-call inventory

Revise S006 to remove the undisclosed forehead dot and bring the gopika's skin into warm-brown range; revise S008 to remove the two undisclosed forehead dots. S005 and S007 pass this independent visual review. This review raises no captain decision: the existing pending art approval remains the standing state, and no approval is conferred here. **Captain-call inventory for this review: empty.**
