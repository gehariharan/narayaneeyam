# Independent D016 landscape candidate review

Review completed and findings frozen at **2026-11-29T06:32:28Z**. This is an independent image review bound to the exact candidate checksums below and to the frozen plan and contract bytes listed in this report. It is not producer observation and does not approve any artwork. All candidates remain unapproved.

## Method and source binding

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d016-review-a/expected.sha256'` on the supplied file exactly. Every listed line reported `OK` (10 candidates, 2 reference-source files, and 19 frozen plan/contract files); no mismatch occurred. I opened every candidate at native resolution, inspected focused enlargements and inspected its mapped numbered reference photo(s). Every crop/enlargement was written under the reviewer worktree's `.review-scratch/`; no candidate or reference was modified. Images were 1672×941 except S007 and S008 at 1670×942.

References were mapped from each frozen plan stanza's `reference_paths` and `content/sources/d016/reference-map.json`. The local numbered JPGs and the same OneDrive files, where present, had matching SHA-256 values for all used photos. I ignored the `mural-*.png` images. The frozen map SHA-256 is `7131bf686249aad8d91206e265b3470f8a7f079a8a961aa645057fd77194e8e7`. The task's listed `content/sources/d016/photo-captions.txt` path does not exist in the candidate worktree. The project path used by the map and plan, `intake/D016/photo-captions.txt`, exists and has SHA-256 `604cb072ec3323520d2251d1fcb6260a078dd7810a258e2c379d26fcbb893506` (also `OK` in the supplied checksum check).

Skin measurements are medians of R−B computed from the stated skin-only pixel patches in the original candidate files using ImageMagick raw RGB output and a local median calculation. For the approved amendment, values around 140–145 pass only when the skin still reads warm brown; clearly orange/copper skin fails. Times below are UTC and refer to the completed independent review of each exact-byte image.

## Frozen contract hashes actually read

