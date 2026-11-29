# Independent visual review — Narayaneeyam dasakam 51 landscapes

**Review completed:** 2026-11-28 11:45 UTC  
**Review basis:** Exact candidate SHA-256 values below, frozen plan bytes, and the frozen character/series bytes listed below. This is an independent visual review, not producer commentary. Nothing here approves artwork or changes an approval manifest; all ten candidates remain unapproved.

## What I inspected and how

I read `STUDIO.md`, the D051 source content, the D051 reference map and caption file, the byte-frozen final D051 plan, and the bound base series, amendment, and character files. The selected candidate images were opened individually at their native 1670/1672 × 941/942 resolution; focused enlargements of faces, bodies, creature anatomy, hands, feet, and crowded groups were made from the source images and written only under this worktree’s `.review-scratch/`. I also opened all ten numbered reference photos individually and compared the OneDrive copies. The numbered local photos and OneDrive photos have identical SHA-256 values for all ten files. The captions file is absent from this disposable worktree; I read it from the specifically designated source checkout at `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/intake/D051/photo-captions.txt`.

The required checksum gate was `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d051-review-g/expected.sha256'`. Every candidate, source reference map, caption file, and frozen contract line returned `OK`; no hash differed. `identify -format` reported the candidate dimensions recorded below. I used scratch crops created with `magick <source> -crop <geometry> +repage -resize ... <absolute .review-scratch output>` and a small Python/ ImageMagick pixel-read script to take channel medians from skin-only 20 × 20 patches. No source image or contract was edited.

The reference mapping is explicit in the final plan (`data/d051-production/review-contract-c/art/plans/d051.json`, stanza entries beginning at lines 38, 81, 125, 169, 213, 257, 301, 344, 389 and 433) and `content/sources/d051/reference-map.json` (photo entries at lines 13, 26, 39, 52, 65, 78, 91, 104, 117 and 130). Canonical stanza content was checked in `content/daskams/d051.json`; the caption number determines which photo is compared, while each disclosed mismatch remains subordinate to the canonical plan.

## Contract and source hashes actually read

All values are SHA-256, measured from the files read during this review. These are the exact plan and character/series bytes that bind the verdicts.

| File | SHA-256 |
| --- | --- |
| Frozen final plan `art/plans/d051.json` | `da4f1ee31e99156c8638f1774f74bd83213a8cb39942b77235c57ea4d2d855ca` |
| Base series `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Brahma `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| Cowherd boys `art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| Aghasura `art/bible/characters/d051-aghasura/character.json` | `82803d614431d3ee0abba43124e81f4ed030fc3b0881a55847339a33eb8b9f0f` |
| Devas `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Krishna base `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Sages `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| Bound Krishna v002 `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Bound series amendment v001 `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Source reference map `content/sources/d051/reference-map.json` | `930f31bc3a4fc017156ee92c63e938a011a26adb27bc516c5ae1660e9f0ad282` |
| Source captions `intake/D051/photo-captions.txt` | `24ecea4d23018284ead9c6b22d0c209a8354dda99513d21ca681efba1236ab82` |
| Read D051 stanza content `content/daskams/d051.json` | `2cba4de1736cbb763886f97c61a60e6be320d260535fcafff3d545ae5467ac70` |

## Candidate findings

Every verdict applies only to the exact candidate checksum shown. “Hands/feet” counts refer to visible, resolvable digits; secondary figures too small to resolve are noted as miniatures, not defects. Skin medians are R−B from the stated 20 × 20 source-image patch origin, sampled on exposed skin, not clothing or outline pixels. Each sampled human skin patch reads naturally warm brown at full-image size unless called out below.

### Stanza 1 — candidate v006

