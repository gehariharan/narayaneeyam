# Independent visual review — Narayaneeyam dasakam 57

**Review type:** Independent exact-checksum review. This is not producer review, art approval, or an approval-manifest update. All candidates remain unapproved.

**Review window:** 2026-11-28 20:27–20:41 UTC. Each candidate's final full-frame decision time is recorded below.

## Method and evidence

- Verified the exact supplied list by running `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d057-review-d/expected.sha256`. Every candidate, the frozen plan, the frozen series/character contracts, and the reference map returned `OK`; there were no mismatches. The list was run verbatim, not recreated.
- Read the final frozen plan and all listed frozen series/character contracts, the selected stanzas in `content/daskams/d057.json`, `content/sources/d057/reference-map.json`, the captions, and `STUDIO.md`. The selected plan entries are at `art/plans/d057.json:43,94,145,246,349,400,450,502,553`; matching canonical stanza records are at `content/daskams/d057.json:16,33,50,84,118,135,152,169,186`; reference-map entries are at `content/sources/d057/reference-map.json:12,27,38,60,82,93,104,115,126`.
- Rebuilt a checksum list programmatically from the selected `reference-map.json` entries and ran `sha256sum -c` on it. All nine mapped local photos passed. The corresponding numbered OneDrive photos exist and are byte-identical to the local references (matching SHA-256 for all nine).
- Opened each candidate and mapped photo at native resolution, then inspected focused crops for faces, hands, feet, torsos, groups and the relevant scene details. Crops/enlargements were saved only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/.review-scratch-d057/` using `magick` with separate output paths. No source image was modified. Examples include `s001-leads.png`, `s005-krishna-forehead-zoom.png`, `s005-right-team.png`, `s007-central-pair.png`, `s008-hands-feet.png`, `s009-hands-feet.png`, `s010-embrace.png`, and `s011-krishna.png`.
- Examined the corners, foliage, path, ground, water and other exposed background areas for lettering or generation artifacts. No readable text, caption, signature, logo or watermark is visible in these nine candidates.
- No existing review record, producer review file, review report, or producing-task status/evidence was read. No project file or approval manifest was changed.

### Contract and source hashes read

All frozen contract hashes below match the expected SHA-256 values, and are the bytes against which these decisions are bound.

| File | Actual SHA-256 |
|---|---|
| `data/d057-production/review-contract-d/art/plans/d057.json` | `22c1a3b5390dadfa0cfb5e43c94b3d21835cc13d24009e9d1f6fd8264392f82a` |
| `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `.../art/bible/characters/d057-pralamba-asura/character.json` | `1a4dd903c3992a843e6ccfd91ecd6a2abd653f9c5a39b312baf4d8189d62b06f` |
| `.../art/bible/characters/d057-shridama/character.json` | `8c4d72f474416f0f440d4c6b40384ba59430bc77ee535f486d063a7d40093963` |
| `.../art/bible/characters/d057-vraja-boys/character.json` | `88a827c1f5cd95b8fe2435edf1e5c458d27f30e96b18dbe681c086ee6b40b07d` |
| `.../art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `.../art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `.../art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `.../art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `.../art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d057/reference-map.json` | `89b10555f999351e05de0c27095f79fa193fe99079d33109b5aa8fb291ebd776` |
| `content/sources/d057/photo-captions.txt` | `8e5a105e4c79df6f4b6c7c780a88e23ed70e54ae7ab05563ec394cbcbd0d3737` |

The brief's exact path `intake/D057/photo-captions.txt` is absent in the asset-bearing worktree. The canonical `content/sources/d057/photo-captions.txt` and dated intake copy `intake/D057/photo-captions-2026-11-27.txt` have the same SHA-256 shown above.

### Skin measurements

For every candidate requiring visible warm-brown human skin, I measured a skin-only 20×20-pixel patch from the candidate itself and computed the median of per-pixel R−B values. Patch coordinates are top-left `(x,y)` in the candidate's native pixel grid. The patches read as natural brown/umber at full image size, not orange/copper.

