# Independent D050 landscape candidate review

Review time: 2026-11-28 20:30 UTC. I inspected each selected candidate at its full 1672 × 941 native resolution, then inspected enlarged local crops of the relevant cast, faces, torsos, hands, feet, creature anatomy, and image edges. Crops were written only under this worktree's `.review-scratch/`; no source image was edited. This review is bound to the frozen plan and character files listed below and to each candidate's exact SHA-256. It does not approve artwork. All candidates remain unapproved.

## Verification and evidence

- Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d050-review-i/expected.sha256'`; every candidate, contract file, source map, and caption file listed there returned `OK`.
- `identify -format '%f %wx%h\n'` confirmed all six candidates are 1672 × 941 (16:9).
- Read the frozen plan, series and character contracts, the current chapter content, `content/sources/d050/reference-map.json`, and `intake/D050/photo-captions.txt`. The selected stanza/reference mapping is in `content/sources/d050/reference-map.json:6-16` (S001), `42-52` (S004), `54-64` (S006), `66-76` (S007), `78-93` (S008), and `108-110` (no-reference stanza 10). Current chapter Sanskrit stanza entries are `content/daskams/d050.json:18` (S001), `45` (S004), `63` (S006), `72` (S007), `81` (S008), and `99` (S010). Plan scene entries are `art/plans/d050.json:34-109` (S001), `187-232` (S004), `289-334` (S006), `340-386` (S007), `393-439` (S008), and `495-541` (S010). The plan explicitly discloses the S007 reference mismatch at line 359 and the S008 mismatch at line 412; S010's no-reference status is stated at line 512.
- Mapped photos are 001, 004, 006, 007, 008 and 008-2. The OneDrive copies of each mapped photo were present and their SHA-256 values matched the local copies. S010 has no stanza-specific mapped photo or caption; it was judged against the canonical Sanskrit and the plan only. I viewed the mapped photos and their preserved captions. In particular, photo 007 depicts the attack/fallen people while caption #7 is pre-attack, and photo 008 is the plan-disclosed fire-centered mismatch while photo 008-2 depicts the beak-splitting scene. The selected candidates follow the plan's scene direction in each case.
- The actual source-file SHA-256 values are listed below. These also passed the supplied `sha256sum -c` verification.
- For warm-brown human skin, I took 16 × 16 pixel skin-only crops and calculated the median RGB channels from their pixels. Reported R−B values are the difference between the red and blue channel medians. In each listed candidate the sampled skin visibly reads as natural warm brown, not orange or copper. Krishna's blue skin reads as matte indigo. Small hands/feet are only judged at native scale; digits too small to resolve are recorded as such, not treated as defects.

### SHA-256 of files read

| File | SHA-256 |
|---|---|
| Frozen final plan `data/d050-production/review-contract-d/art/plans/d050.json` | `8e860a9d985339654dc0bdce5a671b8fd592c2cdeabd82c785201428e281c7e0` |
| Series bible `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Cowherd boys `characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| Bakasura `characters/d050-bakasura/character.json` | `71d51fcaea9a8a81733ce533e21a42e52daac5f8eb5dab1007def5950178bd42` |
| Vatsasura `characters/d050-vatsasura/character.json` | `e71775bf42e95156f8338b2f1e31b76a690d1e0be944f35922202a75b3ff61d7` |
| Balarama `characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| Devas `characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Gopikas `characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| Krishna, earlier character contract `characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Nandagopan `characters/nandagopan/character.json` | `56c05bed530c956487d19773766dee57e2e1365511e99f084143491cb1241c36` |
| Yashoda `characters/yashoda/character.json` | `4184ee9aaad05fe1ecb5e2cf392ed82c88cba7ae20bb51b6527ddb6ea8601d1d` |
| Krishna, captain amendment `characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Series amendment `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Source map `content/sources/d050/reference-map.json` | `77fed3e8c4d53249d2cd416a52d0dac97e574d420d0b37f09be72f69d93ffd6d` |
| Captions `intake/D050/photo-captions.txt` | `5660eb4e4c87350f5f040e98e8e3beaacce1e1f343556f155e2053d7241cc5d5` |

