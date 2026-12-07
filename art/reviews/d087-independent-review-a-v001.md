# D087 landscape candidate independent visual review

## Scope and method

I independently inspected the four selected landscape candidates at native resolution and in focused face, torso, hand, foot, and scene crops. I compared each with its mapped numbered photo, D087 plan entry, canonical stanza context, and the frozen series and character contracts listed below. I did not read any prior D087 review records, producer review notes, or other review reports. I did not generate or edit any candidate or master; all enlargement crops and scratch views are under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/18/narayaneeyam/.review-scratch/`.

The candidate checksum gate was run exactly as instructed:

```text
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-review-a/expected.sha256'
.../s001/.../candidate-v004.png: OK
.../s002/.../candidate-v004.png: OK
.../s003/.../candidate-v004.png: OK
.../s004/.../candidate-v004.png: OK
```

Each mapped photo was also matched against the stanza and SHA-256 recorded in `content/sources/d087/reference-map.json`; all four matched. The plan maps S001–S004 to `intake/D087/001.jpg` through `004.jpg` respectively (plan lines 83–89, 130–136, 176–182, 222–228; reference map lines 12–53). Caption anchors agree with those mappings (caption file lines 1–27). The source map says photos are contextual and canonical Sanskrit governs the scene (reference map line 5). The referenced caption path `content/sources/d087/photo-captions.txt` does not exist in the source worktree; the existing caption file is `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/intake/D087/photo-captions.txt`, SHA-256 `2afa02da9455f280733c2b2564d3895202260bda9b0d9541100a5eace9579af4`.

Read-only evidence commands also included `identify -format '%f %wx%h'` for the four candidates (each is 1672×941), SHA-256 comparison of the four mapped reference photos with their reference-map values, and a Python `hashlib.sha256(Path.read_bytes())` comparison of every frozen contract with its expected hash. The per-image completion times below came from separate `date -u '+%Y-%m-%dT%H:%M:%SZ'` invocations immediately after each final full-image inspection. Skin measurements used ImageMagick crop statistics, for example `magick <candidate> -crop 50x50+X+Y +repage -format '%[fx:median.r*255],%[fx:median.g*255],%[fx:median.b*255]' info:`; R−B values are the measured red median minus blue median.

All image crops were written into the scratch directory named above with absolute output paths. Skin-channel medians below were measured from skin-only 50×50 pixel patches in each candidate using ImageMagick's `median.r`, `median.g`, and `median.b` statistics, then R−B was calculated. The D087-bound amendment expects visibly warm-brown human skin and accepts values only up to about 140 when the color still reads warm brown (amendment lines 8–14). The captain's explicit review rule also rejects orange/copper skin regardless of a lower measurement and rejects readings above about 145.

## Frozen contract file hashes

The frozen contract root is `/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-production/review-contract-a/`. All ten files below were SHA-256 checked against their supplied expected values before review; the values shown are the actual hashes of the exact files read.

| Frozen file | Actual SHA-256 |
|---|---|
| `art/plans/d087.json` | `88dee24d9fd6c2166ceda220ae5234a548ab001e45a8d6cfdf260c7518f50160` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d087-kuchela-wife/character-v001.json` | `6948bc4de2b039804a621b2634a3d564c78b7fc9a8c28d084ef56001030acc91` |
| `art/bible/characters/d087-kuchela/character-v001.json` | `4acb5d09246e14ce365700dda3045eed1b92ffa7df3b292d71bf966afcd39f7d` |
| `art/bible/characters/d087-wife-friends/character-v001.json` | `f815ec3e0de10175fd065cc58d4295dbc64bae4d3d1db0cbb368ab2adf990d09f` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/rukmini/character-v001.json` | `eb54e518a1bfe9becd38ee6d4ed53c011960f52efd8b8c5d6d1d355c3ecb1315` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The source worktree files `content/sources/d087/reference-map.json` and `intake/D087/photo-captions.txt` have hashes `c871b42fc57aeb5d4466567e73a6239bad64b4d2007449a464c449bf21851612` and `2afa02da9455f280733c2b2564d3895202260bda9b0d9541100a5eace9579af4`, respectively.

## Candidate findings

### Stanza 1 — landscape v004

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/artifacts/d087/s001/landscape/candidate-v004.png`
- SHA-256: `054a8a139e5708dcd8eb4cc00b1fe4424dc9354b4394b924d19a65f6943d7e31` (verified)
- Reference: `intake/D087/001.jpg`, SHA-256 `cefbe66deed4d9b0222b2bfbb061180cfceb3f4439200be69b89ed0e9dfedbf6` (verified)
- Inspection finished: **2026-12-06T08:03:49Z** (`date -u`)
- **Anatomy:** The teacher, two foreground students, and home vignette figures have connected bodies and ordinary proportions; no malformed or fused figure is visible. The two secondary study figures in the background are miniature at native scale; their digits are too small to resolve and are not defects. No visible limb-count error.
- **Faces:** Foreground Kuchela and youthful Krishna have intact, distinct faces and calm expressions. Krishna's forehead is bare; the low gold band and single upright feather match the youth contract. No accidental duplicate of a main character.
- **Hands and feet:** The teacher's open gesturing hand shows four fingers and a thumb. The students' hands hold the palm-leaf bundles; no extra or fused digits are visible at the hand scale. Kuchela's two exposed feet each show five toes; Krishna's two exposed feet each show five toes. No key extremity is cut off.
- **Clothing and cast:** The students wear modest traditional cloth; bare upper torsos are ordinary traditional dress. The teacher wears simple cloth and bead ornaments. Krishna has the expected yellow dhoti and muted red-orange wrap; the simple band and painted ochre accents are restrained. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or suspicious text-like mark is visible in the study boards, ground, foliage, corners, or vignette.
- **Scene and reference fidelity:** The primary Sandīpani study scene matches reference 001's student-at-ashram context and the plan's wide gurukula study arrangement (plan lines 83–97; reference-map lines 12–20). However, the plan also requires a small separate vignette suggesting adult Kuchela's peaceful household devotion (plan lines 92–98). In the upper-right vignette, approximately x=1230–1665, y=0–355 of the 1672×941 candidate, only a woman and child appear; adult Kuchela is absent. The required adult household-devotion element is not depicted.
- **Character/deity contract:** Skin-only patch at x=470–519, y=420–469 on foreground Kuchela measured median RGB `(194,105,44)`, R−B **150**. It reads orange/copper rather than warm brown and is above the captain's threshold. A teacher skin patch at x=200–249, y=310–359 measured RGB `(250,192,117)`, R−B **133**; that lighter patch reads warm brown. Krishna's skin is deep matte blue; a skin patch at x=1180–1229, y=350–399 measured RGB `(83,101,160)`, B−R **77**. The warm-brown Kuchela failure is visible over the large foreground figure. Youthful Krishna's age, blue skin, dress, bare forehead, band, and feather conform to the bound youth contract (v002 lines 7–14, 46–56).
- **Verdict: needs-fix.** The foreground Kuchela skin reads copper and measures R−B 150; the required adult Kuchela household-devotion vignette is also missing. Both are viewer-noticeable at full image size.