| Stanza | Skin sample | Patch `(x,y)` | Median R−B | Visual reading |
|---|---|---:|---:|---|
| 1 | Balarama upper arm | `(560,320)` | 110 | warm brown |
| 2 | Balarama torso | `(510,350)` | 107 | warm light-brown |
| 3 | disguised Pralamba cheek | `(1280,270)` | 128 | warm brown |
| 5 | Balarama cheek | `(1080,260)` | 115 | warm brown |
| 7 | Pralamba torso | `(1120,430)` | 112 | deep warm umber |
| 8 | Pralamba torso | `(1010,435)` | 93 | deep warm umber |
| 9 | Pralamba torso | `(970,440)` | 81 | deep warm umber |
| 10 | Balarama torso | `(930,330)` | 123 | warm brown |
| 11 | Krishna blue torso control patch | `(590,380)` | R−B `−103` (B−R `103`) | deep matte blue; no warm-brown human is cast |

The bound plan uses the series amendment's approximately 140 R−B warm-brown acceptance ceiling; all measured brown patches are below it. Krishna's measured blue patch in stanza 11 also exceeds the plan's B−R ≥40 identity guide.

## Candidate findings

### Stanza 1 — v003

- **Candidate:** `artifacts/d057/s001/landscape/candidate-v003.png`
- **Verified SHA-256:** `ddbed4e15ae230106300fbb0f99c4e3848fcdc3e0b1796cc9d6f62b925dcc0b8`
- **Final review time:** `2026-11-28T20:39:57Z`
- **Anatomy:** Krishna, Balarama, boys and cows have coherent, connected forms; no duplicated or fused person or animal is visible. Krishna's open gesturing hand resolves to five fingers; his two feet resolve to five toes each. Balarama's relaxed hanging hand resolves to five digits; his visible feet resolve to five toes each. A staff naturally occludes the other hand. Tiny background details are too small to count, with no visible error at that scale.
- **Faces:** Main faces are distinct and normally formed; no duplicate Krishna.
- **Hands/feet:** Counts above; no visible malformed digits.
- **Clothing and cast:** Modest village wraps/dhotis; the bare upper torsos are ordinary traditional male dress. Krishna's low band and single feather are in contract. No sexualised framing.
- **Text/signature artifacts:** None seen, including ground and corners.
- **Scene/reference fidelity:** The forest entry with Krishna, Balarama, a small group and cattle follows plan stanza 1 and broadly aligns with photo `001.jpg` and caption #1.
- **Character/deity contract:** Krishna reads as deep blue; Balarama's sampled R−B is 110 and reads warm brown. Krishna's forehead has a thin white diagonal stroke, not a small U-shaped namam: approximate source region x=978–983, y=203–216. It is clearly visible above the brow in the full image and enlarged crop and violates the frozen v002 forehead rule.
- **Verdict: needs-fix.** Remove the non-U forehead stroke.

### Stanza 2 — v003

- **Candidate:** `artifacts/d057/s002/landscape/candidate-v003.png`
- **Verified SHA-256:** `d7d5c029bc5d705e19c3222ad8d00717ddb3fa07cb0597f37186db4c57215748`
- **Final review time:** `2026-11-28T20:39:57Z`
- **Anatomy:** Main figures have connected ordinary two-arm/two-leg anatomy; no malformed or duplicated person is visible. Krishna's two visible open hands each show five fingers; both visible feet show five toes. Balarama's visible relaxed hand and feet show five digits/toes. Background figures are small, with no visible error.
- **Faces:** Krishna and Balarama are distinct and well formed; no duplicate Krishna.
- **Hands/feet:** Counts above; no visible malformed digits.
- **Clothing and cast:** Krishna has the contracted yellow dhoti, muted red-orange shawl, low band and single feather. Painted ochre necklace/arm ornaments are restrained and allowed. Balarama is warm-brown and visibly distinct. No sexualised framing.
- **Text/signature artifacts:** None seen.
- **Scene/reference fidelity:** The candidate shows Krishna indicating Vrindavan and a mature banyan with Balarama and boys, matching plan stanza 2 and the caption/Sanskrit. The disclosed photo mismatch is present: `002.jpg` depicts Krishna with a cow and flute, without Balarama or the Bhāṇḍīraka banyan; this candidate follows the planned verse-led scene.
- **Character/deity contract:** No non-U forehead mark is visible. Balarama's measured R−B is 107 and visibly warm light-brown; Krishna reads deep blue.
- **Verdict: pass.**

