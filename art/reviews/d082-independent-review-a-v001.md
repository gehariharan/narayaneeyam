# D082 landscape candidate review

## Scope and review basis

I independently inspected the four selected landscape candidates against the frozen final D082 plan, its bound series amendment and relevant character contracts, the canonical chapter content, and the mapped numbered reference photos. The exact frozen plan SHA-256 is `6c48d53d6cf55e6273557c4687db1ed531a2a634f075e2033d714414f3ba72ef`; its stanza entries are at lines 94–145 (S001), 146–195 (S002), 196–247 (S003), and 248–306 (S004). The plan discloses the S004 photo mismatch at line 36 and again in that stanza’s reference guidance at line 263. The source map binds photos 001–004 directly to stanzas 1–4 at `content/sources/d082/reference-map.json:12–54`; canonical stanza text and commentary-source references are in `content/daskams/d082.json:16–66`.

The expected candidate list was checked exactly as supplied with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d082-review-a/expected.sha256'
```

All four lines returned `OK`. I opened each full candidate at native resolution, inspected enlarged detail crops for faces, hands, and feet, and opened the mapped photos. Detail crops were written only beneath this worktree’s `.review-scratch/`; inputs were never edited. I checked skin patches by decoding each selected source-image rectangle to 8-bit RGB and taking the median of per-pixel R−B values. Coordinates below are `(x,y,width,height)` in the original candidate pixels. Times are independent `date -u` readings taken after each image’s full and focused inspection.

## Contract and source hashes

Every listed frozen contract checksum matched the expected SHA-256. Actual hashes:

| Frozen contract file | SHA-256 |
| --- | --- |
| `art/plans/d082.json` | `6c48d53d6cf55e6273557c4687db1ed531a2a634f075e2033d714414f3ba72ef` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama/character-v002.json` | `9ff529ae4fd200b03436145c117d20b7ee748feb6b9f76f4332a6830b14ebc3e` |
| `art/bible/characters/d078-krishna-dwaraka/character-v001.json` | `db39de1c2d18c57dde3965dde271158764ede272c112499ccdd5a3f10466a5a5` |
| `art/bible/characters/d082-aniruddha/character-v001.json` | `ef2ccf152b749b0ac37be7314c76f779d0ebfe69fc03b930df434a8500750505` |
| `art/bible/characters/d082-bana/character-v001.json` | `f35cf932fde01cc37928278431a0f7070067340e4fc4cf170446ed2b0c0e05a4` |
| `art/bible/characters/d082-chitralekha/character-v001.json` | `cf8aec52cdfafefef29909c2cbb6ba9692c754eb3f8aabf6c62b2530fd5d5606` |
| `art/bible/characters/d082-jvaras/character-v001.json` | `92d788d53f3f4625c04d78f371b426dc9913b8b2c99d779d3027be00b9dae492` |
| `art/bible/characters/d082-kumbhanda/character-v001.json` | `bf2b0672483515a0012aa6c540e295a5cba9a22a7cfb05a2d769c8e5436a9cdc` |
| `art/bible/characters/d082-nrga/character-v001.json` | `f6a78f92e3a4dd258738896f900011752015efcd07cde253040f64b6db80e3f2` |
| `art/bible/characters/d082-pradyumna/character-v001.json` | `812b1d162263c5230fa936f4589aea60fb3872d729aa5f66a4ab15fc0c97e2bb` |
| `art/bible/characters/d082-satyaki/character-v001.json` | `c7b3ec169afa74b635ff325232886644bd29b8042eaf60f8c04ff92002a61c2f` |
| `art/bible/characters/d082-skanda/character-v001.json` | `91e13d4e885197a00bcd855a10df6a42e38a6bad7d890a620e065ea371a5dfb8` |
| `art/bible/characters/d082-usha/character-v001.json` | `5ac2c0dd8dba6d1b1d6c07d74c08761186e97fc7a6000c43911f43a83ba134fe` |
| `art/bible/characters/rukmi/character-v001.json` | `5a7167f0cc0525d493bb90a443566fc695aa9762d3232442ce87f62414e0c65e` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

The reference-map SHA-256 is `ca55420428aea845868c110294a711e0213dcd79ee684fc348ab30d47ca338c2`. The requested `/18/narayaneeyam/content/sources/d082/photo-captions.txt` does not exist, so it has no hash to report; the source directory contains `intake-copy.json`, `provenance.json`, `reference-map.json`, and `source.json`. No numbered reference JPGs were found in the optional OneDrive D082 directory. Local reference-photo hashes match the map:

