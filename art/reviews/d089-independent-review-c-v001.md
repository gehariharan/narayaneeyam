# D089 independent visual review

## Scope and binding

I independently reviewed the three requested landscape candidates against the byte-frozen D089 plan and listed character and series contracts. Each finding below applies only to the candidate SHA-256 shown for that row and the plan SHA-256 `0e2628b2e82018489598b633d54b8d1b291f573c316c628287844581e6f45c35`.

The candidate checksum gate was run exactly as requested:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d089-review-c/expected.sha256
.../candidate-v004.png: OK
.../candidate-v003.png: OK
.../candidate-v005.png: OK
```

Native sizes from `identify -format '%f %wx%h\n'` were 1672×941 (S008 v004), 1672×941 (S009 v003), and 1671×941 (S010 v005). I viewed each complete candidate at native resolution and made enlarged detail crops under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/16/narayaneeyam/.review-scratch/d089-review-c/`; all crop commands used `magick <input> -crop ... +repage -resize ... <absolute scratch output>`. No candidate, reference, master, plan, source, or approval file was edited. No earlier review record or review report was consulted.

The plan’s stanza entries identify the scenes and concepts but still list landscape candidate v001 as “Generation pending” (plan lines 452–514, 515–573, and 574 onward). This review follows the exact candidate versions assigned in the task and is bound to the frozen plan bytes above; it does not change that plan metadata.

The reference map hash is `91e7dd61426351699ac01724aeac52a83790a2817d05e5e395f2e581e6018fba`. The requested `content/sources/d089/photo-captions.txt` path is absent in the supplied candidate-source worktree, so it has no hash to report. The available caption file is `intake/D089/photo-captions.txt`, SHA-256 `93d00dfff0fbba02debdb953c60560790676952b5fda387f5d2012de1b035957`. The map and plan carry the stanza caption keys and mapping descriptions; I did not substitute that intake copy’s hash for the absent source path.

## Contract-file hashes

All listed values are actual SHA-256 results from the frozen contract copies read for this review.