### Stanza 3 — v003

- **Candidate:** `artifacts/d057/s003/landscape/candidate-v003.png`
- **Verified SHA-256:** `5519f7420db5377a8d424e991a9369e47af79237942a5a72e0bf7bac6d0efa27`
- **Final review time:** `2026-11-28T20:39:57Z`
- **Anatomy:** Krishna and the single disguised newcomer have coherent connected limbs and ordinary two-arm anatomy; no extra or fused figure is visible. Krishna's open hands and the newcomer's greeting hand resolve to five fingers; both figures' visible feet resolve to five toes. No anatomy error is visible in the small background cattle.
- **Faces:** Both faces are distinct and normally formed. The newcomer reads as an ordinary cowherd rather than a prematurely revealed monster; no accidental duplicate Pralamba.
- **Hands/feet:** Visible open hands each resolve to five digits; feet resolve to five toes.
- **Clothing and cast:** Modest cowherd dress and contracted Krishna costume; bare torso is ordinary male dress. No sexualised framing.
- **Text/signature artifacts:** None seen, including top-left sky and ground.
- **Scene/reference fidelity:** Krishna notices one new boy at the grove edge, as plan stanza 3 requires; photo `003.jpg` broadly depicts the disguised-asura episode.
- **Character/deity contract:** The disguised Pralamba's skin patch is R−B 128 and reads warm brown. Krishna's forehead contains a thin white diagonal streak (approximate source region x=681–687, y=202–211), not a permitted U-shaped namam. It is visible at full-frame scale and in the enlarged face crop.
- **Verdict: needs-fix.** Remove the non-U forehead streak.

### Stanza 5 — v004

- **Candidate:** `artifacts/d057/s005/landscape/candidate-v004.png`
- **Verified SHA-256:** `450f33ad4f77ba2ac41948dca0d1f821c065fa32d2219384c14bdc3e7d15f0bf`
- **Final review time:** `2026-11-28T20:40:08Z`
- **Anatomy:** Main figures have connected ordinary limbs and no duplicated/fused bodies. Krishna's two open hands each resolve to five fingers; Balarama's visible gesturing hand resolves to five. Both youths' visible feet show five toes each. Some supporting-boy digits are too small to resolve, with no visible error at their pixel scale.
- **Faces:** Krishna, Balarama and boys are distinct and normally formed.
- **Hands/feet:** Counts above; no visible malformed digits.
- **Clothing and cast:** Traditional modest cowherd wraps. Krishna's painted ochre necklaces, armlets and bangles remain restrained within the allowed ornament reference; low band/feather present. Bare male torsos are ordinary dress.
- **Text/signature artifacts:** None seen.
- **Scene/reference fidelity:** Two teams are visibly arranged around Krishna on the left and Balarama on the right, and photo `005.jpg` broadly depicts the teams. However, the red-sash, pale-wrap newcomer that matches the disguised Pralamba in stanza 3 is grouped with Balarama's right-hand team (approximately x=1450–1671, y=160–720). Plan stanza 5 explicitly places Pralamba on Krishna's team (plan line 246); the Krishna-side group has no clearly identifiable newcomer. The staging therefore reverses a required story relationship.
- **Character/deity contract:** Balarama's measured R−B is 115 and reads warm brown. Krishna's forehead has a short white diagonal stroke, not a small U-shaped namam (approximate source region x=670–676, y=210–226). It is clearly visible in the face crop and violates the frozen v002 forehead rule.
- **Verdict: needs-fix.** Remove Krishna's non-U forehead stroke and place the identifiable newcomer/Pralamba with Krishna's team.

### Stanza 7 — v003

