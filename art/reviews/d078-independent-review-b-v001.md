# D078 independent landscape candidate review

## Scope and method

I independently reviewed the three requested landscape candidates against the exact frozen D078 plan, the bound character and series contracts, chapter text, mapped reference photos, and captions. I opened each candidate at its native 1671 × 941 pixels and inspected detail crops made from the read-only inputs into this worker's `.review-scratch/d078-review-b/` directory. Scratch outputs were written with new absolute paths and no source image was modified. Reference photos were opened individually. Skin values below are RGB channel medians from 16 × 16 pixel skin-only patches extracted with ImageMagick; `R−B` is calculated from those medians.

Checks performed:

- `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d078-review-b/expected.sha256` returned `OK` for all three selected candidates.
- `sha256sum` on each frozen contract returned the expected value. The byte-exact plan and all eight bound character contracts plus the series bible are listed below.
- `identify -format '%f %wx%h\n' ...` reported 1671 × 941 for each candidate; the three mapped JPEG dimensions and hashes agreed with `reference-map.json`.
- `magick ... -crop ... +repage ... <absolute .review-scratch path>` created the detail views for faces, hands, and feet. I inspected the complete candidates and these details visually; hashes, filenames, and software checks alone were not used to judge the images.
- `date -u '+%Y-%m-%dT%H:%M:%SZ'` was run immediately after finishing each image's inspection. The image-specific UTC times are recorded below.

### Contract files actually read and SHA-256

All values match the task's expected hashes.

