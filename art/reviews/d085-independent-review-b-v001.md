# D085 landscape candidate review

## Scope and method

I independently reviewed the four selected landscape candidates against the byte-frozen D085 plan, the listed character and series contracts, each stanza's canonical chapter content, and its mapped numbered reference photograph. The candidates and references were treated as read-only. Full images were inspected at native resolution (1670×941 for S005; 1672×941 for S006–S008), followed by enlarged crops for faces, hands, wrestling contact, feet and the relevant assembly actions. Crops were written only under this worktree's `.review-scratch/d085-review-b/` directory. No candidate, master, approval manifest, or existing review record was changed or consulted.

The required `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d085-review-b/expected.sha256` check returned `OK` for all four candidates. Frozen contract hashes were checked against the expected values in the launch brief; every value matched. Human skin measurements below are medians of RGB channel values from manually selected 35×25 or 30×25 skin-only rectangular patches on the original candidate pixels; R−B is reported. Measurement boxes are `(x,y,width,height)` from the top-left of the native image. I also checked the outer corners, foliage, ground and water for stray text or signature artifacts.

Reference mapping: plan `reference_paths` and `caption_anchor` map S005–S008 to numbered photos `005.jpg`–`008.jpg`; each image's caption number agrees with the stanza entry. The plan discloses the noncanonical/partial content in these references and the required recompositions (plan reference audit, `art/plans/d085.json` lines 79–103; stanza entries lines 234–329). The local numbered photos and the corresponding OneDrive copies have identical SHA-256 values for all four references. The expected path `content/sources/d085/photo-captions.txt` does not exist in this checkout. The available caption file is `intake/D085/photo-captions.txt` (SHA-256 below); the plan and chapter content both cite its stanza anchors.

## Context hashes

