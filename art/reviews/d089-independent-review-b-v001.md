# D089 selected landscape candidate review

## Scope and evidence binding

This is an independent visual review of the three selected landscape candidates. Each verdict applies only to the exact candidate SHA-256 shown below and is bound to the byte-exact final plan and frozen contracts listed in this report. All three candidate hashes passed the supplied check file. Every listed frozen contract hash matched the expected value. The review plan itself has SHA-256 `0e2628b2e82018489598b633d54b8d1b291f573c316c628287844581e6f45c35`.

The selected task versions are v003 for stanza 5 and v005 for stanzas 6 and 7. The frozen plan’s landscape fields still name candidate-v001 (plan rows at `art/plans/d089.json:268`, `:329`, and `:389`); this review therefore binds the selected task versions by their verified file paths and hashes below, and binds the scene judgement to the exact frozen plan bytes. It does not imply approval or alter the plan or approval manifest.

Reference mapping was checked through the plan and chapter source, then against the numbered reference photos. The map hash is `91e7dd61426351699ac01724aeac52a83790a2817d05e5e395f2e581e6018fba`. The requested `content/sources/d089/photo-captions.txt` file is absent, so it has no SHA-256 to report. The three mapped local reference photos are present and their hashes match the plan/map values:

- Stanza 5, `intake/D089/nostanza-04.jpg`: `6398f1c340045cac0dcba6c3c3c1685421490394bc619984419cfe486fb53524`.
- Stanza 6, `intake/D089/nostanza-05.jpg`: `2c70b455a010acf722c0f528599343ca5dddc5dfa8f284d2fc2164bc9f8bc5e5`.
- Stanza 7, `intake/D089/nostanza-06.jpg`: `fd16e3dad15b29b85ee01ed1393a53c393cd06f405522d86b2703760d4894a6e`.

The comparison photos above are the numbered JPG references; generated `mural-*.png` files were excluded. The map explicitly says the stanza 6 reference depicts Shiva, Parvati, and a blue asura dancing while the stanza is Krishna persuading Vrikasura to touch his own head and fall (`reference-map.json:231–237`). That disclosed deviation is present in the photo/candidate comparison. The candidate follows the verse and plan; I judged its other areas independently. Stanza 5’s mapped photo shows the chase but not the brahmachari (`reference-map.json:223–229`); the candidate adds Krishna as the plan requires. Stanza 7’s mapped photo is a two-panel Brahma/Shiva test image (`reference-map.json:239–245`); its mapping is not marked as a substantive mismatch.

### Verification and inspection method

- Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d089-review-b/expected.sha256'`; all three candidate lines returned `OK`.
- Ran `sha256sum` on every frozen contract and on `reference-map.json` and `photo-captions.txt`; expected contract hashes matched, the map hash is above, and `photo-captions.txt` returned “No such file or directory.”
- Ran `identify` on the candidates: stanza 5 is 1672×941; stanzas 6 and 7 are 1670×942.
- Viewed each candidate at full resolution, compared it to its mapped JPG, and made enlarged anatomy, face, hand, foot, and skin crops with `magick -crop` into `.review-scratch/` inside the disposable worktree. No input file was edited. Skin measurements used skin-only crops exported as 8-bit PPM and Python standard-library channel and pixelwise R−B medians.
- Reviewed only the selected candidates, mapped references, final plan, chapter stanzas, and listed contracts. No existing review record or producer notes were read.

## Frozen contract hashes

All actual values below matched the expected values supplied with the task.

| Frozen file | SHA-256 |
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
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The bound skin amendment calls for warm-brown appearance and accepts skin-only median R−B up to about 140 if it still reads warm brown; above that needs redraw (`series-amendment-v001.json:8–13`). Captain’s review rule sets the practical ceiling at about 140–145 and treats orange/copper appearance as a failure at any value. For young Krishna, the plan binds `character-v002.json` and the captain rule explicitly allows a small traditional U-shaped namam; this governs the review even though the separately hashed unversioned `character.json` has an older no-mark rule.

## Candidate findings

### Stanza 5 — landscape v003