| Frozen file | SHA-256 |
|---|---|
| `data/d078-production/review-contract-b/art/plans/d078.json` | `28c6a137dca9114ce7faaf06e660d407e1bf3f660688dd8ae1d34f8034b649ae` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama/character-v002.json` | `9ff529ae4fd200b03436145c117d20b7ee748feb6b9f76f4332a6830b14ebc3e` |
| `art/bible/characters/d078-brahmin-messenger/character-v001.json` | `984c3ddc03fc083bb3cda1b43de9af44c8b06e28c95bd0857d824a55731efc1f` |
| `art/bible/characters/d078-krishna-dwaraka/character-v001.json` | `db39de1c2d18c57dde3965dde271158764ede272c112499ccdd5a3f10466a5a5` |
| `art/bible/characters/revati/character-v001.json` | `6c2bd88b3a7d6ab32b805612ba3d33d62c7739f1267e2b977c115abe915d0f1a` |
| `art/bible/characters/rukmi/character-v001.json` | `5a7167f0cc0525d493bb90a443566fc695aa9762d3232442ce87f62414e0c65e` |
| `art/bible/characters/rukmini/character-v001.json` | `eb54e518a1bfe9becd38ee6d4ed53c011960f52efd8b8c5d6d1d355c3ecb1315` |
| `art/bible/characters/shishupala/character-v001.json` | `9aca8df53a203e8dc732d9b788323c1ed51812780fbc94b695d9cc89704b8c24` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |

Source hashes recorded:

- `content/sources/d078/reference-map.json`: `e66265376b397026f8643ac83e72717401095ce90bb6151b9cea3fff48bf87da`.
- The requested `content/sources/d078/photo-captions.txt` is absent in the supplied worktree. The source path actually referenced by the plan and chapter source is `intake/D078/photo-captions.txt`; its SHA-256 is `63604a9bf78e2a29551d6b8b30314ff9346d39d6fefc5d94359cb59e229be71f`.

Evidence locations: frozen plan stanzas 4–6 are at `art/plans/d078.json:230-369`; character sheets are minified at their respective `:1` and the series contract at `art/bible/series.json:1`. The reference-photo mapping is at `content/sources/d078/reference-map.json:45-75`; canonical stanza text is at `content/daskams/d078.json:67-109`. The task's expected checksum list produced three `OK` results as noted above.

## Stanza 4 — landscape candidate v002

- **Candidate:** `artifacts/d078/s004/landscape/candidate-v002.png`
- **SHA-256:** `8eb60526471eec3ef5b53ce335269306ac3476bf17aef2db561c3ecd490f0482` — verified by the supplied checksum list.
- **Reference:** `intake/D078/004.jpg`, SHA-256 `62a9e9d995c70338995055160dd7ef7c0c351c1855b8efdd0c6a2de2347a5843`. Plan mapping and canonical alignment: `art/plans/d078.json:230-274`; reference-map entry: `reference-map.json:45-53`; canonical stanza: `content/daskams/d078.json:67-81`.
- **Inspection finished:** `2026-12-05T02:25:40Z`.
- **Anatomy:** Two distinct, proportionate people are present; no duplicate or fused person, malformed face, visibly extra limb, or cut-off face/key extremity. The small packet handoff is clear in the full image. Three hands are discernible around the packet; their fingers overlap while gripping, with no distinct extra/fused finger visible. One bare messenger foot is exposed near the lower-left edge; four toe forms are separately delineated in the enlarged crop, with no fifth separately resolved. Rukmini's feet are covered by her sari. The foot detail is small in the full image and is not a separate full-frame defect finding.
- **Faces:** Both faces are legible, but both have an undisclosed forehead mark: three pale horizontal strokes on the messenger at approximately x=476–540, y=138–195 and three on Rukmini at approximately x=1059–1127, y=143–199 (candidate pixel coordinates). These are conspicuous face marks absent from the scene and character contracts. This is a genuine needs-fix defect.
- **Hands/feet:** The handoff has anatomically connected arms and hands; grasping digits partly occlude one another. The foot count and limited visibility are recorded above. No other extremity is cut off by the frame.
- **Clothing and cast:** Rukmini wears a modest cream and muted-maroon sari; the messenger wears a cream dhoti and upper cloth. His bare upper torso is ordinary traditional dress. Rukmini's floral headpiece and ochre jewelry are restrained painted ornament, not a tall tiered crown or palace-like regalia. No sexualized framing or coercive contact.
- **Text/signature artifacts:** The palm-leaf packet has a binding but no readable writing. No text, signature, logo, watermark, or stray mark is visible in the scene, ground, foliage, or corners. The forehead stripes are on the characters and are recorded under Faces, not as text artifacts.
- **Scene and reference fidelity:** The two figures privately exchange a small bound palm-leaf packet in a garden/palace setting, following the plan's entrusting scene and the chapter's messenger episode. The reference supplies direct contextual evidence for the messenger scene; no disclosed mismatch applies. The candidate is a wide, matte mural composition with warm cream, ochre, maroon, and foliage green.
- **Character contract:** Rukmini and the messenger have warm-brown skin. Skin-only patches: messenger at (485,230), 16 × 16 px, median R=173, G=98, B=54, R−B=119; Rukmini at (1160,236), 16 × 16 px, median R=161.5, G=89.5, B=38.5, R−B=123. Both read as natural warm brown, not orange/copper. Their appearance otherwise matches the bound character descriptions. The undisclosed tripundra-like forehead stripes violate the face-mark rule.
- **Verdict: needs-fix.** Remove the three horizontal forehead strokes from each face. A viewer sees them clearly at normal full-image display, and they are not disclosed by the plan or contracts.

## Stanza 5 — landscape candidate v002

- **Candidate:** `artifacts/d078/s005/landscape/candidate-v002.png`
- **SHA-256:** `b8c78ea8a2e04c4d262bba394dea3fa21008a6059bc2d38382a3206e236102dd` — verified by the supplied checksum list.
- **Reference:** `intake/D078/005.jpg`, SHA-256 `ef2708f5231923f668a99d087ae8419ed3c48721e5d9e2c85aaf49da29743067`. Plan mapping and canonical alignment: `art/plans/d078.json:277-321`; reference-map entry: `reference-map.json:56-64`; canonical stanza: `content/daskams/d078.json:84-98`.
- **Inspection finished:** `2026-12-05T02:26:13Z`.
- **Anatomy:** Krishna and the seated messenger are separate and proportionate, with attached limbs and clear faces. No malformed or duplicated person, extra/fused limb, or frame-cut key extremity is visible. Krishna has two hands and two visible feet; the messenger has two hands joined in namaste and two visible feet. No limb or toe issue is visible in the enlarged views.
- **Faces:** Both faces are coherent and legible. No uncontracted forehead mark, malformed feature, or duplicate face is visible.
- **Hands/feet:** Krishna's open welcoming hand shows five digits; his resting hand shows five. Both Krishna feet show five toes each in the enlarged view. The messenger's hands are joined in namaste (not an open-hand pose); both visible feet show five toes each. No fused digits are visible.
- **Clothing and cast:** Krishna wears cream and ochre garments with a low, simple crown, peacock feather, and painted ochre jewelry. The messenger wears a cream dhoti and upper cloth; his bare upper torso is ordinary traditional dress. The cast is limited to the plan's two people. No sexualized framing.
- **Text/signature artifacts:** No writing, caption, signature, logo, watermark, or stray mark is visible, including over the ground, water, or image corners. The water vessel is an unlettered scene prop.
- **Scene and reference fidelity:** The Dvārakā waterfront/palace setting, seated messenger, Krishna's welcoming gesture, simple seat, and water vessel satisfy the plan at `d078.json:283-289`; the episode and action agree with reference 005 and caption #5. The candidate uses a spacious landscape composition and matte mineral-paint treatment.
- **Character/deity contract:** Krishna has one face, two arms and two legs, deep matte indigo-blue skin, and a simple crown with painted ochre ornaments, consistent with the adult Dvārakā contract. The messenger reads warm brown rather than orange/copper. Skin-only messenger patch at (1300,286), 16 × 16 px: median R=160.5, G=83.5, B=39, R−B=121.5. No warm-brown requirement applies to Krishna's blue skin.
- **Verdict: pass.** No viewer-noticeable contract, anatomy, or artifact defect was found. This is a visual-review pass for this exact checksum only, not artwork approval.

## Stanza 6 — landscape candidate v003

- **Candidate:** `artifacts/d078/s006/landscape/candidate-v003.png`
- **SHA-256:** `b3187a095aa64d960e983935a298d7eaa8340d88906c8c61df104bb0d6bb9abc` — verified by the supplied checksum list.
- **Reference:** `intake/D078/006.jpg`, SHA-256 `9192dd3d02e96d6d573c582cc98023500efe626cbbbf17462601d3b348bc5204`. Plan mapping and canonical alignment: `art/plans/d078.json:324-369`; reference-map entry: `reference-map.json:67-75`; canonical stanza: `content/daskams/d078.json:101-115`.
- **Inspection finished:** `2026-12-05T02:26:48Z`.
- **Anatomy:** Krishna and the messenger are two distinct, proportionate figures. No duplicate, malformed, or fused person; extra limb; disconnected arm; or cut-off face/key extremity is visible. The messenger's speaking gesture is connected and the seated postures read coherently. Krishna has two visible hands; one foot is visible and the other is covered by his garment.
- **Faces:** Both faces are clear, with no accidental duplicate features or undisclosed forehead stroke/mark.
- **Hands/feet:** Messenger's open speaking hand shows five digits; the resting hand is closed on his knee. Krishna's two relaxed hands each show five digits. His visible foot shows five toes in the enlarged view; the other foot is not exposed.
- **Clothing and cast:** Krishna wears cream and ochre garments, a simple low crown with peacock feather, and painted ochre jewelry. The messenger wears a cream dhoti and upper cloth, with ordinary bare upper torso. Rukmini is not physically shown, as required. No sexualized framing.
- **Text/signature artifacts:** No written message, text, signature, logo, watermark, or stray artifact is visible in the chamber, floor, or corners.
- **Scene and reference fidelity:** This is a quiet two-person exchange: the messenger speaks and Krishna listens, with a Dvārakā seascape through the window. It follows the canonical stanza and the final plan's explicit scene requirement at `d078.json:330-339`. The plan's disclosed visual mismatch is present: reference photo 006 depicts Rukmini looking toward multiple Krishna visions and contains no messenger (`d078.json:368-369`). The candidate follows the canonical messenger report and plan; the photo is episode context only. This is the disclosed deviation, not a candidate defect. The palette and matte mural rendering match the series direction.
- **Character/deity contract:** Krishna has one face, two arms, two legs, and deep matte indigo-blue skin as required. The messenger reads warm brown rather than orange/copper. Skin-only patch at (418,270), 16 × 16 px: median R=181, G=96, B=39, R−B=142. The value is below the stated 145 ceiling and the enlarged face reads as warm brown despite the saturated warm background. The character proportions and garments otherwise match their contracts.
- **Verdict: pass.** No viewer-noticeable defect was found outside the plan's disclosed reference-photo mismatch. This is a visual-review pass for this exact checksum only, not artwork approval.

## Recommendation and approval state

Stanza 4 v002 needs a new candidate with the undisclosed forehead stripes removed. Stanza 5 v002 and stanza 6 v003 pass this independent visual review. No candidate or master was changed, and no approval manifest was read or modified. All three images remain unapproved; a visual-review pass does not confer artwork approval.

Captain-call inventory: empty. The pending captain art approval is the standing approval state and is not a decision raised by this review. No separate captain choice is needed to report the observed defect or the two passes.
