# Dasakam 18 landscape candidate review

## Scope and method

This is an independent exact-checksum visual review of the ten selected landscape candidates, against the frozen final plan, series bible, bound character contracts, mapped reference photos, chapter content, and captions. Every candidate was opened individually at native size (1672 × 941) and examined in focused crops under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/2/narayaneeyam/.review-scratch/`. Crops and enlargements were written only there; originals were not edited. I did not read existing D018 review records or reports. No artwork was generated, approved, copied, or changed.

The required `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d018-review-a/expected.sha256'` completed with every listed candidate, source-map/caption file, and frozen contract `OK` (26 lines; no failure). `identify` confirmed all ten selected candidates are 1672 × 941, 8-bit. Reference photos in the worktree and the optional OneDrive directory were hash-compared; all fourteen numbered JPGs and mapped extras match between the two locations.

Skin values below are medians of the R, G, and B channels from manually selected 12 × 12 sRGB skin-only patches, extracted from the originals with ImageMagick and computed with Python `statistics.median`; coordinates are zero-based in the candidate. The listed R−B is the difference of channel medians. Color judgement also uses the visible full image, as required; a passing numeric difference does not excuse skin that visibly reads copper/orange.

Evidence paths and line references: frozen plan entries are `art/plans/d018.json` lines 315, 375, 437, 499, 569, 638, 702, 773, 846 and 910; mapping and disclosed caption/canonical mismatches are at lines 62–311 (mismatches at 271–311). The checked-in content stanza records begin at `content/daskams/d018.json` lines 16, 33, 50, 67, 84, 101, 118, 135, 152 and 169. Character appearance/anatomy references include `d018-anga/character.json:7`, `d018-venan/character.json:7`, `d018-prithu/character.json:7`, `d018-prithvi-cow/character.json:7`, `d018-calf/character.json:7`, `d018-sacrificial-horse/character.json:7`, `d027-vishnu/character.json:12–24`, `brahma/character.json:16–45`, and the `devas`, `indra`, `sages`, `sanatkumara`, and series files listed in the hash ledger below. `content/sources/d018/reference-map.json` maps each stanza to its primary photo and the extra photos for stanzas 4, 5, 7 and 8; all ten have a mapped primary and there are no no-reference stanzas. The plan says canonical Sanskrit controls where a caption adds or alters detail.

## Frozen source and contract hashes

These are the actual SHA-256 values of the exact bytes read for this review:

