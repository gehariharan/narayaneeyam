# D022 landscape independent review

Review completed at **2026-11-30T09:45:24Z**. I opened every selected candidate at its native resolution, then inspected enlarged detail crops for faces, hands, feet, limbs, and skin patches. I reviewed the mapped numbered JPG references in the worktree and the OneDrive copy; all eight numbered JPGs have matching SHA-256 values across those two locations. The images and frozen contracts were read-only inputs. Scratch enlargements/contact sheets are under `.review-scratch/d022-review-a/` in this worktree.

This is an independent visual review bound to the exact candidate checksums below and the exact frozen contract bytes listed here. It does not approve any artwork. All art remains unapproved.

## Integrity and source evidence

Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d022-review-a/expected.sha256'`. Every listed candidate, source map, caption file, and frozen contract returned `OK`; no mismatch occurred. Then independently recorded the actual hashes of the frozen contracts and source files read:

| Contract/source file | Actual SHA-256 |
|---|---|
| Frozen final plan `data/d022-production/review-contract-a/art/plans/d022.json` | `c5ef6218623c60c8f9e424c40441bb115a5aad86fa2a70f8b5a5b5af2050edbb` |
| Frozen series bible `data/d022-production/review-contract-a/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Ajāmila character contract | `774091d137aec2f999ffafebb7436516fefb64b2df4cd0b8225db200ef45ce44` |
| Companion character contract | `c6dc0359df7201489dae0314ce2fb0cfb468fbf7e15254845d564f4fc060f0fc` |
| Devotee character contract | `0cb49570e2c3673c30e6f3467c8867876d0d3cf3552b98720abbeeb6e3d8050` |
| Nārāyaṇa-son character contract | `05ff4b0887df72b79b34c04d031613dfa0541256e760562395f2e48453205db2` |
| Vishnudutas character contract | `048ef9d56e0a23eaad290db0ec85bbe9c715e9298f85f6b716528252a25aed64` |
| Yama character contract | `006062d7d312fd743f23135c491eeb9d5d148e91c8cc5be9b8893448881be7db` |
| Yamadutas character contract | `21d3bb4df73e8791112e97fef6e2c30225c09172989d1d8ed4d1cbb19e1e7bab` |
| `content/sources/d022/reference-map.json` | `5475fa852b77943a892ac2a846b34e808656cb7d1df8282186d4caec2ed4309e` |
| `content/sources/d022/photo-captions.txt` | `0cf40855d095745068a449c262f6c58dc09fd273fb47b95f2edbc6103812aaf1` |
| `intake/D022/photo-captions.txt` (caption source copy) | `013e20671d4750fb989aacdb15df1556c31d68b7004fc7896902983d1a483109` |

The plan entries and disclosed reference deviations are in frozen `art/plans/d022.json`: stanza entries begin at lines 48, 90, 133, 175, 217, 261, 302, 343, 386, 427, and 469. The reference mapping is at line 28. The read-only source map maps 001–004 to stanzas 1–4, 008 to stanza 8, 011 to stanza 11, the reused `nostanza-01.jpg` to stanzas 5–7 and 9, and `nostanza-02.jpg` to 10–11 (`content/sources/d022/reference-map.json:12–167`). The map records no missing stanzas at line 177.

The local and OneDrive JPG sets match byte for byte. Plan/source photo checksums are recorded in the source map: 001 `3a5cfaf5e3461dd143e62f54c23342d87c0267f5dd518b26c20ba82813e57c10`; 002 `c30dd96930c0892a63129810c9395076bfc675a2dd692be4c25c2fcc7c24b8be`; 003 `75aa019fae02b2edb54910038d2142f36d294b722f4125ee45f4e281cff609c4`; 004 `1984c3def6fe6af2bc20c4cbe4b087420d0d7a1a1b9c33581a5524a65063db1d`; `nostanza-01.jpg` `c86887d39250a6fc37ac6a69af4f62ab4e8773c3f0846eb659edff3878eae4a0`; 008 `a2e147a7087bf06a81842d132ba93158d98e326bbec70e9a731f0d057852dece`; `nostanza-02.jpg` `9f6bb4462eed636f27b516efa57ce730baf0adca477cba1f14ffae80e6ddc094`; 011 `5e649d355e63a2df0281b973432a579eba4bdc409ae6087648e7c27f19640221`.

Contract criteria used include matte temple-mural palette and no text/watermarks (`series.json:4–20`); warm-brown skin targets and human anatomy (`d022-ajamila/character.json:15–22`); Vishnuduta blue skin, exactly four attached arms, five-digit hands, and no forehead mark (`d022-vishnudutas/character.json:14–29`); and Yamaduta muted-brown skin and ordinary two-arm anatomy (`d022-yamadutas/character.json:14–22`). Companion and child requirements are in their respective character files at lines 14–20; Yama's are at lines 14–18.

Skin measurements below are medians from skin-only 24×24 native-pixel patches, except where a 20×20 cheek patch is identified. Values are R−B from the median sRGB red and blue channels. A numeric value below 145 does not override an image that visibly reads orange/copper.

## Per-image findings

### Stanza 1 — landscape v004 — PASS

- **Checksum / time:** `artifacts/d022/s001/landscape/candidate-v004.png`; SHA-256 `9a642f0497a522ae045e00b998b10f05232b0ebac2cc96b16449325e7a9c711e`; reviewed 2026-11-30T09:45:24Z.
- **Anatomy:** Ajāmila and the woman have distinct, connected bodies and coherent faces; no duplicate figure or malformed limb. Visible hands and feet are attached and proportionate.
- **Faces, hands/feet:** Faces are complete. I counted five digits on the woman's open gesture hand and on the countable visible hands around the wood; both Ajāmila feet and both woman's feet show five toes each at native size.
- **Clothing and cast:** Ajāmila is simply dressed and carries gathered wood; the adult woman is fully clothed in a modest maroon sari. The quiet, nonsexual forest meeting and vessel are present.
- **Text/signature artifacts:** None visible in the scene, ground, foliage, or corners.
- **Scene/reference fidelity:** The mapped 001 photo is a forest encounter, though the source woman is immodestly dressed. The candidate follows the plan's modest, dignified treatment, uses a dividing tree and vessel, and does not copy source text or composition.
- **Character/deity contract:** Ajāmila skin-only patch at `(420,380)`, 24×24: median RGB `(156,97,31)`, R−B **125**. Woman patch `(1210,370)`: `(114,49,24)`, R−B **90**. Both read as natural warm brown; no deity appears and neither face has an undisclosed mark.

### Stanza 2 — landscape v004 — NEEDS-FIX

- **Checksum / time:** `artifacts/d022/s002/landscape/candidate-v004.png`; SHA-256 `7336072249fd3ecf3a5d103d0e9ce1f2c69af4f06507ff9349b99658cca4ee24`; reviewed 2026-11-30T09:45:24Z.
- **Anatomy:** Ajāmila, his young human son, and the background woman are distinct, connected figures. No malformed or duplicated person is visible.
- **Faces, hands/feet:** The adult and child faces are coherent. The child's two visible feet each show five toes; Ajāmila's two visible feet each show five. Countable visible hands show five digits, including the child's hands together in his lap and Ajāmila's hands resting on the child.
- **Clothing and cast:** The child is human, not blue-skinned or divine. The companion is fully clothed and in the background. Domestic duty is suggested by the broom, household bundle, and threshold.
- **Text/signature artifacts:** No readable text or signature/watermark is visible.
- **Scene/reference fidelity:** The mapped 002 reference is a split image combining an adult encounter and the child; the candidate forms one coherent home scene and follows the stanza's attachment to the son.
- **Character/deity contract:** Ajāmila patch `(650,400)`: median RGB `(172,96,33)`, R−B **139**; child patch `(850,440)`: `(179,100,35)`, R−B **144**; companion patch `(1420,360)`: `(134,43.5,25)`, R−B **109**. The measured patches read brown/ochre, not copper. **Defect:** the companion has a discrete dark circular forehead dot centered about `(1403,108)`. The plan and character contract disclose no forehead mark. It is plainly visible in the full scene and enlarged face crop, so a viewer notices it.

### Stanza 3 — landscape v003 — PASS

- **Checksum / time:** `artifacts/d022/s003/landscape/candidate-v003.png`; SHA-256 `444a39fdcdd712c368808aa3411a26d8b25a8ccc1027e098d0fcad100c89a4a5`; reviewed 2026-11-30T09:45:24Z.
- **Anatomy:** Three separate Yamadutas stand beside elderly Ajāmila. Bodies and faces are distinct and connected; no extra arms, fused bodies, or duplicate people are visible.
- **Faces, hands/feet:** Ajāmila's outstretched open hand has one thumb and four fingers. His visible foot and all six messenger feet each show five toes where resolved; the messengers' hands are anatomically coherent.
- **Clothing and cast:** Ajāmila is frail and covered in ordinary cream bedding; the attendants wear traditional maroon/ochre wraps. The scene is solemn and non-graphic.
- **Text/signature artifacts:** None visible in the bed, floor, wall, or corners.
- **Scene/reference fidelity:** The disclosed mismatch is present: photo 003 includes Vishnudutas, although stanza 3 describes only three Yamadutas and Ajāmila calling to his son. This candidate correctly omits the Vishnudutas and any visible son, and shows exactly three Yamadutas.
- **Character/deity contract:** Ajāmila patch `(210,450)`: median RGB `(167,93,45)`, R−B **122**. A Yamaduta cheek patch `(1100,140)`, 20×20: `(160,89,41)`, R−B **119**. The skin reads warm brown, not orange/copper; no deity appears.

### Stanza 4 — landscape v004 — NEEDS-FIX

- **Checksum / time:** `artifacts/d022/s004/landscape/candidate-v004.png`; SHA-256 `40f9ed0bdb656dac2ee80fdfc851efa9a19efbd8111c5c57a5f1c928e40c9492`; reviewed 2026-11-30T09:45:24Z.
- **Anatomy:** Exactly two Vishnudutas appear, each with one face, four attached arms, two legs, and two feet. Limbs are separated; no duplicate or fused person is visible.
- **Faces, hands/feet:** Both attendants' faces are coherent. Each of their eight visible hands has five digits; the four visible attendant feet each show five toes. Ajāmila's joined hands have five digits per hand; his feet are covered by the bedding.
- **Clothing and cast:** Two yellow-robed attendants appear at the entrance with Ajāmila on the bed in the distance; no crown or peacock feather is present.
- **Text/signature artifacts:** No text, signature, or watermark is visible.
- **Scene/reference fidelity:** The mapped 004 photo repeats attendants and adds radiant beams. The candidate correctly uses two attendants in a matte room and has no beams.
- **Character/deity contract:** Blue cheek patches on the two attendants have B−R **67** at `(160,150)` and **53** at `(700,130)`, consistent with blue skin. Ajāmila patch `(1370,450)` is median RGB `(191,114,60)`, R−B **131**, and reads warm brown. **Defects:** both attendants have an undisclosed dark forehead dot (centers about `(200,100)` and `(700,100)`); the plan explicitly bars forehead marks. In addition, the palms of the raised vertical hands at about `(150,270)` and `(630,270)` are pale mauve rather than the attendants' required blue. The contrast against the blue forearms is visible at full size.

### Stanza 5 — landscape v003 — PASS

- **Checksum / time:** `artifacts/d022/s005/landscape/candidate-v003.png`; SHA-256 `d0d9bd0ad494099e4b1d02eba066443dc8a636dfb9ea7bdb20c542ef60122218`; reviewed 2026-11-30T09:45:24Z.
- **Anatomy:** Two Yamadutas pull a plain rope while two four-armed Vishnudutas interpose. Each divine attendant has one face and four distinct attached arms; the two Yama attendants and Ajāmila remain separate, with no fused or duplicate body.
- **Faces, hands/feet:** Faces are coherent. The two clearly open Vishnuduta palms each have five digits; Ajāmila's raised hand has five. The four visible divine feet and four messenger feet show five toes each where resolved; Ajāmila's feet are covered.
- **Clothing and cast:** The human remains clothed and uninjured; the rope is slackened and the confrontation is nonviolent. The attendants' painted ochre ornaments are ordinary iconographic jewelry, not a crown or palace-like crown regalia.
- **Text/signature artifacts:** None visible, including floor and curtain edges.
- **Scene/reference fidelity:** The reused `nostanza-01.jpg` depicts the stanza-5 restraint, and the candidate follows that scene while keeping the figures distinct.
- **Character/deity contract:** Ajāmila patch `(480,500)`: median RGB `(172,96,44)`, R−B **128**; Yamaduta cheek patch `(1210,250)`: `(175,98,45)`, R−B **130**. Vishnuduta cheek patches are B−R **64** and **56**. Human skin reads brown; divine skin reads deep muted blue. No undisclosed forehead mark is visible.

### Stanza 6 — landscape v002 — NEEDS-FIX

- **Checksum / time:** `artifacts/d022/s006/landscape/candidate-v002.png`; SHA-256 `eadb3941e4586cebe18599f2f9b9d1adefcd71daf4a593a553a08127c6bf59b5`; reviewed 2026-11-30T09:45:24Z.
- **Anatomy:** One four-armed Vishnuduta sits with two distinct Yamadutas; limbs and faces are connected and proportionate.
- **Faces, hands/feet:** The divine speaker's principal open gesturing hand shows one thumb and four fingers. The seated listeners' visible hands and feet are coherent; each countable visible foot shows five toes. The deity's feet are tucked under the robe and not visible.
- **Clothing and cast:** The scene reads as a calm hearing, with two listeners and one divine speaker; no scroll, writing, speech bubble, or symbolic lettering appears.
- **Text/signature artifacts:** None visible in foliage, ground, garments, or corners.
- **Scene/reference fidelity:** The plan's disclosed reference deviation is present: the reused `nostanza-01.jpg` illustrates stanza 5's restraint, not stanza 6's debate. The candidate follows the verse-led question scene.
- **Character/deity contract:** Blue cheek patch `(1190,230)` has B−R **47**. A skin-only Yamaduta patch `(180,500)` is median RGB `(179,87,32)`, R−B **147**; it visibly reads copper/orange and exceeds the captain's 145 limit. **Defect:** an orange vertical forehead stroke is visible on the Vishnuduta at approximately `(1192,170)`. The plan and character contract prohibit a forehead mark on these attendants. Both the stroke and the over-limit orange-brown skin are visible at full size.

### Stanza 7 — landscape v003 — NEEDS-FIX

- **Checksum / time:** `artifacts/d022/s007/landscape/candidate-v003.png`; SHA-256 `e2d39a48f2600a2be7ff8b3f1ede14863850e300026d60ea06622b56718c6294`; reviewed 2026-11-30T09:45:24Z.
- **Anatomy:** One four-armed Vishnuduta and one anonymous adult devotee; faces and bodies are distinct and connected. No duplicate Ajāmila or extra limb is present.
- **Faces, hands/feet:** The deity's two open hands each show five digits; the book and mala hands are attached. The devotee's visible service hands each show five digits. Visible deity toes and the devotee's exposed toes are five where resolved; tucked extremities are not malformed.
- **Clothing and cast:** Exactly one plain-clothed adult devotee performs a humble service action. A small ritual vessel and implements are set at the edge; no crowd or glowing effect appears.
- **Text/signature artifacts:** No text, watermark, or signature is visible in the decorative foliage, ground, or corners.
- **Scene/reference fidelity:** There is no independent photo reference for stanza 7: `nostanza-01.jpg` is the reused stanza-5 scene and is not applicable. The candidate follows the verse-led service symbolism and does not identify the devotee as Ajāmila.
- **Character/deity contract:** Vishnuduta cheek patch `(470,150)` has B−R **56**. Devotee skin-only arm patch `(1200,640)` has median RGB `(144.5,72,5)`, R−B **139.5**. **Defect:** despite being numerically under 145, the exposed skin visibly reads copper-orange rather than warm brown against the full image; the color is apparent in the arm and face at native size and violates the explicit no-orange/copper skin rule.

### Stanza 8 — landscape v004 — PASS

- **Checksum / time:** `artifacts/d022/s008/landscape/candidate-v004.png`; SHA-256 `3ba6f811fb3d341041c6e11f720fb1c8ba1cd6fba5cdbb9d20f792526faf44fa`; reviewed 2026-11-30T09:45:24Z.
- **Anatomy:** One four-armed Vishnuduta addresses exactly two Yamadutas; Ajāmila lies separately in the background. Bodies and faces are distinct and connected.
- **Faces, hands/feet:** The four visible divine hands and the listeners' joined hands show five digits per hand where resolvable. Ajāmila's visible hand is attached; visible listener feet each show five toes. Ajāmila's feet are under the cover.
- **Clothing and cast:** The two listeners are the contracted Yamadutas, not unrelated spectators; their garments are modest traditional dress. Ajāmila is present at the deathbed.
- **Text/signature artifacts:** None visible in the room or corners.
- **Scene/reference fidelity:** The disclosed mismatch is present: photo 008 shows stanza 3's deathbed utterance, not stanza 8's explanation. The candidate follows stanza 8 with a divine speaker, two listeners, and Ajāmila behind them.
- **Character/deity contract:** Ajāmila patch `(740,190)` has R−B **138**; Yamaduta cheek patch `(1150,280)` has R−B **135.5**. Vishnuduta cheek patch `(390,230)` has B−R **68**. All skin reads brown or blue as contracted; no forehead mark is visible.

### Stanza 9 — landscape v004 — NEEDS-FIX

- **Checksum / time:** `artifacts/d022/s009/landscape/candidate-v004.png`; SHA-256 `e0204318a8f8cd119fa3ac294bc304fd1ea485277a7c5f35ff4618e91bfde768`; reviewed 2026-11-30T09:45:24Z.
- **Anatomy:** One four-armed Vishnuduta addresses two distinct Yamadutas. Faces, arms, legs, and seated bodies are coherent; no fused or duplicate figure is visible.
- **Faces, hands/feet:** The four visible divine hands show five digits each. The listeners' countable hands and visible feet show five digits/toes each; the deity's cross-legged feet remain connected and proportionate.
- **Clothing and cast:** The required modest hearth, ordinary firewood, and medicine bowl with leaves appear at the margins; the characters remain focal.
- **Text/signature artifacts:** No text, signature, or watermark is visible around the hearth, bowl, ground, or corners.
- **Scene/reference fidelity:** There is no independent photo reference for stanza 9: `nostanza-01.jpg` depicts stanza 5 and is not applicable. The candidate follows the verse-led fire and medicine similes without written symbols or rays.
- **Character/deity contract:** Vishnuduta cheek patch `(1030,200)` has B−R **69**. Two skin-only Yamaduta cheek patches, each 20×20, at `(230,280)` and `(430,280)` have median RGB `(184,97,34)` and `(188,99,34)`, R−B **150** and **154**. **Defect:** both faces and exposed torsos read orange/copper, and both cheek measurements exceed 145. This is a prominent, repeated cast color failure.

### Stanza 10 — landscape v002 — PASS

- **Checksum / time:** `artifacts/d022/s010/landscape/candidate-v002.png`; SHA-256 `fc043368ee7318f204825293ba0777ee22e88a1ddcf2f8ba06f2ccd0d5079307`; reviewed 2026-11-30T09:45:24Z.
- **Anatomy:** One Ajāmila walks with two distinct four-armed Vishnudutas toward a temple threshold. Each attendant's arms attach clearly; no duplicate Ajāmila or extra limb is visible.
- **Faces, hands/feet:** Each visible open attendant hand and Ajāmila's raised hand show five digits; hands holding objects remain attached. Both feet of each attendant and Ajāmila show five toes where resolved.
- **Clothing and cast:** Ajāmila wears simple pilgrim clothing and is composed; two blue escorts, not a visible deity, lead the ascent. No Yama attendants remain.
- **Text/signature artifacts:** None visible in foliage, path, gateway, or corners.
- **Scene/reference fidelity:** The reused `nostanza-02.jpg` ascent fits stanza 10. The candidate shows a single Ajāmila and two escorts, with a modest temple threshold and no rays.
- **Character/deity contract:** Ajāmila patch `(550,380)` has median RGB `(181,99,39)`, R−B **142** and reads warm brown rather than orange. Vishnuduta cheek patches at `(320,230)` and `(920,230)` have B−R **41** and **41**, meeting the blue threshold. No unauthorized forehead mark is visible.

### Stanza 11 — landscape v002 — PASS

- **Checksum / time:** `artifacts/d022/s011/landscape/candidate-v002.png`; SHA-256 `f7cc3aa6a851cdebd320cfa0e04ac2d03a44c345910c629f24c4793b5e1d53ed`; reviewed 2026-11-30T09:45:24Z.
- **Anatomy:** Yama addresses exactly three distinct Yamadutas. All bodies and faces are coherent and separated; no extra or missing limb is visible.
- **Faces, hands/feet:** Yama's open gesture hand has five digits; his resting hand is attached. The six attendant hands joined in prayer each have five digits; all six attendants' feet and Yama's two visible feet show five toes each.
- **Clothing and cast:** Yama's crown and court seat are ordinary ruler iconography; clothing is maroon/ochre. The three attendants listen attentively. No devotee, Vishnuduta, or liberation scene is depicted.
- **Text/signature artifacts:** None visible in the court, floor, or corners.
- **Scene/reference fidelity:** The disclosed mismatch is present: photo 011 depicts a devotee's liberation, not Yama instructing his servants. This candidate correctly shows the sober court instruction required by stanza 11.
- **Character/deity contract:** Yama patch `(1380,300)` has median RGB `(167,90.5,33.5)`, R−B **133.5**. Yamaduta patches at `(170,400)` and `(520,400)` have R−B **125** and **128**. Skin reads warm/deep brown, not orange/copper.

## Recommendation and inventory

Revise the five candidates marked **needs-fix** (stanzas 2, 4, 6, 7, and 9), then obtain fresh independent reviews bound to each new exact checksum. The other six candidates pass this visual gate for their listed checksums. This review does not confer approval; every image remains unapproved pending the standing captain art approval.

Captain-call inventory for this review: **empty**. The standing art approval is not a decision raised by this review. I attested the empty inventory through the required completion command; no captain call remains.