- **Candidate and inspection:** `artifacts/d089/s005/landscape/candidate-v003.png`; SHA-256 `27470e089af33fdae953d2ef466e7a1a5ec559da5b9ff6a2f514dfdff721bca1`; 1672×941. Inspection finished `2026-12-06T17:22:34Z`.
- **Anatomy:** Shiva and Krishna each have one face, two attached arms and two legs; Vrikasura also has two attached arms and legs. No fused or duplicated body, missing key scene figure, or clipped face/extremity is visible.
- **Faces:** Vrikasura’s expression is distinct from Shiva’s and Krishna’s; the faces remain readable and proportionate at the crop scale. Shiva has one head. Krishna is youthful, not infant-like.
- **Hands and feet:** Shiva’s raised hand and lowered hand each show five digits; Krishna’s gesturing hand shows five. Each figure’s visible bare feet show five toes. **Defect:** Vrikasura’s raised reaching hand at approximately x=770–820, y=255–310 has only three distinct fingertip projections and no discernible thumb or other two digits in the focused native crop. At full size it reads as a three-pronged hand on the prominent outstretched arm. This is a visible digit/anatomy error.
- **Clothing and cast:** Ordinary bare male torsos and traditional dhoti/cloth are not defects. Vrikasura’s ochre and maroon garments, Shiva’s ascetic cloth, and Krishna’s yellow dhoti and red-orange shawl fit the scene. There is no sexualized framing. Krishna has the contracted low band and one upright peacock feather; his small U-shaped forehead mark is allowed. The painted ochre jewelry is restrained.
- **Text/signature artifacts:** No readable text, caption, signature, logo, watermark, or corner/ground artifact found.
- **Scene and reference fidelity:** The candidate shows Shiva fleeing, Vrikasura pursuing, and youthful Krishna waiting at the Vaikuntha threshold as required by the stanza 5 plan (`art/plans/d089.json:291`, scene; `:283`, mapping). The mapped reference shows the chase but omits the brahmachari; the candidate appropriately follows the plan by including Krishna (`reference-map.json:223–229`; chapter commentary `content/daskams/d089.json:84`).
- **Character/deity contract:** Vrikasura skin-only sample at x=450,y=410, 55×55 px: median R=165, G=92, B=40; median per-pixel R−B=124. It reads warm brown, within the captain limit. Krishna cheek sample at x=1430,y=230, 25×25 px: median R=84, G=109, B=166; B−R=82, meeting the deep matte blue rule (`character-v002.json:6–14`). Shiva’s cool grey-blue skin reads consistent with his ascetic depiction. No uncontracted deity anatomy or ornament is present.
- **Verdict: needs-fix.** Redraw the raised Vrikasura hand to show a coherent hand with all digits. This verdict is for the candidate checksum above only.

### Stanza 6 — landscape v005

- **Candidate and inspection:** `artifacts/d089/s006/landscape/candidate-v005.png`; SHA-256 `1d24e2b8f0f7b48c351a596b60c9ef88d72cc25275c3978b3b675d316c44650d`; 1670×942. Inspection finished `2026-12-06T17:12:29Z`.
- **Anatomy:** Vrikasura’s two arms and legs remain connected through the fall. His hand touches his own head; the other hand braces on the ground. Krishna has two attached arms and legs. No body is fused or cut off. The three background asuras are distinct in age, face, and pose, rather than accidental copies; their presence is consistent with the asura contract’s small-group depiction.
- **Faces:** Krishna’s face is youthful and composed. Vrikasura’s wide, distressed expression is stylized but legible; no malformed or duplicated face is visible. Krishna’s forehead mark is a small traditional U shape.
- **Hands and feet:** Krishna’s open gesture shows five digits; Vrikasura’s grounded hand shows five. On Vrikasura’s head-touching hand, four fingers are visible and the thumb is occluded by the hand angle; no extra digit is visible. The exposed Vrikasura foot and both Krishna feet show five toes. The small background figures’ digits are below useful resolving size and show no visible error.
- **Clothing and cast:** Traditional dhotis and shawls cover the lower bodies; the bare male torsos are ordinary traditional dress. Krishna wears the contracted yellow dhoti, red-orange shawl, low band, single feather, and restrained painted ornaments. The background figures read as a small group of asuras; no sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or stray text artifact found.
- **Scene and reference fidelity:** The candidate shows Krishna calmly directing Vrikasura to test the boon on himself, with the asura touching his head and falling. This follows the plan at `art/plans/d089.json:350` and chapter stanza 6 at `content/daskams/d089.json:101`. The plan/reference-map explicitly discloses that the mapped photo instead depicts Shiva, Parvati, and an asura dancing, without Krishna or the fall; that deviation is present in the comparison, and the candidate correctly follows the verse (`reference-map.json:101–118`, especially `:231–237`).
- **Character/deity contract:** Vrikasura torso sample at x=1280,y=475, 55×55 px: median R=194, G=104, B=11; median R−B=183. It visibly reads orange/copper and exceeds the captain limit. This is a clear viewer-visible skin-color defect on the large central figure. Krishna skin-only sample at x=545,y=270, 30×30 px: median R=70, G=105, B=176; B−R=106, satisfying the deep matte blue rule. The low band and single feather fit the youthful Krishna contract. Asura limb count is correct (`asuras/character.json:10–20`; Krishna `character-v002.json:6–14`).
- **Verdict: needs-fix.** Redraw Vrikasura’s skin to read warm brown and bring the measured skin-only R−B within the bound limit. This verdict is for the candidate checksum above only.