The final Krishna continuity is the captain-amended v002 contract: matte deep blue, youthful proportions, low gold band and single upright peacock feather, bare forehead or small U-shaped namam. Restrained painted ochre-gold ornaments are allowed. Character contract line references include `character-v002.json:8-13,47-54`, cowherd skin guidance at `d046-cowherd-boys/character.json:13-20`, Vatsasura anatomy at `d050-vatsasura/character.json:10`, and Bakasura anatomy at `d050-bakasura/character.json:10`.

## Image-by-image findings

Candidate inputs are in `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/2/narayaneeyam/`; frozen contract inputs are in `/home/gehariharan/firstmate-narayaneeyam-mate/data/d050-production/review-contract-d/`. Local scratch crops were kept in `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/13/narayaneeyam/.review-scratch/`.
### Stanza 1 — candidate v027

- Candidate: `artifacts/d050/s001/landscape/candidate-v027.png`
- SHA-256: `c2836be5bc4f0f71eff89ba7f925c0f5c82f405ebba93df8d40aae9828498106`
- Reviewed: 2026-11-28 20:30 UTC
- Anatomy: One Krishna, one Balarama, four distinct cowherd boys and three distinct calves are visible. Human limbs are connected and proportions read naturally. Krishna's two feet are fully in frame; five toes are visible on each. Balarama's feet are visible and do not show an anatomy error. Calves have coherent bodies and attached legs.
- Faces: Krishna, Balarama and boys have distinct, legible faces at native resolution; no malformed or duplicated person is apparent.
- Hands/feet: Krishna's hands hold the flute and herding staff; the closed grips do not expose a clean countable set of digits. His feet show five toes each. No extra/missing digit is visible. Other boys' small hands/feet are ordinary observations at native size.
- Clothing and cast: Krishna has a yellow dhoti, muted red-orange shawl, low band and one upright feather. The boys and Balarama wear modest traditional wraps. The small group and calves are consistent with plan line 60; the reference photo's crowded cattle/building/peacock composition is not copied.
- Text/signature artifacts: No readable text, signature, logo, watermark or border is visible in the full image, corners, grass or ground.
- Scene/reference fidelity: Flowering grove, flute, herding staff, Balarama, boys and calves are present. No horn, water or duplicate Krishna. The disclosed mapped photo 001/caption #1 departure cue is followed, with a deliberately smaller group.
- Character/deity contract: Krishna reads matte indigo; sampled blue is visibly distinct from human skin. Balarama/cowherd sampled skin median RGB is (179,108,58), R−B = 121; it reads warm brown, not orange. Feather/crown and ornament are restrained and contract-consistent.
- **Verdict: pass.**

### Stanza 4 — candidate v012

- Candidate: `artifacts/d050/s004/landscape/candidate-v012.png`
- SHA-256: `4e47c265892b1ca6f83f18459671c4008ef4d6ad967d98ee71896944a52f85cb`
- Reviewed: 2026-11-28 20:30 UTC
- Anatomy: Krishna has one face, two attached arms, two legs and two feet. Vatsasura reads as one coherent calf body with four attached legs and no extra head, tail or limb. The two human feet are in frame, each showing five toes.
- Faces: Krishna's face is intact and readable; Vatsasura has one coherent animal face. No duplicate person or creature is visible.
- Hands/feet: Krishna's two hands grasp the calf's hind legs. They are closed around the limbs, with no visible extra digits. Both feet show five toes. No visible digit or connection defect.
- Clothing and cast: Krishna is modestly dressed in the prescribed dhoti and shawl. No human companions, exposed inappropriate skin, blood or gore.
- Text/signature artifacts: None visible, including ground, water and corners.
- Scene/reference fidelity: The diagonal action of gripping and swinging the calf demon toward a large tree is clear and non-graphic, matching plan lines 211-216 and the mapped photo 004/caption #4 story cue. Background water is present but does not contradict the stanza-specific plan.
- Character/deity contract: Krishna's matte indigo skin, youthful face, simple low band and single feather are consistent with the amended character contract. Warm-brown human skin sampling is not applicable; Vatsasura is a calf demon, not a human figure.
- **Verdict: pass.**

