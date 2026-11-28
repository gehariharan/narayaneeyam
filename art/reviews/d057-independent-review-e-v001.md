# D057 independent landscape candidate review

## Scope and method

I independently reviewed the 11 selected landscape candidates listed below against the byte-frozen final D057 plan, its bound series amendment and character contracts, the chapter content, and the mapped numbered intake photo. Each full candidate was viewed at native resolution; I made and inspected detail crops for the main faces, hands, feet, and crowded/overlapping figures in `.review-scratch/` in my worktree. Crops were produced with ImageMagick `magick … -crop … +repage <absolute scratch path>`; source files were not edited. Skin medians below are from 15×15 pixel skin-only patches sampled from the original candidate at the stated upper-left x,y coordinate, using ImageMagick raw RGB output and per-channel medians. Findings bind only to each candidate's SHA-256 below.

Checksum verification command: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d057-review-e/expected.sha256'`. Every candidate and the expected reference-map and frozen-contract entry reported `OK`; no hash failed. Candidate hashes in the inventory are those mechanically verified by that command. Frozen contract hashes were independently recomputed with `sha256sum` and equal the expected values.

The frozen plan's stanza entries are at `art/plans/d057.json:43,94,145,195,246,298,349,400,450,502,553`; the disclosed reference-mapping notes are at `art/plans/d057.json:39`. Source stanza entries are `content/daskams/d057.json:16,33,50,67,84,101,118,135,152,169,186`. Mapped photos are in `content/sources/d057/reference-map.json:12,27,38,49,60,71,82,93,104,115,126` (stanzas 1–11 respectively). The canonical Sanskrit governs the scene.

`intake/D057/photo-captions.txt` was absent at the requested path, so it has no hash to report. The canonical caption source named by the plan and reference map, `content/sources/d057/photo-captions.txt`, exists and hashes to `8e5a105e4c79df6f4b6c7c780a88e23ed70e54ae7ab05563ec394cbcbd0d3737`. The actual `content/sources/d057/reference-map.json` hash is `89b10555f999351e05de0c27095f79fa193fe99079d33109b5aa8fb291ebd776`.

## Contract hashes read

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d057.json` (final frozen plan) | `b51505d5cc24ec8e742ae2e892af7db1f58425ffc6dbe6ace812e97a4fdef831` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d057-pralamba-asura/character.json` | `1a4dd903c3992a843e6ccfd91ecd6a2abd653f9c5a39b312baf4d8189d62b06f` |
| `art/bible/characters/d057-shridama/character.json` | `8c4d72f474416f0f440d4c6b40384ba59430bc77ee535f486d063a7d40093963` |
| `art/bible/characters/d057-vraja-boys/character.json` | `88a827c1f5cd95b8fe2435edf1e5c458d27f30e96b18dbe681c086ee6b40b07d` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

## Image-by-image findings

Review time for each image: **2026-11-28 22:59 UTC**. Verdicts apply only to the listed exact candidate checksum. No review verdict grants artwork approval; all remain unapproved.

### Stanza 1 — landscape v006

- Candidate: `artifacts/d057/s001/landscape/candidate-v006.png`; SHA-256 `39c6d2006c30b84c06643fd926db24e2d1d19d046746b7055fe46f60803f40d9`.
- Anatomy: Krishna, Balarama, the boys, and cows have connected, ordinary anatomy. No fused or duplicate people, malformed faces, or cut-off key figures. The group is close but distinct.
- Faces: Main faces are readable and separate. Krishna reads as the same youthful cowherd; no face defect seen.
- Hands/feet: Krishna's open gesture hand has five visible fingers. The visible main feet show five toes each where resolved; other digits on the smaller figures are too small to count at this image scale and show no visible error.
- Clothing/cast: Modest cowherd wraps, dhotis, and shawls; Balarama is a warm-brown youth in blue-hued cloth. No exposed skin beyond ordinary dress.
- Text/signature artifacts: None visible in the image, including the ground and corners.
- Scene/reference fidelity: The path, forest, boys, and calm herd depict stanza 57-1. Photo 001 broadly aligns with the episode, though its crowded composition is not copied.
- Character/deity contract: Krishna is deep indigo with one low band and feather; forehead is bare. Balarama and boys read warm brown, not orange. Balarama skin patch at (645,335): median RGB (196,123,74), R−B **122**. Krishna's small ochre ornament is restrained and permitted.
- **Verdict: pass.**

### Stanza 2 — landscape v003