- **Candidate:** `artifacts/d051/s001/landscape/candidate-v006.png` — 1672 × 941 — SHA-256 `e2241731fe420941a00d0a3663e5aa41197fddedaa2ea44359e37197d4981fdd`
- **Real UTC review time:** 2026-11-28 11:45:28 UTC
- **Anatomy / faces:** Krishna has one youthful face, two connected arms and two legs. Four distinct boy figures have separate faces and connected ordinary child proportions. Cattle are separately formed; no duplicate people, fused bodies, or malformed faces are visible.
- **Hands / feet:** Krishna’s two visible hands show five digits each and both feet show five toes each. The boys’ resolved hands and feet show ordinary five-digit anatomy; no extra or fused digits are visible.
- **Clothing / cast:** Krishna wears a yellow dhoti, muted orange shawl, low band and upright feather. Boys wear modest dhotis and shoulder wraps; bare male torsos are ordinary traditional dress. Food bundles are visible on the boys.
- **Text / signature artifacts:** No lettering, signature, watermark, logo, or border is visible, including ground and corners.
- **Scene / reference fidelity:** Photo 001 broadly shows a cowherd group among cattle, but does not clearly show food or early hour (reference-map lines 13–20). The candidate supplies the planned child group, calves/cattle, food, and forest departure; the disclosed photo omission is present, and the image follows the canonical plan.
- **Character / skin:** Krishna’s matte indigo, youth, two arms, costume, and single feather fit the bound Krishna contract. A boy skin-only patch at `(220,410)` has median RGB `(177,108,53)`, R−B **124**; it visibly reads warm brown, below the bound amendment ceiling.
- **Verdict: PASS.**

### Stanza 2 — candidate v009

- **Candidate:** `artifacts/d051/s002/landscape/candidate-v009.png` — 1670 × 942 — SHA-256 `d67681f39b09760d88b850b7cde07c8e192b27c10ded3359aae2cce6098c4a5e`
- **Real UTC review time:** 2026-11-28 11:45:28 UTC
- **Anatomy / faces:** Krishna is a single youthful two-armed figure. Three mature sages are distinct, with coherent faces and connected limbs. No duplication, fusion, or malformed faces are visible.
- **Hands / feet:** In the enlarged foreground group, the two cupped hands of the left sage each show five digits; the central sage’s joined hands are not individually separable; the right sage’s raised and offering hands each show five digits. Krishna’s distant feet are too small to resolve toes, an observation only. No visible digit error.
- **Clothing / cast:** Sages wear modest cream/saffron ascetic wraps and beads; their bare upper torsos are traditional dress. Krishna’s clothing and feather are consistent. Footprints and dust lead toward the sages.
- **Text / signature artifacts:** No lettering, signature, watermark, logo, or border is visible.
- **Scene / reference fidelity:** Photo 002 shows Krishna and cattle but no sages collecting or applying the dust (reference-map lines 26–33). The candidate adds the planned sages at the path and visible footprints/dust; the disclosed omission is present and the candidate follows the canonical scene.
- **Character / skin:** Krishna follows the bound youth depiction. A sage skin-only patch at `(500,420)` has median RGB `(180,115,64)`, R−B **116**, and reads warm brown. No orange skin is visible.
- **Verdict: PASS.**

### Stanza 3 — candidate v003

- **Candidate:** `artifacts/d051/s003/landscape/candidate-v003.png` — 1672 × 941 — SHA-256 `c5769c3846ad1aa3d43942c47ece535889e36b39b7eaf76d0d38552bc40a6aaa`
- **Real UTC review time:** 2026-11-28 11:45:28 UTC
- **Anatomy / faces:** Krishna and four boys have distinct faces and connected ordinary limbs. Aghasura is one continuous python with one coherent head, jaws, body and tail; no duplicate head or disconnected coil is visible. No malformed person or creature face.
- **Hands / feet:** Krishna’s raised hand and lowered open hand each show five digits; both feet show five toes. Smaller boys’ hand and toe details are below reliable counting at full-image scale and have no visible anomaly.
- **Clothing / cast:** Boys wear modest simple dhotis; bare upper torsos are ordinary traditional dress. Krishna’s yellow dhoti, orange shawl and feather match the contract.
- **Text / signature artifacts:** No lettering, signature, watermark, logo, or border is visible.
- **Scene / reference fidelity:** Photo 003 uses a serpent as a green hill and does not clearly distinguish Krishna or a blocked route (reference-map lines 39–46). The candidate makes the python, Krishna, boys, cattle, and blocked path clear; this disclosed reference shortfall is present, and the candidate follows the plan.
- **Character / skin:** A boy skin-only patch at `(320,610)` has median RGB `(214,143,85)`, R−B **129**; it reads warm brown, within the bound amendment. Aghasura’s scales read matte olive, ochre and brown, not saturated orange.
- **Verdict: PASS.**

### Stanza 4 — candidate v014

