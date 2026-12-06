# Independent visual review — Dasakam 85

Review scope: landscape candidates stanza 9 v003, stanza 10 v002, stanza 11 v004. I inspected each complete 1672 × 941 image at native resolution and enlarged local crops of faces, hands, feet, bodies and crowded areas. The crops are scratch files under the worktree's `.review-scratch/`; no candidate, reference, plan, bible or approval file was changed. This is an independent visual review, not artwork approval. All three images remain unapproved.

## Integrity and source binding

The required command `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d085-review-c/expected.sha256'` returned `OK` for all three selected candidates before inspection. Each verdict below is bound to that exact candidate checksum and to the final frozen plan bytes (SHA-256 `e4af994b37ca554d89a8bbc50efbe8528189a4409a593a3c10cc714854d1083a`). The checksummed frozen contracts I read all matched their expected hashes:

| Contract file | SHA-256 |
|---|---|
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

Source hashes: `content/sources/d085/reference-map.json` is `09047a655fb09286ad12f9dba5ce89400bd19c06edda3168a26d245de0aa8423`. The requested path `content/sources/d085/photo-captions.txt` is absent in this checkout. The mapped caption file actually present and read, `intake/D085/photo-captions.txt`, hashes to `2b69d0d6bf8be015b013d9d6dcca520aed474310aede3fddb8dfe09238cf77c1`.

Relevant contract line anchors: the series palette and avoid rules are in `art/bible/series.json` lines 22, 38–48 and 51–64; mature Dwaraka Krishna skin, forehead, crown and anatomy rules are in `art/bible/characters/d080-krishna-dwaraka/character-v001.json` lines 7–16; Shishupala skin/anatomy/face rules are in `shishupala-d085/character.json` lines 7–8; Duryodhana continuity and artifact rules are in `d080-duryodhana/character-v001.json` lines 6–8; Bhima rules are in `bhima-d085/character.json` lines 7–8; Draupadi rules are in `draupadi-d085/character.json` lines 7–8.

The reference map binds stanzas 9, 10 and 11 to `intake/D085/009.jpg`, `010.jpg` and `011.jpg` respectively (reference-map lines 100–124); the frozen plan repeats those paths and caption anchors (plan lines 106–120, with scene entries at 330–397). Chapter content stanza entries are at `content/daskams/d085.json` lines 152, 169 and 186. Caption anchors `#9`, `#10`, `#11` are in the intake caption file. Each numbered reference exists in both the worktree intake and the listed OneDrive intake; `sha256sum` showed each pair byte-identical:

- 009: `c2eb21dfd22511a7740d4d8ce5423b927def4695a977bd690f30cea1ee5df9b4`
- 010: `5a4d9ddf71f056715c17feb28fbd1d1a36d34e9b250583459dcccc4084087a83`
- 011: `1a5e47956ff1b2f6931267023bf4480309fa2794a3b4c74804aa11a43b9e4a72`

## Candidate findings

### Stanza 9 — landscape candidate-v003

- **Candidate SHA-256:** `9da9954173bfa416b247fd348d7e43b59f0e86e49a5cc2e93f7a1ac27ac2ac3d`
- **Inspection finished:** `2026-12-06T06:52:00Z`
- **Anatomy:** Krishna is one adult figure with two attached arms, two legs and a single face; Shishupala and the foreground allies also have connected bodies. No extra, missing or fused limbs, malformed face or duplicated person is visible. The peripheral assembly is distinct rather than cloned. Krishna's restraining palm and extended hand each show five digits. Shishupala's two open hands show five digits each. Krishna's two visible feet and Shishupala's two visible feet each show five toes. Smaller seated assembly figures' digits are not resolved at native scale and show no visible error.
- **Faces:** Krishna and Shishupala have readable, intact faces; no unauthorized facial mark is visible on Krishna. No malformed or duplicated faces observed.
- **Hands/feet:** Main hands and feet are attached and legible as above. No digit defect or frame-cut face/key extremity observed.
- **Clothing and cast:** Traditional modest dress; the bare male torsos are ordinary traditional dress. Restrained painted ochre ornament and Krishna's peacock headpiece read as iconographic costume, not metallic or palace-like regalia. No sexualised framing.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark seen, including corners and ground.
- **Scene and reference fidelity:** The plan requires Krishna to restrain his allies and direct the Sudarshana toward Shishupala without blood or graphic injury (plan lines 330–353). The image shows that action, an airborne disc and crown, and no gore or severed parts. The mapped reference 009 depicts the Sudarshana confrontation but has the halo, ornate styling and glow specifically excluded by the plan; this candidate recomposes it in the required matte mural style and includes the restraining allies. No disclosed mismatch remains in the candidate.
- **Character/deity contract:** Mature Krishna has deep matte blue skin and two arms, with no forehead stroke; human characters read warm brown. A skin-only 40×40 px patch at candidate coordinate `(350,390)` measured median RGB `(184,99,48)`, red-minus-blue **136**. It reads warm brown, within the captain's up-to-about-140–145 allowance when visibly brown. Krishna is the mature Dwaraka form, not a multi-armed depiction.
- **Verdict: PASS.**

### Stanza 10 — landscape candidate-v002