### Stanza 6 — candidate v015

- Candidate: `artifacts/d050/s006/landscape/candidate-v015.png`
- SHA-256: `ef19b760f45783f76404f75a08841b07588ae2880a6ef3203b896fc4fc159eff`
- Reviewed: 2026-11-28 20:30 UTC
- Anatomy: Krishna and three distinct boys have connected, natural limbs. No duplicate figure. Krishna's two feet are fully in frame and show five toes each. Boys' feet are present; their small toes are not all resolvable at native size and show no visible fault.
- Faces: Krishna and boys look upward toward the petals with distinct, legible faces. No malformation.
- Hands/feet: Krishna's raised gesture is an open hand with one thumb and four fingers; the lowered hand is attached and naturally shaped. The boys' gesturing hands are distinct; no fused/extra digits are visible. Exact digits on the smaller hands are not all resolvable at native scale.
- Clothing and cast: Modest cowherd wraps; only Krishna and boys are present. No demon or adults are added.
- Text/signature artifacts: No readable text or signature artifact in corners, patterned ground or foliage.
- Scene/reference fidelity: Krishna stands under a flowering tree as petals fall; a small group of boys looks up and asks him. This follows plan line 313 and mapped photo 006/caption #6 as story evidence without copying its ornate styling.
- Character/deity contract: Krishna's blue is matte and indigo. A skin-only cowherd patch median RGB is (157,89,44), R−B = 113; it reads warm brown. Krishna's low band/feather are simple, with no forehead mark or excessive ornament.
- **Verdict: pass.**

### Stanza 7 — candidate v017

- Candidate: `artifacts/d050/s007/landscape/candidate-v017.png`
- SHA-256: `21d78983cfffffe666640cdcf606676fdc5736dde8a75d662096dbf9c589e28a`
- Reviewed: 2026-11-28 20:30 UTC
- Anatomy: The crane has one head and beak, a coherent body, two attached wings and two attached legs. Krishna and boys have connected limbs; no duplicate people or malformed faces. The crane's outer right-wing feathers are cut off by the right image border, approximately x=1665–1671, y=0–360. Because the crane and its wings are a required central scene element, this is a visibly truncated key extremity, not a peripheral figure naturally running off the mural edge.
- Faces: Krishna, two standing boys and two drinking boys have intact, distinct faces. The crane's head and eye are fully visible.
- Hands/feet: Krishna's open raised hand shows one thumb and four fingers; his other hand is attached. His feet are fully visible with five toes each. The drinking boys' cupped hands and small toes do not resolve completely at native size; no visible wrong digit.
- Clothing and cast: Modest traditional cowherd wraps, no cattle or other added animals. A left-edge boy is a peripheral figure and is naturally cut by the mural edge; this is an observation, not a defect.
- Text/signature artifacts: None visible at corners, ground, river or foliage.
- Scene/reference fidelity: Hot-day Yamuna setting, boys drinking/preparing to drink, and one immense crane with closed beak before attack. The plan-disclosed deviation is present: mapped photo 007 shows the attack and people already down, but caption #7 and Sanskrit call for the pre-attack approach; the candidate follows that caption/plan and omits the fallen people and cattle. The river and creature remain clear.
- Character/deity contract: Krishna is youthful, matte indigo, with a simple low band/one feather and no non-U forehead mark. Warm-brown skin patches measured RGB (180,104,51), R−B = 129 and RGB (182,104,51), R−B = 131; both read natural warm brown, not orange. The body/wing crop is the needs-fix issue; no skin-color defect.
- **Verdict: needs-fix.** Recompose or scale the crane so its outer spread wing does not visibly terminate at the right frame edge; keep the main face and scene intact.

### Stanza 8 — candidate v022