### Stanza 2 — landscape v004

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/artifacts/d087/s002/landscape/candidate-v004.png`
- SHA-256: `0c6af38aa088d49b1e3dd84f5ae2ce6d92b0e65b20f35b1c4ecc44d59d67f080` (verified)
- Reference: `intake/D087/002.jpg`, SHA-256 `c5125937b2d344c3072da214eceb09159bf3e52e45ec8108b1d3717055ae7006` (verified)
- Inspection finished: **2026-12-06T08:03:57Z** (`date -u`)
- **Anatomy:** Kuchela and his wife have connected limbs and adult proportions; no duplicate or fused body is visible. No limb-count error.
- **Faces:** Both faces are intact, distinct, and composed. A set of three horizontal white strokes is clearly painted on Kuchela's forehead, approximately x=540–610, y=100–155 of the 1672×941 candidate. Neither the stanza 2 plan entry nor Kuchela's contract discloses this mark (character contract lines 10–21), so it is a visible contract defect. The wife's forehead is unmarked.
- **Hands and feet:** The wife's raised open hand shows four fingers and one thumb. Their lower hands meet naturally; no extra or fused digit is apparent. Kuchela's visible foot shows five toes; the wife's two visible feet each show five toe tips in the enlarged foot view. No extremity is cut off.
- **Clothing and cast:** Kuchela's plain cream dhoti and upper cloth are modest; the wife wears a modest muted sari and simple beads. The beads do not read as opulent jewelry. Only the planned couple is present.
- **Text/signature artifacts:** No text, signature, watermark, logo, or artifact is visible in the hut, vessels, mat, ground, or corners.
- **Scene and reference fidelity:** The poor-home conversation, sparse vessels, and the wife's speaking gesture align with reference 002 and the scene plan's tender persuasion (plan lines 130–144; reference-map lines 23–31; captions lines 8–13). No disclosed caption/reference mismatch applies to this stanza.
- **Character/deity contract:** Kuchela patch x=405–454, y=380–429 measured RGB `(206,109,31)`, R−B **175**; the skin reads strongly orange/copper. Wife forearm patch x=900–949, y=360–409 measured RGB `(229,158,73)`, R−B **156**; it also reads orange/copper. Both exceed the captain's upper allowance, and the large arm and face color areas make the deviation apparent. No deity is present.
- **Verdict: needs-fix.** Both human figures have orange/copper skin above the bound allowance; Kuchela also has three conspicuous undisclosed forehead strokes at the cited pixel region.

### Stanza 3 — landscape v004

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/artifacts/d087/s003/landscape/candidate-v004.png`
- SHA-256: `e82d7ecf350661c5b869720203d9b182be587b003eac274aa8bd25f4c576d86f` (verified)
- Reference: `intake/D087/003.jpg`, SHA-256 `63a90f975f8d2f08c0934914de3836da9863696bc7c76f0d4c7f2b3bca4f19ed` (verified)
- Inspection finished: **2026-12-06T08:04:05Z** (`date -u`)
- **Anatomy:** Kuchela is a single connected adult figure with no malformed face or duplicated person. The walking proportions are recognizable; no extra limb is visible.
- **Faces:** His face is intact, with no visible unapproved forehead stroke.
- **Hands and feet:** The open hand extended toward the road shows four fingers and one thumb. The hand gripping the bundle curls around it without a visible extra digit. The rear foot shows five distinct toes. The forward, side-on foot shows three separated toe contours while the remaining toes are occluded by its angle; nothing visibly malformed. Neither foot is cut off by the image frame.
- **Clothing and cast:** Worn cream dhoti and maroon upper wrap are modest. No added companion, jewelry, or sexualized framing.
- **Text/signature artifacts:** No readable text, signature, watermark, logo, or accidental glyph is visible in the sky, grass, path, water, architecture, or corners.
- **Scene and reference fidelity:** The poor village, path, distant Dvārakā, and eager departure align with reference 003 and the plan's broad scene. A scene-plan deviation is visible around x=510–665, y=240–375: Kuchela carries a separate, large knotted pouch against his chest. The plan and canonical sense require flattened rice tied into the corner of his simple cloth and place the small bundle at his waist (plan lines 183–190; canonical stanza context in `content/daskams/d087.json`, stanza 3; caption lines 15–20). The offering remains legible, but the separate chest pouch does not match the specified cloth-corner carry.
- **Character/deity contract:** Skin-only patch x=480–529, y=270–319 measured RGB `(188,111,39)`, R−B **149**. It visibly reads copper/orange and is above about 145. Kuchela's shaved head with a small rear tuft and modest garments otherwise fit his chapter contract (character contract lines 10–15).
- **Verdict: needs-fix.** Kuchela's orange/copper skin is above the allowed threshold. The chest-held separate pouch is a noticeable deviation from the specified cloth-corner bundle at his waist.

