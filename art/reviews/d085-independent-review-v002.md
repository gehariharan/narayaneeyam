# D085 candidate review v2

## Scope and method

I independently inspected the three selected landscape candidates at native resolution (1672 × 941), then inspected focused face, hand, foot, torso and frame-edge crops made under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch/`. Scratch images were written only there; inputs remained read-only. Each image was reviewed separately against the frozen plan and relevant character contracts, its mapped numbered JPG, and its caption anchor. No approval manifest or project file was changed. The three candidates remain unapproved.

Verification commands included:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d085-review-v2/expected.sha256'` — all three candidate lines reported `OK`.
- `sha256sum` on all listed frozen contracts, the reference map and available caption file — contract hashes matched the expected hashes below.
- `identify` on candidates and mapped references; `magick ... -crop ...` for scratch detail views; `view_image` on every full candidate, each mapped reference, and the detail views.
- Skin medians were calculated from skin-only RGB pixels in hand-selected native-resolution patches using ImageMagick raw RGB output and a small Python standard-library median calculation. Coordinates below are native candidate pixels; R−B is the patch median.

The task names `content/sources/d085/photo-captions.txt` as the caption file to hash, but that path does not exist in the supplied checkout. The canonical mapped caption file exists at `intake/D085/photo-captions.txt`; it was read and hashed instead: **SHA-256 `2b69d0d6bf8be015b013d9d6dcca520aed474310aede3fddb8dfe09238cf77c1`**. The reference map itself is **SHA-256 `09047a655fb09286ad12f9dba5ce89400bd19c06edda3168a26d245de0aa8423`**.

## Frozen contract hashes

All hashes were read from the specified frozen review-contract-v2 copies. They match the expected values in the task brief.

| Contract file | SHA-256 |
| --- | --- |
| `art/plans/d085.json` | `e4af994b37ca554d89a8bbc50efbe8528189a4409a593a3c10cc714854d1083a` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/arjuna-d081/character.json` | `c94aeb0b7f15ac2fbfefe7e45a9afe936fbc3c6629d9d34bca9484dec0a2037c` |
| `art/bible/characters/bhima-d085/character.json` | `5bb7a10e389b091a73eb8d62b178d5949cd7858f5cbf8d878888451bd8080e8e` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/captured-kings-d085/character.json` | `4e284eb7cba1762efe6e809ee896e8a47f16cc18e24b47ee0cb2f9486a27448e` |
| `art/bible/characters/d077-jarasandha/character-v001.json` | `223c01b3e45caf8804a74e82a625ab0e462573e1f0f064bcfab4fe1822e75a0a` |
| `art/bible/characters/d080-duryodhana/character-v001.json` | `b86a5c59e304106d87d2abf32c649c2a89941b1a4f507397d3ce5f559d571bcd` |
| `art/bible/characters/d080-krishna-dwaraka/character-v001.json` | `e3639e913e16a98848c9bd44300f9af99582193045f5b00ebdba4ca4560074e5` |
| `art/bible/characters/draupadi-d085/character.json` | `c057dcb2c73dfce0dc62fe292cdb518e7ef451f334f8a10f82be58ff309b387f` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/royal-messenger-d085/character.json` | `d8ae018de98faab91e4e3ed1be4e4ee906349040e2977dccf61611d3077b99c0` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/sahadeva-d085/character.json` | `233db43191db072d889fb0de368446f37d38a55d03d256a92aea364b6dba4aa4` |
| `art/bible/characters/shishupala-d085/character.json` | `6b0b92052477868a19ce4bf25ea52b8a3d2eb2a6e9bed8f3a5bdd35ffbd26ce2` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |
| `art/bible/characters/yudhishthira-d085/character.json` | `e8040ca76961e4db5d5211b2120af5b619653cf92dc7ee9ac8a6c839b59535ce` |

## Candidate: stanza 2, landscape v004