- **Candidate:** `artifacts/d051/s004/landscape/candidate-v014.png` — 1672 × 941 — SHA-256 `3abfeb0c264cc264ed62bc5c47def87e4189218ed37663a7026234afa04eec65`
- **Real UTC review time:** 2026-11-28 11:45:28 UTC
- **Anatomy / faces:** Krishna is visibly farther back. The boys and calves entering the serpent mouth are distinct; limbs connect naturally at the frame’s safe margins. Aghasura reads as one huge python with one head and a cave-like mouth, not a literal cave. No duplicate figures or malformed faces.
- **Hands / feet:** Krishna’s visible hands and feet each show five digits/toes. The entering boys and calves are small; details that cannot be resolved at that scale are not defects. No visible malformed extremity.
- **Clothing / cast:** Boys wear modest wraps/dhotis; exposed male torsos are ordinary traditional dress. Krishna’s prescribed costume and single feather are present.
- **Text / signature artifacts:** The source photo 004 visibly contains “AGHASURA” (reference-map lines 52–59); the candidate contains no readable lettering, signature, watermark, logo, or border.
- **Scene / reference fidelity:** Photo 004’s snake-cave composition has tiny unclear figures and text; the candidate omits the source lettering and makes the gopa/calf entry and distant Krishna legible. The disclosed reference limitations are present; candidate follows the plan.
- **Character / skin:** A boy skin-only patch at `(760,500)` has median RGB `(171,95,47)`, R−B **124**; it visibly reads brown. The serpent’s principal scales read earth ochre and brown with localized orange at the head/mouth, not a wholly saturated-orange field.
- **Verdict: PASS.**

### Stanza 5 — candidate v003

- **Candidate:** `artifacts/d051/s005/landscape/candidate-v003.png` — 1672 × 941 — SHA-256 `14b783645cc8a7da311ab21822848fa9898bdaa7553d349783176fb285c0ad16`
- **Real UTC review time:** 2026-11-28 11:45:28 UTC
- **Anatomy / faces:** Krishna has a coherent youthful face and two attached arms/legs. The boys and calves inside the single serpent mouth are distinct, with no duplicated person or malformed face. No visible fused body.
- **Hands / feet:** Krishna’s extended hand and lowered hand each show five digits; both visible feet show five toes. The boys’ smaller extremities show no visible anomaly; tiny digits are not grounds for uncertainty.
- **Clothing / cast:** Traditional dhotis and shoulder wraps are modest; bare upper torsos are ordinary dress. Krishna has the expected yellow dhoti and orange shawl.
- **Text / signature artifacts:** No lettering, signature, watermark, logo, or border is visible.
- **Scene / reference fidelity:** Photo 005 and the disclosed map show Krishna outside gesturing while the verse requires trapped, overheated boys/cattle and Krishna entering to rescue them (reference-map lines 65–72). The candidate repeats that mismatch: at full-image region approximately `(x=930–1320, y=220–840)`, Krishna’s torso remains outside the mouth and he gestures inward; only one foot reaches across the lip. The boys and calves inside at approximately `(x=170–920, y=300–800)` appear calm, with no visible heat distress. These missing required action and condition are obvious in the full image.
- **Character / skin:** A boy skin-only patch at `(450,450)` has median RGB `(139,91,47)`, R−B **92**, and reads warm brown. Krishna’s two-arm youth depiction and costume otherwise fit the bound contract.
- **Verdict: NEEDS-FIX.** Redraw to show the overheated, helpless group and Krishna actually entering the serpent to save them.

### Stanza 6 — candidate v014

- **Candidate:** `artifacts/d051/s006/landscape/candidate-v014.png` — 1670 × 942 — SHA-256 `feaac9ced9ee875bc39bbf1ff3f79a0f2de6affb5ed4355719a29079964dfe04`
- **Real UTC review time:** 2026-11-28 11:45:28 UTC
- **Anatomy / faces:** Krishna’s expanded form has one face and two attached arms and legs. The serpent is a single connected python with one head; the released boys and calves are distinct and intact. No duplicated person, fused body, or malformed face is visible.
- **Hands / feet:** Krishna’s two braced hands each show five digits, and both feet show five toes. The boys’ running hands are small; resolvable digits show no anomaly. Tiny calf hooves are not defects.
- **Clothing / cast:** Krishna’s dhoti/shawl and feather are present; boys wear modest wraps. Bare upper torsos are ordinary traditional dress.
- **Text / signature artifacts:** No lettering, signature, watermark, logo, or border is visible.
- **Scene / reference fidelity:** Photo 006 depicts engagement at the mouth but does not clearly show throat constriction or safe emergence (reference-map lines 78–85). The candidate shows Krishna filling the throat, the neck under strain, and boys/cattle emerging safely; the disclosed source gap is present and resolved in the planned scene.
- **Character / skin:** Krishna is deep matte blue and his forehead mark is a small U-shaped namam, allowed by the bound v002 contract. A boy skin-only patch at `(890,520)` has median RGB `(172,99,45)`, R−B **127**; it reads warm brown. **Aghasura color deviation:** the serpent’s broad body and neck scales across approximately `(x=0–1600, y=60–500)` read saturated bright orange rather than the character contract’s matte earth ochre, dark brown and muted olive scale fields. This occupies most of the central scene and is noticeable at full size; it is a character-contract mismatch.
- **Verdict: NEEDS-FIX.** Recolor Aghasura’s large scale fields to matte earth ochre/brown/olive while keeping the planned rescue action.