- Candidate: `artifacts/d057/s002/landscape/candidate-v003.png`; SHA-256 `d7d5c029bc5d705e19c3222ad8d00717ddb3fa07cb0597f37186db4c57215748`.
- Anatomy: Krishna, Balarama, and the small boy group have connected limbs and natural proportions. No malformed or duplicated figures.
- Faces: Krishna, Balarama, and the boys have distinct readable faces.
- Hands/feet: Krishna's extended open hand shows five fingers. The visible main feet show five toes where resolvable; the smaller trailing boys' digits are too small for a reliable count and have no visible defect.
- Clothing/cast: Traditional modest wraps and dhotis. Balarama is visibly distinct from blue-skinned Krishna.
- Text/signature artifacts: None visible, including the path, water, and corners.
- Scene/reference fidelity: Krishna gestures toward a recognizable mature banyan with Balarama and boys arriving. **The disclosed photo #2 mismatch is present:** mapped photo 002 shows Krishna with a cow and flute, without Balarama or the Bhāṇḍīraka banyan; this candidate follows the plan and canonical stanza instead.
- Character/deity contract: Krishna is deep indigo, with a single low band, feather, and bare forehead. Balarama's sample at (530,320) is median RGB (167,105,58), R−B **109**; the skin reads warm brown. No orange skin or prohibited regalia.
- **Verdict: pass.**

### Stanza 3 — landscape v006

- Candidate: `artifacts/d057/s003/landscape/candidate-v006.png`; SHA-256 `58cc7d80c50b2ce6be5a2daf45a27789ab12ba0398472db402ad310f808fa56a`.
- Anatomy: Krishna, the arriving boy, and supporting boys have connected limbs and ordinary proportions. No second Pralamba, fused bodies, or missing key extremities.
- Faces: Krishna and newcomer are distinct; the newcomer remains an ordinary-looking boy rather than a premature monstrous reveal.
- Hands/feet: Krishna's open hand has five visible fingers. The newcomer's reaching hand is separated and shows five fingers at detail scale. Visible main feet show five toes; other group digits are miniature observations with no visible error.
- Clothing/cast: All figures are modestly dressed in simple village cloth; the newcomer is subtly separated without anachronistic or royal costume.
- Text/signature artifacts: None seen in foliage, ground, sky, or corners.
- Scene/reference fidelity: The meeting at the forest edge follows stanza 57-3. Photo 003 broadly shows Krishna meeting a red-haired boy; the candidate reinterprets that encounter in the planned matte mural style.
- Character/deity contract: Krishna is deep indigo with low feather band and bare forehead. Newcomer skin patch at (1350,420): RGB (180,111,86), R−B **94**; it reads brown. No orange skin.
- **Verdict: pass.**

### Stanza 4 — landscape v004

- Candidate: `artifacts/d057/s004/landscape/candidate-v004.png`; SHA-256 `6039223b165f532ad9c54b426da98211b2ed70b081d51f44af2212a87cadd8d8`.
- Anatomy: Friendly piggyback pairings remain connected and legible; the foreground riders' arms and legs attach naturally. No visible extra limbs, fused bodies, malformed faces, or repeated person.
- Faces: Krishna and the visible boys have distinct, cheerful faces. No face is cut off.
- Hands/feet: Krishna's two hands hold the rider's legs; the visible grasping fingers are attached and not malformed. The main exposed feet show five toes where resolved. Some peripheral digits are too small to resolve and show no visible defect.
- Clothing/cast: Traditional modest wraps. The scene includes Krishna and participating boys in a playful contest near the banyan; the disguised participant is not shown in revealed form.
- Text/signature artifacts: None visible, including the ground and corners.
- Scene/reference fidelity: Photo 004 depicts the same sort of boys' paired play; the candidate follows the plan's friendly contest without violence or reveal.
- Character/deity contract: Krishna is deep indigo, youthful, low band and feather, bare forehead. A boy skin patch at (810,390) is RGB (141,77,35), R−B **106**, visibly brown.
- **Verdict: pass.**

### Stanza 5 — landscape v008

- Candidate: `artifacts/d057/s005/landscape/candidate-v008.png`; SHA-256 `4f2c391b990dbb9a0b317209aee71949b778b7bc7200db66a7995d7fcecff04c`.
- Anatomy: Two separated teams face each other; figures are individually connected and no duplicate or fused bodies are visible.
- Faces: Krishna, Balarama, and boys have distinct readable faces at full scale.
- Hands/feet: Krishna's and Balarama's facing open hands show five fingers each. Main visible feet show five toes where resolved; the smaller team members' digits are too small for a reliable count and show no visible defect.
- Clothing/cast: Modest village dress. Pralamba is not revealed; a boy is present on Krishna's side of the dividing space, with no distinct marker that conflicts with the disguise contract.
- Text/signature artifacts: None visible in foliage, path, sky, or corners.
- Scene/reference fidelity: The team-forming scene follows the planned two-group composition and broadly follows photo 005's play/team episode. The left group is Krishna's side and the right group is Balarama's.
- Character/deity contract: Krishna is deep indigo. Balarama's sampled skin at (1190,320) is RGB (176,104,54), R−B **122**, and reads warm brown. No orange human skin or Krishna forehead mark.
- **Verdict: pass.**

