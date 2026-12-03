# D061 independent landscape candidate review

## Scope and method

I independently reviewed the ten selected landscape candidates against the byte-frozen D061 plan, its bound series and character contracts, the canonical chapter content, and the numbered reference photos. This is a checksum-bound visual review only. It does not approve any artwork; all ten candidates remain unapproved.

All candidate files were verified with:

```sh
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d061-review-a/expected.sha256
```

Every one of the ten entries returned `OK`. I inspected each full 1672×941 candidate at native resolution, then made focused face, hand, foot, torso and group crops under this worktree's `.review-scratch/` directory using ImageMagick `magick -crop ... +repage <absolute-scratch-path>`. No source candidate or reference was edited. `identify -format '%f %wx%h\n'` confirmed all ten candidate dimensions. I also inspected the numbered JPG reference set in both the local `intake/D061/` and the provided OneDrive intake directory. Each stanza maps one-to-one to photo `001.jpg` through `010.jpg`.

Final per-image review time (UTC) for this batch: **2026-12-03T01:28:40Z**. The exact plan SHA-256 below is the binding plan hash for every verdict.

## Contract and source hashes

All eight frozen contract files matched their expected SHA-256 values:

| File read | Actual SHA-256 |
|---|---|
| `data/d061-production/review-contract-a/art/plans/d061.json` | `164573d77c2c2f7d0bd9d658cce8e92261cd6d185d734b390418de3a2e09c948` |
| `data/d061-production/review-contract-a/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `data/d061-production/review-contract-a/art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `data/d061-production/review-contract-a/art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `data/d061-production/review-contract-a/art/bible/characters/d057-vraja-boys/character.json` | `88a827c1f5cd95b8fe2435edf1e5c458d27f30e96b18dbe681c086ee6b40b07d` |
| `data/d061-production/review-contract-a/art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `data/d061-production/review-contract-a/art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `data/d061-production/review-contract-a/art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |

Read-only source file checks:

- `content/sources/d061/reference-map.json`: `02bf4967fc469af5409987b3f2da10317cd73381a851baa6a260f5c8d9f942bd`.
- `content/sources/d061/photo-captions.txt`: **absent** at the specified path, so it has no hash to report. The plan's caption anchors and caption/reference assessments remain available in the frozen plan; I did not substitute another captions file.

The corresponding evidence is in the frozen plan stanza records (`d061.json`: S1 lines 62–95; S2 116–150; S3 171–203; S4 223–257; S5 277–312; S6 332–367; S7 387–421; S8 442–476; S9 497–531; S10 552–586), reference map image entries (lines 12–113), and chapter stanzas (`content/daskams/d061.json`: stanza records begin at lines 16, 33, 50, 67, 84, 101, 118, 135, 152 and 169). Contract rules read include series rendering/avoid rules (`series.json`: lines 6–21, 34–50); brown-skin tolerance (`series-amendment-v001.json`: lines 8–13); Krishna identity/forehead/anatomy (`character-v002.json`: lines 7–13 and 48–56); and the Brahmin, cowherd-boy and gopika face, skin, anatomy and clothing rules (their `character.json` files, respectively lines 18–25, 15–26 and 15–25).

For warm-brown human skin, I sampled skin-only 32×32 pixel patches from each image and calculated the median of per-pixel R−B values from the native PNG pixel data. Values are reported by original image coordinate in each review below. S9 is near the relaxed limit but still reads visibly warm brown. The S6 patch is above the captain's limit and visibly orange/copper.

## Per-candidate findings

### Stanza 1 — v002