| Stanza | Reference photo | SHA-256 |
| --- | --- | --- |
| 1 | `intake/D082/001.jpg` | `533c7988b3a082a55264636a05a5591dbaad67c5457238725ab8a38d0a802ab7` |
| 2 | `intake/D082/002.jpg` | `e28ee4163d79cd7f64f0e46add0df274e41fdd4a5c3fb40fc90a9345982ed5f6` |
| 3 | `intake/D082/003.jpg` | `0b7fde916054cd9fc95bc16128ff20018a99c315a77df73cd276e2c49834262c` |
| 4 | `intake/D082/004.jpg` | `ef025af654662106ed0b34e364fbeed1f649e4e5b0116e81b1ff0f6a346c229c` |

## Per-candidate findings

### Stanza 1 — candidate-v005

- **Identity:** `artifacts/d082/s001/landscape/candidate-v005.png`; SHA-256 `f8fa152af81b9802eab4e10046be76970aed47d148286a17b7c88305df6a6a1b`; inspected `2026-12-06T01:33:51Z`.
- **Anatomy:** Balarama and Rukmi have distinct faces and attached, ordinary two-arm bodies; no duplicate guests or fused people. The enlarged right foot of standing Balarama has four visible toe contours in the region about `(485,800)–(620,890)`; the other visible Balarama foot has five. This is a visible digit error on the prominent foreground figure.
- **Faces:** Faces are distinct and readable. Balarama has a white vertical forehead stroke at about `(505,75)–(530,125)`. The plan and Balarama contract do not disclose this mark; it is a clear, uncontracted facial mark.
- **Hands/feet:** Balarama’s extended open hand shows five digits; Rukmi’s raised hand shows five. Balarama’s left foot shows five toes and his right foot four, as noted above. Small background guests’ toes are below useful resolution and are not defects.
- **Clothing and cast:** Modest wedding and court clothing; Balarama’s bare upper torso is ordinary traditional dress. The seated wedding pair and distinct Yādava guests fit the scene.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found, including ground and corners.
- **Scene/reference fidelity:** Photo 001 shows the dice-game quarrel, but depicts a more violent raised-mace moment. The candidate follows the final plan’s restrained scene: dice board, fallen Rukmi, empty-handed standing Balarama, and no graphic outcome or weapon. This deviation from photo framing is deliberate and plan-consistent.
- **Character contract and skin:** The Balarama skin-only patch `(460,270,36,36)` has median RGB `(194,98,35)` and median R−B `159`. It reads orange/copper, and exceeds the captain’s approximately 140–145 maximum as well as the plan’s warm-brown appearance requirement. The forehead stroke and four-toed foot are additional defects.
- **Verdict: `needs-fix`.** The specific visible defects are the orange/copper Balarama skin, the undisclosed white forehead stroke, and the four-toed right foot. The candidate is not approved.

### Stanza 2 — candidate-v005

- **Identity:** `artifacts/d082/s002/landscape/candidate-v005.png`; SHA-256 `f66903c2c2331d770f44f1830e1091d9bc6f8ae863eaa65ae308194bb7748a87`; inspected `2026-12-06T01:35:54Z`.
- **Anatomy:** Uṣā’s visible arms are connected; the dream image is contained in a carved panel and is not a second physical person. No duplicate body, extra limb, or malformed face is visible.
- **Faces:** Uṣā and the dream portrait are legible. Uṣā has a round ochre forehead bindi at about `(1390,525)–(1425,565)`. Her character contract and stanza plan do not disclose a forehead mark; this is a visible uncontracted facial mark.
- **Hands/feet:** Uṣā’s hand against her cheek is partly occluded by the face; the hand resting on the bed shows four separated fingers, with the thumb hidden by its angle. No malformed digit is visible. The dream figure’s digits are too small to resolve at native size. Uṣā’s feet are not shown.
- **Clothing and cast:** Uṣā’s covered clothing is modest; restrained painted ochre ornaments do not read as metallic. Only the one Uṣā and a single dream image of Aniruddha appear.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found.
- **Scene/reference fidelity:** Photo 002 shows a dream image above a sleeping Uṣā with bright rays. The candidate keeps the dream image in the planned wall panel and omits the reference’s rays and graphic effects, consistent with the plan and character contract.
- **Character contract and skin:** Uṣā’s skin-only upper-arm patch `(1060,650,36,36)` has median RGB `(171,95,26)` and median R−B `128`. Although the number is below the amended ceiling, the skin reads copper/orange in the full image and detail crop rather than natural warm brown, so it fails the stated appearance condition. The bindi is a second defect.
- **Verdict: `needs-fix`.** The visible orange/copper skin and undisclosed forehead bindi are defects. The candidate is not approved.

### Stanza 3 — candidate-v004