- **Candidate:** `artifacts/d057/s007/landscape/candidate-v003.png`
- **Verified SHA-256:** `8dd3abd7c04eb53ea2c77a4fd4497451b212f2804a7c97f947543cb8345dad21`
- **Final review time:** `2026-11-28T20:40:08Z`
- **Anatomy:** Balarama rides securely on one coherent giant Pralamba; their limbs remain separate and attached. No duplicate or fused central figure. Balarama's closed fists/grip obscure individual digits naturally; visible feet show five toes. Pralamba's two holding arms and two legs remain connected; visible feet show five toes. The tiny distant Krishna and background boys have details too small to count, with no visible error at that scale.
- **Faces:** Balarama and Pralamba are distinct and readable; no malformed face.
- **Hands/feet:** No open main hand; visible foot digits count to five. Gripped hands are closed and naturally occluded.
- **Clothing and cast:** Youthful Balarama in blue-hued lower garment and cream/muted cloth; Pralamba is imposing, earth-brown and non-gory. No sexualised framing.
- **Text/signature artifacts:** None seen.
- **Scene/reference fidelity:** The central Pralamba–Balarama carry with Krishna distant matches plan stanza 7. The disclosed photo difference is present: `007.jpg` does not show revealed Pralamba carrying Balarama; the candidate follows the verse-led planned action.
- **Character/deity contract:** Pralamba's measured R−B is 112 and reads deep warm umber. Balarama remains warm-brown, not Krishna-blue. No forbidden Krishna ornament/mark is legible on the small distant figure; miniature detail is not a defect.
- **Verdict: pass.**

### Stanza 8 — v002

- **Candidate:** `artifacts/d057/s008/landscape/candidate-v002.png`
- **Verified SHA-256:** `9cc00a82cbd8615393bc91b172c48a65efc17951f1472a6ed22fb8ad98e16023`
- **Final review time:** `2026-11-28T20:40:08Z`
- **Anatomy:** One giant Pralamba carries Balarama on his shoulder; both bodies remain coherent with attached limbs. No extra arm or duplicate. Pralamba's visible open hand resolves to five digits; the other hand grips naturally. Balarama's visible dangling foot resolves to five toes; his second foot is partly occluded by the carrying pose. No exposed or malformed extremity is visible.
- **Faces:** Balarama's surprised face is readable and composed; Pralamba's revealed face is distinct and non-gory.
- **Hands/feet:** Open-hand count above; no malformed visible digits. Tiny background figures are not present.
- **Clothing and cast:** Modest traditional garments; Balarama is clearly a youth, Pralamba a larger asura. No sexualised framing.
- **Text/signature artifacts:** None seen.
- **Scene/reference fidelity:** Candidate shows the reveal and Balarama securely seated on Pralamba's shoulder, matching plan stanza 8. The disclosed ambiguity is present in `008.jpg`: the source image does not clearly establish the captioned back-carry; the candidate resolves it as the plan requires.
- **Character/deity contract:** Pralamba's measured R−B is 93 and reads deep warm umber; Balarama reads warm-brown, not orange. No Krishna appears in this scene.
- **Verdict: pass.**

### Stanza 9 — v003

- **Candidate:** `artifacts/d057/s009/landscape/candidate-v003.png`
- **Verified SHA-256:** `971dbd09fc07c7afd17897355ab49b1c0fa45b60e52e66717d2b8b2a0035db14`
- **Final review time:** `2026-11-28T20:40:20Z`
- **Anatomy:** Balarama's two arms connect naturally: one fist strikes, one remains clenched near his body. Pralamba's two arms and legs form one coherent crouching body. The visible open hands on Pralamba each resolve to five digits; Balarama's visible feet and Pralamba's visible feet resolve to five toes each. No malformed or duplicated figure.
- **Faces:** Balarama and Pralamba are distinct; Balarama's face is calm and resolved, Pralamba's is pained but non-gory. Distant Krishna is a miniature and facial marks/digits are too small to resolve; no visible defect at that scale.
- **Hands/feet:** Balarama's fists are closed, so individual digits are not exposed. Pralamba's ground-bracing and hanging hands show five digits each; visible feet show five toes.
- **Clothing and cast:** Modest traditional clothing, no exposed wound or sexualised framing.
- **Text/signature artifacts:** None seen, including riverbank, ground and corners.
- **Scene/reference fidelity:** Balarama defeats Pralamba while Krishna is visible across the grove, matching plan stanza 9. The caption-only head-strike detail is present as disclosed: Balarama's fist contacts the crown/top of Pralamba's head, although the Sanskrit does not fix the impact location. The image is non-gory and has no wound.
- **Character/deity contract:** Pralamba's sampled R−B is 81 and reads deep warm umber. Balarama reads warm-brown. Krishna's small distant form reads blue; at miniature scale its forehead is not resolvable, which is not a defect.
- **Verdict: pass.**