| Contract file | SHA-256 |
|---|---|
| `art/plans/d089.json` | `0e2628b2e82018489598b633d54b8d1b291f573c316c628287844581e6f45c35` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `art/bible/characters/asuras/character.json` | `00c00f503c33706c54306461c404e467e54ffcc40266f89190e0376a7d4afded` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/d089-devotee/character-v001.json` | `7ad0b8ccc65028a53199c5f6bc3d1d824186bd3a5dd4727585b0d605c1628677` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/lakshmi/character.json` | `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/characters/uma-d029/character.json` | `10a67fe2054d31325697e899df1f9905700e4145fed6acf4a9c8bb7ed10e8d03` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` (older copy) | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

## Findings

### Stanza 8 — landscape candidate v004

- **Candidate checksum:** `8139116e63a511db2a3386066483df0ab9cc07cb37a3fb175da347643705bdf8`
- **Finished inspecting:** `2026-12-06T17:21:46Z` (`date -u +%Y-%m-%dT%H:%M:%SZ`)
- **Anatomy:** Vishnu has one face and four attached arms, as the scene calls for. Shesha reads as one continuous couch body with a symmetrical hood canopy. I saw no duplicated or fused figure, malformed face, or missing limb.
- **Faces:** Faces are distinct and legible. Bhrigu has three conspicuous white horizontal forehead strokes in x=1061–1082, y=125–150. The plan and sage contract do not disclose those marks; under the task’s mark rule this is a visible defect.
- **Hands and feet:** Vishnu’s open gesture hand shows five digits. Bhrigu’s joined hands show five digits on each hand; his standing foot shows five toes, and the toes on the foot touching Vishnu are visible without an extra or fused digit. No extremity is cut off.
- **Clothing and cast:** The sages wear ordinary ascetic cloth; Bhrigu’s exposed upper torso is ordinary traditional dress. Lakshmi is dressed modestly. No sexualised framing or inappropriate exposed skin.
- **Text/signature artifacts:** I found no readable text, signature, logo, or watermark in the full frame, foliage, serpent couch, or corners.
- **Scene and reference fidelity:** The mapped photo is `intake/D089/nostanza-07.jpg` (map lines 137–153; plan stanza 8 lines 452–514). Its kick scene is directly relevant. The candidate follows the plan: Bhrigu’s foot touches Vishnu’s chest while Vishnu rises beside Lakshmi on Shesha. The plan says to use the mapped photo for story context and recompose.
- **Character/deity contract and skin:** The four-arm Vishnu and couch form fit the contracts. Skin medians were computed from skin-only crops by exporting crop pixels with ImageMagick and taking channel medians. Bhrigu cheek, 16×16 crop at (1040,165): median RGB (195,107,30), R−B **165**. Lakshmi cheek, 14×14 crop at (210,380): median RGB (223,133,40), R−B **183**. Both visibly read orange/copper rather than warm brown; both exceed the amendment’s approximate 140 ceiling (series amendment lines 6–14; plan lines 477–490). This is a noticeable color-contract defect on the main faces. Lakshmi’s small bindi is disclosed by her character contract.
- **Verdict: needs-fix.** Redraw the human skin into warm-brown tones and remove Bhrigu’s undisclosed forehead strokes. These are visible in the main scene, not merely at pixel-level inspection.

### Stanza 9 — landscape candidate v003

- **Candidate checksum:** `ddb876938cdf60db9f591b72c65b87939044801df3e68d65334073423367681b`
- **Finished inspecting:** `2026-12-06T17:21:50Z` (`date -u +%Y-%m-%dT%H:%M:%SZ`)
- **Anatomy:** Vishnu has one face and exactly four attached arms. The small group contains distinct sages with ordinary two-arm anatomy; no duplication, fusion, or visibly malformed body is present. Crowd details too small to resolve remain observations, not defects.
- **Faces:** Main faces are proportionate and distinct. Bhrigu has an undisclosed white forehead stroke at x=714–738, y=189–203. Vishnu has a clearly U-shaped forehead mark at x=1349–1365, y=107–140; the stanza plan and Vishnu contract do not disclose it. The task allows this mark for young Krishna only, so both are needs-fix marks under the stated rule.
- **Hands and feet:** Vishnu’s open blessing hand has five digits; Bhrigu’s reporting hand has five. Bhrigu’s visible feet each show five toes. The sages’ joined hands are distinct; no extra or fused digits are visible. Vishnu’s feet are covered by the lotus seat, not cut off by the frame.
- **Clothing and cast:** Cream and saffron ascetic clothing and bare male upper torsos are ordinary traditional dress. The five sages are individually distinguishable. No sexualised framing or inappropriate exposed skin.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark is visible on the candidate, including in foliage and corners.
- **Scene and reference fidelity:** The mapped photo is `intake/D089/nostanza-08.jpg` (map lines 155–171; plan stanza 9 lines 515–573). The photo shows standing Vishnu among a much larger worshipping assembly; the plan calls for Bhrigu reporting beside the Sarasvati to a small distinct group, one Vishnu, and a quiet lotus motif. The candidate depicts that planned scene and the disclosed recomposition, rather than copying the photo.
- **Character/deity contract and skin:** Vishnu’s muted indigo-blue skin and four-arm form are consistent with the D027 contract (lines 13–25). Bhrigu cheek, 18×18 crop at (690,255): median RGB (139,75.5,32), R−B **107**; it reads warm brown. Crown and ornaments are painted matte ochre, with no metallic shine. The undisclosed forehead marks remain the defect.
- **Verdict: needs-fix.** Remove the uncontracted forehead strokes on Bhrigu and Vishnu. Each is visible on a focal face at full-frame viewing size.

### Stanza 10 — landscape candidate v005

- **Candidate checksum:** `d91be17128922c014a7eda198d2afbc34aa79f14506494ffb361beebab05326c`
- **Finished inspecting:** `2026-12-06T17:21:54Z` (`date -u +%Y-%m-%dT%H:%M:%SZ`)
- **Anatomy:** Krishna has one youthful face, two attached arms, and two legs. The three gopis have distinct faces and natural two-arm forms. The visible cattle have coherent bodies and legs; their most distant details are miniature-scale observations. No duplicate person, fused body, or malformed creature is visible.
- **Faces:** Krishna’s face is proportionate and serene. His small traditional U-shaped namam is allowed by the bound v002 character contract (lines 5–13, 47–56). The gopis’ small bindis read as ordinary traditional dress; no malformed or duplicated faces are visible.
- **Hands and feet:** Krishna’s two flute-playing hands each show five fingers wrapped around the flute; his visible foot shows five toes. His other foot is concealed by the dhoti, not cut off. The gopis’ folded hands and visible feet are coherent; the tiny cattle feet do not resolve to individual digits and show no visible error.
- **Clothing and cast:** Krishna has the required low band and single upright peacock feather, yellow dhoti, muted red-orange shawl, and modest painted ornaments. His upper torso is bare in ordinary traditional dress. The gopis wear modest village saris and restrained jewelry; no sexualised framing.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible in the sky, water, foliage, ground, or corners.
- **Scene and reference fidelity:** The mapped photo is `intake/D089/nostanza-09.jpg` (map lines 173–189; plan stanza 10 lines 574 onward). That photo shows a solo cosmic Krishna standing on water. The plan explicitly calls for a quiet Yamuna-side pasture with listening gopis and says the photo is story context, not a composition template. This disclosed scene divergence is present; the candidate follows the plan with gopis, pasture, river, and cattle.
- **Character/deity contract and skin:** Krishna’s skin-only 18×18 crop at (352,298) has median RGB (64.5,110,171), B−R **106.5**, and reads deep matte indigo-blue. A gopi cheek, 18×18 crop at (1090,390), has median RGB (194,113,58), R−B **136**; it still reads warm brown, within the captain’s approximate 140–145 limit. The simple gold-colored ornaments are painted ochre and restrained; there is no tall crown or unapproved forehead stroke.
- **Verdict: pass.** No genuine viewer-noticeable defect was found. This verdict is only visual clearance for this checksum and does not approve the artwork.

## Evidence and recommendation

Relevant source locations: frozen plan stanza 8/9/10 at lines 452, 515, and 574; source mapping for stanzas 8/9/10 at `content/sources/d089/reference-map.json` lines 137, 155, and 173; chapter stanza entries at `content/daskams/d089.json` lines 135, 152, and 169. The map hashes and caption keys confirm #8, #9, and #10 map respectively to `nostanza-07.jpg`, `nostanza-08.jpg`, and `nostanza-09.jpg`. The plan’s skin target and reference-recomposition rule are at lines 10, 14–16 and the relevant stanza `scene_brief` blocks. Series style and global text rules are in `art/bible/series.json`; the bound warm-brown tolerance is in `series-amendment-v001.json` lines 6–14; the youthful Krishna forehead/headwear/skin rules are in `character-v002.json` lines 5–13 and 47–56.

Recommendation: revise S008 for warm-brown human skin and an unmarked Bhrigu forehead; revise S009 to remove the two uncontracted forehead marks. S010 needs no image revision from this review. All three remain **unapproved**; this review does not confer human art approval or update `art/approved/`.

No new captain choice was raised by these findings. The pending artwork approval remains the standing state, not a decision request from this review; the review’s captain-call inventory is empty.
