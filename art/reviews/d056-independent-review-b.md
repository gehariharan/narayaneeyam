# D056 independent landscape review

Review completed independently against the exact frozen plan and character contract bytes listed below. Each candidate was opened separately at its full 1672×941 resolution and checked again in a crop made only under this worktree's `.review-scratch/details/`. Verdicts apply only to the candidate SHA-256 recorded with that stanza. No image or project file was changed; no approval was granted. The ten candidates remain unapproved.

**UTC review completion:** 2026-11-28T06:44:16Z. Each candidate was re-opened individually at full resolution; per-image UTC checks are recorded below.

## Evidence and method

- Generated checksum lists programmatically from the task's candidate and contract inventory under `.review-scratch/`; ran `sha256sum -c .review-scratch/candidate-checksums.sha256` and `sha256sum -c .review-scratch/contract-checksums.sha256`. All 10 candidate lines and all 7 contract lines returned `OK`.
- Read `STUDIO.md`, the frozen plan, series bible and five frozen character contracts; also read `content/daskams/d056.json`, `content/sources/d056/reference-map.json`, and `intake/D056/photo-captions.txt`. Recorded source-map SHA-256 `ac99f403b5dcdce2c3666aa59dedb12dcde6784dc26185d923464b5796e32daf` and caption SHA-256 `002f7a485e56688cbb50e94bcc77e48cbcc7c84f96474b5fafad052cb71e3d36`.
- Viewed each numbered source photo and each candidate separately. The reference overview at `.review-scratch/reference-overview.jpg` was used only to navigate source photos, not to judge candidates. SHA-256 checks for OneDrive's `001.jpg`–`010.jpg` matched their local intake counterparts.
- Crops were written only to `.review-scratch/details/`; no input was edited. Full candidate views and close views were used to check faces, bodies, limbs, open hands, feet, clothing, water/grass/corners for text artifacts, and scene details.
- Skin checks used 10×10 px skin-only patches in the original candidate pixels and the median of each RGB channel; reported R−B is the difference of those medians. The exact measured patches are included below. “Natural warm brown”/“orange” describes the visible impression, not the numeric guide alone.
- Plan references: frozen `art/plans/d056.json`, reference mapping at line 24; scene briefs and candidate entries at stanza starts lines 56, 109, 161, 214, 267, 320, 373, 425, 477 and 529; source photo mapping in `reference-map.json` at lines 12–113. Contract references: Krishna character lines 7–13 and 48–58; gopas lines 18–27; devas lines 13–20; Kaliya lines 11–18; naga wives lines 11–20. These are file:line references to the exact frozen bytes, not mutable review records.

## Frozen files and checksums