### Stanza 10 — v003

- **Candidate:** `artifacts/d057/s010/landscape/candidate-v003.png`
- **Verified SHA-256:** `bd34a3bb6032f28494648843cd93814e96127f58017511bbe42a430b6688dc60`
- **Final review time:** `2026-11-28T20:40:22Z`
- **Anatomy:** Krishna and Balarama embrace with two connected arms each and ordinary legs; no extra limb or duplicate Krishna. Hands are mostly occluded by the embrace, with no malformed exposed digits. Both youths' visible feet resolve to five toes each. The small devas are miniatures; their digits are not resolvable at image scale and show no visible error.
- **Faces:** Krishna and Balarama are distinct, normally formed and close in a clear affectionate embrace. Devas are distinct small figures.
- **Hands/feet:** Embracing hands are naturally hidden; feet count to five toes per visible foot. Deva hand details are below resolving scale.
- **Clothing and cast:** Krishna's yellow dhoti, muted orange-red shawl, low band and one feather fit contract; Balarama's youth identity and blue lower garment fit. Painted ochre ornaments are restrained. Three modestly crowned devas shower flowers; their crowns are permitted by the devas contract. No sexualised framing.
- **Text/signature artifacts:** None seen.
- **Scene/reference fidelity:** The reunion beneath the banyan and flower shower follow plan stanza 10. The disclosed photo mismatch is present: `010.jpg` shows the brothers and a cow but not their embrace or devas; the candidate follows the planned canonical scene.
- **Character/deity contract:** Balarama's measured R−B is 123 and visibly warm brown, not orange. Krishna remains deep matte blue. No non-U forehead mark is visible.
- **Verdict: pass.**

### Stanza 11 — v004

- **Candidate:** `artifacts/d057/s011/landscape/candidate-v004.png`
- **Verified SHA-256:** `0e757a285abc2b8a19d6209062bf402568c82ae226937aab1b2bbfe84280eb92`
- **Final review time:** `2026-11-28T20:40:22Z`
- **Anatomy:** Krishna has ordinary two-arm, two-leg anatomy; both arms connect naturally and both visible feet show five toes. His extended open hand resolves to five fingers; the relaxed hand at his waist is partly closed and shows no malformed digit. No duplicated figure.
- **Faces:** Krishna's youthful face is calm and normally formed; no extra face or literal second deity appears.
- **Hands/feet:** Counts above; no malformed digits.
- **Clothing and cast:** Contracted yellow dhoti, muted red-orange shawl, simple low band and upright peacock feather. No tall tiered crown, elaborate regalia or forehead mark. No sexualised framing.
- **Text/signature artifacts:** None seen, including river, sky, foliage and corners.
- **Scene/reference fidelity:** The quiet Krishna-only devotional close and restrained expansive landscape follow plan stanza 11. The disclosed deviation is present: `011.jpg` shows Krishna with an asura rather than the closing prayer. No Bhattathiri portrait is added, as the stanza does not name him.
- **Character/deity contract:** Krishna's measured blue-torso patch has B−R 103 and reads deep matte blue. The forehead is bare. No warm-brown cast is required in this stanza.
- **Verdict: pass.**

## Recommendation and captain-call inventory

- Redraw S001, S003 and S005 to remove Krishna's non-U-shaped white forehead streak.
- Redraw S005 so the identifiable Pralamba newcomer is clearly on Krishna's team, as required by the final plan.
- S002, S007, S008, S009, S010 and S011 pass this independent visual review for their verified checksums. Passing this gate does not approve them.
- **Captain-call inventory: empty.** The standing pending art approval is not a decision raised by this review. No unresolved captain choice was found; this review does not approve artwork or update `art/approved/`.