- **Candidate:** `artifacts/d085/s002/landscape/candidate-v004.png`
- **Verified SHA-256:** `3ba86174d70efe1e6a60a80d0da08712d460257ff7e6b452260c63805103c746`
- **Finished inspecting (UTC, from `date -u`):** `2026-12-06T07:40:31Z`
- **Plan/reference binding:** final plan bytes above, `d085-s002`; mapped reference `intake/D085/002.jpg`, caption #2. Plan entries are at `art/plans/d085.json:162-177`; map stanza 2 at `content/sources/d085/reference-map.json:23-32`.
- **Anatomy:** Narada, Krishna, Uddhava and the waiting retinue are separate. Krishna has one face, two attached arms and legs; no visible extra, missing or fused limbs. The adjacent Yadava faces that were flagged in the earlier review are now distinguishable in this candidate; I do not see an obvious clone pair. No malformed body proportions.
- **Faces:** The three council faces are distinct and readable; retinue faces vary. Krishna's forehead is bare. No visible malformed faces.
- **Hands/feet:** Counted five digits on each resolvable open hand of Narada and Uddhava and on Krishna's visible relaxed hands; the small waiting figures' digits are too small to resolve at native size and show no visible error. Krishna's two visible feet and Narada's visible foot show five toes each; Uddhava's visible foot shows five toes. Other retinue feet are miniature-scale observations, not defects.
- **Clothing and cast:** Narada has simple cream ascetic dress and veena; Uddhava wears cream and maroon; Yadavas wear muted regional garments. No exposed skin beyond ordinary traditional dress or sexualised framing. Krishna's painted ochre ornaments and low headpiece are restrained; no forehead mark or disallowed ornament.
- **Text/signature artifacts:** No text, signature, logo or watermark found, including the ground, plants and corners.
- **Scene and reference fidelity:** The image clearly shows the requested palace counsel, Krishna considering Uddhava's advice, Narada present and a small retinue by the departure arch. **The disclosed reference deviation is present:** mapped photo 002 depicts a crowded prisoner-release scene with bars and halo, not the plan's counsel. Candidate follows the plan rather than copying that mismatch.
- **Character/deity contract and skin:** Krishna reads as mature adult Dwaraka Krishna with matte indigo skin and two arms. A skin-only Narada forearm patch at `(180,450)`, size `22×22`, had median **R−B 153** (median RGB 195,101,41 across 343 skin-range pixels). The human skin reads orange/copper in the full image, not natural warm brown, and exceeds the captain limit of about 145. This is a genuine visible contract defect.
- **Verdict: `needs-fix`** — orange/copper human skin is the defect; the former adjacent Yadava face duplication appears fixed.

## Candidate: stanza 3, landscape v004

- **Candidate:** `artifacts/d085/s003/landscape/candidate-v004.png`
- **Verified SHA-256:** `f85cb6365381b2b01c0a37b9dc8327c59b033b56cebc23a0624d5166dbb4bbee`
- **Finished inspecting (UTC, from `date -u`):** `2026-12-06T07:40:43Z`
- **Plan/reference binding:** final plan bytes above, `d085-s003`; mapped reference `intake/D085/003.jpg`, caption #3. Plan entries are at `art/plans/d085.json:185-201`; map stanza 3 at `content/sources/d085/reference-map.json:34-43`.
- **Anatomy:** Krishna, Yudhishthira, Bhima and Arjuna each have ordinary attached limbs, with no visible extra or fused limbs. Bhima is strong but not malformed. The face repetition noted below is a duplication defect, not an anatomy defect.
- **Faces:** Main four faces are distinct and legible; Krishna's forehead is bare. **Repeated attendant faces remain in two regions:** left background at approximately `(30–205, 235–330)` has two adjacent moustached attendants with the same narrow eyes, nose and moustache beneath different turbans; right background at approximately `(1500–1671, 225–315)` repeats that same moustached face form in two adjacent attendants. These read as cloned faces at full composition scale, and violate the plan and Yadava group contract. The earlier duplication issue is not fixed.
- **Hands/feet:** Counted five digits on Yudhishthira's open mission gesture and each resolvable visible open hand of Krishna and Bhima; Arjuna's joined hands overlap, but no malformed digit is visible. The small background attendants' hands are miniature-scale and not defects. All eight feet of the four main figures are visible; each has five toes. No main extremity is cut off.
- **Clothing and cast:** Yudhishthira wears restrained formal cream/maroon and a modest crown. Arjuna is in simple Brahmin disguise without a weapon. Krishna's ochre headpiece/ornaments are matte and restrained. The background has extra generic attendants; no sexualised framing or exposed skin beyond ordinary dress.
- **Text/signature artifacts:** No text, signature, logo or watermark found, including floor, lower corners and foliage.
- **Scene and reference fidelity:** The Indraprastha commission and departure path match the stanza plan; no wrestling appears. **The disclosed reference deviation is present:** mapped photo 003 depicts two wrestlers in combat, not Yudhishthira's commission. The candidate follows the canonical planned scene.
- **Character/deity contract and skin:** Krishna's adult indigo form is consistent, with bare forehead and two arms. A skin-only Yudhishthira cheek patch at `(1380,300)`, size `20×20`, had median **R−B 151** (median RGB 201,107,49 across 400 skin-range pixels). Human skin reads orange/copper, not visibly natural warm brown, and exceeds the captain limit of about 145. This is a genuine visible contract defect in addition to the duplicated attendants.
- **Verdict: `needs-fix`** — repeated attendant faces and orange/copper human skin are visible defects.