### Stanza 6 — landscape v011

- Candidate: `artifacts/d057/s006/landscape/candidate-v011.png`; SHA-256 `fdcc74bc1a8fc58f143752ba28aaa931d0a672f4c1b4d72e84af9348c12a3cda`.
- Anatomy: One clear piggyback pair: Krishna supports Shridama, whose body remains separate and attached. Two onlooking boys are distinct; no malformed or missing limbs.
- Faces: Krishna and Shridama have separate, joyful faces; no distortion seen.
- Hands/feet: The main pair's visible hands are attached and grasp naturally. Both visible carried feet show five toes each at detail scale; no visible toe error.
- Clothing/cast: Krishna's yellow dhoti and red-orange shawl, Shridama's muted village clothes, and the onlookers' wraps are modest and fit the contracts.
- Text/signature artifacts: None visible in the full image, water, plants, or corners.
- Scene/reference fidelity: The candidate clearly shows Krishna carrying Shridama after the game. **The disclosed photo #6 ambiguity is present:** photo 006 does not clearly show the captioned back-carry; the candidate correctly follows the verse-led plan.
- Character/deity contract: Krishna is deep indigo with low feather band and bare forehead. Shridama sample at (800,175): RGB (153,78,53), R−B **100**, visibly warm brown.
- **Verdict: pass.**

### Stanza 7 — landscape v003

- Candidate: `artifacts/d057/s007/landscape/candidate-v003.png`; SHA-256 `8dd3abd7c04eb53ea2c77a4fd4497451b212f2804a7c97f947543cb8345dad21`.
- Anatomy: Pralamba has one coherent large body with two attached arms and two legs; Balarama's limbs remain connected while riding. No extra arm or duplicate person is visible.
- Faces: The revealed asura's face is readable and distinct from Balarama; Krishna remains a small distant figure.
- Hands/feet: Balarama's raised fist and hand on Pralamba's hair are attached; the visible main feet show five toes where resolved. No malformed digits are apparent.
- Clothing/cast: Balarama wears simple blue-hued cloth and cream/red-orange upper cloth; Pralamba wears restrained earth tones. No exposed skin beyond ordinary traditional male dress.
- Text/signature artifacts: None visible in the path, vegetation, sky, or corners.
- Scene/reference fidelity: The central action is Pralamba carrying Balarama away, with Krishna behind. **The disclosed photo #7 deviation is present:** photo 007 shows Krishna and Balarama with cattle, not the revealed carrying action; this candidate follows the stanza and plan.
- Character/deity contract: Balarama sample at (1220,135): RGB (172,101,52), R−B **120**. Pralamba sample at (1120,440): RGB (131,68,32), R−B **99**. Balarama reads warm brown; asura reads deep muted umber, not orange. Krishna remains indigo.
- **Verdict: pass.**

### Stanza 8 — landscape v002

- Candidate: `artifacts/d057/s008/landscape/candidate-v002.png`; SHA-256 `9cc00a82cbd8615393bc91b172c48a65efc17951f1472a6ed22fb8ad98e16023`.
- Anatomy: One giant Pralamba carries Balarama securely on his shoulder. Detail crop confirms Pralamba's open reaching arm and supporting hand read as two connected arms, with no third hand/arm; Balarama's two arms are also attached. No malformed face or duplicate creature.
- Faces: Both faces are readable; Balarama is surprised but composed, and Pralamba's revealed face is distinct.
- Hands/feet: Pralamba's foreground open hand shows five digits; his supporting hand wraps around Balarama's leg without visible fusion. Balarama's visible foot shows five toes. No visible finger or toe defect.
- Clothing/cast: Traditional wraps, blue-hued dhoti, and restrained cloth; no gore or exposed wound. The low stance and compressed ground suggest weight without rays or beams.
- Text/signature artifacts: None visible in vegetation, ground, sky, or corners.
- Scene/reference fidelity: The reveal and weight-bearing moment align with stanza 57-8 and photo 008's broad carrying/reveal episode.
- Character/deity contract: Balarama patch at (1210,75): RGB (175,101,48), R−B **127**, reads warm brown. Pralamba patch at (1020,360): RGB (138,77,49), R−B **89**, reads deep umber rather than orange. Krishna remains deep indigo in the background.
- **Verdict: pass.**

### Stanza 9 — landscape v003