- **Identity:** `artifacts/d082/s003/landscape/candidate-v004.png`; SHA-256 `80d1536f368b579f20e38ce09875d8810f1a41a2c456136a2dfc2833d81598f9`; inspected `2026-12-06T01:35:57Z`.
- **Anatomy:** The scene has the three contracted physical people: Citrālekha, Uṣā, and sleeping Aniruddha. The portrait sketch is an image on the scroll, not a duplicate person. Citrālekha has two attached arms, one pointing to the portrait and one reaching to the sling; Uṣā’s visible arm rests at the table. No fused bodies, malformed faces, or disconnected limbs are visible.
- **Faces:** The visible faces are distinct and readable. Uṣā has a large ochre teardrop/vertical forehead mark at about `(660,265)–(700,310)`, not disclosed by the plan or her character contract; it is a visible uncontracted facial mark.
- **Hands/feet:** Citrālekha’s pointing hand has one extended index finger with the other digits curled; her hand on the sling and Uṣā’s table hand show four separated fingers each, with thumbs obscured by their angles. No malformed or extra digit is visible. Aniruddha’s hand near his chest is partly obscured; covered feet are not visible. No open foot is shown.
- **Clothing and cast:** Modest cream and muted garments with painted ochre ornaments. The single unified night scene conveys portrait identification and the carrying of sleeping Aniruddha in a covered sling; no exposed skin beyond ordinary dress.
- **Text/signature artifacts:** The scroll contains a simple non-text portrait sketch only. No lettering, signature, logo, or watermark found.
- **Scene/reference fidelity:** Photo 003 is a split collage of the portrait episode and Aniruddha in bed. The candidate recomposes the linked events into one scene as required, without duplicating either person.
- **Character contract and skin:** Citrālekha’s skin-only upper-arm patch `(220,400,28,28)` has median RGB `(172,88,34)` and median R−B `137`; in the image it reads as warm brown, within the amended allowance. The undisclosed Uṣā forehead mark remains a defect.
- **Verdict: `needs-fix`.** The uncontracted forehead mark is a visible defect. The candidate is not approved.

### Stanza 4 — candidate-v005

- **Identity:** `artifacts/d082/s004/landscape/candidate-v005.png`; SHA-256 `4eb95d72c1d95fa2d6de6147fc586554d623ccb42bd43cfab338f1f73981c44d`; inspected `2026-12-06T01:36:42Z`.
- **Anatomy:** Krishna has one face, two attached arms, and two attached legs; Bāṇa has one face and two attached arms on the wall. The two Yādava standard-bearers are distinct. Uṣā and bound Aniruddha are separate figures at the gate. No fusion or malformed face is visible.
- **Faces:** Krishna, Bāṇa, the Yādavas, Uṣā, and Aniruddha have readable distinct faces. No undisclosed forehead mark is visible.
- **Hands/feet:** Krishna’s open hand shows five digits. His two visible feet each show five toe contours in the enlargement. Yādava hands hold the standards; small fingers and the gate couple’s toes are too small to resolve at native size and show no visible error.
- **Clothing and cast:** Clothing is modest traditional dress; bare male upper torsos are ordinary dress. The rope binding is visible around Aniruddha, with Uṣā beside him. Two distinct standard-bearers and Bāṇa on the wall are present. No sexualised framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found, including the flags and ground.
- **Scene/reference fidelity:** The mapped photo 004 visibly shows an embracing couple rather than a bound captive or siege, exactly the disclosed mapping deviation in the frozen plan. The candidate follows the canonical stanza and plan by showing bound Aniruddha with Uṣā, Krishna and two Yādava standard-bearers approaching Śoṇitapura, and Bāṇa on its wall.
- **Character/deity contract and skin:** A Yādava skin-only torso patch `(350,455,28,28)` has median RGB `(179,98,42)` and median R−B `137`; it reads warm brown and passes the amended human-skin condition. Krishna’s skin-only torso patch `(625,430,28,28)` has median RGB `(70,103,169)` and median B−R `99`, but the skin visibly reads medium cobalt/bright blue rather than the required deep matte indigo-blue. The numeric blue-minus-red minimum is met; the required color appearance is not.
- **Verdict: `needs-fix`.** Krishna’s visibly too-bright cobalt-blue skin conflicts with the adult Dvārakā Krishna contract (`character-v001.json:1`) and the S004 plan (`d082.json:248–306`). The candidate is not approved.

## Recommendation and approval state

All four exact-checksum reviews are `needs-fix`; none is uncertain or passed. Preserve these candidate files, make any revisions as new candidate versions, and obtain fresh exact-checksum reviews before any approval decision. I did not modify the approval manifest or confer art approval. Captain art approval remains the standing pending state and this review raises no new captain decision; my captain-call inventory is empty.

## Commands and evidence

Commands used included the exact supplied `sha256sum -c` list, `sha256sum` for frozen contracts and mapped references, `identify -format '%f %wx%h'` for candidate/reference dimensions, `find` for the requested source/OneDrive files, and `magick ... -crop ...` with outputs confined to `.review-scratch/`. The four candidates are native landscape PNGs measuring 1671×941, 1672×941, 1670×941, and 1672×941 respectively. I visually opened every full candidate and its relevant scratch detail crops individually; hashes, file paths, measurements, times, and per-image observations above bind this report to the exact inputs reviewed.