All frozen contract paths below are under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d085-production/review-contract-b/`.

| Contract file | SHA-256 actually read |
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

Additional source hashes:

- `content/sources/d085/reference-map.json`: `09047a655fb09286ad12f9dba5ce89400bd19c06edda3168a26d245de0aa8423`
- `content/sources/d085/photo-captions.txt`: absent (no hash available)
- `intake/D085/photo-captions.txt` (actual caption source): `2b69d0d6bf8be015b013d9d6dcca520aed474310aede3fddb8dfe09238cf77c1`

Reference photo hashes (local and OneDrive copy matched for each):

- `intake/D085/005.jpg`: `ecf2264f008ef269844add0e97510aab4aee9cb516c7adf6c023717fdf67df96`
- `intake/D085/006.jpg`: `781ca17d1041210c9f7137bbeca34ccc76f56f3790e2fe08c02d8970a769fb6b`
- `intake/D085/007.jpg`: `df4434a5e399a262db39a6719fb5df958a914eb4e01379bfd249cc0f86a1d1bb`
- `intake/D085/008.jpg`: `b9f571445e3c77dda4e7990e8119d6c92d2cffc1a1f669f033ec63cbf2c86181`

## Image findings

### S005 — landscape candidate-v003

- **Verified candidate SHA-256:** `1ca994e7104679d0ef9df062ee6e5ebf586ebe3d1604d06e217b7b05e5f9f4aa`
- **Inspection finished:** `2026-12-06T06:49:59Z` (UTC; recorded immediately after this image's inspection with `date -u`).
- **Anatomy:** Bhima pins Jarasandha in a readable, non-graphic wrestling position. The contacting arms remain attributable; no extra, missing, fused or detached limb is apparent. The wrestling feet are partly covered by garments and contact; tiny/occluded digits are not defects.
- **Faces:** Krishna, Bhima, Jarasandha and the small freed-kings group have distinct, legible faces at native size. No duplicated main figure or malformed face observed.
- **Hands/feet:** Krishna's two twig-holding hands each show five digits; each visible Krishna foot shows five toes. Bhima's exposed lower-left foot shows five toes. Wrestling hands are closed or in contact, with no visible extra digits. Other background hands and feet are too small to count reliably and show no visible defect.
- **Clothing and cast:** Traditional, modest garments. Krishna has one adult blue form with restrained ochre necklace, armlets and bangles; no mark on the forehead. A small representative group of kings is behind the wrestlers. No sexualized framing or exposed skin beyond ordinary dress.
- **Text/signature artifacts:** No readable text, signature, logo or watermark in the image, ground, vegetation or corners.
- **Scene and reference fidelity:** The mapped photo 005 is a two-panel collage combining a wrestling image and released kings, with a graphic defeat. That disclosed mismatch is present in the reference; this candidate correctly uses one landscape scene and avoids gore and paneling. Krishna visibly signals with the split twig while Bhima has the advantage and the freed kings gather behind.
- **Character/deity contract:** Human skin samples: Bhima torso patch `(960,350,35,25)` median RGB `(174,101,51)`, R−B `123`; Jarasandha upper-arm/torso patch `(1240,620,35,25)` median `(166,89,50)`, R−B `116`. Both read warm brown in context. Krishna is matte indigo-blue, with two arms and a bare forehead. No contract violation found.
- **Verdict: PASS.**

### S006 — landscape candidate-v004

- **Verified candidate SHA-256:** `b6c786cfa2ac5bb4fcae733d122c9165a6daa13ba885c8bbc775c022b648d914`
- **Inspection finished:** `2026-12-06T06:50:10Z` (UTC; recorded immediately after this image's inspection with `date -u`).
- **Anatomy:** Krishna kneels beside one seated Brahmin elder. His two attached arms are distinct: one handles the vessel and the other reaches to the elder's foot. Yudhishthira and guests remain separate. No fused or duplicated people observed.
- **Faces:** The elder, Krishna, Yudhishthira and guests have legible, distinct faces. No malformed face observed.
- **Hands/feet:** Krishna's vessel-holding hand has five visible digits; his open washing hand shows five. The elder's exposed foot has five toes. Krishna's one clearly exposed foot shows five toes; his other foot is covered. No digit defect observed. Background hands are small and intact at the visible scale.
- **Clothing and cast:** Modest traditional garments; the elder's bare upper torso is ordinary traditional dress. Krishna wears painted ochre ornaments, without a noncontract forehead mark. Cast matches the single service moment with Yudhishthira presiding.
- **Text/signature artifacts:** None visible in the water, floor, corners or elsewhere.
- **Scene and reference fidelity:** Reference 006 is the disclosed collage of a fire sacrifice and foot service. The disclosed mismatch is present; the candidate recomposes the required single foot-washing action with basin, vessel, continuous downward water and Yudhishthira nearby.
- **Character/deity contract:** A clean exposed human skin patch on the seated elder's torso at `(450,330,35,25)` has median RGB `(208,112,34)`, R−B `174`. This is above the plan's warm-brown target and visibly reads orange/copper in the full image. Krishna's skin is matte indigo-blue and his two-arm form is correct; his ochre ornaments are restrained painted ornaments.
- **Verdict: NEEDS-FIX.** The orange/copper skin is a genuine full-image-visible contract defect; the measured patch is on the seated elder's exposed torso around native pixels x450–484, y330–354.

### S007 — landscape candidate-v004

- **Verified candidate SHA-256:** `240f58adfa0425df0a4a85525727efaef7f062febfe3d7ac1347b749327fb58e`
- **Inspection finished:** `2026-12-06T06:50:19Z` (UTC; recorded immediately after this image's inspection with `date -u`).
- **Anatomy:** The assembly group is distinct and connected. Krishna has one face, two arms, two legs; no extra, missing or fused limb or duplicated person observed.
- **Faces:** Sahadeva's speaking gesture and Yudhishthira's reverent attention toward Krishna are legible. Faces in the assembly are distinct at the main-figure scale; no malformed or duplicated main face observed.
- **Hands/feet:** Krishna's two resting hands each show five fingers and his two visible feet show five toes each. The joined honor gesture shows five fingers on each hand; the open speaking hand shows five. Small peripheral digits are below useful counting scale and appear undistorted.
- **Clothing and cast:** Modest traditional assembly attire. Krishna's ochre ornaments are painted and restrained; his forehead is bare. The gathered sages and guests are individually drawn and look toward the honoring action.
- **Text/signature artifacts:** None visible in the carpet, floor, floral details or corners.
- **Scene and reference fidelity:** Reference 007 repeats the foot-service scene from stanza 6 and shows a separate Krishna gesture, without the canonical honor action. That disclosed mismatch is present. The candidate instead shows a calm assembly, a speaking figure at one side, Yudhishthira in reverent joined hands and Krishna as the recipient of honor.
- **Character/deity contract:** Human skin patches: left-side guest torso `(320,330,35,25)` median RGB `(247,168,80)`, R−B `167`. It is visibly orange/copper and exceeds the contract threshold. Krishna remains matte indigo-blue with ordinary two-arm anatomy.
- **Verdict: NEEDS-FIX.** Orange/copper human skin is a genuine full-image-visible defect. The measured region is native pixels x320–354, y330–354.

### S008 — landscape candidate-v004

- **Verified candidate SHA-256:** `ba39e97466dc0054682e63706ca9a005b7eea28f5384bfbb7fe7729a3dbc44f1`
- **Inspection finished:** `2026-12-06T06:50:23Z` (UTC; recorded immediately after this image's inspection with `date -u`).
- **Anatomy:** Shishupala advances with a sword; two Pandavas form a clear barrier before the stationary Krishna. Arms remain attached, no bodies fuse, and the weapon does not visibly injure anyone. No duplicate Krishna or Pandava observed.
- **Faces:** Shishupala's anger reads forcefully without grotesque distortion. Krishna remains calm. No malformed or duplicated main face observed.
- **Hands/feet:** The two blocking open palms each show five digits. Krishna's two visible hands each show five fingers. Shishupala's sword-gripping hand is closed with a coherent grip. Main figures' visible feet show five toes each; small seated guests' digits are too small to resolve and show no visible error.
- **Clothing and cast:** Traditional, modest royal and assembly clothing. Krishna has matte indigo skin, bare forehead and restrained painted ochre ornament. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo or watermark, including on the patterned floor or corners.
- **Scene and reference fidelity:** The mapped reference 008 shows Shishupala challenging Krishna but omits the Pandavas stopping his armed advance. This disclosed omission is present in that reference; the candidate supplies the required confrontation and barrier while keeping the moment noninjurious.
- **Character/deity contract:** Shishupala upper-arm patch `(350,460,35,25)` median RGB `(197,99,39)`, R−B `158`. It visibly reads orange/copper and exceeds the allowed limit; the overall human palette also reads too orange. Krishna's skin is matte indigo-blue with two attached arms.
- **Verdict: NEEDS-FIX.** Orange/copper human skin is a full-image-visible defect. The measured region is native pixels x350–384, y460–484.

## Recommendation and review state

Revise the human skin palette in S006–S008 toward visibly warm brown within the plan's target range, then commission fresh checksum-bound reviews for those new candidate bytes. S005 passes this independent visual review. No image is approved by this report; all artwork remains unapproved pending the separate approval process.

I inventoried captain calls raised by this review: **none**. The pending captain art approval is the standing project state, not a decision raised by this review. This report supplies the independent review only and does not infer or confer art approval.

## Evidence trail

Commands and checks performed:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d085-review-b/expected.sha256'` — all four candidate lines `OK`.
- Contract SHA-256 values computed from the exact frozen file bytes and compared to the brief's expected values — all 18 matched.
- `sha256sum` on `content/sources/d085/reference-map.json`; `content/sources/d085/photo-captions.txt` was checked and absent. `sha256sum` on the existing intake captions and the four mapped photos; the four OneDrive reference copies were also hash-compared.
- `identify` on candidates — native dimensions recorded above.
- `magick` crops saved under `.review-scratch/d085-review-b/` and visually inspected enlarged: S005 Krishna face/hands and wrestling contact; S006 faces/hands and foot service; S007 assembly faces and honor hands/feet; S008 faces/arms and weapon/blocking positions.
- Skin-only pixel sampling from native image crops; median RGB and R−B values are recorded by candidate above.
- A separate `date -u '+%Y-%m-%dT%H:%M:%SZ'` was run at the end of each candidate inspection; each candidate has its own time above.

Relevant source locations: final frozen plan palette and reference mapping are at `art/plans/d085.json` lines 25–30; mapped reference audit entries for S005–S008 are lines 79–103; selected scene entries begin at lines 234, 258, 282 and 306. The corresponding chapter text/commentary anchors are `content/daskams/d085.json` lines 83–143. The adult Dwaraka Krishna contract's face, skin, forehead and anatomy constraints are in `art/bible/characters/d080-krishna-dwaraka/character-v001.json` lines 7–19; S005 group and wrestler skin/anatomy contracts are in `captured-kings-d085/character.json`, `bhima-d085/character.json` and `d077-jarasandha/character-v001.json`; the seated elder and host contracts are in `brahmins/character.json` and `yudhishthira-d085/character.json`; S007–S008 Pandava and antagonist contracts are in `sahadeva-d085/character.json`, `shishupala-d085/character.json` and `arjuna-d081/character.json`. Series palette direction is `art/bible/series.json` lines 34–48.
