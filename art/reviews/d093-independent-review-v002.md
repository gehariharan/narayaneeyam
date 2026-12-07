# Independent visual review: Narayaneeyam dasakam 93

## Result

I independently reviewed the nine selected landscape candidates at native resolution and in enlarged figure, face, hand/foot, animal, scene, and frame-corner crops. I compared each against its stanza plan, character/series contracts, and mapped D093 reference photo. Each verdict applies only to the candidate SHA-256 recorded below. No artwork is approved by this report; all candidates remain unapproved.

Verdicts: S001 pass; S002 pass; S003 needs-fix; S005 pass; S006 pass; S007 pass; S008 pass; S009 needs-fix; S010 needs-fix. There are no uncertain verdicts.

## Contract and source bytes

`sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d093-review-v2/expected.sha256` returned `OK` for all nine candidates, including S007 v006. Contract files were hashed and matched the expected values in the revised brief:

| Read-only contract | SHA-256 |
|---|---|
| `data/d093-production/review-contract-v2/art/plans/d093.json` | `e9936f5af256773da8ba6c65ac6f67ac76c7ecbeff874e3a3db906186c1b7500` |
| `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `.../art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `.../art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `.../art/bible/characters/d093-child/character-v001.json` | `3ccffe09603816aacbd5319246c37b25edfd458260b8327b40d38207a828d357` |
| `.../art/bible/characters/d093-pingala/character-v001.json` | `3776753b593e180009bc926dcc25cdf28de1ab9838b98028d4746e39c2c541bc` |

Actual source hashes: `content/sources/d093/reference-map.json` = `b9ee5f9b88e22835064783af6949abd97512ae5b6695da13f8bde538f3d5983b`; `content/sources/d093/photo-captions.txt` = `872f842af0e812f6f76d0982ef848e4abb393ad4c1b42d7676f7b2138d1189e6`.

The brief refers to frozen `art/bible/series-amendment-v001.json` and `art/bible/characters/krishna-vrindavan-youth/character-v002.json` copies as though listed with the hash-checked contracts. Neither exact path exists under `data/d093-production/review-contract-v2/`; neither appears in the supplied expected checksum file. The captain's explicit skin and forehead rules in the brief were applied directly. No selected candidate depicts young Krishna; S007 depicts the generic child defined by the hashed D093 child contract.

## Reference mapping and evidence

Frozen plan/contracts are under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d093-production/review-contract-v2/`; candidates, chapter content and reference photos are under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/20/narayaneeyam/`. Relevant contract fields are at `series.json:4,44-62`, `bhattathiri/character.json:18-22`, `d027-vishnu/character.json:14-24`, `d093-child/character-v001.json:8-12`, and `d093-pingala/character-v001.json:8-13`.

The plan line numbers below are from the frozen plan; chapter-content and source-map/caption line numbers are from the read-only D093 worktree files. For every selected photo, its local `intake/D093/NNN.jpg` and OneDrive counterpart had the same SHA-256, which also matches the corresponding `reference-map.json` entry.

| Stanza | Plan line | Chapter stanza line | Reference-map entry | Caption heading | Reference photo SHA-256 |
|---|---:|---:|---:|---:|---|
| 1 | 39 | 16 | 12–14 | 1 | `d0aa3b4f0fe3f255886f6a07e77f7c4da69decbf618736e082133d3cdb2f8de5` |
| 2 | 90 | 33 | 23–25 | 8 | `37b6a1cd5c78dbedaffff6fe876c257a7284594c74cd424661591c8c7ce755ba` |
| 3 | 141 | 50 | 38–40 | 15 | `ce570bf4ce2f0fc5f1e6770321ddfd2d5398d0e93255c764d9470cd73ab6375e` |
| 5 | 241 | 86 | 60–62 | 29 | `0d2306a0faa327bf1c3b4973975b2e2e1566d68e6ed28d5a952ada1341f89ec4` |
| 6 | 291 | 103 | 71–73 | 36 | `5077127bf3cab8fdebec9d126e9b3140c2f2840362e3c795249cc2539c3e44f0` |
| 7 | 342 | 120 | 82–84 | 43 | `b532423b8104fd0e67b2848d43950f7406ef4a7d337b8345669034f896f0dfe8` |
| 8 | 393 | 137 | 93–95 | 50 | `d935ee2677da6ec976da99fdd6ac158d234621a3d5126d62f2a75b9b8e3bc26b` |
| 9 | 443 | 154 | 104–106 | 57 | `d61bc08b4dac724b1afb65514c5d8abbe19effd39811a54bc542c1a9e622645c` |
| 10 | 494 | 171 | 115–117 | 64 | `6c6c132e67991699c5e406a363ba42f30d4fced11b987f307100814a689306b7` |

The reference mapping is `content/sources/d093/reference-map.json`; captions are in `content/sources/d093/photo-captions.txt`. The source photo deviations disclosed in each plan entry were present and are reported below; they were not treated as defects by themselves.

## Image-specific findings

### S001 — v006

- Candidate: `artifacts/d093/s001/landscape/candidate-v006.png` (1671×941); SHA-256 `a56350e09779fbb98d59d9d56de886180990f2b5edaac8fe584371967b7a7f86`.
- Inspection completed: **2026-12-07T04:52:41Z**.
- Anatomy: One Bhattathiri and one four-armed Narayana; limbs connect cleanly, with no duplicate figure or malformed face visible.
- Faces: Bhattathiri's lined, clean-shaven face and tuft are consistent with contract; Narayana's single face is calm and proportionate.
- Hands/feet: Bhattathiri's joined hands show no digit defect; his visible foot has five toes. Narayana's open lower hand has five fingers and both visible feet have five toes each; the attribute hands hold the discus and conch.
- Clothing and cast: Bhattathiri wears a cream dhoti, thread and restrained beads; his bare upper torso is ordinary traditional dress. Skin-only 20×20 patch at `(280,550)` has median RGB `(160,80,27)`, R−B **133**; it reads warm brown, not orange. Narayana is matte indigo-blue with four arms and restrained painted ochre ornaments.
- Text/signature artifacts: None seen at full size or in corner crops; no signature, watermark, logo, or readable text.
- Scene/reference fidelity: The modest hermitage and seated worshipper facing Narayana follow the plan. Reference `001.jpg` depicts a seated worshipper seeing Vishnu with rays and a photorealistic finish; the plan's disclosed broad devotional match is present, while those excluded effects are absent.
- Character/deity contract: Bhattathiri's age, hair, forehead ash/mark, clothing and warm-brown tone fit; Narayana's blue skin and four arms fit.
- **Verdict: pass.**

### S002 — v005

- Candidate: `artifacts/d093/s002/landscape/candidate-v005.png` (1672×941); SHA-256 `e0b5ac6f5b93c4fe8544fc4cc13240f876f5c5f4c7c679d589cb6e9e5b530590`.
- Inspection completed: **2026-12-07T04:52:55Z**.
- Anatomy: One Bhattathiri and one four-armed Narayana. No split/duplicate Bhattathiri, fused limbs, or malformed person is visible.
- Faces: Both faces are coherent; Bhattathiri is clean-shaven and mature, Narayana has one calm face.
- Hands/feet: Bhattathiri's hand at his chest and hand resting by his knee each show five fingers at the crop scale; one visible foot shows five toes. Narayana's open hand shows five fingers and each visible foot shows five toes.
- Clothing and cast: Simple cream dhoti, thread and beads; bare male torso is ordinary traditional dress. Skin-only 20×20 patch at `(250,550)` has median RGB `(183,95,38)`, R−B **144**; despite the red cast it reads warm brown in the full image, not orange/copper. Narayana is matte blue with four attached arms.
- Text/signature artifacts: No readable text or signature/watermark artifact in full view or frame corners.
- Scene/reference fidelity: Bhattathiri looks toward Narayana and the two winding paths give a visual choice without duplicating him. Reference `002.jpg` is a generic cycle-of-birth collage with people and animals, not the stanza's self-discernment; this disclosed mismatch is present, and the candidate follows the canonical plan.
- Character/deity contract: Bhattathiri identity and attire fit; Narayana's single head, four-arm form and blue skin fit.
- **Verdict: pass.**

### S003 — v006

- Candidate: `artifacts/d093/s003/landscape/candidate-v006.png` (1670×942); SHA-256 `6ccecf2c8f704aaea887b67e1c39ba5d35bef97045d1982761aca868c1054c8d`.
- Inspection completed: **2026-12-07T04:53:05Z**.
- Anatomy: One standing Bhattathiri with two attached arms and legs; no malformed or duplicated person. Both visible feet show five toes; the hands overlap at the waist and show no visible digit error.
- Faces: Single lined, clean-shaven face with the contracted ash markings and tuft; no malformed features.
- Hands/feet: No open hand; feet are fully visible with five toes each.
- Clothing and cast: Cream dhoti, thread, restrained beads; bare upper torso is ordinary traditional dress. Skin-only 20×20 patch at `(490,180)` has median RGB `(166,83,30)`, R−B **135**; it reads warm brown, not orange.
- Text/signature artifacts: None visible in full view or enlarged frame corners.
- Scene/reference fidelity: Earth, sky, water vessel and river are present. Reference `003.jpg` is a split Krishna-scene collage rather than the earth/air/sky teaching; the plan's disclosed mismatch is present. **The required air lesson (frozen plan lines 148–153) is missing from the candidate:** in the upper canopy (approximately x=0–900, y=0–300), the leaves are static and there is no visible breeze cue; the still-water pot and river (approximately x=900–1670, y=400–790) supply no air cue. A viewer sees earth, water and sky but no depicted moving air, so one of the plan's three required teachers is absent.
- Character/deity contract: Bhattathiri's single face, older build, hair, sacred markings, warm-brown skin and modest attire fit.
- **Verdict: needs-fix.** Add a clear, non-text visual cue for the planned breeze/air teacher while retaining the still-water lesson.

### S005 — v006

- Candidate: `artifacts/d093/s005/landscape/candidate-v006.png` (1672×941); SHA-256 `36877ba3ff11a368664dba5a9f365e26f5db01f1873fc22d6b3a9d085da9f223`.
- Inspection completed: **2026-12-07T04:53:17Z**.
- Anatomy: Bhattathiri has one face and two attached arms/legs. The pigeon, coiled python, moth and bee have coherent visible anatomy; no duplicate or fused figure/creature is apparent.
- Faces: Bhattathiri's face is calm, lined and clean-shaven; animal heads show no obvious malformed features.
- Hands/feet: Hands rest overlapped in the lap with no visible digit defect; both exposed feet show five toes each.
- Clothing and cast: Cream dhoti, thread and beads; ordinary bare male upper torso. Skin-only 20×20 patch at `(360,550)` has median RGB `(155,77,23)`, R−B **126** and reads warm brown, not orange. The contract's horizontal ash stripes and central forehead mark are visible.
- Text/signature artifacts: None found in grass, water, ground or frame corners; no readable text, signature or watermark.
- Scene/reference fidelity: The nest/net, resting python, broad ocean, moth beside a small lamp and bee at one flower are all present, without depicted harm. Reference `005.jpg` is a Krishna devotional close-up and does not show these animal teachers; the disclosed mismatch is present, and the candidate follows the canonical sequence.
- Character/deity contract: Bhattathiri's older clean-shaven identity, modest clothing, markings and warm-brown skin fit; no deity is shown.
- **Verdict: pass.**

### S006 — v004

- Candidate: `artifacts/d093/s006/landscape/candidate-v004.png` (1672×941); SHA-256 `2eea2fd08babece3799cb3f2a6d0e9a9be4edbe8f2268b4f309ec2bc06041958`.
- Inspection completed: **2026-12-07T04:56:17Z**.
- Anatomy: Bhattathiri, the honey gatherer, Pingala, elephant, deer, fish and birds are distinct; the elephant's four legs and trunk are coherent. The osprey releases a morsel toward separate perched birds. No visible malformed/duplicated person or creature.
- Faces: Bhattathiri's face is coherent and clean-shaven. Pingala's eyes are closed and her face is peaceful, not distressed or sensual.
- Hands/feet: Bhattathiri's open hand resting on his knee shows five fingers; his visible foot shows five toes. The honey gatherer's digits and the small birds' feet are too small to resolve at native image size and show no visible defect. Pingala's hands are not open and are too small for reliable digit counts; no limb error is visible.
- Clothing and cast: Bhattathiri wears cream dhoti/thread/beads; bare upper torso is ordinary dress. Pingala is fully clothed in a modest maroon garment. Skin-only patch for Bhattathiri at `(80,600)`, 20×20, median RGB `(178,101,42)`, R−B **136**. Pingala cheek patch at `(1575,710)`, 16×16, median RGB `(186,108,44)`, R−B **142**. Both read warm brown rather than orange/copper.
- Text/signature artifacts: None seen in full image or enlarged corners; no text, watermark or signature.
- Scene/reference fidelity: All six planned emblems are visible: elephant/tether, honey gatherer/pot, deer/listening musicians, fish/baited hook, sleeping Pingala and osprey/morsel with other birds. Reference `006.jpg` is a single seated sage with a bird and food, only a partial cue; this disclosed mismatch is present, and the wider canonical sequence is shown.
- Character/deity contract: Bhattathiri and Pingala meet their respective age, attire, pose, and warm-brown skin contracts.
- **Verdict: pass.**

### S007 — v006

- Candidate: `artifacts/d093/s007/landscape/candidate-v006.png` (1671×941); SHA-256 `6564d68408b9fa48882ae3c547ee807fc06ebc3560ed6aebaab5c3bd3dde0874`.
- Inspection completed: **2026-12-07T04:53:43Z**.
- Anatomy: Bhattathiri, generic child, archer and small musicians are separate people with coherent connected limbs. The snake is a single coherent animal in a mouse burrow. No duplicate or fused figure.
- Faces: Main faces are proportionate and expressive; Bhattathiri is clean-shaven with contracted markings. Child's face is clearly childlike.
- Hands/feet: Bhattathiri's open hand on his knee shows five fingers; his exposed foot shows five toes. The child's hands are engaged with the toy; fine digits are too small to resolve fully but no visible defect appears. Child's visible toes show no wrong anatomy; the far foot's tiny digits are not resolvable.
- Clothing and cast: Bhattathiri's cream dhoti/thread/beads and bare upper torso are ordinary traditional dress. Child wears a simple cream/ochre wrap; bare torso is age-appropriate and nonsexualized. Skin-only 20×20 patches: Bhattathiri `(220,560)` median RGB `(171,85,33)`, R−B **138**; child `(700,420)` median RGB `(167,81,29)`, median(R−B) **136**. Both read warm brown.
- Text/signature artifacts: No written sound marks, text, signature or watermark; checked full frame and corners.
- Scene/reference fidelity: Child at play, lone bangle, steady archer with small secondary musicians, and snake in a burrow are present. Reference `007.jpg` depicts infant Krishna; this disclosed broad child analogy is present, while the candidate uses the plan's generic child and adds the other canonical emblems.
- Character/deity contract: The child is not given Krishna's identity or deity attributes and fits the generic child contract. Bhattathiri fits his continuity contract.
- **Verdict: pass.**

### S008 — v006

- Candidate: `artifacts/d093/s008/landscape/candidate-v006.png` (1671×941); SHA-256 `1f99d538932f3fc71f376ec8879d95e9437516ae09027e841a4dd0f06d62e4ae`.
- Inspection completed: **2026-12-07T04:53:54Z**.
- Anatomy: One seated Bhattathiri; no malformed or duplicated person. The small beetle is visibly separate from its cocoon and has a coherent body and legs.
- Faces: Bhattathiri's face and features are coherent; the symbolic body is represented by cloth and sandals, with no corpse detail.
- Hands/feet: Bhattathiri's open hand on his knee shows five fingers; one exposed foot shows five toes. His other hand is curled under his chin, with no visible defect.
- Clothing and cast: Cream dhoti/thread and beads; bare upper torso is ordinary traditional dress. Skin-only 20×20 patch at `(260,520)` has median RGB `(134,63,22)`, R−B **112** and reads warm brown.
- Text/signature artifacts: None visible in full view or in the ground/frame-corner enlargements.
- Scene/reference fidelity: A single web, beetle/cocoon and folded cloth/sandals are present. Reference `008.jpg` shows a cosmic spider web only and omits beetle/body; this disclosed deviation is present, and the candidate adds the canonical teachers without graphic detail.
- Character/deity contract: Bhattathiri's age, face, markings, hair, attire and skin fit; no deity is shown.
- **Verdict: pass.**

### S009 — v004

- Candidate: `artifacts/d093/s009/landscape/candidate-v004.png` (1672×941); SHA-256 `6d229707f42e1c22c0591dbeaa35b11419b71b6bb023d4d51692ab390d935dfd`.
- Inspection completed: **2026-12-07T04:54:06Z**.
- Anatomy: Bhattathiri has two arms; Narayana has the contracted four attached arms and one head. No malformed/duplicate figures. The sensory emblems are clear, symbolic objects rather than extra body parts.
- Faces: Both faces are coherent. **Defect:** Narayana has a conspicuous orange U-shaped forehead mark at approximately x=1008–1030, y=104–145 in the native image. The D027 Vishnu plan/contract does not disclose a forehead mark; the review rule allows the U-shaped namam only for young Krishna. It is plainly visible on this deity's face.
- Hands/feet: Bhattathiri's two open hands each show five fingers; both feet show five toes each. Narayana's open lower hand shows five fingers and both feet show five toes each; attribute hands are distinct and attached.
- Clothing and cast: Bhattathiri wears modest cream dhoti/thread/beads; his bare torso is ordinary traditional dress. Skin-only patch at `(470,570)`, 20×20, median RGB `(154,74,25)`, R−B **128**, warm brown. Narayana is matte indigo-blue with a low diadem, painted ochre ornaments and four arms.
- Text/signature artifacts: None in full view, frame corners, ground or water; no text/signature/watermark.
- Scene/reference fidelity: Household objects and five sensory emblems pull toward the frame edges; lotus beneath Narayana is the focal point. Reference `009.jpg` shows glowing divine footprints and lotus, not household attachment or senses; the plan-disclosed difference is present, and the candidate excludes glow/rays.
- Character/deity contract: The four-arm count and muted blue skin fit D027 Vishnu. The forehead mark does not fit the supplied scene/character contract or the explicit review rule.
- **Verdict: needs-fix.** Remove the undisclosed forehead mark; retain the otherwise compliant face and four-arm depiction.

### S010 — v004

- Candidate: `artifacts/d093/s010/landscape/candidate-v004.png` (1671×941); SHA-256 `839c03d5a851a64714d2a731f47bdd7899257989237007bfe3b29205ecb06390`.
- Inspection completed: **2026-12-07T04:54:18Z**.
- Anatomy: One kneeling Bhattathiri and one seated Narayana with exactly four connected arms. No malformed/duplicated person. Narayana's attributes are distinct.
- Faces: Both faces are coherent and proportionate. **Defect:** Narayana's orange U-shaped forehead mark and small dot at approximately x=565–598, y=83–142 are undisclosed. As in S009, only young Krishna's small traditional namam is permitted by the supplied review rule.
- Hands/feet: Bhattathiri's paired prayer hands show five fingers each; his visible foot shows five toes. Narayana's two open front hands each show five fingers; both visible feet show five toes. **Color defect:** the raised blessing palm at approximately x=392–465, y=310–435 is bright coral-pink while the adjoining arm, face and other hand are muted indigo-blue. This is a large, central, clearly visible skin-color break against the D027 blue-skin contract.
- Clothing and cast: Bhattathiri's cream dhoti/thread/beads are modest; bare upper torso is ordinary traditional dress. Skin-only 20×20 patch at `(1260,540)` has median RGB `(171,82,35)`, R−B **135**, and reads warm brown. Narayana's body is matte blue except for the conspicuously pink palm; four-arm anatomy is correct.
- Text/signature artifacts: No readable text, signature or watermark visible; corner crops show only temple, cloth and ground motifs.
- Scene/reference fidelity: Bhattathiri kneels before the deity with the lotus feet close and visible, following the plan. Reference `010.jpg` depicts a devotee before oversized divine feet; this disclosed subject/focus difference is present, and the image uses the canonical intimate prayer.
- Character/deity contract: Four arms, one head and blue skin are otherwise consistent with D027 Vishnu. The undisclosed forehead mark and the bright pink palm violate the stated face-mark and blue-skin rules.
- **Verdict: needs-fix.** Remove the undisclosed forehead mark and recolor the raised palm to match the contracted matte indigo-blue skin.

## Inspection method, recommendation, and approval state

Commands/evidence used:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d093-review-v2/expected.sha256'` — all nine lines returned `OK`.
- `sha256sum` on the six frozen contract paths above and the two D093 source files — actual values recorded above; all six expected contract values matched.
- `magick identify -format '%f %wx%h\n' <candidate paths>` — native dimensions recorded per candidate.
- `magick <candidate> -crop <geometry> +repage -resize 200% <absolute scratch path>` and `magick montage` — figure/face/hands/feet/scene and four-corner detail views saved only below `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/.review-scratch/d093-review-v2/`; source candidates and references were never modified.
- Skin sampling used ImageMagick on skin-only crops. RGB fields are per-channel medians; R−B is the per-pixel difference median computed with `-fx '(r-b+1)/2'` and converted back to 8-bit values, with coordinates recorded image by image. Full-image and crop inspection was visual, not inferred from filenames or prior review text.

Recommendation: revise S003 to show the planned breeze/air teacher; revise S009 to remove Narayana's undisclosed forehead mark; revise S010 to remove the forehead mark and restore blue skin on the raised palm. Reinspect any new versions independently against their exact checksums and the same frozen plan/contracts. The other six images pass this review only for their recorded checksums.

Captain-call inventory: **empty**. This independent review creates no captain decision and does not change the standing pending art-approval state. No art approval is inferred or granted.
