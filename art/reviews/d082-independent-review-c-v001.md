# Independent visual review — Narayaneeyam dasakam 82

## Scope and method

I independently reviewed the three selected landscape candidates against the byte-frozen final plan, series rules, relevant character contracts, chapter text, and the numbered reference photos. This is checksum-bound visual review evidence only; it does not approve any artwork. All candidates remain unapproved.

I first ran:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d082-review-c/expected.sha256'
```

All three entries returned `OK`. I also ran `sha256sum` on every frozen contract file listed below; every actual hash matched the expected hash in the task brief. `reference-map.json` and the three mapped JPG hashes matched the values in the map. `identify -format '%f %wx%h\n'` reported 1672x941 for all three candidates. I inspected each full image at native resolution, then created and inspected focused crops of faces, bodies, hands, feet, the crowded groups, the chameleon, and ground/background details. All crops and raw color samples were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/13/narayaneeyam/.review-scratch/d082-review-c/`; inputs were not modified.

The D082 photo-caption file requested for a hash was absent at `content/sources/d082/photo-captions.txt` (and no caption text file was present in `intake/D082/`); therefore no hash exists to report for that path. The chapter content and map still identify numbered photos 008–010 directly. No matching numbered JPGs were present in the specified OneDrive intake path. The review uses the local mapped JPGs and records this source-file gap rather than inventing a hash.

## Contract and source hashes

All frozen contract hashes below are the actual SHA-256 values returned by `sha256sum`; they matched the brief's expected values. Content of the plan, series bible, series amendment, and selected-character contracts was read for this review. The remaining frozen contract files were checksum-verified as part of the supplied contract bundle.
Paths in the contract table are relative to `/home/gehariharan/firstmate-narayaneeyam-mate/data/d082-production/review-contract-c/`.

| Frozen file | SHA-256 |
|---|---|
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

Additional source hashes:

- `content/sources/d082/reference-map.json`: `ca55420428aea845868c110294a711e0213dcd79ee684fc348ab30d47ca338c2`
- `content/sources/d082/photo-captions.txt`: unavailable; file not found at the specified path.
- `intake/D082/008.jpg`: `a4c848474b8ab9db3031695159f01dc6b79a5563792a38bc25eac2c674de4889`
- `intake/D082/009.jpg`: `5e4388cb621886c1adfdceb11409d642bcf09cb6671b13ca8441aa041685e625`
- `intake/D082/010.jpg`: `d7297354dca624d3e18e6051d4145702f04a58136698ff3e6832ef12ca39d6ea`

## Candidate findings

### Stanza 8 — landscape candidate v004

- **Candidate:** `artifacts/d082/s008/landscape/candidate-v004.png`
- **Verified SHA-256:** `823d0aea3e3294c4cacc695e537a9ac2ef96a57355f5b775ef78a17a4c8c995d`
- **Inspection finished:** `2026-12-06T01:31:16Z`
- **Plan/source:** final plan `d082-s008`, especially `art/plans/d082.json:463-517`; source-map stanza 8 is `content/sources/d082/reference-map.json:103-114`; chapter stanza is `content/daskams/d082.json:135-149`.
- **Anatomy:** Krishna and Shiva each have one face, two attached arms, and two legs; Bāṇa has exactly two attached arms with no stump or detached limb. No fused or duplicate people, malformed body, or cut-off key extremity. Main figures’ visible hands show five digits on each hand; visible feet show five toes each. The smaller waiting figures’ extremities are legible enough to show no error.
- **Faces:** Faces are distinct and coherent. Shiva’s three horizontal forehead ash marks are disclosed by his character contract. No undisclosed mark or malformed face is visible.
- **Hands/feet:** Krishna’s two hands and Shiva’s two hands are connected and correctly formed; Bāṇa’s joined hands remain distinct. Digits and toes are countable in the inspected crops and show no extra, fused, or missing digit.
- **Clothing and cast:** Krishna returns with Aniruddha and Uṣā, and Shiva stands in the appeal scene. Traditional modest drapes are intact. Bare male torsos are ordinary traditional dress. Painted ochre ornaments are matte, with no reflective metal or sexualized framing.
- **Text/signature artifacts:** No readable text, caption, signature, logo, watermark, or stray mark in the corners, foliage, or ground.
- **Scene and reference fidelity:** The plan-required spared form is present: Bāṇa has two arms, Shiva appeals, and Aniruddha and Uṣā accompany the return. Reference photo 008 shows the earlier multi-armed battle; that plan-disclosed story-phase deviation is present and correctly follows the stanza’s final spared form rather than copying the photo’s battle pose.
- **Character/deity contract and color:** Bāṇa and the other human figures read as warm brown. Skin-only 18×18-pixel patch at candidate `(x=145,y=315)` measured median R−B `138`; a separate Bāṇa skin patch `(x=1320,y=365; 16×16)` measured `137`. Both read warm brown in the full image. Krishna’s skin-only patch `(x=570,y=310; 16×16)` measured B−R `125`, above the plan’s `40` minimum; his skin reads matte blue. Shiva reads muted blue-grey and has the contracted single face and two arms. Skin numbers and appearance comply with the bound series amendment and plan.
- **Verdict: pass.**

### Stanza 9 — landscape candidate v004