- **Candidate SHA-256:** `713b6c2e92d44434752bacbeb8d1f1c2e867adda858eb0c9837f6ad517889ed8`
- **Inspection finished:** `2026-12-06T06:52:29Z`
- **Anatomy:** Duryodhana has one intact face, two attached arms and two legs. His balancing/support hands are connected and each open hand shows five digits. The outstretched foot shows five toes. The other leg and foot are largely occluded by the garment and shallow pool; no visible defect at native scale. No malformed or duplicate person or crowd face observed.
- **Faces:** Duryodhana's face is legible and strained/confused; no malformed or duplicated face.
- **Hands/feet:** Both visible open hands have five digits; the visible extended foot has five toes. Spectators' small digits are too small to resolve at native scale and show no visible error.
- **Clothing and cast:** Duryodhana's muted traditional royal garments are modest; bare male upper torso is ordinary traditional dress. A few seated guests observe at a distance, as permitted. No sexualised framing.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark seen at corners, floor or water.
- **Scene and reference fidelity:** The plan asks for one continuous hall, a clear floor beside a shallow pool, Duryodhana slipping at the boundary, natural connected arms, and no split panel, strong beam, realistic reflection or humiliating exaggeration (plan lines 355–377). Those requirements are met. The mapped reference 010 depicts the same fall but uses a two-panel layout, reflection and bright beams; the candidate omits those elements and keeps a matte single scene. The scene reads clearly as the planned episode.
- **Character/deity contract:** Duryodhana reads warm brown, not orange or copper. A skin-only 40×40 px torso patch at coordinate `(720,430)` measured median RGB `(184,104,53)`, red-minus-blue **131**. This is slightly above the plan's 110–130 target but within the captain's stated 140–145 ceiling and visibly warm brown.
- **Verdict: PASS.**

### Stanza 11 — landscape candidate-v004

- **Candidate SHA-256:** `87c0a0c71d0e7da5428a93f574fe2b4952218cf32616ed1571869f3f4053602b`
- **Inspection finished:** `2026-12-06T06:52:46Z`
- **Anatomy:** Krishna has one face, two attached crossed arms and two legs. Bhima, Draupadi and Duryodhana have distinct connected bodies; no malformed, duplicated or fused people are visible. Bhima's hand on his chest shows five digits. Draupadi's hand by her mouth and hand at her waist each show five digits. Duryodhana's lowered open hand shows five digits. Visible feet of Krishna, Bhima and Duryodhana each show five toes; Draupadi's feet are covered by her sari. Duryodhana's other hand is on his hair and partly occluded; no defect is visible at native scale.
- **Faces:** The four faces are distinct and readable; Bhima and Draupadi are visibly laughing, Duryodhana is embarrassed, and Krishna glances toward them. A clear, thin white vertical forehead streak on Krishna at approximately candidate pixels **x=253–258, y=120–134** is not the permitted small U-shaped namam. The Dwaraka Krishna contract allows a bare forehead or a small traditional U-shaped namam and treats any other stroke as a defect (frozen character contract). A viewer can see this bright mark on the otherwise blue forehead in the full image and enlarged crop.
- **Hands/feet:** The visible open hands and visible toes count as above; no anatomy/digit error is otherwise apparent. Covered or occluded extremities are not defects.
- **Clothing and cast:** All figures are modestly dressed in traditional garments; Bhima's bare upper torso is ordinary traditional dress. The cast matches the four named figures; no duplicate laughing crowd. No sexualised framing.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark seen, including the pool, floor, foliage and image corners.
- **Scene and reference fidelity:** The plan calls for Duryodhana beside the pool, Draupadi and Bhima laughing distinctly, and Krishna's subtle side glance (plan lines 379–397). All are present. The mapped reference 011 only partially shows the episode and does not clearly show Krishna's prompting glance or the distinct laughter; this disclosed reference limitation is present, and the candidate supplies those planned elements. It avoids the reference's bright beams and realistic reflections.
- **Character/deity contract:** Human skin reads orange/copper in this image, not natural warm brown. Skin-only 40×40 px patches measured: Bhima upper arm at `(500,270)`, median RGB `(188,98,37)`, red-minus-blue **151**; Draupadi face at `(800,195)`, median RGB `(200,108,49)`, red-minus-blue **151**; Duryodhana upper arm at `(1240,240)`, median RGB `(161,102,32)`, red-minus-blue **129**. The first two exceed the captain's approximate 140–145 maximum and visibly read orange/copper; both fail the warm-brown requirement. The Krishna forehead streak is an additional contract defect.
- **Verdict: NEEDS-FIX.** Remove Krishna's unauthorized forehead streak and correct human skin to visibly warm brown, particularly Bhima and Draupadi. The verdict applies only to the checksum above.

## Commands and inspection evidence

- Candidate integrity: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d085-review-c/expected.sha256'` — all three lines `OK`.
- Contract and source integrity: `sha256sum` over every frozen contract listed above and the reference/caption files; actual values are recorded above and all frozen contract hashes equal the expected values.
- Mapping/content: `cat` of the frozen plan, `reference-map.json`, `content/daskams/d085.json`, and `intake/D085/photo-captions.txt`; `jq` extraction of plan stanza entries 9–11; `rg -n` to verify the file/line anchors listed above.
- Native sizes and paths: `file` on each candidate and mapped reference. Candidates are 1672 × 941 RGB PNGs; references are JPEGs at 887 × 984, 1600 × 1600 and 978 × 1600.
- Visual inspection: full-resolution views plus enlarged crops created with `magick ... -crop ... -resize ...` into `.review-scratch/` under the worktree. Skin values were measured with ImageMagick median channel statistics on the stated skin-only patches. No source or candidate was modified.

## Recommendation and captain-call inventory

Keep stanza 9 v003 and stanza 10 v002 eligible for further human consideration; return stanza 11 v004 for the stated forehead-mark and skin-color corrections, then obtain a fresh checksum-bound independent review. This report does not approve any artwork. The pending captain art approval is the standing project state, not a decision raised by this review. I attest that this review raises **no captain call**; the inventory for this review is empty.