- Candidate: `artifacts/d057/s009/landscape/candidate-v003.png`; SHA-256 `971dbd09fc07c7afd17897355ab49b1c0fa45b60e52e66717d2b8b2a0035db14`.
- Anatomy: Balarama's two arms are attached: one delivers the fist and the other holds his cloth. Pralamba's crouched arms and legs are connected; no extra limb, malformed face, or duplicate is visible.
- Faces: Pralamba's strained face and Balarama's focused face remain legible. Krishna is visible across the grove.
- Hands/feet: Pralamba's open hand on the ground shows five digits at crop scale. Balarama's fist is closed; his other hand is attached. Visible feet show five toes. No digit defect seen.
- Clothing/cast: Traditional modest dress; bare male torsos are ordinary traditional presentation. No blood, wound, or graphic impact.
- Text/signature artifacts: None visible in ground, river, foliage, or corners.
- Scene/reference fidelity: The decisive strike and distant Krishna fit the plan and photo 009. The disclosed caption-only head-strike detail remains nonbinding: the plan does not require a particular impact point; here the fist meets the upper head/hair area, with no gore.
- Character/deity contract: Balarama cheek patch at (480,250): RGB (167,94,42), R−B **125**, reads warm brown. Pralamba patch at (980,430): RGB (120,61,26), R−B **94**, reads deep umber. Krishna is deep indigo; no prohibited mark or crown.
- **Verdict: pass.**

### Stanza 10 — landscape v003

- Candidate: `artifacts/d057/s010/landscape/candidate-v003.png`; SHA-256 `bd34a3bb6032f28494648843cd93814e96127f58017511bbe42a430b6688dc60`.
- Anatomy: Krishna and Balarama embrace with two arms each; the overlapping arms are attached and readable. Devas are three distinct two-armed witnesses; no duplicated or fused person.
- Faces: The brothers have distinct calm faces; the devas and seated boys are readable. No malformed face seen.
- Hands/feet: The main embrace hands are attached; the visible deva open hands show five fingers where resolved. Visible main toes show five at detail scale; tiny background digits are unresolvable observations with no visible error.
- Clothing/cast: Brothers wear simple cowherd attire. The three background devas wear modest crowns and cream/ochre/maroon dress, allowed by the devas contract. No royal regalia on Krishna or Balarama.
- Text/signature artifacts: None visible, including ground and corners.
- Scene/reference fidelity: The reunion under the banyan with devas showering flowers follows the plan. **The disclosed photo #10 deviation is present:** photo 010 shows the brothers and a cow, not their embrace or devas; the candidate follows the verse-led plan.
- Character/deity contract: Balarama cheek patch at (870,220): RGB (150,86,43), R−B **107**, visibly warm brown. Krishna is deep indigo with low band and feather and bare forehead. Balarama’s small earring and necklace are flat matte ochre rather than reflective metal or palace-like regalia; no extra arms.
- **Verdict: pass.**

### Stanza 11 — landscape v004

- Candidate: `artifacts/d057/s011/landscape/candidate-v004.png`; SHA-256 `0e757a285abc2b8a19d6209062bf402568c82ae226937aab1b2bbfe84280eb92`.
- Anatomy: Krishna stands alone with two attached arms and legs; both feet are in frame. No duplicate Krishna or other malformed figure.
- Faces: Krishna's youthful face is clear and serene.
- Hands/feet: The open gesture hand shows five fingers. Both visible feet show five toes at detail scale; the lowered hand is attached and normally posed.
- Clothing/cast: Yellow dhoti and red-orange shawl are modest. No Bhattathiri portrait or literal extra deity is added.
- Text/signature artifacts: None visible in the ground, sky, flowers, or corners.
- Scene/reference fidelity: The quiet landscape supports the closing prayer. **The disclosed photo #11 deviation is present:** photo 011 depicts Krishna with an asura rather than the final prayer's named narrator; the plan correctly excludes a Bhattathiri portrait because the verse does not name him.
- Character/deity contract: Krishna is deep matte indigo; a skin patch at (540,320) is RGB (60,100,167), blue-minus-red **107**. His forehead is bare, with the permitted low band and one feather.
- **Verdict: pass.**

## Conclusion and captain-call inventory

All 11 exact-checksum candidates pass this independent visual review against the frozen plan and contracts. Photo-map deviations noted above are disclosed by the plan and present in the references; each candidate was judged on the rest of its scene and character requirements. No artwork is approved and no approval manifest was touched. No unresolved captain decision was discovered; the captain-call inventory for this review is empty.

Commands used included the required `sha256sum -c` verification, `sha256sum` for the frozen contracts and source context, `magick` crop operations with absolute scratch outputs, `view_image` for native candidates/references and detail crops, and `nl -ba … | rg` to locate stanza/reference entries. Scratch files are limited to `.review-scratch/` in the reviewer's worktree.