- **Candidate:** `artifacts/d082/s009/landscape/candidate-v004.png`
- **Verified SHA-256:** `88010dc9254e39a9a5df7c46ac8e66fb1440a06e7bbade3cea4088388ad1b961`
- **Inspection finished:** `2026-12-06T01:32:35Z`
- **Plan/source:** final plan `d082-s009`, especially `art/plans/d082.json:520-569`; source-map stanza 9 is `content/sources/d082/reference-map.json:116-127`; chapter stanza is `content/daskams/d082.json:152-166`.
- **Anatomy:** Krishna and Shiva each have one face, two connected arms, and two legs. Their hands show five digits each and their visible feet show five toes each. The four supporting devotees are distinct; their joined hands and visible feet show no anatomy error. No duplicated bodies, fused limbs, malformed faces, or clipped key extremity.
- **Faces:** Main faces are distinct and natural at the candidate’s scale. Shiva’s three horizontal ash marks are allowed by his character contract. No undisclosed mark is visible on Krishna or the human figures.
- **Hands/feet:** Open and lowered hands of both central figures were inspected in enlarged crops; digits are cleanly separated and attached. Visible toes are distinct and correctly placed.
- **Clothing and cast:** Adult Dvārakā Krishna and ascetic Shiva wear modest traditional clothing. The supporting figures are ordinary devotees, not extra divine figures; bare male torsos are ordinary traditional dress. Ochre ornaments are painted matte.
- **Text/signature artifacts:** No text, title, logo, watermark, signature, or stray ground/corner artifact is visible.
- **Scene and reference fidelity:** The plan’s five visual reminders are present: storm cloud with elephant, wave, staff, fire bowl, and calf. The calm Krishna–Shiva face-off follows the plan. Reference photo 009 is a titled Krishna–Shiva battle cover with watermark and cinematic effects; the plan-disclosed departure is present: the candidate omits the lettering, watermark, and effects and uses the matte mural scene.
- **Character/deity contract and color:** A skin-only patch on a human devotee `(x=100,y=430; 16×16)` measured median R−B `140`; it still reads as warm brown in the full image and is at the series amendment’s approximate acceptance ceiling. Krishna’s skin-only patch `(x=570,y=350; 16×16)` measured B−R `105`, and reads deep matte indigo-blue. Shiva reads muted blue-grey. Each deity has the plan-required one face and two arms.
- **Verdict: pass.**

### Stanza 10 — landscape candidate v004

- **Candidate:** `artifacts/d082/s010/landscape/candidate-v004.png`
- **Verified SHA-256:** `ed3cac0f99d899e91ff483d1fa5611e9c1354320794e0868aabe81b77054d9f5`
- **Inspection finished:** `2026-12-06T01:33:33Z`
- **Plan/source:** final plan `d082-s010`, especially `art/plans/d082.json:571-619`; source-map stanza 10 is `content/sources/d082/reference-map.json:129-140`; chapter stanza is `content/daskams/d082.json:169-183`.
- **Anatomy:** Krishna has one face, two attached arms and two legs; Nṛga is a separate two-armed, two-legged human, not fused with the single chameleon. The chameleon has a connected body and four attached legs; its tiny toes are not resolvable at native size, which is an observation, not a defect. Audience bodies are distinct with no visible fusion or duplication. Krishna’s extended and lowered hands each show five digits; his feet show five toes each. Nṛga’s joined hands and both feet show no visible digit error.
- **Faces:** The main faces are distinct and legible. A visible orange vertical forehead stroke on adult Krishna is not disclosed by the plan or Dvārakā character contract. Three audience Brahmins also have visible white U-shaped forehead marks not disclosed by this plan or a character contract. These are genuine mark defects under the stated forehead-mark rule, not anatomy ambiguity.
- **Hands/feet:** Enlarged views show connected hands and feet on Krishna and Nṛga. Audience hands are mostly joined or partly covered; no visible digit error. The chameleon’s feet are too small for reliable toe counting at its native pixel size and nothing visibly wrong at that scale.
- **Clothing and cast:** One separate chameleon and one elderly human Nṛga are shown with Krishna and his listening people, as required. Traditional clothing is modest; exposed male torsos are ordinary dress. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or stray artifact is visible on the ground, foliage, or frame edges.
- **Scene and reference fidelity:** The release, one chameleon, and teaching audience are combined into the single full landscape scene required by the plan. Reference photo 010 uses two panels; that plan-disclosed composition departure is present. The candidate keeps the human Nṛga separate from the reptile and includes the garden/shrine setting.
- **Character/deity contract and color:** Nṛga’s skin-only patch `(x=420,y=390; 18×18)` measured median R−B `128` and reads warm brown. Krishna’s skin-only patch `(x=790,y=300; 16×16)` measured B−R `120`, above the plan’s minimum, and reads deep matte indigo-blue. His small orange forehead stroke violates the mark rule; it is in the forehead rectangle `x=870–900, y=115–150`. The three undisclosed white forehead marks on the seated Brahmins are in these candidate pixel regions: `x=1358–1382, y=408–430`; `x=1468–1492, y=420–443`; and `x=1594–1618, y=382–404`. The plan’s adult Krishna and general human-skin colors otherwise comply.
- **Verdict: needs-fix.** Remove the undisclosed Krishna forehead stroke and the three undisclosed Brahmin forehead marks in a new candidate; this review does not authorize editing or approval.

## Recommendation and captain-call inventory

Retain the stanza 8 and 9 candidates as independent review passes for their exact checksums. Request a new version of stanza 10 with the four visible forehead marks removed, then review that version against its own checksum. No candidate is approved by this report.

The report surfaces no unresolved choice requiring a captain decision. The standing pending art approval remains the existing approval state and is not a new call raised by this review. Captain-call inventory for this review is empty.