### Stanza 7 — landscape v005

- **Candidate and inspection:** `artifacts/d089/s007/landscape/candidate-v005.png`; SHA-256 `046289bdd0024bb5ad4f60bd60fa18d9f9e779a485ff1288be5b89b4b5d64e67`; 1670×942. Inspection finished `2026-12-06T17:15:41Z`.
- **Anatomy:** Bhrigu, Uma, and Shiva are distinct figures with connected limbs and no fused or duplicated bodies. Shiva has one face, two attached arms, and two legs. Brahma shows three distinct faces from the front, exactly the contracted view of four total heads with the fourth behind, and four distinct attached arms holding the four attributes. No main face or key extremity is cut off. Tiny background sages’ digits are too small to resolve and are not defects.
- **Faces:** Bhrigu, Shiva, Uma, and Brahma’s three visible faces are individually readable; no malformed or duplicated face is visible. Brahma’s visible head count is correct under the rear-facing fourth-head rule (`brahma/character.json:22`, `:33–38`).
- **Hands and feet:** Bhrigu’s two raised hands and Shiva’s two open hands each show five digits in the detailed crops. Uma’s hand on Shiva’s shoulder has grouped fingers with no visible extra or malformed digit; the other hand is obscured by her seated pose. Shiva’s two visible feet each show five toes. The remaining main figures’ feet are concealed by their seated robes; no incorrect visible digits.
- **Clothing and cast:** The two shallow narrative zones read clearly. Cream/saffron ascetic clothing on the sages and Bhrigu is modest; Uma’s maroon sari and painted ochre jewelry are within her contract. Brahma’s cream/saffron robe, lotus seat, and restrained attributes fit his contract. Nandi is ordinary scene iconography, not a duplicate person. No sexualized framing.
- **Text/signature artifacts:** The palm-leaf object has only parallel decorative strokes, with no readable writing. No caption, signature, logo, watermark, or stray text found.
- **Scene and reference fidelity:** The candidate shows Bhrigu’s arrival at Brahma’s court and the second Kailasa encounter, where Shiva reaches toward Bhrigu and Uma calms him. It follows the plan’s paired-zone composition (`art/plans/d089.json:414`, scene; `:406`, mapping) and is consistent with the mapped two-panel reference and stanza commentary (`reference-map.json:119–136`, `:239–245`; `content/daskams/d089.json:118`). No substantive reference mismatch is disclosed for this stanza.
- **Character/deity contract:** Bhrigu skin-only sample at x=430,y=670, 50×50 px: median R=174, G=97.5, B=53; median R−B=121, reading warm brown. Brahma sample at x=1040,y=200, 40×40 px: median R=214, G=123, B=91; R−B=123, consistent with rose-ochre. Uma upper-arm skin-only sample at x=1250,y=670, 40×40 px: median R=179.5, G=69, B=21; median R−B=158.5. This skin visibly reads orange/copper and is above the captain limit; it fails Uma’s warm-brown skin contract (`uma-d029/character.json:7–12`; amendment `series-amendment-v001.json:8–13`). Shiva’s muted cool blue-grey skin reads correctly (`shiva/character.json:14`).
- **Verdict: needs-fix.** Redraw Uma’s exposed skin to read warm brown and bring the skin-only R−B within the bound limit. This verdict is for the candidate checksum above only.

## Recommendation and approval state

Recommend new candidates for all three selected scenes: correct Vrikasura’s raised hand in stanza 5, correct Vrikasura’s orange/copper skin in stanza 6, and correct Uma’s orange/copper skin in stanza 7. These are independent findings, not approval decisions. All reviewed artwork remains unapproved; this report does not update `art/approved/` or confer approval.

The captain-call inventory for this review is empty. The pending captain art approval is the standing project state, not a decision raised by this review. No unresolved choice needs to be registered from these findings.