- Candidate: `artifacts/d050/s008/landscape/candidate-v022.png`
- SHA-256: `44fb252ef8306455780d8ec8a3b8d4a7a8d62fa76c48b2550c138c9769e651eb`
- Reviewed: 2026-11-28 20:30 UTC
- Anatomy: One coherent crane body and head, with two separated beak halves in the planned action; wings and visible legs attach naturally. Krishna has one face, two attached arms and legs. No duplicate or malformed figure. The bird's wing mass runs out of frame at the upper/left edges, but the required beak, head, Krishna, and grasping hands are fully in frame; no key scene extremity is cut off.
- Faces: Krishna's face and the bird's single eye/head are intact. Three companions have distinct faces; no accidental duplicates.
- Hands/feet: Krishna grips one beak half with each hand; the hands are closed and show no visible digit anomaly. His visible feet each show five toes. The smaller companions' hands and toes are too small to count reliably at native size; no visible fault.
- Clothing and cast: Krishna is modestly dressed. Three cowherd boys are secondary; no extra adult or animal.
- Text/signature artifacts: No text, signature, logo or watermark in corners, ground, feathers or foliage.
- Scene/reference fidelity: The plan-required moment is clear: Krishna is unharmed and free between the split beak halves, holding each half. No literal fire, rays, gore, halo or heavy ornaments. The disclosed deviation is present in mapped photo 008, which is fire-centered and mismatched; the candidate instead follows photo 008-2 for beak splitting, as plan line 412 directs.
- Character/deity contract: Krishna's skin is deep matte indigo; low band and single upright feather are correct. Cowherd skin-only medians RGB (174,102,49), R−B = 125 and RGB (169,97,45), R−B = 124; both read natural warm brown rather than orange/copper.
- **Verdict: pass.**

### Stanza 10 — candidate v016

- Candidate: `artifacts/d050/s010/landscape/candidate-v016.png`
- SHA-256: `064dc478be522f7bb6e6bccde332a98df85c76f1b40dd8bc22cdab3723a049b7`
- Reviewed: 2026-11-28 20:30 UTC
- Anatomy: Krishna has one face, two attached arms/hands and two legs/feet. Three gopis are distinct, naturally proportioned and fully legible; no duplicate person. Krishna's feet each show five toes. Gopi toes are small at native size; none visibly malformed.
- Faces: Krishna's youthful face is intact; each gopi has a distinct, clear face. No malformed or merged faces.
- Hands/feet: Krishna's two flute-holding hands are attached with no visible digit error; at least one open gopi gesture shows an ordinary thumb and four fingers. The prayer-joined and smaller gopi hands do not resolve to individually countable digits at native size; no visible fault.
- Clothing and cast: Krishna wears yellow dhoti, muted red-orange shawl and restrained band/feather. The gopis wear modest traditional saris with restrained painted ornaments; no extra animal, adult or unsupported prop.
- Text/signature artifacts: None visible in the home, ground, corners, leaves or roof.
- Scene/reference fidelity: A Vraja home is present; Krishna plays flute as a small group of gopis approaches joyfully. Stanza 10 is explicitly no-reference in the map and plan; this image is judged on the Sanskrit-only interpretation in plan line 512.
- Character/deity contract: Krishna's forehead is bare and his blue is matte indigo. Skin-only gopi patches measured RGB (183,105,47), R−B = 136 and RGB (180,102,45), R−B = 135; both visibly read natural warm brown, not orange/copper. Ornaments are modest painted gold, not palace-like regalia.
- **Verdict: pass.**

## Recommendation and captain-call inventory

Revise the S007 landscape candidate to keep the required crane's spread wing inside the frame, then request a fresh independent review bound to the new candidate checksum. The other five reviewed candidates pass this visual gate as review candidates. None is approved artwork, and no approval manifest should be changed from this report.

Captain-call inventory for this review is empty. The standing pending captain art approval is unchanged and is not a decision raised by this review. No Lavish board is needed for this text report. No producer review record or prior review report was used as evidence.
