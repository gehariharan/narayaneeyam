# D059 independent landscape candidate review

Review time: 2026-12-03 01:13 UTC. This is an independent review of the ten exact candidate files listed below. I inspected each original at its native 1670–1672 × 941 px resolution, then inspected focused face, hand, foot, and scene crops that I wrote only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/.review-scratch/`. I did not read existing review records or producer notes and did not alter any candidate, reference, source, plan, or approval manifest. The verdict applies only to the stated candidate checksum and frozen plan/contract byte set. These are review findings, not artwork approvals; every image remains unapproved.

## Checksum and source binding

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d059-review-a/expected.sha256'` exactly as provided. All ten candidate lines returned `OK`; no mismatch was reported. I computed the following read-only contract hashes with `sha256sum`; each matches the brief's expected value:

| Read-only contract file | Actual SHA-256 |
|---|---|
| Frozen final plan `data/d059-production/review-contract-a/art/plans/d059.json` | `3219f4b4754fcb04ada8d5a100ce95040b878119407127875f04f1779ef05c55` |
| Frozen series bible `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen series amendment `.../art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Frozen apsaras contract `.../art/bible/characters/apsaras/character.json` | `7cb70047c6f0788f396556702e428409ca82ff6bd51eb289d423fc9eabf1a6cc` |
| Frozen Bhattathiri contract `.../art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| Frozen gopas contract `.../art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| Frozen gopikas contract `.../art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| Frozen Krishna base contract `.../art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Frozen Krishna v002 contract `.../art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Frozen ordinary cattle contract `.../art/bible/characters/vraja-cattle/character.json` | `38422f6861aaca040d43d24a0c89b8413893b80bf4a077c2906c89012f291361` |

Source binding hashes: `content/sources/d059/reference-map.json` is `1cc2853aa7e91537564eb1046e6480d627a14e0316e3d580140b40bd861263d6`. The requested `content/sources/d059/photo-captions.txt` does not exist in this checkout. The map names `intake/D059/photo-captions.txt` as its caption source; that mapped file exists and hashes to `c6f71d3c8c39b5dd0d573239e8dc237c42195cb046840a6cd5d53a2e3ddfbbf4`. I used that intake caption file and the map, not a substitute source. `content/daskams/d059.json` and the frozen plan map stanzas 1–10 to primary photos `intake/D059/001.jpg` through `010.jpg` respectively. The plan stanza entries begin at lines 55, 107, 161, 211, 262, 316, 366, 420, 470, and 520 in the frozen plan. The plan's per-stanza `reference_assessment` records the disclosed source-photo deviations summarized below; each disclosed deviation is present in the mapped photo, and I judged the mural against the canonical scene brief and its other requirements.

Warm-skin sampling: for each stated patch, I cropped the candidate in memory with ImageMagick, exported 8-bit RGB values, and calculated the median of each channel in Python; R−B is median-red minus median-blue. Coordinates use the native candidate's top-left origin and half-open pixel ranges. Results are factual measurements of skin-only patches chosen from the enlarged crops. The task's acceptance rule is applied: R−B above 145 fails; values up to about 140–145 pass only when the patch visibly reads warm brown. The small S7 face is large enough for a skin-only 5×5 px measurement; tiny digits/limbs remain observations under the miniature rule.

## Image-by-image findings

### Stanza 1 — v005

- Candidate: `artifacts/d059/s001/landscape/candidate-v005.png`; verified SHA-256 `b3d6300238eab9d8abb79e934fad590bd0fe3d85aa6625a83037c00d433d6ccd`.
- Anatomy: Krishna has one youthful face, two attached arms and two legs; the group is distinct. His rear lower leg continues through the bottom image boundary near x=360–450, y=900–940, leaving the foot cut off. This is a frame-cut key extremity, not a peripheral figure running off the mural edge.
- Faces: Krishna and the three women have coherent, distinct faces and natural expressions. The women look toward Krishna; no duplicated or fused person is visible.
- Hands/feet: Krishna's raised hand shows five digits; his lowered hand has separated fingers with the thumb occluded by its resting pose. The visible bent foot shows five toes. The other foot is missing because its leg is cut at the bottom edge. No other open hand or visible foot shows an extra digit.
- Clothing/cast: Modest yellow dhoti and muted red-orange shawl; simple low feather band. Gold necklace, earrings, armlet and wrist jewelry are painted ochre and not palace-like regalia. Three gopikas are present.
- Text/signature artifacts: No readable text, signature, logo, watermark, or lettering-like ground/foliage artifact was visible on close inspection of corners and lower ground.
- Scene/reference fidelity: The mapped photo 001 shows Krishna with the women, but adds flute-playing and ornate headwear; that deviation is disclosed in plan stanza 1 (line 55) and is not copied. The candidate shows the quiet mutual gaze and no flute, as the canonical stanza requires.
- Character/deity contract: Krishna's blue is opaque and matte, with a low band and one upright feather; his forehead is bare. The women are modestly dressed. Skin-only patch x=1320–1349, y=390–419 (right gopika's forearm): median RGB [236, 136, 48], R−B=188. The patch reads orange, well above the 145 ceiling.
- Verdict: **needs-fix** — the right gopika's orange skin patch exceeds the ceiling, and Krishna's lower leg/foot is visibly cut off at the bottom edge.

### Stanza 2 — v004

- Candidate: `artifacts/d059/s002/landscape/candidate-v004.png`; verified SHA-256 `ba2ffa2c0938541f2da4f439ddc92c2300c140e79aebed2fc3ddeaea9c2668c2`.
- Anatomy: The departing Krishna and two cowherds have two-arm/two-leg human anatomy. The two cows and calf have coherent heads and attached legs; no fused or duplicate animal is visible.
- Faces: Krishna, cowherds, and village women are distinct; the women visibly show grief and watch the party leave.
- Hands/feet: The extended gopika's open hand shows one thumb and four fingers. Prayer and face-covering poses are partly overlapped, with no visible digit defect. Krishna's hanging hands are relaxed, not open palms; his walking feet are both complete. No extra digits are visible.
- Clothing/cast: Modest village saris and simple muted cowherd wraps. A small group of gopikas, two gopas, Krishna, two cows and a calf are present; the party recedes toward the forest.
- Text/signature artifacts: None visible in corners, path, ground, or foliage.
- Scene/reference fidelity: Photo 002 shows Krishna playing flute with gopis and cattle; its mismatch with the departure/separation moment is disclosed in plan stanza 2 (line 107). The candidate follows the plan: no flute, daybreak, village foreground, departing party and a few cattle.
- Character/deity contract: Krishna has the youthful blue identity, low feather band, yellow dhoti, muted shawl and a bare forehead. The gopi patch x=135–158, y=280–303 (skin on the foreground woman's cheek): median RGB [205, 121, 51], R−B=154. This is above the stated ceiling.
- Verdict: **needs-fix** — the cheek patch exceeds R−B 145; the full image's warm ochre-orange skin is visible across the foreground women.

### Stanza 3 — v003

- Candidate: `artifacts/d059/s003/landscape/candidate-v003.png`; verified SHA-256 `b0f2a46595408b8524b035c943e8751d3df98050df49683dfddd8f87a935b99d`.
- Anatomy: Five distinct women have connected, ordinary two-arm anatomy. No malformed or duplicated face/body is visible.
- Faces: Faces are individually formed and attentive. The central woman speaks with a raised hand while the others look toward the empty path or listen.
- Hands/feet: The central woman's open raised hand shows a thumb and four fingers. Other visible hands rest against faces, knees or chests; no extra digits are apparent. Feet are covered by the seated poses and saris.
- Clothing/cast: Modest village saris and simple jewelry; women only, with no physical Krishna. The orange sound motif is abstract and contains no letters or notation.
- Text/signature artifacts: No text or signature; no watermark-like shape in the path, ground, or corners.
- Scene/reference fidelity: Photo 003 shows Krishna playing flute among cattle in a mountain pasture; the plan discloses that it supplies context, not the stanza's gopi viewpoint (line 161). The candidate depicts women after Krishna's departure, a distant forest path, exchanged stories, and two restrained sound curves.
- Character/deity contract: Skin-only patch x=840–863, y=300–323 (central woman's cheek): median RGB [180, 99, 36], R−B=144. It reads warm brown at the displayed/native size and is within the allowed upper ceiling. No Krishna is depicted, so Krishna-specific features are not applicable.
- Verdict: **pass**.

### Stanza 4 — v003

- Candidate: `artifacts/d059/s004/landscape/candidate-v003.png`; verified SHA-256 `dd8dd96437e2bc2b489728104cb117c1fbaa14466f6691fc7bce893ead4aef6e`.
- Anatomy: One Krishna stands beneath a tree, with attached arms and a natural crossed-foot stance. Full head, hands, legs and feet remain inside the frame. No malformed or duplicated body is visible.
- Faces: One serene youthful face, closed eyes, no facial distortion.
- Hands/feet: Both flute hands hold the instrument; fingers wrap around it without visible duplication or fusion. Both feet are fully visible; five toes are discernible on the forward foot and the crossed rear foot's visible toes are coherent. No open palm is presented.
- Clothing/cast: Yellow dhoti, muted red-orange shawl, low single-feather band. Necklace, armlets and bangles are matte painted ochre; no excessive regalia.
- Text/signature artifacts: No text, signature, logo or watermark in foliage, ground, corners or sky.
- Scene/reference fidelity: Mapped photo 004 directly shows Krishna playing beneath trees in a crossed stance. The candidate captures that action and setting in the plan's simplified full-figure composition; photographic finish and photo ornaments are not copied (plan stanza 4, line 211).
- Character/deity contract: Blue skin is matte; forehead is bare; youth, hair and costume match. No warm-brown human skin patch is present because Krishna is the sole human figure.
- Verdict: **pass**.

### Stanza 5 — v003

- Candidate: `artifacts/d059/s005/landscape/candidate-v003.png`; verified SHA-256 `20d924edbfb494b71db291adbb0484e62368efe469fc39a6b02f93232dcced40`.
- Anatomy: Krishna has one face, two arms and two legs. Cows/calves show coherent ordinary bovine bodies and attached legs; birds have distinct bodies, wings and legs. No fused or duplicated creature is visible.
- Faces: Krishna's face is calm. The two apsaras have distinct faces; their smaller facial features are still legible at native scale.
- Hands/feet: Krishna's flute hands are partly wrapped around the flute; no extra finger is visible. His feet are complete. The apsaras' joined hands show five digits per hand where separable; their feet are visible without a clear toe defect. No open hand shows an extra digit.
- Clothing/cast: Krishna wears the yellow dhoti, muted shawl and simple feather band. The two women are modestly dressed. Still cattle, birds and softened but inanimate stones are present. No sexualized framing.
- Text/signature artifacts: No text, signature, logo, or watermark on ground, foliage, or corners.
- Scene/reference fidelity: Photo 005 supports flute-playing Krishna, cattle, calves and birds but has no celestial women or softened stones; those omissions are disclosed in plan stanza 5 (line 262). The candidate supplies two apsaras, still cattle, birds and softened stones without beams or rays.
- Character/deity contract: Skin-only apsara patch x=1225–1244, y=215–234: median RGB [182, 101, 41], R−B=141; it reads warm brown at native size and is below the accepted ceiling. Krishna has a small U-shaped forehead mark, allowed by the frozen v002 rule. A separate thin white diagonal streak is visible on the left apsara's forehead at approximately x=1235–1244, y=195–206. The plan/contract does not disclose a forehead mark or streak for apsaras.
- Verdict: **needs-fix** — the undisclosed diagonal forehead streak is visible on the left apsara.

### Stanza 6 — v004

- Candidate: `artifacts/d059/s006/landscape/candidate-v004.png`; verified SHA-256 `b97c0da39d40a4ba2ddbeef0a28e1f9f11a9db0bde87394449e12168a48e13de`.
- Anatomy: Five distinct gopikas have coherent seated proportions and attached limbs. The oval is a symbolic detail panel, not a second physical Krishna; it contains only a flute hand and crossed feet.
- Faces: Women's faces are distinct and contemplative. The panel contains no face.
- Hands/feet: The panel's flute hand shows five digits (thumb plus four fingers); each crossed foot shows five toes. Visible gopika hands are resting or touching faces/knees, not malformed open hands. No toe or finger defect is apparent.
- Clothing/cast: Modest saris with simple jewelry; women only physically present. Symbolic blue skin appears only in the panel. No erotic framing.
- Text/signature artifacts: No text, notation, signature, watermark, or lettering-like mark in the oval, grass, ground, or corners.
- Scene/reference fidelity: Photo 006 depicts Krishna physically playing amid gopis and birds. The plan discloses this differs from the gopikas' imagined pose (line 316). The candidate uses the required single symbolic hand-and-feet panel and does not place a full Krishna in the grove.
- Character/deity contract: Skin-only gopika patch x=280–309, y=420–449: median RGB [174, 95, 37], R−B=137; it reads warm brown, within the accepted ceiling. The symbolic Krishna details are deep matte blue, without a face or extra limbs.
- Verdict: **pass**.

### Stanza 7 — v004

- Candidate: `artifacts/d059/s007/landscape/candidate-v004.png`; verified SHA-256 `7b650b64cc4af713a3d6bffaf3296a10519f7ba5507f57301d31f40e0bcbe926`.
- Anatomy: Krishna has one face, two attached arms and two complete legs. Two distinct apsaras, one deer, one cow and small birds are individually separable. The cow's legs and head are coherent; birds and deer have recognizable species anatomy.
- Faces: Krishna's face is coherent. Both apsara faces are legible at this native scale; the right woman's forehead has a distinct dark mark.
- Hands/feet: Krishna's extended hand shows one thumb and four fingers; his lowered hand is relaxed. Both bare feet are complete with five toes each. Apsara digits are small; no incorrect digit is visibly resolvable at this scale, so their miniature scale is only an observation.
- Clothing/cast: Krishna's costume and feather band are consistent. The two women wear modest saris. Forest roots and leaf litter contact Krishna's feet; the mixed animals and birds remain a small, distinct group.
- Text/signature artifacts: No text or signature; no watermark in leaves, grass, rocks, or corners.
- Scene/reference fidelity: Photo 007 shows Krishna with gopis, birds and cattle; the plan discloses that it omits celestial women and the forest's contact with Krishna's feet (line 366). The candidate adds two apsaras, varied animals and the root/leaf contact.
- Character/deity contract: The right apsara's skin-only patch x=1540–1544, y=155–159: median RGB [242, 147, 60], R−B=182. It reads orange, above 145. An undisclosed dark vertical/bindi-like forehead mark is visible on the same apsara at approximately x=1540–1544, y=126–132. Krishna's forehead has a small U-shaped mark, allowed by the frozen v002 rule.
- Verdict: **needs-fix** — the apsara skin exceeds the ceiling and reads orange, and the dark forehead mark is undisclosed.

### Stanza 8 — v003

- Candidate: `artifacts/d059/s008/landscape/candidate-v003.png`; verified SHA-256 `50d4c74545369f0eb2f1655c6dd9af0db34e40ae1389be8ef36e9c846dad5940`.
- Anatomy: Five distinct women sit in a grove; connected arms and torsos are coherent in the enlarged crop. No duplicate or fused person is visible.
- Faces: The women show different expressions of longing and distress; features remain coherent. No face is cut off by the frame.
- Hands/feet: The foreground woman's two open palms each show a thumb and four fingers. Other women use joined or face-resting poses; no extra digits are visible. Visible toes at the lower-left edge belong to a peripheral seated figure and run naturally to the mural edge; no main face or key extremity is cut off.
- Clothing/cast: Modest saris with simple jewelry; women only. The flute rests on white cloth over the stone/branch-like support as the plan asks; no one touches or tastes it.
- Text/signature artifacts: No text, signature, watermark, or lettering on the flute, cloth, ground, foliage, or corners.
- Scene/reference fidelity: Photo 008 shows Krishna alone playing flute, while the plan centers gopikas longing for the flute's remnant sweetness and explicitly says Krishna is not physically depicted (line 420). Candidate follows the plan's intimate group composition and yearning.
- Character/deity contract: Skin-only patch x=1125–1149, y=400–424 (exposed arm): median RGB [170, 89, 35], R−B=135; it reads warm brown and is within the ceiling. No Krishna-specific contract features apply.
- Verdict: **pass**.

### Stanza 9 — v002

- Candidate: `artifacts/d059/s009/landscape/candidate-v002.png`; verified SHA-256 `0a1ac2ddbbeb9755d7f82d8fa2aac72020d32abb3c9ddefcd88959c1d98f1707`.
- Anatomy: Three distinct women have ordinary two-arm anatomy and separate torsos. No malformed or duplicate person is visible.
- Faces: Each face is legible and has a different expression; the women look toward the open forest path.
- Hands/feet: The left seated woman's hand works in the grain basket and shows distinct fingers without an extra digit. The standing woman's hands hold folded cloth; the seated woman's hands rest at cheek and knee. Her visible foot is complete with five toes. No visible hand/foot defect is apparent.
- Clothing/cast: Modest village saris and simple jewelry. An unfinished grain basket, spilled grain, water pots and cloth make ordinary duties clear; no Krishna or Cupid figure is present.
- Text/signature artifacts: No text, signature, logo or watermark in the path, pots, ground or corners.
- Scene/reference fidelity: Photo 009 shows a group of gopis with Krishna but not household work; plan stanza 9 discloses that mismatch and adds paused tasks (line 470). The candidate has three women, unfinished tasks and a shared gaze toward the distant forest.
- Character/deity contract: Skin-only patch x=245–274, y=490–519 (left seated woman's exposed forearm): median RGB [237, 157, 88], R−B=149. The sampled skin reads orange-ochre and exceeds the 145 ceiling.
- Verdict: **needs-fix** — the exposed forearm patch exceeds the warm-brown ceiling and reads orange-ochre.

### Stanza 10 — v004

- Candidate: `artifacts/d059/s010/landscape/candidate-v004.png`; verified SHA-256 `656453bee95a501bd8bacd6be545277a854e6200284a503041e8363256ec0403`.
- Anatomy: Foreground Bhattathiri is a single older figure with attached limbs; the shrine deity and small memory vignette are compositionally separate. No accidental duplicate physical figure is visible. Miniature vignette digits are too small to resolve at native size and show no visible defect.
- Faces: Bhattathiri's face is coherent, older and clean-shaven, with the established hair tuft. The shrine deity and vignette Krishna each have one face; the gopikas in the vignette are distinct at its small scale.
- Hands/feet: Bhattathiri's joined prayer hands show aligned fingers without a visible extra digit; his visible foot has five toes. The shrine deity's flute hands are partly wrapped around the flute, with no visible duplication; both feet show five toes. The vignette's digits are miniature and unresolved, an observation only.
- Clothing/cast: Bhattathiri wears cream Kerala clothing, sacred thread and prayer beads; his bare upper torso is ordinary traditional dress. The shrine form wears yellow and muted red-orange and a single-feather band. The restrained upper-left memory scene contains Krishna with three gopikas, separated from Bhattathiri and the shrine.
- Text/signature artifacts: No readable text, caption, logo, signature or watermark. Temple carving and the inner vignette arch are scene elements, not a text artifact or outer border.
- Scene/reference fidelity: Photo 010 shows Krishna among gopis but omits Bhattathiri's closing prayer; that deviation is disclosed in plan stanza 10 (line 520). The candidate includes Bhattathiri praying in the foreground and a separate Krishna/gopika memory vignette as required.
- Character/deity contract: Bhattathiri's forehead/ash marks, tuft and clean-shaven face match his contract. Krishna's forehead U is small and traditional, allowed by v002; his skin is deep matte blue. Bhattathiri skin-only cheek patch x=412–435, y=435–458: median RGB [193, 106, 51], R−B=142; it reads warm brown and is within the accepted ceiling. The floral garland is an observation; it is not palace-like gold regalia.
- Verdict: **pass**.

## Summary and recommendation

Pass: S003 v003, S004 v003, S006 v004, S008 v003, and S010 v004. Needs-fix: S001 v005, S002 v004, S005 v003, S007 v004, and S009 v002. No image is uncertain: every selected image was inspected at native size and relevant enlarged crops, and each visible issue has a concrete image region. Revisions should address only the cited skin, face-mark/streak, and frame-cut defects, then receive fresh checksum-bound review. Do not treat this report as art approval; all ten candidates remain unapproved.

Evidence commands run included the exact supplied `sha256sum -c` invocation, `sha256sum` on the frozen contract/reference-map files, `identify -format '%f %wx%h'` on candidates, and read-only ImageMagick crops plus RGB median calculations described above. The map and plan line references provide the stanza/reference binding. Review status files and prior review artifacts were not inspected.

Captain-call inventory: **empty**. No unresolved choice for the captain was raised by this independent review; the already-pending captain art approval remains standing and is not a decision this review creates. No artwork was approved.