- Candidate: `artifacts/d061/s001/landscape/candidate-v002.png`; SHA-256 `92079a104061c20d7a6ae874d2f1bbb741eff105b76d31fa307668f533e4360c`.
- Review time: 2026-12-03T01:28:40Z. Binding plan: `d061.json` SHA-256 `164573d77c2c2f7d0bd9d658cce8e92261cd6d185d734b390418de3a2e09c948`.
- Anatomy: Krishna and three boys have connected, ordinary two-arm/two-leg anatomy; no malformed or duplicated people. The figures' movement reads clearly.
- Faces: Krishna's youthful face and the boys' separate faces are intact and visible; no undeclared facial marks.
- Hands/feet: Both clearly open palms (Krishna's and the boy gesturing at his right) show five digits each. Eight fully visible feet on Krishna and the three walking boys show five toes each.
- Clothing and cast: Traditional modest dhotis and wraps; boys' bare upper torsos are ordinary dress. The distant cattle are extra to this plan.
- Text/signature artifacts: None visible in the sky, foliage, ground or corners.
- Scene and reference fidelity: The forest path and pasture suit the journey. Photo 001 itself shows Krishna with Balarama, cows and gopas, and the plan explicitly identifies Balarama and cows as caption additions to omit (`d061.json:95`). The candidate nevertheless shows four cattle in the right midground, approximately x=1320–1640, y=250–440. This is a visible departure from the specified composition, not merely a reference detail.
- Character/deity contract: Krishna has one face, one feather and low band, a bare forehead, yellow dhoti, red-orange shawl and deep matte blue skin. The 32×32 human patch at (550,330) has median R−B **134** and reads warm brown.
- **Verdict: needs-fix** — the conspicuous midground cattle conflict with the plan's explicit omission of them.

### Stanza 2 — v002

- Candidate: `artifacts/d061/s002/landscape/candidate-v002.png`; SHA-256 `c7b9e986b3c253aacec8cb338775e4c5e5e851febe753c2b254fb751821519ea`.
- Review time: 2026-12-03T01:28:40Z. Binding plan hash as above.
- Anatomy: Krishna, the boys and the background ritualists are distinct and connected; no obvious duplicated or fused figures.
- Faces: Krishna's face is youthful and calm; visible boy and priest faces are recognizable. No uncontracted forehead marks were visible on the priests at the inspected native detail.
- Hands/feet: Krishna's directing hand and each clearly visible boy gesture have five digits. Fully visible toes on foreground figures resolve to five; seated and overlapped feet are partly hidden by pose.
- Clothing and cast: Modest cowherd clothing and cream/ochre priestly dress; the bare male torsos are ordinary traditional dress. The small yajna group is present beyond the boys.
- Text/signature artifacts: None visible, including the water and lower corners.
- Scene and reference fidelity: The tired boys gather around Krishna, who directs them toward the distant yajna and Brahmins. The mapped photo 002 is the wooded waterside scene; its reflection and exact grouping are not copied, as the plan says they are nonbinding (`d061.json:150`).
- Character/deity contract: Krishna has a bare forehead, low band and single feather, yellow dhoti, red-orange shawl and matte indigo-blue skin. The 32×32 human patch at (100,350) has median R−B **128**, visibly warm brown.
- **Verdict: pass**.

### Stanza 3 — v003

- Candidate: `artifacts/d061/s003/landscape/candidate-v003.png`; SHA-256 `abdee1346d9c6eec42a6283b552a71a5f13e51ee6a41a5b770e651d03b7a090d`.
- Review time: 2026-12-03T01:28:40Z. Binding plan hash as above.
- Anatomy: Two boys address a distinct group of seated Brahmins; no malformed, fused or duplicated bodies. The visible boys' limbs connect naturally.
- Faces: The boys' expressions read as a polite request; the priests remain focused on ritual. One central priest has three bright horizontal strokes across his forehead, around x=930–985, y=155–195. This is a character mark not disclosed by the plan or Brahmin contract.
- Hands/feet: The gesturing boy's two open hands show five digits each. Four fully visible feet on the two boys show five toes each; seated priests' lower limbs are covered or occluded.
- Clothing and cast: Boys wear modest cowherd wraps; priests wear traditional cream cloth and sacred threads. No exposed skin beyond ordinary male traditional dress.
- Text/signature artifacts: None visible in the foliage, fire surrounds, ground or frame corners.
- Scene and reference fidelity: Two boys ask at the forest yajna while priests continue the ritual. Photo 003 shows priests and fire but omits the boys and their unanswered request; the candidate correctly follows the plan's canonical scene (`d061.json:202–203`).
- Character/deity contract: No Krishna is depicted. The sampled boy skin patch at (320,330), 32×32, has median R−B **132** and reads warm brown. The unlisted forehead strokes are the sole observed contract defect.
- **Verdict: needs-fix** — the bright tripundra-like mark on the central priest's forehead is visible at full-image scale and is not disclosed for this character.

### Stanza 4 — v002

- Candidate: `artifacts/d061/s004/landscape/candidate-v002.png`; SHA-256 `4bfcbc4810c402942a6b086cce23c27314eeecf724cfce6e725adccec910a1dd`.
- Review time: 2026-12-03T01:28:40Z. Binding plan hash as above.
- Anatomy: Four disappointed boys stand before seated Krishna. The visible bodies and limbs are connected; no duplicates or deformation.
- Faces: Boys look subdued; Krishna is calm. Krishna's forehead bears a small traditional U-shaped namam, allowed by the bound v002 Krishna contract.
- Hands/feet: The boy's two open explaining hands and Krishna's two hands resting on his knees each show five digits where visible. Ten full feet across Krishna and the four boys show five toes each.
- Clothing and cast: Muted wraps and dhotis are modest; Krishna's ochre-gold bands are restrained. No excess jewelry or exposed skin beyond ordinary traditional dress.
- Text/signature artifacts: None visible in sky, river, plants, ground or corners.
- Scene and reference fidelity: The disappointed boys have returned and Krishna listens beneath trees. Photo 004 includes extra surrounding gopis and offerings; the candidate omits these and does not copy its broad gathering.
- Character/deity contract: Krishna has one face, ordinary two-arm anatomy, low band and single feather, yellow dhoti and red-orange shawl. Human patch at (120,350), 32×32, median R−B **129**, reads warm brown; Krishna remains deep matte blue.
- **Verdict: pass**.

### Stanza 5 — v002

- Candidate: `artifacts/d061/s005/landscape/candidate-v002.png`; SHA-256 `ed9d231cc87195659c74bd73066cc980a8ad392add7324abe4e1731093fd01cb`.
- Review time: 2026-12-03T01:28:40Z. Binding plan hash as above.
- Anatomy: Krishna, the approaching boys and the women at the household are individually distinct with connected limbs; no duplication or malformed faces.
- Faces: Expressions remain natural and readable. A small dark bindi-like dot is visible on the forehead of the red-sari woman in the right doorway, approximately x=1505–1530, y=155–190. No forehead mark is disclosed for this gopika group.
- Hands/feet: Krishna's open directing palm and the gesturing boy's raised palm show five digits each. Full feet of the walking boys and Krishna resolve to five toes; the seated peripheral boy at the lower-left edge is partly cropped, with no key face extremity cut off.
- Clothing and cast: The gopikas wear modest village saris and restrained jewelry; boys wear modest dhotis. No sexualized framing or excessive jewelry.
- Text/signature artifacts: None visible in the house walls, ground, foliage or corners.
- Scene and reference fidelity: Krishna directs the boys toward household women, who listen from the doorway. Photo 005 shows women carrying vessels but not the boys' request; the candidate follows the plan rather than reproducing that mismatch (`d061.json:311–312`).
- Character/deity contract: Krishna has a bare forehead and restrained identity ornaments. Human patch at (840,450), 32×32, median R−B **137**, reads warm brown. The gopika's forehead dot is outside the disclosed character/scene contract.
- **Verdict: needs-fix** — the small but visible, undeclared forehead mark on the doorway woman's face is a reportable mark under the review rule.

### Stanza 6 — v002

- Candidate: `artifacts/d061/s006/landscape/candidate-v002.png`; SHA-256 `5295aa7aa8054e65d4845c1f0e2ee3cdab4761e6edee867f2b122fa325118a22`.
- Review time: 2026-12-03T01:28:40Z. Binding plan hash as above.
- Anatomy: Five food-carrying women and the two household men have distinct, connected bodies; no malformed or duplicated figures. The men do not appear to use force.
- Faces: Women look toward Krishna; the two men have distinct faces. Both men's foreheads carry three white horizontal strokes, approximately x=45–110, y=205–255 and x=250–310, y=160–205. The plan and Brahmin group contract do not disclose these facial marks.
- Hands/feet: The men's visible gesturing hands each show five digits; dish-holding hands are connected and plausible. Toes are five where feet are fully visible; several are covered by sari hems or overlap.
- Clothing and cast: Women are fully and modestly dressed and carry covered dishes. Men wear traditional dhotis and upper cloths. No sexualized framing.
- Text/signature artifacts: None visible in the house, forest path, water, ground or corners.
- Scene and reference fidelity: Women hurry from the household carrying covered food; a husband and elder remain at the house edge. Photo 006 broadly fits the offering journey, though its exact dish count is not binding (`d061.json:366–367`).
- Character/deity contract: No Krishna is physically shown. A skin-only 32×32 patch on the left man's exposed arm at (200,400) measures median R−B **180.5** and visibly reads orange/copper, above the captain's approximately 140–145 tolerance. The forehead strokes are also undisclosed.
- **Verdict: needs-fix** — the orange/copper arm patch exceeds the bound skin limit, and both men's visible forehead marks are undisclosed.

### Stanza 7 — v004

- Candidate: `artifacts/d061/s007/landscape/candidate-v004.png`; SHA-256 `40c0e89524e592ae574c331bfb2aa48f68c451682f0e5e7e831ff639bf382a1e`.
- Review time: 2026-12-03T01:28:40Z. Binding plan hash as above.
- Anatomy: Krishna's arm rests across one distinct friend's shoulder; the other arm extends forward. Both remain attached and the friend has ordinary proportions. The three wives are distinct; no duplicate bodies.
- Faces: Krishna's small U-shaped namam is allowed. His visible earrings match the verse; no oversized forehead mark or tall crown. The friend and wives have intact faces.
- Hands/feet: Krishna's open forward palm shows five digits; the shoulder-resting hand is partly occluded by the friend but joins naturally. Four full feet on Krishna and his friend show five toes each.
- Clothing and cast: The friend has a bare upper torso in ordinary traditional dress, an observation rather than a defect. Wives wear modest village saris and restrained jewelry.
- Text/signature artifacts: None visible in the river, foliage, ground or corners.
- Scene and reference fidelity: The wives gaze at Krishna beside his friend, with the arm-over-shoulder moment clearly present. Photo 007 instead shows a flute portrait with ornate headwear and a forehead mark; those disclosed reference deviations are absent here (`d061.json:421`).
- Character/deity contract: Krishna is youthful, one-faced and two-armed, with low band, single feather, deep matte blue skin and yellow/red-orange clothing. The human patch at (300,340), 32×32, median R−B **130**, reads warm brown.
- **Verdict: pass**.

### Stanza 8 — v005

- Candidate: `artifacts/d061/s008/landscape/candidate-v005.png`; SHA-256 `82031fdabe7e8001fb387c5c28ecb52e7ea67575dac9b27e6982a88dc8ab02ae`.
- Review time: 2026-12-03T01:28:40Z. Binding plan hash as above.
- Anatomy: One wife is held at the hand by her husband and turns inward in meditation. Her visible arm and chest hand connect naturally; the inward Krishna is a small devotional vision, not a second physical body.
- Faces: The woman's eyes are closed and her face is intact. A short orange stroke on her forehead, approximately x=745–780, y=235–270, is plainly visible and is not a disclosed mark. The vision Krishna's small U-shaped namam is allowed.
- Hands/feet: The woman's hand at her chest shows five fingers; the held hands overlap but remain anatomically connected. Her visible foot has five toes; the husband's lower feet are mostly covered.
- Clothing and cast: Both adults are modestly dressed in traditional clothing; jewelry is restrained. No sexualized framing.
- Text/signature artifacts: None visible in the home, river, ground or corners.
- Scene and reference fidelity: The restrained hand-holding and inward meditation match the plan. Photo 008's reclining devotional pose is not reproduced (`d061.json:476–477`).
- Character/deity contract: Krishna appears only in the inward vision, with single face, one feather, low band and matte blue skin. Human cheek patch at (820,330), 32×32, median R−B **133**, reads warm brown. The woman's forehead stroke is the only observed contract defect.
- **Verdict: needs-fix** — the undeclared orange forehead stroke is visible in the full image and crop.

### Stanza 9 — v002

- Candidate: `artifacts/d061/s009/landscape/candidate-v002.png`; SHA-256 `402521dd868920d478af017b61d649b55d49e0c64253d91154715af434985a1c`.
- Review time: 2026-12-03T01:28:40Z. Binding plan hash as above.
- Anatomy: Krishna, offering women and distant Brahmins are distinct; no malformed or duplicated people. Krishna has ordinary two-arm, one-face anatomy.
- Faces: Krishna's face is youthful and clear; women and priests have individual faces without undeclared prominent marks.
- Hands/feet: Krishna's two open hands each show five digits. The women's bowl-holding hands remain connected. Krishna's visible full foot shows five toes; other seated feet are covered or overlap naturally.
- Clothing and cast: Saris, dhotis and Krishna's costume are modest; his ochre-gold ornaments are restrained. No sexualized framing.
- Text/signature artifacts: None visible in the water, ground, foliage or corners.
- Scene and reference fidelity: Krishna accepts food and gestures toward the women; husbands and the yajna are in the distance. The candidate follows the return-and-blessing scene rather than photo 009's offering-only moment. The plan's note that the caption adds bodily-desire and abandoned-home wording is respected (`d061.json:531–532`).
- Character/deity contract: Krishna's headwear and matte blue skin match the bound youth contract. The sampled gopika cheek patch at (165,300), 32×32, median R−B **143**; despite being near the relaxed ceiling, it still reads warm brown rather than copper.
- **Verdict: pass**.

### Stanza 10 — v002

- Candidate: `artifacts/d061/s010/landscape/candidate-v002.png`; SHA-256 `8c78f86f90160f83b8c4dc4f41d95ee3aa3754fea34b43568b34e9ae74d4039b`.
- Review time: 2026-12-03T01:28:40Z. Binding plan hash as above.
- Anatomy: A small group of Brahmins and wives bow before one Krishna; figures are distinct, and no malformed or duplicated body is visible. Krishna has one face and two arms.
- Faces: The Brahmins' and wives' faces are individually readable; no undeclared forehead marks are visible. Krishna's small U-shaped namam is allowed.
- Hands/feet: Krishna's open blessing hand shows five digits; joined prayer hands are naturally overlapped. His visible full foot shows five toes. Other feet are folded beneath garments or partly occluded.
- Clothing and cast: Elders wear cream dhotis and simple upper cloths; wives wear modest saris with modest jewelry. No palace regalia or sexualized framing.
- Text/signature artifacts: None visible in foliage, water, ground or corners.
- Scene and reference fidelity: Brahmin elders and their wives bow in praise under forest trees. Photo 010 shows women serving Krishna and cattle instead; the candidate depicts the canonical praise scene described in the plan (`d061.json:586–587`).
- Character/deity contract: Krishna is youthful and matte indigo-blue with the simple band, one feather and yellow dhoti/red-orange shawl. Human patch at (640,400), 32×32, median R−B **136**, reads warm brown.
- **Verdict: pass**.

## Findings and recommendation

Five candidates need revisions under the bound scene/character rules: S1 v002 (unplanned cattle), S3 v003 (undisclosed priest forehead mark), S5 v002 (undisclosed gopika forehead dot), S6 v002 (orange/copper skin above tolerance and undisclosed forehead marks), and S8 v005 (undisclosed forehead stroke). The other five candidates pass this independent review. These are review findings only; none of the artwork is approved. Reinspect any revised candidate against its own new exact checksum and the same final plan before considering it for approval.

No unresolved captain decision was created by this review. The already-pending captain art approval remains the standing state and is not a new call raised here; my review inventory is empty.