| File | SHA-256 |
|---|---|
| `art/plans/d016.json` | `80bd702b43a31b67ecc9ea873c0c1cd606a1353c68e4c4789a6a7d41d67a980f` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/apsaras/character.json` | `7cb70047c6f0788f396556702e428409ca82ff6bd51eb289d423fc9eabf1a6cc` |
| `art/bible/characters/d016-daksha/character.json` | `a739f43dd34e31bc161172f7b7621ac573beade078adc4f89c94d6468c180015` |
| `art/bible/characters/d016-family/character.json` | `42ba2b87d330ed66171fdbb369e4b536cdfda5f87a26e536be555f89bd551827` |
| `art/bible/characters/d016-kamadeva/character.json` | `c3f49f4b0b187c060ea3b840c76d84020459bd03b7406487d8be2293193a79e7` |
| `art/bible/characters/d016-murti/character.json` | `e81259eac6b6cd3e0e05cb433017418a57633701361efb7cef21ae79c1aff9d9` |
| `art/bible/characters/d016-sahasra-kavacha/character.json` | `b00d6760bab64a1b9a8803336551c6d0b9f092cb484d55c1572d2cb4171e7052` |
| `art/bible/characters/d016-sati/character.json` | `7c620e97c70b0b4da949ef334a9757cde9894789a44e700c7c3a8097864fd6da` |
| `art/bible/characters/d016-urvashi/character.json` | `b934f966d6d1bc518c3e367f5622952b83315d66b480265b9be42e7496ca0058` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/guruvayurappan/character.json` | `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456` |
| `art/bible/characters/indra/character.json` | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/nara/character.json` | `d471169d678bac66c0dbbc738db053428631dd89457f8f21d2596965419be628` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

The frozen plan's stanza entries are at `art/plans/d016.json:52,94,137,179,223,266,309,353,395,438`; their reference paths and disclosed deviations are within those entries. Chapter commentary stanza entries are at `content/daskams/d016.json:16,33,50,67,84,101,118,135,152,169`. The reference map's numbered image records are at `content/sources/d016/reference-map.json:12,23,34,45,56,67,78,89,100,111,122`. Skin-amendment rule: `series-amendment-v001.json:8-13`; Daksha's no-crown and skin rules: `characters/d016-daksha/character.json:13-16`; family count: `characters/d016-family/character.json:10,13-16`; young Krishna's forehead rule: `characters/krishna-vrindavan-youth/character-v002.json:8-13`.

## Candidate findings

### Stanza 1 — `candidate-v004.png`

- **Image binding:** `artifacts/d016/s001/landscape/candidate-v004.png`; SHA-256 `63e947a48401455a1105a453eae83102b9824904c0ddc901cdf1ab58663f372e`; reviewed `2026-11-29T06:32:28Z`.
- **Anatomy and faces:** Daksha and the individual women have coherent heads and attached bodies; I see no fused figures or malformed faces. I count 19 women across the left and right family clusters (11 left, 8 right), against the required Prasuti plus sixteen daughters (17 women total). The surplus is visible in the full composition and makes the specified family count wrong.
- **Hands and feet:** Daksha's visible gesture hand has a thumb and four fingers. His two exposed feet each show five toes. Most seated women's feet are covered or occluded; no visible hand or foot defect elsewhere.
- **Clothing and cast:** Traditional clothing is modest; no deity or blue-skinned family member appears.
- **Text/signature artifacts:** None seen in the full image, background, ground, or corners.
- **Scene and reference fidelity:** Photo `001.jpg` is the disclosed labeled collage with an unrelated Sati-fire panel; the candidate does not copy its text or fire scene. The plan requires separate sage, ancestral-lamp, and sacrificial-flame motifs. The image has three sages and a sacrificial flame, but no ancestral lamp; instead, a scales motif sits in the upper-left area (approximately x=390–550, y=35–170). The missing lamp is a required-scene omission.
- **Character/deity contract:** A 30×30 skin-only torso patch at original pixel x=620,y=370 has median R−B **172**. Skin visibly reads orange/copper, above the bound ceiling.
- **Verdict: needs-fix.** Reduce the women to the required family count, include the ancestral lamp, and correct the orange skin.

### Stanza 2 — `candidate-v003.png`

- **Image binding:** `artifacts/d016/s002/landscape/candidate-v003.png`; SHA-256 `b379fc1d3641f298b59427d93ecf324c2942c5dc8b602ae2267a70765ee97d04`; reviewed `2026-11-29T06:32:28Z`.
- **Anatomy and faces:** Murti has one calm adult face; each infant has one face and ordinary two-arm anatomy where visible. The swaddling hides most feet and infant digits; those tiny/covered details are observations, not defects. No duplicate or malformed person is visible.
- **Hands and feet:** Murti's reaching/cradling hands connect naturally; the exposed adult foot at lower left has five toes. Infant digits are too small or wrapped to resolve, with nothing visibly wrong.
- **Clothing and cast:** Murti is modestly dressed. The infant twins are distinct: warm-brown Nara and deep-blue Narayana; devas are separate in the upper background.
- **Text/signature artifacts:** None seen, including corners and ground.
- **Scene and reference fidelity:** Photo `002.jpg` depicts adult Nara-Narayana, not their birth. The plan explicitly discloses this mismatch and calls for the canonical birth scene; this candidate correctly follows the plan with newborn twins and devas showering petals.
- **Character/deity contract:** A 20×20 skin-only cheek patch at x=600,y=340 has median R−B **127** and reads warm brown. Narayana is matte indigo-blue.
- **Verdict: pass.**

### Stanza 3 — `candidate-v002.png`

- **Image binding:** `artifacts/d016/s003/landscape/candidate-v002.png`; SHA-256 `29f23afb45f08f919441ccccb35f4333659e5dee41bac836f72d5ef5321952c0`; reviewed `2026-11-29T06:32:28Z`.
- **Anatomy and faces:** Nara, the blue sage, and Sahasra-Kavacha each have one coherent head and two attached arms; faces are readable and distinct. The asura has a single cohesive armor suit and the wheel motif; no violence or duplicate figure is visible.
- **Hands and feet:** The blue sage's two open hands each show a thumb and four fingers. Nara's resting hands are joined, not an ambiguous open hand. The large visible feet show natural five-toe forms; smaller/partly occluded digits do not show an error.
- **Clothing and cast:** Nara's ascetic drape and the asura's matte armor fit the scene; no exposed skin beyond ordinary dress.
- **Text/signature artifacts:** None seen, including ground and corners.
- **Scene and reference fidelity:** Photo `003.jpg` supplies Sahasra-Kavacha context. The candidate shows the single final chest-plate encounter symbolically and avoids the reference's dramatic light treatment and violence, as required.
- **Character/deity contract:** A 20×20 skin-only Nara torso patch at x=220,y=400 has median R−B **135** and reads warm brown. The divine skin is matte blue/indigo.
- **Verdict: pass.**

### Stanza 4 — `candidate-v002.png`

- **Image binding:** `artifacts/d016/s004/landscape/candidate-v002.png`; SHA-256 `a28952bc6e878ffb34402f400b0d6fc2186f219b07ef9e015d3e5db3aa80da32`; reviewed `2026-11-29T06:32:28Z`.
- **Anatomy and faces:** Nara and Narayana sit naturally; Indra is distinct in the distant court, with two apsaras and a small Manmatha figure approaching. The sages' faces are calm; no fused or malformed person is visible.
- **Hands and feet:** Indra’s extended gesture hand shows a thumb and four fingers; the apsaras’ joined hands are coherent. I inspected the enlarged feet: each of Nara's two exposed folded feet and Narayana's two exposed blue feet has five toes. Small distant feet do not show a visible defect.
- **Clothing and cast:** Both apsaras are modestly dressed; Indra and the sages have ordinary proportions and clothing.
- **Text/signature artifacts:** None seen in the sky, ground, water, or corners.
- **Scene and reference fidelity:** Photos `004.jpg` and `004-2.jpg` show a larger hermitage/celestial-women episode, including rays and dance. The plan discloses context-only use; the candidate follows the composed meditation scene and adds Indra's distant court without copying the source rays.
- **Character/deity contract:** A 20×20 skin-only Nara patch at x=220,y=400 has median R−B **124** and reads warm brown; Narayana is matte blue.
- **Verdict: pass.**

### Stanza 5 — `candidate-v004.png`

- **Image binding:** `artifacts/d016/s005/landscape/candidate-v004.png`; SHA-256 `2657458b74a10a2267e4c783af6da149f60d7952f60cb203067ead0e4c04abd5`; reviewed `2026-11-29T06:32:28Z`.
- **Anatomy and faces:** Nara and Narayana remain seated and composed; Kāmadeva and the two apsaras have distinct faces and attached limbs. The archer's bow and flower arrows are separate props, not extra limbs. No malformed or duplicate person is visible.
- **Hands and feet:** The forward visible Kāmadeva foot shows five toes. The other side-on foot has no visible digit error; the sages' exposed foot digits show no error. No open main-figure hand shows an extra or missing digit.
- **Clothing and cast:** Clothing is modest and poses are non-erotic. The companions appear startled while the sages remain unaffected.
- **Text/signature artifacts:** None seen on the river, ground, foliage, or corners.
- **Scene and reference fidelity:** Photo `005.jpg` depicts a more crowded Krishna-and-apsaras scene. The candidate follows the plan's sugar-cane bow, blossoms, breeze, flower arrows, and no-contact approach.
- **Character/deity contract:** A 20×20 skin-only cheek patch at x=230,y=290 has median R−B **132.5** and reads warm brown; Narayana remains matte indigo.
- **Verdict: pass.**

### Stanza 6 — `candidate-v004.png`

- **Image binding:** `artifacts/d016/s006/landscape/candidate-v004.png`; SHA-256 `3694d6c7d1fc9f1f9861113e0731db39533532ca0e07bac359de5bfa65c9853f`; reviewed `2026-11-29T06:32:28Z`.
- **Anatomy and faces:** Nara, Narayana, Kāmadeva, and the attendant group are individually formed. No malformed face, fused body, or extra limb is visible.
- **Hands and feet:** Narayana's open reassuring hand shows one thumb and four fingers. The enlarged exposed feet of Nara, Narayana, and Kāmadeva each show five toes where fully presented; the smaller attendants' toes are visible as ordinary miniature marks with no wrong digit discernible.
- **Clothing and cast:** All women are modestly dressed; no sexualized pose or contact. Kāmadeva's bow remains distinct from the figures.
- **Text/signature artifacts:** None seen on ground, water, foliage, or corners.
- **Scene and reference fidelity:** Photo `006.jpg` is a more sensual dance scene; the plan requires modest dress and a calm reassurance scene. This candidate keeps that restrained interaction and reveals attendants behind the group.
- **Character/deity contract:** A 20×20 skin-only Nara cheek patch at x=210,y=230 has median R−B **142**. It reads warm brown; this is within the captain's approximate 140–145 allowance for skin that still looks brown. Narayana's blue is matte.
- **Verdict: pass.**

### Stanza 7 — `candidate-v003.png`

- **Image binding:** `artifacts/d016/s007/landscape/candidate-v003.png`; SHA-256 `8554f4b3423faca107143fcd52ac2db0ed3c76dee37cc3ae605c1875b28b7575`; reviewed `2026-11-29T06:32:28Z`.
- **Anatomy and faces:** Nara, Narayana, Urvashi, Kāmadeva, and the attendants are distinct and coherent. No malformed or duplicated figure is visible.
- **Hands and feet:** Narayana's open presenting hand shows one thumb and four fingers. Nara and Narayana's four exposed feet and Urvashi's two exposed feet each show five toes. Other small/partly covered feet show no visible error.
- **Clothing and cast:** Urvashi is fully clothed and distinct from the attendants; poses are dignified. The source photo `007.jpg` is a close-up beauty portrait, not a scene guide; the candidate keeps the required narrative cast.
- **Text/signature artifacts:** None seen in the foliage, ground, or corners.
- **Scene and reference fidelity:** The presentation of Urvashi and the restrained flower clusters follow the plan. No visible scent rays or eroticized pose.
- **Character/deity contract:** A 20×20 skin-only cheek patch at x=250,y=240 has median R−B **144** and reads warm brown; it is at the top edge of the captain's approximate 140–145 tolerance. Narayana is matte indigo.
- **Verdict: pass.**

### Stanza 8 — `candidate-v003.png`

- **Image binding:** `artifacts/d016/s008/landscape/candidate-v003.png`; SHA-256 `21ed9886489933d95c00885b6f951a92b47767f63a654a9d60918693d3d2652a`; reviewed `2026-11-29T06:32:28Z`.
- **Anatomy and faces:** Indra, Urvashi, and the cloud figures have coherent faces and attached anatomy. No fused body or duplicate physical Krishna is visible. The symbolic vision has two warm-brown sages plus a blue youthful Krishna; however, the plan requires a Nara-Narayana pair linked to Krishna. I see no separate deep-blue Narayana sage: the second cloud sage at approximately x=1500–1650,y=180–400 is warm brown, leaving the required blue member of that pair absent or miscolored.
- **Hands and feet:** The blue figure's open hand shows one thumb and four fingers. Indra's joined hands and Urvashi's presenting hand are coherent; lower bodies/feet are seated or covered and show no visible digit error.
- **Clothing and cast:** Clothing is modest. Krishna's low band and single feather are present.
- **Text/signature artifacts:** None seen in the cloud, foliage, ground, or corners.
- **Scene and reference fidelity:** Photo `008.jpg` provides Nara-Narayana context. The plan specifies one symbolic vision of the two sages linked to Krishna. The candidate conveys a vision, but its two brown cloud sages do not supply the contracted warm-brown Nara plus deep-indigo Narayana pair.
- **Character/deity contract:** A 20×20 skin-only Indra patch at x=220,y=400 has median R−B **132** and reads warm brown. Krishna's forehead, original pixels approximately x=1276–1292,y=108–126, has a short curved gold vertical stroke below the low band. It is not clearly U-shaped; the contract permits only a small traditional U-shaped namam or a bare forehead.
- **Verdict: needs-fix.** Show the missing/miscolored deep-indigo Narayana in the vision and remove the non-U forehead stroke.

### Stanza 9 — `candidate-v004.png`

- **Image binding:** `artifacts/d016/s009/landscape/candidate-v004.png`; SHA-256 `9bf63d1ec14b65e242b0fa78104d5b33a0c63fc69b567becc981e14012e43dd6`; reviewed `2026-11-29T06:32:28Z`.
- **Anatomy and faces:** Daksha, Sati, and the few witnesses are individually formed; no duplicate or fused body is visible. Daksha's extended open hand shows a thumb and four fingers; Sati's hands are joined. Daksha's two visible feet show five toes each.
- **Clothing and cast:** Sati is fully clothed, dignified, and uninjured. Daksha wears a large tiered crown at approximately x=230–390,y=100–250. The Daksha contract explicitly says “no crown” (`characters/d016-daksha/character.json:15`); this is visible against that contract.
- **Text/signature artifacts:** None seen in the mural, floor, or corners.
- **Scene and reference fidelity:** Photo `009.jpg` depicts Sati amid flames. The plan discloses that mismatch and requires an insult scene with an empty place for Shiva, not fire or self-immolation. The candidate follows that scene and shows the empty seat.
- **Character/deity contract:** A 30×30 skin-only patch on Daksha at x=330,y=400 has median R−B **161** and visibly reads orange/copper, beyond the captain's allowance and Daksha's warm-brown rule.
- **Verdict: needs-fix.** Remove Daksha's crown and correct his orange skin.

### Stanza 10 — `candidate-v002.png`

- **Image binding:** `artifacts/d016/s010/landscape/candidate-v002.png`; SHA-256 `ddcc3543743813e6f8ad7819fda2e23077df865df70ef77b9737070e21c2fc49`; reviewed `2026-11-29T06:32:28Z`.
- **Anatomy and faces:** Shiva, the goat-headed restored Daksha, devas, and the shrine murti are coherent and distinct. The goat head is a non-graphic restoration sign. No duplicate, malformed face, or extra limb is visible.
- **Hands and feet:** Shiva's visible open hands each show a thumb and four fingers; Daksha's joined hands are coherent. Shiva's exposed feet show five toes where visible. The shrine murti is seated with covered feet and joined hands.
- **Clothing and cast:** Traditional dress is modest; the shrine contains the required Guruvayurappan murti. Shiva's ash marks are ordinary iconography.
- **Text/signature artifacts:** None seen on ground, temple, foliage, or corners.
- **Scene and reference fidelity:** Photo `010.jpg` depicts the destruction episode; the candidate depicts the disclosed post-restoration scene with a peaceful yajna and foreground shrine, as required.
- **Character/deity contract:** A 20×20 skin-only patch on the right-side priest at x=1500,y=330 has median R−B **111** and reads warm brown; Shiva is muted blue-grey and Guruvayurappan deep blue. On the shrine Krishna's forehead, approximately x=1350–1390,y=575–605, the enlarged crop shows an enclosed vertical oval/loop stroke, not a clearly U-shaped namam. The captain's forehead rule allows only a small traditional U-shaped mark or bare forehead; the vertical mark remains visible from band to brow.
- **Verdict: needs-fix.** Remove the non-U forehead stroke (or replace it with a clearly small traditional U).

## Review recommendation and captain-call inventory

Request new versions for S001, S008, S009, and S010 addressing the specific defects above, then obtain a fresh independent review bound to their new checksums. The other six images pass this visual gate only for their listed checksums. This report does not confer artwork approval; the standing human art approval remains pending. The review raises no unresolved captain choice, so my captain-call inventory is empty.
