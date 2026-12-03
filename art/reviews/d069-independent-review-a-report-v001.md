# D069 landscape candidate independent review

## Scope and method

I independently inspected the 11 selected landscape candidates at native resolution, then enlarged focused crops for Krishna faces/foreheads and the relevant scene figures. I checked mapped numbered reference photos, the chapter source, the frozen production plan and the listed character/series contracts. No candidate, master, source, approval manifest, or review record was changed. Crops and scratch images are under this worktree's `.review-scratch/` only.

The exact input gate passed: `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d069-review-a/expected.sha256` returned `OK` for all 11 candidates. Each selected image is 1672×941 except S004 v004, which is 1671×941. The plan binds the scene, single-Krishna rule, skin rule, and reference policy at `art/plans/d069.json:21-23`; individual stanza scenes and reference assessments are at lines 61-609. The source map assigns `001.jpg` through `011.jpg` to stanzas 1-11 (`content/sources/d069/reference-map.json:12-124`). The chapter Sanskrit and stanza numbering are in `content/daskams/d069.json`.

Skin samples below are 13×13 pixel skin-only patches at the stated native-image coordinate (x,y); the reported statistic is the median of the patch's per-pixel R−B values. I judged visual color as well as the measurement, applying the bound amendment's warm-brown appearance requirement and approximate 140 threshold (`series-amendment-v001.json:8-13`). Krishna is checked against the blue skin, two-arm, one-body, low-band/feather and forehead rules in `character-v002.json:8-12,48` and the bound plan. For resolved open hands and feet I counted digits; where small distant figures do not resolve at native pixels, that is noted as an observation rather than a defect.

## Contract and source hashes

All frozen contract files listed below matched the expected SHA-256 values. Hashes are the bytes actually read:

| File | SHA-256 |
|---|---|
| Frozen plan `art/plans/d069.json` | `9c30e63fb34d2ed95235b7a0198399ee4f93e12e88f78538e2cf37b283d26d45` |
| Series bible `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Apsaras `art/bible/characters/apsaras/character.json` | `7cb70047c6f0788f396556702e428409ca82ff6bd51eb289d423fc9eabf1a6cc` |
| Brahma `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| Devas `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Gopikas `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| Krishna v002 `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Narada `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| Shiva `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| Series skin amendment `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Krishna prior character `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Source reference map `content/sources/d069/reference-map.json` | `814b9b8a0a74438d9310065cca462f7db2eb09fd55a6f6bc6bf5e6d79d7f5138` |
| Requested source captions `content/sources/d069/photo-captions.txt` | **Not present at the specified path; no hash could be computed.** |

The numbered JPGs exist in both the worktree intake and the specified OneDrive intake. The actual photos were inspected from the worktree intake. The plan/reference map provide the relevant caption context; the absent `content/sources/d069/photo-captions.txt` is a provenance-file gap, not an image verdict by itself.

## Candidate findings

### Stanza 1 — v004

- **Checksum / inspection completion:** `601ba2497a08e677db4d036732e30342bb6cbecfe8680974203a4ee5a3a98ff9`; `2026-12-03T08:13:48Z`.
- **Anatomy:** One Krishna and two gopis, with connected bodies and no visible duplicate or fused figure. Krishna's two feet each show five toes; the two gopis' visible feet also resolve as five toes each. The six resolved open hands (two per figure) show a thumb and four fingers; no malformed digit is visible.
- **Faces:** Faces are distinct and readable; no malformed face. Krishna's face is youthful.
- **Hands/feet:** Relaxed dance gestures and feet are fully in frame; counted digits as above.
- **Clothing and cast:** Krishna has a yellow dhoti, red-orange shawl, low band and upright feather; gopis are modestly dressed. Pearl/flower garlands, fish earrings and ochre hip ornaments fit the planned adornment.
- **Text/signature artifacts:** None seen in the sky, foliage, ground, water or corners.
- **Scene/reference fidelity:** The mapped `001.jpg` is a glossy solo Krishna with flute and cows. The plan explicitly discloses those noncanonical photo details and asks for the rasa-dance adornment instead (`d069.json:61-93`). The candidate follows that deviation: it shows the dance form without flute or cattle.
- **Character/deity contract:** Skin-only patch at (305,235) has median R−B **147**; it reads orange-copper in the full image and exceeds the bound 145 ceiling. At (846,135), Krishna has a single slanted yellow forehead stroke rather than a bare forehead or clearly U-shaped namam. Both are visible contract defects.
- **Verdict: needs-fix.** The skin and the non-U forehead stroke are visible in the full image and close view.

### Stanza 2 — v004

- **Checksum / inspection completion:** `5e4661ad7246227d4a6147a05b879e70868b9ad72b1c579a524270a8e433a041`; `2026-12-03T08:14:36Z`.
- **Anatomy:** One physical Krishna is clear among six distinct gopis; no repeated Krishna, fused bodies, malformed faces or disconnected limbs. At native size the foreground dancers' visible hands/feet resolve without extra or missing digits; far-side toe detail is small but no visible error.
- **Faces:** The faces are separate and legible. Krishna's forehead mark is a small U-shaped mark, allowed by the bound v002 rule.
- **Hands/feet:** Foreground open palms resolve as five digits each; visible feet have attached ankles and no malformed toes. Interlocked hands in the farther ring are too small for a reliable toe/finger count, an observation only.
- **Clothing and cast:** Modest village saris and restrained ornaments; one Krishna with low band and feather.
- **Text/signature artifacts:** None seen in foliage, river, ground or corners.
- **Scene/reference fidelity:** `002.jpg` depicts many Krishna forms. The plan discloses the photo/canonical tension and requires one Krishna with alternating gopi pairs (`d069.json:112-144`). The candidate follows the single-Krishna ring choreography.
- **Character/deity contract:** Gopi skin patch at (180,370) median R−B **130**, visibly warm brown. Krishna reads deep matte blue; no extra ornament or forehead stroke is visible.
- **Verdict: pass.**

### Stanza 3 — v002

- **Checksum / inspection completion:** `6f3552e6882ec99a6bc5ea1e56cfa24a7d5e2d305f31646ac25a4e88a2ccaa9d`; `2026-12-03T08:14:43Z`.
- **Anatomy:** Narada is a single seated figure with two attached arms; no duplicate or fused people. His raised hand resolves with a thumb and four fingers. The distant devas, apsaras and rasa circle are miniature at native size; their digits are not individually resolvable and show no visible error.
- **Faces:** Narada's face is composed and distinct. Small sky-group faces remain identifiable without visible malformed features. Krishna is intentionally tiny in the distant dance; any forehead detail is below reliable native-pixel resolution.
- **Hands/feet:** Narada's raised hand has five digits. His seated feet and the sky group's lower limbs are partly obscured or miniature; no visible malformed extremity.
- **Clothing and cast:** Narada has simple cream/ochre ascetic dress and a small veena. Two modestly dressed apsaras and distinct crowned deva witnesses appear above the rasa scene.
- **Text/signature artifacts:** None seen in clouds, sky, river, ground or corners.
- **Scene/reference fidelity:** `003.jpg` shows celestial chariots and a repeated-Krishna dance, with no identifiable Narada. The plan discloses that mismatch and calls for Narada plus one Krishna (`d069.json:163-198`). The candidate supplies Narada, two apsaras, devas and one distant Krishna.
- **Character/deity contract:** Narada skin patch (280,345) median R−B **144**; it reads warm brown at this high edge and falls within the stated 140–145 conditional allowance. Krishna remains visibly blue. No contract defect seen.
- **Verdict: pass.**

### Stanza 4 — v004

- **Checksum / inspection completion:** `9fb02ce7a033fb301b572e95d7b8175cd0e0cda04135845ad5e52299cedb40ef`; `2026-12-03T08:14:52Z`.
- **Anatomy:** One Krishna and four distinct gopis with connected limbs; no extra or fused body. Krishna's flute-holding hands show five digits each; the visible gopi hands and feet have no apparent digit or attachment error.
- **Faces:** Faces are distinct; Krishna's small forehead mark is U-shaped and allowed. No face is cut off.
- **Hands/feet:** The flute, shoulder-touch and dance gestures remain separate and legible; visible feet are attached and unmalformed.
- **Clothing and cast:** Fully clothed gopis; Krishna's yellow dhoti, muted red-orange shawl, feather and painted ochre ornaments fit the contract.
- **Text/signature artifacts:** None seen in sky, water, ground or corners.
- **Scene/reference fidelity:** `004.jpg` is a rasa group with repeated Krishna forms and does not clearly show a flute. The plan discloses both and asks for a clear flute, shoulder touch and one Krishna (`d069.json:217-249`); the candidate depicts those elements.
- **Character/deity contract:** Skin-only cheek patch (1025,220) median R−B **188**; the gopi skin visibly reads orange, well above 145. Krishna's blue skin and U mark otherwise comply.
- **Verdict: needs-fix.** The orange skin is obvious in the full image; patch region is x=1019–1031, y=214–226.

### Stanza 5 — v003

- **Checksum / inspection completion:** `43cc64134b4280493013178872e7070174e8df2e242eccfcde16667a24707373`; `2026-12-03T08:15:04Z`.
- **Anatomy:** Krishna, several separate gopis and three small devas are visible. The enlarged right gopi crop confirms two arms only: one raised open hand and one hand at the chest; the lower hand beside her belongs to the adjacent gopi. No duplicate or malformed person. Krishna's raised open hand resolves to five digits; small deva digits are not resolvable at native size.
- **Faces:** Gopi and Krishna faces are individually formed and readable; Krishna's forehead mark is a small U.
- **Hands/feet:** Foreground hands and exposed feet show no visible extra/missing digits or fused joints. Distal dancers' toe detail is small, an observation only.
- **Clothing and cast:** Modest village clothing. Krishna's garland and painted ochre armlets/bangles are restrained; petals fall lightly from the devas.
- **Text/signature artifacts:** None seen in the sky, foliage, ground or corners.
- **Scene/reference fidelity:** `005.jpg` centers an intimate pair amid lavish flowers; the plan discloses that and asks for a larger singing/dancing group with a restrained flower shower (`d069.json:268-301`). The candidate broadens to a group and keeps petals restrained.
- **Character/deity contract:** Gopi cheek patch (535,255) median R−B **124**, visibly warm brown. Krishna remains deep matte blue with low band and feather. No disallowed mark or ornament seen.
- **Verdict: pass.**

### Stanza 6 — v002

- **Checksum / inspection completion:** `85199824886c7720739ec2518fc294501f950cb8cd9fc1f424cd036613964714`; `2026-12-03T08:15:39Z`.
- **Anatomy:** Close three-figure scene; Krishna has two connected arms and the two gopis remain separate. The resting gopi's cheek and hand touch Krishna without merging. The second gopi's hands support his hand; no fused or extra arm is visible.
- **Faces:** All three faces are clear and distinct; Krishna has a small U-shaped namam.
- **Hands/feet:** The hand on Krishna's chest and the hand-kissing gesture are enlarged and attached; no digit defect visible. Feet are outside this deliberate close framing, not cut off extremities in the scene.
- **Clothing and cast:** Both gopis remain modestly clothed; Krishna wears the expected yellow dhoti and red-orange shawl.
- **Text/signature artifacts:** None seen in the open river/foliage areas or corners.
- **Scene/reference fidelity:** `006.jpg` shows one close embrace. The plan discloses the difference and requires two gopis with separate shoulder-lean and hand-kiss actions (`d069.json:320-352`). Both actions are visible.
- **Character/deity contract:** Gopi cheek patch (450,350) median R−B **133**, visibly warm brown. Krishna is deep blue; forehead mark and ornaments comply.
- **Verdict: pass.**

### Stanza 7 — v002

- **Checksum / inspection completion:** `c1bb6594fcc54676c5ba9cb5f60287b2eac8e7c6188032797e6f29d26ea3128f`; `2026-12-03T08:15:52Z`.
- **Anatomy:** The close pair has distinct faces and connected shoulders/arms. Krishna's leaf-holding hand shows a thumb and four fingers; no fused face or duplicate body. Secondary dancers' extremities are small and cause no visible issue.
- **Faces:** Cheek contact is gentle and non-erotic; the gopi and Krishna faces are not merged. Krishna has a U mark plus a separate tiny yellow fleck below it.
- **Hands/feet:** The betel leaf is held away from faces; visible hands are attached and do not show a digit defect. Feet are outside the planned shoulder-up composition.
- **Clothing and cast:** Gopi and Krishna are modestly dressed; no exposed skin beyond ordinary dress.
- **Text/signature artifacts:** None seen in leaves, water, ground or corners.
- **Scene/reference fidelity:** `007.jpg` is a dancing group with a close pair. The candidate follows the plan's cheek-to-cheek gesture and leaf detail (`d069.json:371-403`).
- **Character/deity contract:** Gopi cheek patch (950,370) median R−B **128**, visibly warm brown. The extra yellow fleck at Krishna's forehead around (741,293) is not part of the allowed U-shaped mark and is visible in the enlarged face crop.
- **Verdict: needs-fix.** Remove the separate forehead fleck; it is visible just below the U at x=738–744, y=290–296.

### Stanza 8 — v003

- **Checksum / inspection completion:** `b610d55e312e08005dcf143ef1c2eeff6f4f14443dd86721581f40e082efd8fb`; `2026-12-03T08:16:07Z`.
- **Anatomy:** One Krishna and a ring of distinct gopis; no visible duplicate or fused person. Ring hands join naturally. The dancers' digits and toes in the farther half are too small to resolve, with no visible error at that scale.
- **Faces:** Readable foreground faces are not malformed. Krishna's forehead carries a short curved yellow stroke that does not form a clearly U-shaped mark.
- **Hands/feet:** Krishna holds the flute and cymbals at his side with attached arms; no visible malformed digit. Farther joined hands and feet remain miniature observations.
- **Clothing and cast:** Modest full saris; Krishna is in his expected youth form with feather and low band.
- **Text/signature artifacts:** None seen in sky, river, ground or corners.
- **Scene/reference fidelity:** `008.jpg` shows active music and dance under the moon. The plan discloses that the stillness is absent from the photo and asks for stilled instruments and fixed stars (`d069.json:422-454`). The candidate places instruments at the side, shows continuing dance, and includes moon/stars.
- **Character/deity contract:** Gopi cheek patch (680,195) median R−B **142**; it still reads warm brown at the accepted upper edge. The curved forehead stroke around (307,145) is not a clearly U-shaped namam and is outside the bound rule.
- **Verdict: needs-fix.** The non-U forehead stroke is visible in the full image and face crop at x=300–314, y=138–152.

### Stanza 9 — v003

- **Checksum / inspection completion:** `0554c43de97a8a79bf89ebdbdbc751a0634e3c40cda633e71174785507476acf`; `2026-12-03T08:16:12Z`.
- **Anatomy:** Krishna and four gopis have connected, distinct bodies; no accidental duplicate. Krishna's two visible feet each show five toes. His two visible hands have five digits; gopi prayer/clasped hands show no visible digit defect.
- **Faces:** Faces are calm and separate; no malformed expression. Gopi perspiration is depicted as small droplets, not facial marks. Krishna's forehead mark is U-shaped.
- **Hands/feet:** Main hands/feet are in frame and resolved; no extra or missing digits observed.
- **Clothing and cast:** Gopis remain fully clothed and modest. Krishna's gold is painted ochre and restrained.
- **Text/signature artifacts:** None seen in stars, water, ground or corners.
- **Scene/reference fidelity:** `009.jpg` shows an active ornate couple, not the stanza's ending. The plan discloses the thematic-only reference and asks for quiet post-dance attention and restrained cosmic motif (`d069.json:473-505`). The candidate shows a settled group, sweat droplets, and a measured star ring.
- **Character/deity contract:** Gopi cheek patch (970,340) median R−B **133**, visibly warm brown. Krishna is deep matte blue with allowed U mark.
- **Verdict: pass.**

### Stanza 10 — v003

- **Checksum / inspection completion:** `d2588945e176823e51cc3d5f1ef78ebe340e851d89cb5495ef1d90f7cccbf6c3`; `2026-12-03T08:16:17Z`.
- **Anatomy:** One Krishna and four distinct gopis; limbs connect naturally and no person is duplicated or fused. Krishna's extended hand resolves to five digits; visible feet have attached ankles and no malformed toes.
- **Faces:** Faces are distinct and calm. Krishna carries a single yellow forehead streak, not a U-shaped mark.
- **Hands/feet:** Basket-carrying and shoulder-touch hands are attached; no visible digit defect. The visible feet are not clipped by the frame.
- **Clothing and cast:** All gopis are clothed in modest saris. No bathing or undress is present.
- **Text/signature artifacts:** None seen in foliage, water, ground or corners.
- **Scene/reference fidelity:** `010.jpg` is a montage with repeated Krishna figures and bathing-like scenes. The plan discloses that mismatch and requests one clothed Yamuna/flower-grove scene (`d069.json:524-556`). The candidate shows one Krishna and a calm riverbank group without bathing.
- **Character/deity contract:** Gopi cheek patch (400,210) median R−B **126**, visibly warm brown. The single forehead streak around (867,164) is not allowed by the v002 contract.
- **Verdict: needs-fix.** The streak is visible at x=861–873, y=158–170.

### Stanza 11 — v002

- **Checksum / inspection completion:** `6aeb3021907dd0eac3c3edde9019aa438d5132b5f8e470eb6a212bc03649ef7f`; `2026-12-03T08:16:31Z`.
- **Anatomy:** Krishna is one two-armed figure. Brahma shows three distinct forward faces (the fourth head is behind) and four separate arms/hands; Shiva has one head and two attached arms. No merged face, duplicated body or fused limb. Main visible open hands show five digits where resolved; upper deity details are smaller but still show no visible digit error.
- **Faces:** Gopis, Krishna, Brahma and Shiva have distinct faces. Shiva's three ash lines and cool blue-grey skin match his scene contract. Krishna's forehead has a single yellow angled stroke rather than the allowed U.
- **Hands/feet:** Krishna and gopis' visible hands are connected; no visible extra/missing digits. Deity feet are seated/obscured by the upper sky composition, not clipped extremities.
- **Clothing and cast:** Gopis are modestly clothed. Brahma's three tall, richly tiered crowns at approximately x=805–1145, y=0–165 read as palace-like regalia, beyond his contract's modest ochre crown; Shiva's ascetic dress is restrained.
- **Text/signature artifacts:** None seen in the sky, grove, ground or corners.
- **Scene/reference fidelity:** `011.jpg` depicts Vishnu on Shesha with Lakshmi and Shiva, a direct mismatch disclosed in the plan. The candidate follows the canonical scene with Krishna, gopis, Brahma and Shiva, and no Shesha/Lakshmi/four-armed Vishnu (`d069.json:575-609`).
- **Character/deity contract:** Gopi cheek patch (230,450) median R−B **135**, visibly warm brown. Krishna's non-U stroke at (530,294) is prohibited; the overly elaborate Brahma crowns are another visible contract mismatch (`brahma/character.json:23-25`).
- **Verdict: needs-fix.** The Krishna stroke at x=524–536, y=288–300 and oversized crowns at x=805–1145, y=0–165 are visible in the full image and focused views.

## Recommendation and status

Five candidates pass (stanzas 2, 3, 5, 6 and 9). Six need-fix (stanzas 1, 4, 7, 8, 10 and 11). Redraw the cited image regions before any further review; the two measured skin failures are S001 and S004. This is an independent review only: no artwork is approved, no approval manifest was touched, and the standing captain art-approval state remains pending. I found no new captain choice to raise; the review's captain-call inventory is empty.

The report is bound to the exact image checksums above and the frozen plan/contract hashes in this report. Review was visual and read-only apart from scratch crops and this report. Commands used included the supplied `sha256sum -c` gate, `sha256sum` over the frozen contracts and source-map path, `identify` for candidate dimensions, `magick` for scratch crops and 13×13 pixel sampling, `view_image` for full images and crops, `rg -n` for plan/reference line evidence, and `date -u` separately after inspecting each candidate.