## Candidate: stanza 4, landscape v004

- **Candidate:** `artifacts/d085/s004/landscape/candidate-v004.png`
- **Verified SHA-256:** `4ae7b433dd3d2d5f5cd72c5f4fbd6d71e595506e612db79332eea6da52b656c7`
- **Finished inspecting (UTC, from `date -u`):** `2026-12-06T07:41:12Z`
- **Plan/reference binding:** final plan bytes above, `d085-s004`; mapped reference `intake/D085/004.jpg`, caption #4. Plan entries are at `art/plans/d085.json:210-225`; map stanza 4 at `content/sources/d085/reference-map.json:45-54`.
- **Anatomy:** Exactly the four planned figures are present. Krishna, Arjuna, Bhima and Jarasandha each have one face, two attached arms and legs. Wrestlers' arms remain distinct; no extra or fused limbs or duplicated people. The previously clipped Jarasandha rear heel/ankle is fixed: his rightmost foot and ankle are wholly inside the frame, ending about 16 pixels before the right edge.
- **Faces:** All four faces are distinct and intact. Krishna's forehead is bare; no unauthorized facial fleck or mark. Jarasandha has a forceful but human face and restrained moustache.
- **Hands/feet:** Counted five digits on each of the two visible open wrestling hands of Bhima and Jarasandha, and on Krishna's open gesture; no visible hand fusion. All eight feet are fully in frame and each shows five toes, including Jarasandha's rear foot near the right border.
- **Clothing and cast:** Krishna and Arjuna are dressed as visitors; Arjuna carries no weapon. Bhima wears simple wrestling clothes; Jarasandha wears maroon/ochre royal cloth and a conspicuous painted ochre tiered crown. No bare skin beyond ordinary male upper-body traditional dress; no sexualised framing. The crown has no metallic reflection; I record it as a continuity observation, not a separate defect.
- **Text/signature artifacts:** No text, signature, logo or watermark found on the courtyard ground, flowers, architecture or corners.
- **Scene and reference fidelity:** The courtyard face-off and Krishna's request for a contest match the planned stanza. **The disclosed reference deviation is present:** photo 004 supports the three disguised visitors approaching Jarasandha but not the duel arrangement; the candidate uses the plan's respectful face-off. No weapons or battle scene are introduced.
- **Character/deity contract and skin:** Krishna is mature, matte indigo-blue, two-armed and bare-foreheaded. Jarasandha is distinct from Bhima and has ordinary proportions. A skin-only Jarasandha torso patch at `(1390,470)`, size `20×20`, had median **R−B 142** (median RGB 191,103,49 across 390 skin-range pixels). Despite the number being near the captain's upper allowance, the human skin visibly reads copper/orange in this image rather than warm brown; this fails the explicit visual condition. No unauthorized forehead mark.
- **Verdict: `needs-fix`** — warm-brown contract is not met because human skin reads copper/orange. The prior rear heel/ankle clipping is fixed.

## Recommendation and approval state

All three exact versions need revision before a passing independent review: S002 for orange/copper human skin; S003 for duplicated attendant faces and orange/copper skin; S004 for orange/copper skin. Reinspect any revised candidate against the then-current exact plan bytes and candidate checksum. This review does not approve artwork and changes no approval manifest.

Captain-call inventory attestation: **empty**. The pending captain art approval remains the standing state; this review raises no captain decision or call.