| File | SHA-256 |
|---|---|
| `art/plans/d018.json` (frozen final plan) | `1832aedf45a96666a3657a55b71c9646b382636b724827a5b364b064bd5b959a` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/d018-anga/character.json` | `10a2bc4d26c9af2a6856b50c44d6443151f5cc60f676bf5d3615d753d8a3b13a` |
| `art/bible/characters/d018-calf/character.json` | `01ca28bc11448e8fe930995fde638e4a98cb37237a4b12d8b71fd8a6c413f177` |
| `art/bible/characters/d018-prithu/character.json` | `89052553ccb0069708da9192bfbb906c386496c83d041b5b9b6fbc4b863236d7` |
| `art/bible/characters/d018-prithu-son/character.json` | `8ebffe15069a1acd927eb41ac40e305c6e3fbb22b6abbb289eaf4b4bb9593aee` |
| `art/bible/characters/d018-prithvi-cow/character.json` | `bc0f07043c0441c660bdf856862fc6ae3e05924c6e62e2fdabc59547d0aeafeb` |
| `art/bible/characters/d018-sacrificial-horse/character.json` | `b88a8ad557e18b5e3fa1e31b0fe2812df0cb62e775c888987499de30ee7ed60e` |
| `art/bible/characters/d018-venan/character.json` | `586cfefe9379b9b945067a4fbf0ab82416a9df654d6e40d80a7a45604ea32366` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/indra/character.json` | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/sanatkumara/character.json` | `5ed32bc1fbab4599d13c1a54d58309c5a99b2b7cc8297fa9fbe933707e6e9966` |
| `content/sources/d018/reference-map.json` | `b208358a15d3d637e49cc13bb01040dea6729f65b5ca3332df06c4dab864f0d6` |
| `intake/D018/photo-captions.txt` | `fbe3f6eeda5c825caa4e25c6a29921fbafe65516fcb55d67d6294ab3b2f874a2` |

## Candidate findings

Review time recorded for each verdict: **2026-11-29T08:41:19Z**. Each verdict is limited to the exact candidate SHA-256 shown.

### Stanza 1 — v005

- **Candidate:** `artifacts/d018/s001/landscape/candidate-v005.png` — `2fd5afdb2a2e03948c501e9eba6f2ce163e8e369a945154554569406bdc727ce`
- **Anatomy / faces:** Aṅga is one coherent adult figure; child Vena is distinct. No duplicated body, malformed face, detached limb, or fused figure is visible.
- **Hands / feet:** Aṅga’s relaxed visible hand has five discernible digits; his sash-gripping hand is closed. His forward foot shows five toes; the angled rear foot shows four distinct toe outlines, with the remaining toe naturally occluded by the angle. Child Vena’s digits are too small to resolve at native size; that is not a defect.
- **Clothing / cast:** Modest royal cloth and restrained crown; the child and father are the only named figures. No exposed skin beyond ordinary dress.
- **Text / signature artifacts:** None visible in the ground, foliage, or corners.
- **Scene / reference fidelity:** The candidate clearly shows the planned single father departing toward forest with child Vena; no time-sequence duplicate. Mapped `001.jpg` is a seated-ruler portrait rather than a departure scene, so the photo itself does not depict the planned moment. The disclosed stanza-1 caption/canonical deviation (plan lines 273–277) is the caption’s added Suneetha detail; the image correctly omits her.
- **Character contract:** Skin patch at `(1000,280)` has median RGB `(145,52,44)`, R−B **101**; it reads as deep warm brown, not orange/copper. Aṅga’s one face/two arms/two legs and Vena’s child form are consistent with their contracts.
- **Verdict: PASS.**

### Stanza 2 — v002

- **Candidate:** `artifacts/d018/s002/landscape/candidate-v002.png` — `3e9cbad2a4edc5e4c7c316e24f85ea57dcee8aca165eb042db82022943b3c5db`
- **Anatomy / faces:** Vena, citizens and sages remain distinct. No visible malformed face, duplicate person, or fused body. The crowded group’s smallest limbs are too small to resolve, with no visible wrong anatomy at that scale.
- **Hands / feet:** Vena’s raised open hand shows five digits; the other hand grips his garment. One visible foot on the dais shows five toes; the other is covered by his seated pose. Group toes and gesture digits overlap at miniature scale and are not defects.
- **Clothing / cast:** Vena’s crown and royal cloth are restrained enough for the scene; citizens and sages wear ordinary traditional dress. Covered vessels suggest unused rites; no unplanned deity appears.
- **Text / signature artifacts:** None visible, including around the vessels and lower ground.
- **Scene / reference fidelity:** Mapped `002.jpg` shows a seated king among attendants; candidate translates this into the planned boast before citizens and a distinct sage group, with covered vessels. The disclosed stanza-2 caption/canonical deviation (plan lines 279–283) is the caption’s assertion that Vena denied the Lord; no denial text or added scene appears, and the candidate follows the canonical boast/suppressed-rites brief.
- **Character contract:** Skin patch at `(1235,250)` has median RGB `(169,97,50)`, R−B **119**; it reads as warm brown. Vena has one face and two attached arms; sages/citizens have ordinary two-arm anatomy.
- **Verdict: PASS.**

### Stanza 3 — v003

- **Candidate:** `artifacts/d018/s003/landscape/candidate-v003.png` — `b4831fefac728f926ffb244df468c1db645f8468adf00420c0ee011512d6eef9`
- **Anatomy / faces:** One recoiling Vena and separate sages; faces and torsos are coherent. No duplication, fusion, or malformed face is visible.
- **Hands / feet:** Vena’s two raised open hands show five digits each; both visible feet resolve as five-toed. The sages’ pointing/prayer gestures and overlapping feet are visible as small group details; no visible defect at that scale.
- **Clothing / cast:** Vena is fully clothed in restrained royal dress; sages wear ascetic cloth. No unplanned cast.
- **Text / signature artifacts:** None visible on the floor, pillars, or corners.
- **Scene / reference fidelity:** The mapped reference depicts the curse/fire episode. Candidate shows one small ritual flame plus scattered symbolic embers, not a beam or graphic burning. The disclosed stanza-3 caption/canonical deviation (plan lines 285–289) is the caption’s “flame from sages” phrasing; the image follows the plan’s restrained curse-fire treatment.
- **Character contract:** Skin patch at `(1350,330)` has median RGB `(170,95,43)`, R−B **127**; it reads warm brown. Vena’s face/limbs and the sages’ adult proportions comply.
- **Verdict: PASS.**

### Stanza 4 — v004

- **Candidate:** `artifacts/d018/s004/landscape/candidate-v004.png` — `80d54bfa05bc47a551df3f835ac84e5324c9e43ac3e90c712d5b6bee25b58de0`
- **Anatomy / faces:** Vena’s preserved body is still and non-graphic; the emerging young Pṛthu is distinct and fully formed. Sages’ connected arms and hands show no visible fusion or malformed face.
- **Hands / feet:** The edited foreground Vena foot shows five toes in the enlargement; Pṛthu’s visible foot also resolves as five. Pṛthu’s two open hands each show five digits. Small sage digits/feet remain miniature observations only.
- **Clothing / cast:** Vena is covered; no wounds or exposed skin beyond ordinary dress. Only sages, Vena and Pṛthu are shown.
- **Text / signature artifacts:** None visible.
- **Scene / reference fidelity:** Both mapped references (004.jpg and 004-2.jpg) concern the body/churning and emergence episode. Candidate shows the solemn rite and young Pṛthu from Vena’s arm without wounds or violent detail.
- **Character contract:** Skin patch at `(1040,250)` has median RGB `(155,87,40)`, R−B **115**; it reads warm brown. Pṛthu is one-faced/two-armed; Vena’s body is not duplicated.
- **Verdict: PASS.**

### Stanza 5 — v002

- **Candidate:** `artifacts/d018/s005/landscape/candidate-v002.png` — `de29277b107949fedccf8c9bf3fc7128cfd8f8062e9f105ee4aea629b289c75b`
- **Anatomy / faces:** Pṛthu is coherent and the Earth-cow has one bovine head, two horns, one connected body, four legs and one tail. No extra leg/head, wound, or duplicate animal is visible.
- **Hands / feet:** Pṛthu’s open relaxed hand shows five digits; the bow-grip hand has attached digits, with the grip naturally obscuring some. His near foot shows five toes; the side-on far foot shows four outlines, with the far digit overlapped by the viewing angle. No viewer-noticeable foot defect. The cow’s hooves are not digit anatomy.
- **Clothing / cast:** Pṛthu’s ochre ornaments are matte painted, and his clothing is traditional. The bow is lowered; no arrow is in flight or touching the cow.
- **Text / signature artifacts:** None visible in the cracked ground, vegetation, or corners.
- **Scene / reference fidelity:** Both mapped references (005.jpg and 005-2.jpg) concern Pṛthu and Earth as cow. Candidate shows the safe, unstruck cow and dry land. The disclosed stanza-5 caption/canonical deviation (plan lines 291–295) is the caption’s attack/arrow wording; the candidate follows the canonical subdued bow brief.
- **Character contract:** Skin patch at `(300,300)` has median RGB `(183,100,44)`, R−B **139**; it reads as warm brown at the upper allowed range, not copper. Cow color and earth motifs match its contract.
- **Verdict: PASS.**

### Stanza 6 — v002

- **Candidate:** `artifacts/d018/s006/landscape/candidate-v002.png` — `4ba3adbf04ba12c6ba2b253fce1227e5587de035f2e634c7426009bec95014b8`
- **Anatomy / faces:** The Earth-cow and calf each have one coherent bovine head, four attached legs and one tail; the calf’s feet are small hooves. No extra legs or fused animals. The three recipient figures are separate.
- **Hands / feet:** Pṛthu’s open gesture hand shows five digits; the hand touching the cow’s horn has four visible digits, with thumb occluded by the horn. The near Pṛthu foot clearly shows five toes; the second foot is partly occluded by the cow/robe. Recipient hands are too small to resolve and show no visible defect.
- **Clothing / cast:** Pṛthu wears traditional royal cloth; recipients have modest vessels. No exposed skin beyond ordinary dress or extra deity.
- **Text / signature artifacts:** None visible in the grain, fruit, ground, or corners.
- **Scene / reference fidelity:** Mapped `006.jpg` depicts the cow/yield episode. Candidate shows Earth freely yielding grain and fruit into a vessel with a calf and recipients. The disclosed stanza-6 caption/canonical deviation (plan lines 297–301) is the caption’s added “green and prosperous” phrasing; greenery is restrained and functions as visual paraphrase.
- **Character contract:** Skin patch at `(280,280)` has median RGB `(174,103,51)`, R−B **123**; it reads warm brown. Cow and calf anatomy/color are within their contracts.
- **Verdict: PASS.**

### Stanza 7 — v003

- **Candidate:** `artifacts/d018/s007/landscape/candidate-v003.png` — `6c060811a4d64d4cf2b9f1cbb279183dcbb2548dfc56d4fc1d477d2a1436a84c`
- **Anatomy / faces:** The prince, disguised Indra and single horse are distinct. The horse has one head, four connected legs and one tail; no duplicate or malformed body.
- **Hands / feet:** The prince’s raised open hand shows five digits; his visible forward foot shows five toes, with the second foot partly behind the horse/stance. Indra’s raised open hand shows five digits; the rope-gripping hand has attached fingers. No visible defect; tiny peripheral figures are not digit-resolvable.
- **Clothing / cast:** The prince’s bare upper torso is ordinary traditional dress. Indra’s disguise is modest; the pavilion and horse tack are restrained. Pṛthu at the far left is compositional/peripheral and his outer limb reaches the mural edge naturally.
- **Text / signature artifacts:** None visible in the pavilion, ground, or corners.
- **Scene / reference fidelity:** Both mapped references (007.jpg and 007-2.jpg) cover the horse theft/recovery episode. Candidate shows the horse, prince stopping the theft, Indra, and a sacrifice pavilion.
- **Character contract:** Skin patch at `(520,330)` has median RGB `(174,101,52)`, R−B **122**; it reads warm brown. Prince and Indra remain one-faced/two-armed; horse anatomy is coherent.
- **Verdict: PASS.**

### Stanza 8 — v003

- **Candidate:** `artifacts/d018/s008/landscape/candidate-v003.png` — `2586270bae41a0b5ec1f4b6000f8149427447e381af3961db3dcda29f356ce5c`
- **Anatomy / faces:** Brahma shows three distinct frontal faces, consistent with the four-head contract’s frontal view, and four separate attached arms/hands. Vishnu has one face and four attached arms; the horse has one coherent body and four legs. No accidental duplicate or fused person.
- **Hands / feet:** Brahma’s four hands visibly hold separate attributes; Vishnu’s four hands hold the shown attributes/gesture without merging. Pṛthu’s visible foot shows five toes; his outer hand/limb reaches the far-left mural edge as a peripheral composition element. Small sages’ digits are not resolvable at native scale.
- **Clothing / cast:** Pṛthu, Brahma, sages and Vishnu are the plan cast. Vishnu’s deep indigo is distinct; Brahma’s rose-ochre/cream/saffron and modest crown fit his sheet. Matte painted ornaments only.
- **Text / signature artifacts:** None visible; the scripture-like object is blank/illegible and contains no readable writing.
- **Scene / reference fidelity:** Both mapped references (008.jpg and 008-2.jpg) concern the interrupted sacrifice and divine intervention. Candidate includes the horse, ritual ground, Brahma between Pṛthu and the event, and manifested Vishnu.
- **Character contract:** Pṛthu skin patch at `(175,330)` has median RGB `(172,99,51)`, R−B **121**; it reads warm brown. Vishnu reads deep muted indigo, and Brahma’s intentional multi-head/multi-arm form matches the scene contract.
- **Verdict: PASS.**

### Stanza 9 — v004

- **Candidate:** `artifacts/d018/s009/landscape/candidate-v004.png` — `b73ee1c0b7b9a9acf4b3d22882848eff7db33c15029baa48ed92dc692e03d5e2`
- **Anatomy / faces:** Pṛthu, Vishnu and the small group of sages are distinct; no duplicated body, malformed face, or fused limb. Vishnu has one face and four attached arms.
- **Hands / feet:** Pṛthu’s joined prayer hands are connected; each hand’s five fingers are individually outlined. His lower legs/feet are covered by the kneeling pose. Vishnu’s visible blue feet are attached; sages’ small feet/digits are miniature and no visible error is present.
- **Clothing / cast:** Traditional clothing is modest; the plan’s riverside gathering and Vishnu’s divine form are present. No unplanned cast.
- **Text / signature artifacts:** None visible in the water, grass, ground, or corners.
- **Scene / reference fidelity:** Mapped `009.jpg` depicts Pṛthu/Vishnu and the sages. Candidate shows Pṛthu receiving Vishnu’s grace at the Ganga with sages present. The plan does not disclose a stanza-9 caption/canonical mismatch.
- **Character contract:** Pṛthu patch `(590,500)` has median RGB `(155,44,34)`, R−B **121**. In the enlarged upper-arm region `x=556–680, y=425–595`, the skin visibly reads red-copper rather than natural warm brown, despite the R−B number being below the ceiling. This is apparent at native size on the prominent bare arm and violates the warm-brown/no-copper rule. Vishnu’s indigo is contract-consistent.
- **Verdict: NEEDS-FIX.** Redo Pṛthu’s skin color; exact finding applies to this candidate checksum.

### Stanza 10 — v004

- **Candidate:** `artifacts/d018/s010/landscape/candidate-v004.png` — `869c3667491400c8b2705ae8a57eab2321ef46763127111e629549573b61ba57`
- **Anatomy / faces:** Aged Pṛthu is one coherent seated figure; the separate Vishnu image is not a second Pṛthu or a literal body fusion. Vishnu has one face/four attached arms. No malformed or duplicated figure.
- **Hands / feet:** Pṛthu’s two meditation hands overlap naturally in the lap; both visible feet show five toes. Vishnu’s four hands/arms are distinct; his feet are attached. No open hand has a visible extra or missing digit.
- **Clothing / cast:** Ordinary forest ascetic setting and modest traditional cloth; Pṛthu’s grey hair/beard communicate age. No unplanned figure.
- **Text / signature artifacts:** None visible in the forest floor, river, or corners.
- **Scene / reference fidelity:** Mapped `010.jpg` concerns Pṛthu’s forest withdrawal. Candidate depicts aged Pṛthu meditating with one devotional image of Vishnu; there is no literal fusion. The disclosed stanza-10 caption/canonical deviation (plan lines 303–307) is the caption’s interpretation “merged”; the scene follows the plan’s restrained realization instead.
- **Character contract:** Pṛthu patch `(420,530)` has median RGB `(173,107,53)`, R−B **120**; it reads warm brown. Vishnu is deep muted indigo. However, a short pale-gold vertical forehead stroke remains on Pṛthu at approximately `x=520–540, y=220–250` (headband to brow). It is not a U-shaped namam, and neither this mark nor any forehead mark is disclosed by the plan or character contract. The enlarged face makes it visible to a viewer.
- **Verdict: NEEDS-FIX.** Remove the undisclosed forehead stroke; exact finding applies to this candidate checksum.

## Recommendation and approval state

Retain the eight passing checksums as visual-review passes, not approvals. Request new versions for stanza 9 (copper-reading Pṛthu skin) and stanza 10 (undisclosed forehead stroke), then review those exact new checksums. No artwork is approved; the captain’s pending art-approval state remains unchanged. This review raises no captain decision, so the captain-call inventory for this pass is empty.