| Read-only contract file | SHA-256 |
|---|---|
| `art/plans/d056.json` (frozen final plan) | `73154481d593200d7cdc60ae20b2c049f96df618b054198afbb76752af11e351` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/d056-kaliya/character.json` | `39c53d882b334b1bfb76b600b8958fe05e374387dde49fdf83d3fb6abc15c7b2` |
| `art/bible/characters/d056-naga-wives/character.json` | `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666` |
| `content/sources/d056/reference-map.json` | `ac99f403b5dcdce2c3666aa59dedb12dcde6784dc26185d923464b5796e32daf` |
| `intake/D056/photo-captions.txt` | `002f7a485e56688cbb50e94bcc77e48cbcc7c84f96474b5fafad052cb71e3d36` |

## Image findings

### Stanza 1 — candidate v008

- **Verified SHA-256:** `52b5047875278f86c0fb83493c2a7126544a2ff0df64da01fe536ef0cfb4b338`
- **Review UTC:** 2026-11-28T06:42:31Z
- **Anatomy:** Krishna has one face, two attached arms and legs. Kaliya reads as one connected coiled body with five distinct raised hoods. Four small distant devas are distinct and have two arms each; their digits are too small to resolve at native size and are not defects.
- **Faces:** Krishna's youthful face is coherent and the forehead is plain. Deva faces remain distinct at their small scale.
- **Hands/feet:** Krishna's two open hands show five digits each. Both feet show five distinct toes, including the right foot on the hood at approximately `(960–1025, 610–660)`. No toe-count defect is visible.
- **Clothing and cast:** Yellow dhoti, red-orange shawl, low band and upright feather are present; devas and drums are present as required. Wrist bangles at both wrists (approximately `(590,115)` and `(1080,280)`) are undisclosed by this stanza and the Krishna contract. Clothing is otherwise modest.
- **Text/signature artifacts:** None visible in the water, ground, foliage or corners.
- **Scene/reference fidelity:** Local `001.jpg` is the disclosed context-only cinematic image with halo, forehead mark and heavy jewelry. The candidate omits those, adds the required devas/drums, and depicts the dance. No halo or beams. The plan's disclosed source mismatch is present in the reference; the candidate follows canonical scene guidance.
- **Character/deity contract and skin:** Krishna reads as deep matte blue, with a simple band/feather and plain forehead. Deva warm-brown face patch medians at `(1205,111)`, `(1315,111)`, `(1425,111)`, `(1555,111)` were R−B `130`, `143.5`, `135`, `137`; median of four patch medians `136`. They visibly read as orange-brown rather than muted warm brown and exceed the plan's below-120 guide.
- **Verdict: needs-fix.** The deva skin patches visibly read orange-brown and exceed the warm-brown guide; Krishna’s two wrist bangles are undisclosed for this scene and contract.

### Stanza 2 — candidate v005

- **Verified SHA-256:** `8f7c1d086c9a8cc98c50299accbf9e1e138f0d487ca741ea613464bbabaee7f6`
- **Review UTC:** 2026-11-28T06:42:40Z
- **Anatomy:** Krishna has one face and two arms. Kaliya's separate hoods connect to a single body. No fused or duplicated people.
- **Faces:** Krishna's face is coherent and youthful; forehead is plain.
- **Hands/feet:** Both raised open hands show five digits each, but the palms are visibly separated rather than meeting in the required clap. The foot pressing the lowered hood shows five toes. The other leg runs out through the lower-right frame (approximately `(1600–1671, 875–940)`); the foot is cut off, so the required step's second foot cannot be seen. Both are viewer-visible scene/anatomy defects.
- **Clothing and cast:** Traditional dhoti and shawl are modest. Krishna also wears a necklace and wrist beads not disclosed for this scene or in the character contract.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** The mapped `002.jpg` shows the disclosed extra-armed crowned pose; the candidate correctly uses two arms and removes unrelated props, but it does not make the canonical clapping legible. The candidate's hands remain separated. The plan's source-photo mismatch is present in the reference.
- **Character/deity contract and skin:** Krishna's opaque deep blue skin, plain forehead, low band and feather fit the contract. There is no warm-brown human figure to sample in this scene; the other visible anatomy is Krishna and serpent.
- **Verdict: needs-fix.** Complete the clap and keep both feet inside frame; remove the undisclosed necklace/wrist ornaments.

### Stanza 3 — candidate v011

- **Verified SHA-256:** `cb80eeee78cdeac6d5c70f02cea410ae57d4b516cdd6ebba59848be376502c61`
- **Review UTC:** 2026-11-28T06:42:49Z
- **Anatomy:** Krishna has one face, two arms and two legs; Kaliya's many lowered hoods remain attached to one coherent serpent body. Three distinct naga wives have human upper bodies visibly joined to separate tails. No duplicate or fused figures.
- **Faces:** Krishna and the wives have distinct, readable faces; Krishna's forehead is plain.
- **Hands/feet:** Krishna's two open hands show five digits each; both feet show five toes and contact the hoods. The wives' hands are joined in prayer, not open. No visible malformed digits.
- **Clothing and cast:** Modest wraps, no exposed sexualized framing. Wives and Kaliya are present as required.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** The mapped `003.jpg` partially aligns, and the candidate shows surrendered wives and weakened hoods. The river is a broad, vivid rust-red field rather than the plan's subtle red-ochre current; it is an obvious palette emphasis but not a missing scene element. No visible wound or gore.
- **Character/deity contract and skin:** Krishna reads as deep matte blue. Wife skin-only patch R−B medians were `102` at `(365,340)`, `149.5` at `(495,500)`, and `121` at `(1285,420)`; the image overall reads as earthy warm brown with a red-orange cast, not neon orange. Two samples exceed the approximate 120 guide.
- **Verdict: pass.** No viewer-noticeable defect under the stated failure threshold; the river tint and warm-skin patch variation are noted for the next composition pass. This remains unapproved.

### Stanza 4 — candidate v005

- **Verified SHA-256:** `fe5ab2a870f81ca7407d22f3d66290fd03cdcc24d67bb95181d1010229831bf4`
- **Review UTC:** 2026-11-28T06:42:58Z
- **Anatomy:** Krishna has one face, two attached arms and legs; Kaliya's connected coiled body supports multiple distinct hoods. Three wives remain distinct with connected tails. No fused bodies or duplicate people.
- **Faces:** Faces are clear and distinct; Krishna's forehead is plain.
- **Hands/feet:** Krishna's open gesture hand shows five digits; his lowered hand is closed. Both visible feet show five toes. Wives' prayer hands are joined; no visible digit error.
- **Clothing and cast:** Wives wear modest wraps. Krishna is listening calmly, with no sages or extra narrators. Several necklaces and armlets on Krishna are more elaborate than the character contract's band/feather and stated costume.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** The mapped `004.jpg` includes an unmentioned flute; the candidate omits it and depicts the devotional group beside subdued Kaliya. The plan's disclosed flute mismatch is present in the source.
- **Character/deity contract and skin:** Krishna remains deep matte blue. Wife skin patches at `(420,320)` and `(690,300)` measured R−B `121` and `108.5`; they read as natural warm brown.
- **Verdict: needs-fix.** The undisclosed necklace/armlet ornament on Krishna is clearly visible on the torso and upper arms (approximately `(1320–1480, 200–380)`).

### Stanza 5 — candidate v004

- **Verified SHA-256:** `a9042410e0dcd016a690dc7c389a37e2bc4f3cfab94a6e154a8d3b451d677afa`
- **Review UTC:** 2026-11-28T06:43:07Z
- **Anatomy:** Krishna's visible arms and legs are attached; naga wives have separate human torsos and tails. Kaliya is one connected serpent, with lowered hoods. No duplicate or malformed face visible.
- **Faces:** Krishna and the praying figures have distinct, readable faces; no apparent distortion.
- **Hands/feet:** Krishna's open gesture hand shows five digits; the other hand is relaxed and partly obscured. His feet are on the riverbank, clear of Kaliya; visible toes are five on each foot. Wives' hands are joined.
- **Clothing and cast:** Modest traditional clothing; Kaliya and wives surrender. Krishna's chest necklace/armlet are not disclosed for this scene or by his contract.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** The mapped `005.jpg` directly conflicts by showing Krishna standing on Kaliya. The candidate correctly shows Krishna on the bank with feet clear and Kaliya bowing; the plan's disclosed source mismatch is present in the photo, not repeated by the candidate.
- **Character/deity contract and skin:** Krishna reads as deep matte blue and has a plain forehead. Wife skin patch at `(1450,520)` measured R−B `112.5`, natural warm brown.
- **Verdict: needs-fix.** Remove the conspicuous undisclosed chest necklace and armlet (torso/upper arm at approximately `(300–500, 250–430)` in the original frame).

### Stanza 6 — candidate v005

- **Verified SHA-256:** `d530df410a68970ca69b1575dadff80720bc22676cbe1fc142e6c84334834f48`
- **Review UTC:** 2026-11-28T06:43:16Z
- **Anatomy:** Krishna has two attached arms and legs. Kaliya and the three departing naga wives are distinct; tails remain attached. No duplicated or fused bodies.
- **Faces:** Faces are coherent. A pale vertical U-shaped forehead mark is visible on Krishna (approximately `(335–365, 220–270)`), contrary to the plain-forehead contract.
- **Hands/feet:** Krishna's extended open hand shows five digits; his other hand is lowered. Both feet are visible with five toes each. The wives' figures are small; their hands/digits are not individually resolvable at native size and show no visible error.
- **Clothing and cast:** Modest traditional dress. Krishna's necklaces and armlets are not disclosed for this scene/contract.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** `006.jpg` is a departure cue; candidate shows Krishna gesturing toward an island while the serpent family departs, with no Garuda combat. The disclosed source limitation is present and handled.
- **Character/deity contract and skin:** Krishna reads as deep blue, but the forehead mark violates the contract. A skin-only wife patch at `(600,490)` measured R−B `156`; it reads orange rather than muted warm brown.
- **Verdict: needs-fix.** Remove the visible forehead mark and undisclosed Krishna ornaments; correct the orange naga-wife skin at the mid-left group.

### Stanza 7 — candidate v003

- **Verified SHA-256:** `53ae37e9083fb69f92960336aa6aadc5e70dd50c66a8511672b19429df90c1b9`
- **Review UTC:** 2026-11-28T06:43:25Z
- **Anatomy:** Krishna has one face, two attached arms and legs. Four distinct male gopas gather around him; no fused bodies or duplicate people.
- **Faces:** Krishna and the gopas have distinct faces. Several gopas have visible tears and relieved expressions.
- **Hands/feet:** Krishna's hands are in contact with the older gopa in an embrace, not open. Both visible Krishna feet show five toes. The small supporting figures' incidental digits are not all resolvable, with no visible hand error.
- **Clothing and cast:** The gopas are the correct cast and wear modest traditional clothing. Krishna wears the gifted cloth and painted gems; the jewelry is dense but not palace-like regalia.
- **Text/signature artifacts:** No screenshot, interface or readable text was copied into the candidate; no signature or watermark visible.
- **Scene/reference fidelity:** The mapped `007.jpg` is the disclosed text screenshot with a blurred inset and is unusable as a scene photo. Candidate ignores its interface and follows the canonical evening reunion and welcome.
- **Character/deity contract and skin:** Krishna is deep matte blue with plain forehead and feather. Gopa skin patches at `(650,510)` and `(900,500)` measured R−B `94.5` and `112.5`; they read as natural warm brown.
- **Verdict: pass.** The exact scene and cast are present, and no viewer-noticeable defect under the stated failure threshold was found. This remains unapproved.

### Stanza 8 — candidate v003

- **Verified SHA-256:** `af5d290cf70d1ce4fb980170c6c8b803db4ce957d1a678d01557308419933e08`
- **Review UTC:** 2026-11-28T06:43:58Z
- **Anatomy:** Krishna has one face and two attached arms and legs. Several sleeping gopas are distinct; no fused bodies or malformed faces.
- **Faces:** Krishna is calm with eyes closed; sleeping faces are coherent. Forehead is plain.
- **Hands/feet:** Krishna's visible open hand on the knee shows five digits; his second hand rests at his side. The visible foot at the refuge point shows five toes; the other foot is partly covered by the sleepers. No visible digit error.
- **Clothing and cast:** Sleeping gopas and refuge at Krishna's feet are present. Traditional dress is modest; a bare male upper torso is ordinary traditional dress. Krishna's large necklace and armlets are not disclosed for this scene/contract.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** The mapped `008.jpg` supports the night/fire context; it omits sleepers/refuge, which the plan explicitly requires. Candidate shows sleepers at Krishna's feet and fire at the far perimeter; no blue shafts. The disclosed source omission is present in the photo and corrected in the candidate.
- **Character/deity contract and skin:** Krishna is deep matte blue. Gopa skin patch at `(1250,520)` measured R−B `118`; it reads as natural warm brown.
- **Verdict: needs-fix.** Remove Krishna's clearly visible undisclosed necklace and armlet set (chest/upper arm, approximately `(200–650, 300–600)`).

### Stanza 9 — candidate v007

- **Verified SHA-256:** `10fa83940c234482cfbf8e4a668d0476b1f5af0333bff85ae1a499cb72004812`
- **Review UTC:** 2026-11-28T06:44:07Z
- **Anatomy:** Krishna has one coherent face, two attached arms and legs. Gopas are distinct; open fire stream is one continuous curl entering the mouth. No fused bodies or duplicated people.
- **Faces:** Krishna's face is coherent and composed, with a plain forehead. Gopa faces are distinct.
- **Hands/feet:** Krishna's two visible resting hands each show five separated digits. His visible foot shows five toes. The foreground gopa's open appeal hand shows five digits; the other open/raised hands show no visible anomaly.
- **Clothing and cast:** Gopas wear modest dhotis/shawls; bare upper torsos are ordinary traditional dress. Krishna wears necklaces and armlets not disclosed for this scene/contract.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** The mapped `009.jpg` depicts fire but not the swallowing action or awakened cries. Candidate supplies both the continuous entering flame and calling gopas, as required; the source limitation is disclosed and addressed.
- **Character/deity contract and skin:** Krishna reads as deep matte blue with a plain forehead. Gopa patch at `(1120,518)` measured R−B `115`; it reads as natural warm brown.
- **Verdict: needs-fix.** Remove Krishna’s clearly visible undisclosed necklace/armlets (torso/upper arms, approximately `(210–570, 390–620)`).

### Stanza 10 — candidate v002

- **Verified SHA-256:** `0acc98152e46b62e934115aa6f52874cc9aa75b085e429f7e261ecd37e75f84e`
- **Review UTC:** 2026-11-28T06:44:16Z
- **Anatomy:** Krishna has one face, two attached arms and legs. The small gopa group is distinct; no duplicate people or malformed faces.
- **Faces:** Krishna's face is coherent and youthful; forehead is plain. The three visible gopa faces differ.
- **Hands/feet:** Krishna's visible hand at his chin is partly obscured; his other visible hand shows five separated fingers. The first gopa's open gesture hand shows five digits; joined prayer hands are not open. Krishna's visible foot shows five toes; the second foot is obscured by the dhoti.
- **Clothing and cast:** Modest traditional dress. Krishna wears layered necklaces and armlets not disclosed for this stanza or contract.
- **Text/signature artifacts:** None visible in the ash/ground, foliage, water or corners.
- **Scene/reference fidelity:** The mapped `010.jpg` is the disclosed symbolic flute close-up; candidate omits the flute and shows the quiet aftermath with gopas praising Krishna. A small ochre remnant sits on the ground; no glow or beams. The disclosed source mismatch is present in the photo and handled.
- **Character/deity contract and skin:** Krishna reads as deep matte blue. Gopa patch at `(1100,330)` measured R−B `109`; it reads as natural warm brown.
- **Verdict: needs-fix.** Remove Krishna's undisclosed layered necklace and armlets (chest/upper arms, approximately `(300–650, 300–560)`).

## Recommendation and captain-call inventory

Revise every `needs-fix` candidate before any later approval review. Stanza 3 passes this visual gate for its exact checksum, with the strong red river tint and warm-skin variation recorded as observations. This review does not approve artwork or modify `art/approved/`.

The captain-call inventory for this review is empty. The standing pending art approval remains unchanged and is not a decision raised by this review.

Completion evidence: candidate and contract hash checks passed as listed above; source-map and caption hashes are recorded; review is read-only. Scratch images and checksum lists remain under this disposable worktree's `.review-scratch/` only. No candidate, source photo, master, approval manifest, project metadata, or existing review record was changed or read.