### Stanza 7 — candidate v005

- **Candidate:** `artifacts/d051/s007/landscape/candidate-v005.png` — 1670 × 941 — SHA-256 `6ca5a69bb183c45461dd43502979ff190f7c199fb0ca0b2e9be2f419199d884f`
- **Real UTC review time:** 2026-11-28 11:45:28 UTC
- **Anatomy / faces:** Krishna has one youthful face and two connected arms and legs. Three dancing/singing devas are individually formed with distinct faces and attached limbs. No duplication or malformed anatomy is visible.
- **Hands / feet:** Krishna’s two hands each show five digits; both feet show five toes. The six visible deva hands are open and each shows five digits; visible feet show five toes each. No extremity is cut off.
- **Clothing / cast:** Krishna’s traditional dhoti and shawl, low band and one upright feather are present. The devas wear modest wraps; bare upper torsos are traditional dress. Krishna’s forehead is bare in the focused enlargement.
- **Text / signature artifacts:** No lettering, signature, watermark, logo, or border is visible.
- **Scene / reference fidelity:** Photo 007 is a seated Krishna beneath a serpent hood, not this canonical emergence/light event (reference-map lines 91–98). The candidate omits that staging and shows a soft sky glow merging around Krishna with dancing/singing gods; the disclosed mismatch is present and the planned event is represented without visible rays or shafts.
- **Character / skin:** Krishna’s matte indigo skin and youth fit contract. A dancer’s skin-only patch at `(470,230)` has median RGB `(123,67,43)`, R−B **80**; it reads brown, not orange.
- **Verdict: PASS.**

### Stanza 8 — candidate v003

- **Candidate:** `artifacts/d051/s008/landscape/candidate-v003.png` — 1672 × 941 — SHA-256 `999296662fef5f19902a06af462aa22ef476fb6bd3160b99b7c3ef62fc2e1a9d`
- **Real UTC review time:** 2026-11-28 11:45:28 UTC
- **Anatomy / faces:** Krishna and three seated boys have distinct faces and coherent connected limbs. Brahma shows three distinct front-facing faces (the fourth head is behind, as contracted) and four separately attached arms/hands, each assigned a distinct attribute. No duplicated or fused bodies.
- **Hands / feet:** Krishna’s resting hand shows five digits; both crossed feet show five toes each. Brahma’s four hands are separate; the attribute-holding fingers are partially wrapped around objects. The boys’ open hands resolved in the enlarged view show five digits; feet show five toes. No visible error.
- **Clothing / cast:** Boys are modestly dressed in simple wraps; traditional bare upper torsos. Krishna wears yellow and muted orange with the low feather band. Brahma’s cream/saffron robes and restrained crowns/ornaments fit contract; no Balarama appears, as the plan requires.
- **Text / signature artifacts:** No readable text, signature, watermark, logo, or border appears.
- **Scene / reference fidelity:** Photo 008 broadly shows a meal but includes figures reading as women and does not clearly identify Brahma/devas; its caption adds Balarama, omitted by canonical plan (reference-map lines 104–111). Candidate shows Krishna, distinct boys, Brahma and deva witnesses; disclosed differences are present and addressed.
- **Character / skin:** Brahma’s muted rose-ochre and four-arm/three-visible-face depiction conforms. A boy skin-only patch at `(230,620)` has median RGB `(183,99,51)`, R−B **132**, and visibly reads warm brown under the bound ceiling.
- **Verdict: PASS.**

