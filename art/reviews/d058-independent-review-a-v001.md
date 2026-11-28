# D058 landscape candidate review (independent)

## Scope, method, and result

I independently inspected each selected landscape candidate at native resolution and reviewed enlarged, focused crops for faces, bodies, hands, feet, cattle, and deity identity. I compared scenes with the frozen final plan, the mapped numbered intake photos and captions, the series bible, and the gopas and Krishna character contracts. The images remain unapproved; this report is an independent exact-checksum review, not an approval decision.

Review time for each candidate: **2026-11-28 07:30:06 UTC**. Candidate dimensions were read with `identify`; each is native landscape at 1672×941 except stanza 7 and 10 at 1671×941. Crops and scratch views were written only under the reviewer worktree's `.review-scratch-d058/`; the original candidates, intake photos, frozen plan, contracts, and approval data were read only. Full images were opened individually, not cleared from contact sheets. Skin medians below are from 21×21-pixel patches selected wholly inside exposed gopa skin; `R−B` is the median red channel minus the median blue channel. The guide is approximate, not a verdict threshold.

### Contract and source hashes read

| File | SHA-256 |
| --- | --- |
| Frozen final plan `data/d058-production/review-contract-a/art/plans/d058.json` | `6687625f2a49c4c37a583e57cb1a572fdf2f1744ecdb5c16249771688c73ff35` |
| Frozen series bible `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen gopas contract `.../art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| Frozen Krishna contract `.../art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `content/sources/d058/reference-map.json` | `49754e97d189fef635f66b0e17896c1a77a94b541bf9d1f3c7bfadfb7d4643b8` |
| Requested `intake/D058/photo-captions.txt` | **Absent at the requested path; no hash available.** The dated file `intake/D058/photo-captions-2026-11-27.txt` was present and its SHA-256 is `ef05344d1cebcc39ca4dfa344000576257af106bf9ae72c64ff5149a5fd9131c`. Its stanza captions map #1–#10 to photos 001–010. |

All four frozen contract hashes matched the expected values. All ten candidate checks passed `sha256sum -c` against a manifest generated programmatically from the requested selection and expected hashes. The numbered local reference photos and the corresponding numbered OneDrive photos were present; each pair had identical SHA-256. The reference map maps stanza `n` to `intake/D058/00n.jpg` (lines 12–113); the frozen plan's `source_mapping` records any disclosed mismatch and each candidate path/hash (plan lines 94–651). The content file provides the canonical stanza context (for example Sanskrit stanza 10 at `content/daskams/d058.json:169–175`).

Evidence and project rules: `STUDIO.md:33–34` calls for native-resolution and focused visual inspection and reserves art approval for explicit user approval. Krishna's contract says deep matte blue, unmarked forehead, one simple low gold band and one feather, and ordinary one-face/two-arm/two-leg anatomy (`character.json:8–13,48`). The gopas contract calls for distinct faces, varied warm Indian mural pigments, ordinary proportions, muted traditional clothing, and a small non-duplicated group (`character.json:17–21`). The plan stanza references below are the frozen file lines reported in the table.

### Image-specific findings

#### Stanza 1 — v003 — plan lines 94–148 — verdict: **pass**

SHA-256: `e0fc6fc80a1cba3cd2ea93d134203f998cda848b03009e966d1dd5e9111cc89d`

- **Anatomy:** Krishna and four distinct gopas have connected, proportionate limbs; the grazing cows remain separate, coherent animals. No duplicate or fused person or animal is visible.
- **Faces:** Krishna and the nearby boys have readable, distinct, normally formed faces; no distorted face is visible.
- **Hands/feet:** Krishna's two clearly open hands each show a thumb and four fingers; his two visible feet each show five toe tips. The gopa's raised palm and the foreground reaching palm each show five digits. Other gopa hands are closed or partly occluded; no visible count error.
- **Clothing/cast:** Simple cream/olive dhotis and wraps; bare male upper torsos are ordinary traditional dress. The small gopa group and farther cattle fit the plan.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found, including the ground and corners.
- **Scene/reference fidelity:** Photo 001 and caption #1 supply the play-and-cattle context. Candidate shows Krishna playing with the boys as cattle graze farther into layered woodland; it correctly follows the plan's cows-wandering moment and does not introduce Pralamba action.
- **Character/deity contract:** Krishna is youthful, deep matte blue, with one face, two arms, yellow dhoti, red-orange wrap, a low band and one feather; forehead appears plain. The sampled gopa skin patch at `(155,390)` had median RGB `(157,100,54)`, `R−B=103`; it reads as natural warm brown, not orange. Ochre necklace/armlet/bangles are restrained painted ornaments.

#### Stanza 2 — v001 — plan lines 151–199 — verdict: **pass**

SHA-256: `02e7d70dfa63c8fb01234c03f894499f1a33295448c97ef0ed026a6a86aff0eb`

- **Anatomy:** Cattle-only scene, as required. The enlarged herd views show distinct standing and recumbent bodies with naturally attached legs, heads, horns, ears, and tails; no malformed or duplicated animal is visible. Distant hooves are too small for toe detail and show no visible fault.
- **Faces:** Resolved cow muzzles and eyes are coherent; no human or deity face is present.
- **Hands/feet:** No hands. Resolved cattle legs end in distinct, proportionate hooves; no visibly extra or missing leg.
- **Clothing/cast:** No people or clothing; the herd is a small group of ordinary cattle.
- **Text/signature artifacts:** No text or signature artifacts found in the sky, ground, or corners.
- **Scene/reference fidelity:** Photo 002 shows cattle resting beneath a tree. Candidate uses a dry, sparse summer clearing and thin shade; the still, thirsty herd matches the plan and caption.
- **Character/deity contract:** No Krishna or gopa character appears; no deity contract applies.

#### Stanza 3 — v004 — plan lines 203–254 — verdict: **pass**

SHA-256: `4697e59e1a410138ef23c286780e9f78beb5400a2f75e3fff0bfd674d8204af2`

- **Anatomy:** Krishna and three gopas are distinct, connected figures. The separated cattle have coherent bodies and legs; the small calf remains a recognizable animal. Fire fronts stay beyond the group.
- **Faces:** The four human faces are legible and normally formed; no duplicate face or body appears.
- **Hands/feet:** Krishna's open presenting hand shows five digits; the gopa's open gesture also shows five. Krishna's two visible feet show five toe tips each. Other hands are closed or relaxed, without visible digit errors.
- **Clothing/cast:** Cream and muted red/olive dhotis and wraps; bare upper torsos are ordinary dress. The small group and cattle suit the discovery scene.
- **Text/signature artifacts:** No text, signature, watermark, or logo visible, including lower grass and image edges.
- **Scene/reference fidelity:** Photo 003 depicts cows and fire; candidate shows Krishna and companions finding cattle in tall Munja grass as small fire fronts appear at the distant edges, without burns or a completed rescue.
- **Character/deity contract:** Krishna is youthful, deep blue, one-faced and two-armed, in the expected yellow dhoti and red-orange shawl, with plain forehead and simple band/feather. Gopa patch `(210,360)` median RGB `(153,89,43)`, `R−B=110`; natural warm brown, not orange. Gold accents are painted ochre.

#### Stanza 4 — v003 — plan lines 260–311 — verdict: **pass**

SHA-256: `d2f70af151ca7724aae7efe5d87b1dbf64e8776f3b31be2991128aa6f7f12a7a`

- **Anatomy:** Seated gopas and Krishna have connected arms and legs; the nearby cows and calves are distinct and coherent. No injury, duplicate, or fused body is visible.
- **Faces:** Krishna's calm face and the listening gopas' faces are recognizable and unwarped.
- **Hands/feet:** Krishna's raised open hand shows a thumb and four fingers; the resting hand has four separated fingers and an occluded thumb. The gopa's visible open palm shows five digits. Resolved toes on visible feet are five per foot; partly covered toes are not ambiguous defects.
- **Clothing/cast:** Modest muted dhotis and shawls; exposed male torsos are ordinary dress. Cows gather close as the plan requests.
- **Text/signature artifacts:** No text, signature, logo, or watermark at corners, foliage, water, or ground.
- **Scene/reference fidelity:** Photo 004 has fire and Krishna with the cattle. Candidate gathers gopas and cows around Krishna in trust and keeps the visible fire beyond a clear foreground gap, with no injuries.
- **Character/deity contract:** Krishna has one face, two arms, deep matte blue skin, yellow dhoti, red-orange shawl, simple feather band, and no forehead mark. Gopa patch `(365,375)` median RGB `(166,96,47)`, `R−B=119`; natural warm brown. The ornaments are ochre-painted and restrained.

#### Stanza 5 — v004 — plan lines 317–368 — verdict: **pass**

SHA-256: `c8bc5940c82ca9a791ddda12b73bb2d3fcd6f65a40df77c876170f971abf2a1d`

- **Anatomy:** One physical Krishna addresses four returned gopas beneath the banyan; all visible bodies and limbs remain connected and proportionate. No second Krishna or fused figure.
- **Faces:** Krishna and the boys have clear, distinct, relaxed faces; the gopas' closed eyes read as intentional.
- **Hands/feet:** Krishna's visible open hand shows five digits. The boys' hands rest against heads or laps rather than forming ambiguous open palms. His one clearly visible foot shows five toes; resolved gopa feet also show five toes. Other feet are covered by seated poses.
- **Clothing/cast:** Simple cream/olive/maroon wraps and dhotis, with bare male torsos in ordinary dress; no exposed or sexualized framing.
- **Text/signature artifacts:** No text, signature, watermark, or logo found in the tree, water, or corners.
- **Scene/reference fidelity:** The plan-disclosed deviation is present: photo 005 contains two similar central youths, unlike the stanza's one Krishna and returned group. The candidate follows the canonical scene: one Krishna under a banyan, eyes closed among the gopas, with the fire absent.
- **Character/deity contract:** Krishna's youthful blue identity, low feather band, plain forehead, yellow dhoti and red-orange shawl are consistent; ornaments remain painted ochre. Gopa patch `(195,375)` median RGB `(165,93,41)`, `R−B=124`; natural warm brown with an amber cast, not visibly orange.

#### Stanza 6 — v003 — plan lines 374–425 — verdict: **pass**

SHA-256: `f9708b23fbe039569a763ffb2b43c7818dff1b4dc76b16e06af3ac07bae46d23`

- **Anatomy:** Krishna sits with two attached arms; three gopas and the small calf are distinct. The visible calf's head, body, and legs join coherently. No accidental duplicate or fusion.
- **Faces:** Krishna smiles naturally; each nearby gopa has a separate, readable face.
- **Hands/feet:** Krishna's presented open palm has five digits; the relaxed lowered hand has four distinct visible fingers and an occluded thumb. The gopa's gesturing palm has five digits. Krishna's feet are covered by the seated pose; no unresolved toe fragment is visible.
- **Clothing/cast:** Muted traditional wraps/dhotis; bare male torsos are ordinary dress. Pink Pāṭala-like flowers are clearly visible across the summer forest.
- **Text/signature artifacts:** No text or signature artifact found among flowers, foliage, river, or corners.
- **Scene/reference fidelity:** The plan-disclosed deviation is present: photo 006 adds flute-playing and a deer not stated in the verse. The candidate depicts Krishna receiving praise among gopas and flowers and omits both additions.
- **Character/deity contract:** Krishna is youthful and blue with one face, two arms, plain forehead, single feather, low band, expected clothing, and restrained ochre ornaments. Gopa patch `(420,330)` median RGB `(176,102,45)`, `R−B=131`; visually it reads as warm sienna-brown with the strongest orange warmth in this set, but not as a glaring orange skin tone.

#### Stanza 7 — v002 — plan lines 431–482 — verdict: **needs-fix**

SHA-256: `66a4da82c77f36ce0f7ab5fc7446b6c41be291664714d2d28f4bf47cd03275d6`

- **Anatomy:** Krishna is one normally proportioned figure with one face, two attached arms, and the visible legs/feet connected. No duplicate or malformed figure.
- **Faces:** The face is coherent and calm; no distortion or duplicate features.
- **Hands/feet:** The hand on the raised knee shows four distinct fingers and a partly occluded thumb; the cheek-side hand is mostly occluded. Both visible feet resolve to five toes each. No visible digit defect.
- **Clothing/cast:** Krishna is alone in yellow dhoti and red-orange wrap; no unplanned cast member or exposed-skin issue.
- **Text/signature artifacts:** No text, signature, or watermark visible in river, ground, sky, or corners.
- **Scene/reference fidelity:** The plan-disclosed deviation is present: photo 007 is a Shiva and liṅga devotional image, not Krishna at the Yamuna. Candidate depicts Krishna alone beside a dry summer river as planned.
- **Character/deity contract:** **Defect:** Krishna's headwear at approximately pixels `x=414–515, y=150–230` is a conspicuously layered, beaded gold coronet/crown above the required simple low band. Its tiered decorative form is visible at full-image scale and exceeds the headwear contract. Skin reads deep matte blue; no forehead mark is visible. This is the only needs-fix finding.

#### Stanza 8 — v003 — plan lines 488–539 — verdict: **pass**

SHA-256: `62c528a4037f555995571e4da447403787bec3b412299d0d376519b7e57e2d1a`

- **Anatomy:** Krishna, three seated gopas, and the cattle inside the cave are separate and connected; no fused bodies or duplicate people. The cattle's visible heads and bodies are naturally formed; small/occluded hooves do not show a fault.
- **Faces:** Krishna's profile and the gopas' faces are clear and distinct.
- **Hands/feet:** Krishna's open presenting palm shows five digits; the resting hand shows five distinct fingers where exposed. Gopa hands are resting or propping heads; no malformed hand. Seated drapery mostly covers feet, with no visible toe anomaly.
- **Clothing/cast:** Simple traditional gopa wraps and dhotis; bare torsos are ordinary. Krishna retains expected yellow and muted red-orange clothing.
- **Text/signature artifacts:** No text or signature artifacts found in the cave, rain, stream, ground, or corners.
- **Scene/reference fidelity:** The plan-disclosed deviation is present: photo 008 depicts Krishna lifting Govardhana; stanza 8 instead describes residence in mountain caves. Candidate shows comfortable cave shelter, cattle and gopas, monsoon outside, and one natural lightning shape; no hill-lifting action.
- **Character/deity contract:** Krishna remains youthful, deep matte blue, plain forehead, one low band and feather. Gopa patch `(245,500)` median RGB `(164,93,41)`, `R−B=123`; natural warm brown, with no conspicuous orange cast. Gold is matte ochre.

#### Stanza 9 — v002 — plan lines 545–595 — verdict: **needs-fix**

SHA-256: `0f34d8cf22f7c92dc6c759ca48452ca60ee19286ba2167a337225f48124ccc0d`

- **Anatomy:** One seated Krishna has connected, ordinary human limbs; the peacocks are distinct with coherent necks, bodies, and legs. No second Krishna or humanoid Govardhana.
- **Faces:** Krishna's face is normally formed; peacock heads and beaks are coherent.
- **Hands/feet:** Both hands resting on the knees show five digits each. Both visible feet show five toe tips each. No anatomy defect apart from the contract mark below.
- **Clothing/cast:** Yellow dhoti and red-orange shawl are modest; peacocks cluster outside the cave, and white blossoms are scattered to Krishna's feet.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or text-like sound marks visible in the foliage, ground, cave, or corners.
- **Scene/reference fidelity:** The plan-disclosed deviation is present: photo 009 adds flute-playing and deer and omits the cave. Candidate follows the plan's cave, peacocks, and flower offering; no flute or deer is added.
- **Character/deity contract:** **Defect:** A pale gold-white U-shaped tilak is visible on Krishna's forehead at approximately pixels `x=1073–1098, y=270–316`. The contract requires a plain, unmarked forehead, so this face-level mark is conspicuous to a full-image viewer. The skin reads cool medium blue rather than orange. Band/feather and restrained painted ornaments otherwise fit. This is the only needs-fix finding.

#### Stanza 10 — v002 — plan lines 601–651 — verdict: **needs-fix**

SHA-256: `37048b271c394fce934daba0da782ff4996f8d84b6121bfdd17087664d1071b1`

- **Anatomy:** Krishna walks among distinct cows; his two arms and legs attach naturally. The partly edge-cropped cow at the left edge is a peripheral figure running naturally off the frame, not a malformed body. Other visible cows have coherent bodies and four legs where resolved.
- **Faces:** Krishna's face is serene and correctly formed; visible cow heads and muzzles are proportionate.
- **Hands/feet:** The outstretched open palm shows five digits; the lowered hand has five visible finger forms. Both visible feet show five toe tips. Distant cattle feet are too small for toe detail and show no visible error.
- **Clothing/cast:** Krishna wears the expected yellow dhoti and red-orange shawl; the cattle are the only other cast. No inappropriate exposure.
- **Text/signature artifacts:** No text, signature, logo, or watermark found in stream, foliage, ground, or corners.
- **Scene/reference fidelity:** The plan-disclosed seasonal deviation is present: the caption says spring while the canonical Sanskrit says śarad/autumn; the source image is seasonally ambiguous. Candidate follows the plan with autumn foliage, grazing cows, open sky, and clear stream, and shows Krishna walking as requested.
- **Character/deity contract:** **Defect:** The gold headwear at approximately pixels `x=507–615, y=132–212` is a broad, multi-row beaded coronet with a central ornament, visibly more elaborate than the contract's single simple low band. The contrast is apparent at full-image scale. Krishna's forehead is plain, skin reads deep matte blue, and his other ochre ornaments remain restrained. This is the only needs-fix finding.

## Recommendation and completion state

Retain the exact-version independent passes for stanzas 1–6 and 8 as visual-review evidence only. Regenerate new versions for stanzas 7, 9, and 10 to correct the visible headwear/forehead contract defects, then reinspect those new checksums against the same frozen contract. No image is approved by this report; explicit user approval remains necessary before any approval-manifest change.

Captain-call inventory for this review: **empty**. The pending captain art approval remains the standing state and is not a decision raised by this review. This report records only visible defects and recommendations that do not require a new captain choice.

## Commands and evidence trail

- Candidate SHA verification: a Python script generated the expected-checksum list from the assigned ten path/hash pairs; `sha256sum -c` reported `OK` for all ten candidates. The same procedure verified the four frozen contract files; all matched.
- Hash collection: `sha256sum` on the reference map and dated caption file; numbered-photo SHA-256 comparison between local intake and the permitted OneDrive mirror showed identical hashes for photos 001–010.
- Dimensions: `identify -format '%f %wx%h\n'` on all ten selected candidate files.
- Visual review: each original candidate and mapped reference photo opened individually with the local image viewer; enlarged `magick` crops saved to the isolated worktree directory `.review-scratch-d058/` and inspected for anatomy, faces, extremities, and scene-specific contract details. Skin values were calculated from selected 21×21 RGB patches with ImageMagick raw-pixel output and Python channel medians.
- Read-only scope: no existing review records/reports, producer review notes, approval manifest, or task status/evidence files were opened. No project file, candidate, master, or approval manifest was changed. Only this report and the required task status were written outside the worktree.