### Stanza 4 — landscape v004

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/artifacts/d087/s004/landscape/candidate-v004.png`
- SHA-256: `5348cbfa009ab9baf2487b5e388d7a3683c204d25fee4d8b36da65ebad75c765` (verified)
- Reference: `intake/D087/004.jpg`, SHA-256 `e95fa9edef1d56c727e0949cb9b47f8575ffc3e5fbb64e9cf66194f800d3bb75` (verified)
- Inspection finished: **2026-12-06T08:04:14Z** (`date -u`)
- **Anatomy:** Kuchela and adult Krishna are distinct, connected, and normally proportioned. Krishna has one face, two arms, and two legs; no duplicated figure or fusion.
- **Faces:** Both faces are intact. An orange vertical streak descends from Krishna's hairline onto the center forehead, approximately x=1117–1132, y=95–145 of the 1672×941 candidate. The adult Dwaraka contract requires a bare, unmarked forehead (lines 18–27); this mark is not allowed.
- **Hands and feet:** Krishna's two welcoming open hands each show four fingers and a thumb. Kuchela's joined prayer hands show aligned fingers without a visible anomaly. Krishna's two feet each show five toes; Kuchela's two feet each show five toes. No extremity is cut off.
- **Clothing and cast:** Both figures are fully and modestly clothed. Krishna has the low circlet and single upright feather. His jewelry at approximately x=1135–1335, y=185–335 is clearly more than the restrained necklaces and armlets permitted by contract: several heavy layered necklaces with large pendants, large earrings, and medallion-like armlets and wrist pieces. The cluster reads as elaborate royal regalia rather than restrained painted ochre-gold ornament. This is a viewer-visible excess under the adult Dwaraka contract lines 20–27. No erotic framing.
- **Text/signature artifacts:** No readable text, signature, watermark, logo, or artifact is visible in curtains, rug, water, architecture, plants, or corners.
- **Scene and reference fidelity:** The palace doorway, Dvārakā water/architecture, and Krishna personally welcoming Kuchela fit reference 004 and the stanza plan (plan lines 222–236; reference-map lines 45–53; caption lines 22–27). It reads as a welcome in a guest chamber, though the decoration is rich. No disclosed caption/reference mismatch applies to this stanza.
- **Character/deity contract:** Kuchela patch x=390–439, y=300–349 measured RGB `(189,101,37)`, R−B **152**, visibly orange/copper and above the upper allowance. Krishna skin patch x=870–899, y=315–344 measured RGB `(93,107,144)`, B−R **51**, meeting the adult deep-blue minimum (adult contract lines 14–21). Krishna's body skin reads matte blue.
- **Verdict: needs-fix.** The unauthorized forehead streak, clearly excessive royal ornament, and Kuchela's orange/copper skin are visible contract failures.

## Summary and recommendation

All four exact candidate versions are **needs-fix**. S001 fails the skin-color and required-vignette checks; S002 fails skin color and the undisclosed forehead-mark check; S003 fails skin color and the bundle depiction deviation; S004 fails skin color, forehead-mark, and ornament checks. No result is an approval: all artwork remains unapproved. These findings apply only to the exact candidate SHA-256 values recorded above. Re-review any replacement version against the same frozen plan/contract bytes before it is selected.

I found no unresolved choice that requires the captain's judgment. **Captain-call inventory: empty.** This is an independent visual review, not a producer observation or artwork approval.