### Stanza 9 — candidate v004

- **Candidate:** `artifacts/d051/s009/landscape/candidate-v004.png` — 1672 × 941 — SHA-256 `f7c8828ca5e4fbf7c7af2dc96c6f74eacd3b9fed374e18c19a460849dc8c68f3`
- **Real UTC review time:** 2026-11-28 11:45:28 UTC
- **Anatomy / faces:** One Krishna is present with three distinct laughing boys; two small deva witnesses sit in the background. Faces and bodies are distinct, proportionate, and connected; no duplicate Krishna or malformed face is visible.
- **Hands / feet:** Krishna’s raised open hand has five digits; his rice-holding hand is coherent. Both visible crossed feet show five toes. The boys’ resting hands show no visible anomaly; fine toe details at the smaller scale are not defects.
- **Clothing / cast:** Krishna’s modest yellow dhoti, muted shawl, waist-tucked flute and horn, low band and single feather fit the plan/contract. Boys wear modest dhotis and wraps; bare upper torsos are traditional dress. Devas wear modest robes and small crowns.
- **Text / signature artifacts:** No lettering, signature, watermark, logo, or border is visible.
- **Scene / reference fidelity:** Photo 009 shows women and repeated-looking Krishna figures and does not clearly show the food ball or waist instruments (reference-map lines 117–124). Candidate has one Krishna holding a food morsel and both waist instruments with laughing gopa boys; the disclosed source mismatch is present and candidate follows the plan.
- **Character / skin:** Krishna is youthful matte indigo with a bare forehead, low band and upright feather; no excessive regalia. A boy skin-only patch at `(260,650)` has median RGB `(200,153,96)`, R−B **104**, visibly warm brown.
- **Verdict: PASS.**

### Stanza 10 — candidate v007

- **Candidate:** `artifacts/d051/s010/landscape/candidate-v007.png` — 1671 × 941 — SHA-256 `50c10ae7099043b6050018e061877d8031fb64da6fca5b923759984a79735ad4`
- **Real UTC review time:** 2026-11-28 11:45:28 UTC
- **Anatomy / faces:** Krishna has one youthful face, two connected arms and legs; the boys and two seated deva witnesses are distinct. No accidental duplicates, fused figures, or malformed faces are visible.
- **Hands / feet:** Krishna’s food-offering hand and resting hand show five digits each; both feet show five toes. The boys’ food and bowl hands are coherent; no visible extra or missing digit. The seated miniature devas’ finer digits are too small to resolve and show no visible anomaly.
- **Clothing / cast:** Traditional dhotis and wraps are modest; bare upper torsos are ordinary traditional dress. Krishna’s muted orange shawl, yellow dhoti, low band and single feather match contract.
- **Text / signature artifacts:** No lettering, signature, watermark, logo, or border is visible.
- **Scene / reference fidelity:** Photo 010 broadly shows Krishna eating among a crowd, but does not distinguish gods praising him or the meal/yajna comparison and several figures read as women (reference-map lines 130–137). Candidate shows gopa boys, gods praising from above, and a small sacrificial platform at right to signal the comparison; the disclosed reference gap is present and the planned emphasis is represented.
- **Character / skin:** Krishna’s matte indigo youth depiction fits; a boy skin-only patch at `(350,600)` has median RGB `(167,99,50)`, R−B **117**, and reads warm brown.
- **Verdict: PASS.**

## Summary and disposition

| Stanza | Version | Verdict |
| --- | --- | --- |
| 1 | v006 | pass |
| 2 | v009 | pass |
| 3 | v003 | pass |
| 4 | v014 | pass |
| 5 | v003 | needs-fix |
| 6 | v014 | needs-fix |
| 7 | v005 | pass |
| 8 | v003 | pass |
| 9 | v004 | pass |
| 10 | v007 | pass |

Recommended redraws: stanza 5 must visibly show the overheated trapped group and Krishna entering the serpent; stanza 6 must replace Aghasura’s large saturated-orange scale fields with the contracted matte earth-ochre/brown/olive palette. All other reviewed candidates pass the stated visual gate on their exact hashes. This review raises no unresolved captain question: the captain art approval remains pending as the standing state, and this report does not approve any candidate.

**Captain-call inventory:** empty. I independently inventoried this completed report and found no new decision requiring a captain call; the standing art-approval state is not a call raised by this review.
