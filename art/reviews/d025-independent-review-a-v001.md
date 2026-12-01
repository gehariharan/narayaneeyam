# D025 landscape candidates: independent visual review

**Review type:** Independent exact-checksum review against the frozen D025 plan and character/series contracts. This records visual findings only; it does not approve any artwork. All reviewed images remain unapproved.

## Method and evidence

I opened each selected candidate individually at its full native image size, then inspected magnified crops saved only under the current worktree's `.review-scratch/`. I also opened the numbered primary references for stanzas 1–10 and the mapped extras 001-2, 002-2, 004-2 and 010-2 from the read-only lane-6 intake. I did not inspect any prior review record or report. I used `identify` to record dimensions, `sha256sum -c` on the supplied expected list, and ImageMagick to produce detail crops and 30×30 RGB skin-only patches (20×20 for S006); Python's `statistics.median` over the raw RGB pixels supplied the channel medians below. The scratch crops and samples are not candidate edits.

The exact command `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d025-review-a/expected.sha256'` reported `OK` for all ten candidates and all listed reference/contract hashes. All candidate images are 1672×941 except S008, which is 1671×941; each is landscape at approximately 16:9. Candidate dimensions were read with `identify -format '%f %wx%h\\n' ...`.

**Frozen contract SHA-256 values actually read:**

- Final `art/plans/d025.json`: `8c1a7e2410fc79e650d20006fdc3b1d4eedce9424e9a39cf63dd5384809f560b`
- `art/bible/series.json`: `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- `art/bible/characters/brahma/character.json`: `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389`
- `art/bible/characters/devas/character.json`: `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138`
- `art/bible/characters/indra/character.json`: `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195`
- `art/bible/characters/shiva/character.json`: `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f`
- `art/bible/characters/d025-asura-host/character-v001.json`: `34d79d6aeabcd05e87c3e94c0dcfed660e158425de4401053e7a847e49fd15bf`
- `art/bible/characters/hiranyakashipu/character-v001.json`: `2a0083141bef47681d7136e085f6d57dfa552d91b8c1a2d23d7f7637d4e6d7c1`
- `art/bible/characters/narasimha/character-v001.json`: `2cbaa391e2ef1bd352d940c0be7ef6301202cf01f719b9aea19ef5088e59d99a`
- `art/bible/characters/prahlada-child/character-v001.json`: `014eee46cf162cdcd320c48a4f51a512025bce4a4277e745dca36fb5a69a9031`

**Source hashes:** `content/sources/d025/reference-map.json` is `a7fecda77bcc4cee920091abfb95dd57c2e2563051f90650bbf9dbb7d151b26b`. The captions file is present at `intake/D025/photo-captions.txt` and hashes to `85b5f72d32709e1fa133a522eaab8de7165c27dcff1a5fa38a2a801073f8b899`; there is no `content/sources/d025/photo-captions.txt` at the referenced worktree path. These hashes were verified by the supplied expected list. The map assigns all 14 photos and has no unmapped entries (`reference-map.json:12–166`; plan `d025.json:26`). Canonical stanza text and numbering are in `content/daskams/d025.json:16–185`.

The scene mapping and disclosed deviations are frozen in `art/plans/d025.json:41–493`. Relevant specifics include: S001 keeps Narasimha unseen despite 001.jpg showing him (`:51–59`); S002's extra photo is a generic multi-armed icon while the scene requires one head/two arms (`:98–106`); S003 uses the photo only for face/mane, not its extra attributes (`:143–151`); S004 uses exactly eight arms despite the verse's hundred (`:189–197`); S005's reference differs in arm/weapon placement (`:236–244`); S006 and S007 explicitly avoid the references' greater gore (`:282–290`, `:329–337`); S008's photo depicts combat rather than distant deva praise (`:379–387`); S009's photo matches the bow/blessing action (`:426–434`); S010's references are devotional context only and its extra image's chant/text and additional Vishnu form are excluded (`:477–485`). The deviations described in the plan are present in the mapped photos; I judged each candidate against the canonical plan as directed.

The shared style and earth-tone palette are specified in `series.json:5–42`. Narasimha's one-face/two-arm mode, S004's eight-arm exception, hand/foot rules and warm-brown ceiling are in `narasimha/character-v001.json:7–20`; Hiranyakashipu's identity and skin rule are in `hiranyakashipu/character-v001.json:7–17`; Brahma's four-head/four-arm rule is in `brahma/character.json:20–42`. Other cast rules are in the corresponding frozen character files listed above.

Skin values below are the median red channel minus median blue channel from the stated 30×30 pixel patch in the candidate. The decision also considers the stated visible color: the task's rule treats orange/copper as a failure regardless of a value under 145, while values up to about 140–145 pass only when the skin visibly reads warm brown. The 110–130 interval is the plan's target, not a reason by itself to fail a visibly warm-brown sample.

## Image-by-image findings

### Stanza 1 — `candidate-v002.png`

- **Reviewed:** 2026-11-30T11:01:31Z. **SHA-256:** `bfad0c8602a0f27508ae081ce38ab9ee92a18767727b130b2867daf68f37caf0`.
- **Anatomy and faces:** Hiranyakashipu is one connected adult figure with two attached arms and legs. His alarmed face is intact. Brahma is seated on the lotus, with four heads total (three front-visible), four separated arms, and a visibly startled open-mouthed expression; no duplicated features.
- **Hands and feet:** The king's open palm at roughly x=280–365, y=300–440 shows four fingers and a thumb. Both exposed feet show five toes each. The striking hand is closed around the pillar and has no visible digit anomaly. Brahma's four hands are individually legible around the lotus, beads, scripture and pot; no visible digit defect.
- **Clothing and cast:** The king's maroon/ochre royal clothing and crown and Brahma's cream/saffron robes fit their identities. No extra cast member; Narasimha remains unseen.
- **Text/signature artifacts:** None seen in the corners, floor, or other ground areas; no readable text, signature, logo or watermark.
- **Scene and reference fidelity:** The cracked pillar, king recoiling/striking, sound rings, lamp and distant lotus-seated Brahma follow the scene. The disclosed mismatch is present in reference 001.jpg, which manifests Narasimha; the candidate correctly does not copy that depiction. Mapped 001-2.jpg is a generic king/pillar scene and is used only as context.
- **Character/deity contract:** Warm-brown patch at (520,290), 30×30 px: median RGB (175,98,48), R−B **127**; it reads warm brown. Earth-tone mural palette; no high-key or glossy drift.
- **Verdict: pass.**

### Stanza 2 — `candidate-v002.png`

- **Reviewed:** 2026-11-30T10:56:43Z. **SHA-256:** `0b24162e31532ff91422629da90819aaf59c84e2b55dbfa43fef0cf1175281aa`.
- **Anatomy and faces:** One lion-faced, human-bodied Narasimha emerges from one broken pillar; the king remains separate and looks toward him. Each has one face, two attached arms and two legs. No malformed or duplicated figure.
- **Hands and feet:** The three clearly open palms (both Narasimha palms and the king's raised hand) each show a thumb plus four fingers. The king's other chest-level hand is partly curled but shows no digit anomaly. Both figures' visible feet show five toes each; the side-view toes remain attached and proportionate.
- **Clothing and cast:** The king has a crown and maroon/ochre royal cloth. Narasimha has a tawny mane, simple waist cloth and painted ochre jewelry. No extra deity or cloned person.
- **Text/signature artifacts:** None seen, including ground and corners.
- **Scene and reference fidelity:** The opening pillar, expanding man-lion form and bewildered king fit the plan. Primary 002.jpg depicts the emergence; the mapped extra 002-2.jpg is the disclosed generic multi-armed icon. The candidate follows the plan's single head/two-arm composition rather than copying the extra's arms.
- **Character/deity contract:** Narasimha warm-brown patch at (740,310), 30×30 px: median RGB (170,93,45), R−B **125**; it reads warm brown. Style remains earth-tone and matte.
- **Verdict: pass.**

### Stanza 3 — `candidate-v003.png`

- **Reviewed:** 2026-11-30T10:56:54Z. **SHA-256:** `5a7fe6bbfcd2e7c949b5953af7914a8a562979638c89fb70ae96d827c55245d1`.
- **Anatomy and faces:** The close portrait has one intact leonine face, broad muzzle, open mouth and a single humanlike upper torso. The two large fangs are prominent; no malformed facial feature. Hands and feet are outside the plan's close-portrait frame.
- **Hands and feet:** No hands or feet are depicted in the planned face/upper-chest crop, so there are no visible digits to count.
- **Clothing and cast:** No additional person. The waist-up clothing is limited, but the head carries a large, visibly tiered jeweled crown and the chest a broad, highly ornamented necklace set; this exceeds Narasimha's restrained ornament contract. The oversized red-and-white vertical forehead namam is a second conspicuous, undisclosed mark.
- **Text/signature artifacts:** None seen.
- **Scene and reference fidelity:** The ochre eyes, tawny mane, cave-wide mouth, tongue and two prominent fangs carry the planned moment. Reference 003.jpg contains extra devotional attributes; the candidate does not copy those. The plan's feature-reference-only deviation is present and was judged against the canonical scene.
- **Character/deity contract:** Warm-brown torso/shoulder patch at (300,850), 30×30 px: median RGB (142,72,29), R−B **113**; it reads warm brown. The forehead mark is centered approximately at x=790–890, y=185–280; the large tiered crown spans approximately x=570–1090, y=0–210. Both are plainly visible at full image size. The heavy jewelry also conflicts with “restrained painted-ochre ornaments only.”
- **Verdict: needs-fix.** The undisclosed forehead mark and oversized crown/ornamentation are visible facial/identity defects, not unresolved fine detail.

### Stanza 4 — `candidate-v003.png`

- **Reviewed:** 2026-11-30T10:57:09Z. **SHA-256:** `d1c3428a6eaccb6239fb6e2ed64aae98bc8dfde61ed4c54777e306ceb539836b`.
- **Anatomy and faces:** One Narasimha face and torso with exactly eight clearly attached, separated arms, four per side, as allowed for this stanza. No fused shoulder or duplicate limb. The waist-up plan intentionally shows no feet.
- **Hands and feet:** I counted a thumb and four fingers on each of the eight open hands; the long claw tips are distinct and attached. No feet are in frame by design.
- **Clothing and cast:** No crowd or weapons. The large multi-tiered crown, earrings, several necklaces and jeweled armlets are ornate beyond the restrained-ornament character contract. The white-and-red vertical forehead namam is not disclosed by the stanza plan or Narasimha contract.
- **Text/signature artifacts:** None seen.
- **Scene and reference fidelity:** The roar, folded jaw and eight-arm controlled fan match the plan. Reference 004.jpg supports many-armed iconography. The mapped extra 004-2.jpg contains a readable “HINDUISM META” watermark; no such mark was copied into the candidate.
- **Character/deity contract:** Warm-brown upper-arm patch at (1320,450), 30×30 px: median RGB (163,92,44), R−B **119**; it reads warm brown. The undisclosed mark is around x=795–867, y=175–260. The tiered crown occupies roughly x=700–960, y=0–190 and is easily visible at full size.
- **Verdict: needs-fix.** The face mark and conspicuously excessive crown/jewelry violate the visible character contract.

### Stanza 5 — `candidate-v002.png`

- **Reviewed:** 2026-11-30T10:57:23Z. **SHA-256:** `c45b0fe1517b421bd159bab089e6d5b057c323ba7eb068a0f30435dc40a64567`.
- **Anatomy and faces:** Narasimha and Hiranyakashipu remain two separate, connected two-armed bodies in a readable grapple. Their profiles and faces are intact; the grip does not fuse their torsos. No visible extra limb.
- **Hands and feet:** Both Narasimha hands are gripping the king's arms; the king's weapon hand grips the sword and his other hand is partly obscured by the shield. Those grips do not expose open palms for a complete digit count, but no visible extra/missing digit or malformed hand appears. All four visible feet have five visible toe tips each.
- **Clothing and cast:** Both figures wear ordinary traditional cloth; bare male torsos are not a defect. The king has a sword and shield, with the mace set aside nearby. No additional person.
- **Text/signature artifacts:** None seen on the ground, architecture or corners.
- **Scene and reference fidelity:** The renewed sword-and-shield rush and Narasimha's catch match the plan. Reference 005.jpg is the disclosed related but differently placed combat scene; the candidate follows the plan's weapon placement and keeps the mace nearby.
- **Character/deity contract:** Narasimha warm-brown arm patch at (640,360), 30×30 px: median RGB (177,99,47), R−B **130**; it reads warm brown, not copper. Clothing and ochre ornaments stay within restrained mural treatment.
- **Verdict: pass.**

### Stanza 6 — `candidate-v005.png`

- **Reviewed:** 2026-11-30T10:57:38Z. **SHA-256:** `135869f9e6727e6dfdb9b93ce6ff977d8b7855e79a662476b444063c29f9003`.
- **Anatomy and faces:** Narasimha sits at the doorway with Hiranyakashipu across his thighs. The two figures have intact faces and connected arms/legs; no duplication or fusion. Claw contact is limited to the cloth-marked chest.
- **Hands and feet:** Hiranyakashipu's clearly open hand at the right side of the scene shows a thumb and four fingers. The other hands are engaged in holding/restraining poses; their partly overlapped digits show no visible extra digit. The exposed feet are connected and show five toe tips on each front-facing foot; the farther angled/overlapped feet do not expose all toes distinctly.
- **Clothing and cast:** The small red pigment mark is on cloth, not exposed anatomy; there is no graphic wound or flowing blood. Traditional dress is modest. Narasimha's crown and neck/arm ornaments are more decorated than the character's simple-cloth, restrained-ornament description.
- **Text/signature artifacts:** None seen.
- **Scene and reference fidelity:** The threshold, twilight palette, lap position and restrained red cloth mark follow the plan. Reference 006.jpg is the disclosed bloodier version of this moment; the candidate avoids its graphic detail.
- **Character/deity contract:** Narasimha upper-body skin patch at (670,330), 20×20 px: median RGB (210,113,41), R−B **169**. The broad exposed skin area from approximately x=535–1025, y=265–520 reads orange/copper, not warm brown, and exceeds the 145 ceiling. An undisclosed white-and-red vertical mark is centered around x=850–905, y=125–205. Both are clearly visible at full image size.
- **Verdict: needs-fix.** The orange/copper skin and conspicuous undisclosed forehead mark are clear defects.

### Stanza 7 — `candidate-v002.png`

- **Reviewed:** 2026-11-30T10:57:58Z. **SHA-256:** `7143189970e1b16a1df15252b796673b00dda1a6587558712d66c33d99e3e0f2`.
- **Anatomy and faces:** Narasimha has one leonine face, one connected torso, two attached arms and two legs. The separate, distant Asura figures have distinct poses; there is no consumed body, foreground injury, visible fusion or malformed face.
- **Hands and feet:** Narasimha's hands are closed fists, with no open palm to count. The forward-facing foot shows five toes; the other foot is in profile with three visible toe tips and the remaining toes naturally occluded by the angle. Tiny distant Asura digits are below useful resolution and show no visible defect.
- **Clothing and cast:** The distant Asuras withdraw or lie motionless with no graphic injuries, as planned. Narasimha's torso and cloth carry restrained red pigment strokes. His high, three-tier jeweled crown and large earrings/necklace exceed the simple, restrained-ornament character contract.
- **Text/signature artifacts:** None seen.
- **Scene and reference fidelity:** The rising figure, scattered weapons, retreating figures, restless water and tilted hills implement the aftermath. Reference 007.jpg's extreme crowd and injuries are the disclosed mismatch; the candidate does not copy its eating or gore.
- **Character/deity contract:** Warm-brown torso patch at (550,320), 30×30 px: median RGB (189,108,49), R−B **140**; the patch and the full figure read warm brown, not orange. The crown spans approximately x=440–625, y=5–175 and is obvious against the mane.
- **Verdict: needs-fix.** The clearly high, tiered jeweled crown and additional conspicuous jewelry are not disclosed for Narasimha and visibly exceed the restrained contract.

### Stanza 8 — `candidate-v004.png`

- **Reviewed:** 2026-11-30T10:58:14Z. **SHA-256:** `a2f1b75bb0f63bd7660ee650930149c0cd5c81a62bf2c2f251ff7666b9caa218`.
- **Anatomy and faces:** Narasimha is single-faced with two attached arms. The witness group is separate: Shiva has one blue-grey face/two arms; Brahma shows three front-facing heads of the four-head form and four arms; Indra and two distinct devas are present. No cloned face/body or malformed limb is visible. The witnesses are small, so their digits are below useful pixel resolution; no visible anomaly at that scale.
- **Hands and feet:** Narasimha's raised open palm shows a thumb and four fingers; the other hand is closed. The front-facing foot shows five toes; the angled foot has three visible toe tips with others naturally hidden by perspective. The witnesses' joined hands are too small to resolve digit-by-digit, with no visible defect.
- **Clothing and cast:** Shiva's muted blue-grey skin and ascetic presentation, Brahma's four-head form, Indra and two witnesses are distinct and consistent with their contracts. Narasimha wears ochre necklace/arm ornaments and a small jeweled, tiered crown.
- **Text/signature artifacts:** None seen.
- **Scene and reference fidelity:** The broad empty floor separates the roaring central figure from Shiva, Brahma, Indra and two devas offering praise. Reference 008.jpg is the disclosed combat mismatch; the candidate follows the stanza's praise/assembly scene and does not copy the combat image.
- **Character/deity contract:** Narasimha chest/arm skin patch at (760,360), 30×30 px: median RGB (195,105,46), R−B **149**. It is over 145, and the exposed skin across roughly x=650–990, y=265–500 reads copper/orange to a viewer, so it fails the captain's appearance rule. This is visible at full size and crop; the number does not make it pass. Earth-tone background and matte paint remain consistent.
- **Verdict: needs-fix.** The copper/orange skin is a genuine visible contract defect.

### Stanza 9 — `candidate-v002.png`

- **Reviewed:** 2026-11-30T10:58:34Z. **SHA-256:** `dbb9e075dd2eddea4a092c5e5eddf76780676761dbb10dec4d75b6855063b140`.
- **Anatomy and faces:** Child Prahlada has one child-proportioned face/body and two connected arms and legs. Narasimha has one lion face and two attached arms. Both faces are intact and distinct.
- **Hands and feet:** Narasimha's hand resting on Prahlada's head shows five digits; the hand on his knee shows four fingers and an attached thumb. Prahlada's joined hands are small; digits cannot all be resolved at this image scale and no visible digit error appears. Both Narasimha feet show five toes. The child's feet are small, with toe separations not fully resolvable; no visible defect.
- **Clothing and cast:** Prahlada reads as a young boy, with short dark hair and a simple cream dhoti; his bare upper torso is ordinary traditional dress. Narasimha wears multiple prominent necklaces, armlets and an elaborate tall, tiered jeweled crown beyond his restrained-ornament contract.
- **Text/signature artifacts:** None seen.
- **Scene and reference fidelity:** The child bows at Narasimha's feet and receives a gentle hand on the head, following the plan and reference 009.jpg's action. The calm threshold setting is clear.
- **Character/deity contract:** Narasimha warm-brown torso patch at (960,410), 30×30 px: median RGB (170,91,41), R−B **129**; it reads warm brown. An undisclosed white U-shaped forehead stroke is centered approximately x=865–910, y=145–225. The crown occupies roughly x=820–1015, y=0–175. These are prominent at full size; the forehead mark is not the allowed Krishna exception.
- **Verdict: needs-fix.** The clear, undisclosed forehead mark and oversized tiered crown/jewelry are visible character-contract defects.

### Stanza 10 — `candidate-v003.png`

- **Reviewed:** 2026-11-30T10:58:50Z. **SHA-256:** `77f7b92bffab3d4916042d7103fab91db50699ce82e4c42f1f9e46a2cd88f567`.
- **Anatomy and faces:** Narasimha is seated with one face, two attached arms and legs. Prahlada has child proportions and is distinct from the three separate distant witnesses: Indra, blue-grey Shiva and four-faced Brahma. No malformed or duplicate figure.
- **Hands and feet:** Narasimha's raised palm shows four fingers and thumb. His resting hand has four visible fingers; the thumb is partly obscured by its resting angle, with no visible anomaly. The visible Narasimha foot has five toes. Prahlada's small seated feet/digits are partly occluded and too small to fully resolve; no visible error. The distant deities' digits are miniature and unresolvable at native size, not a defect.
- **Clothing and cast:** Prahlada's simple cream cloth and bare upper torso are appropriate. Narasimha's unusually tall multi-tier crown, multiple jeweled necklaces and large hanging flower garland create conspicuously palace-like regalia, beyond the restrained-ornament contract.
- **Text/signature artifacts:** No readable text, chant, signature, watermark or logo in the candidate. The extra 010-2.jpg's chant and additional Vishnu form are excluded.
- **Scene and reference fidelity:** The composed seated Narasimha, quiet Prahlada, distant named witnesses and discreet herb bowl form the planned closing tableau. The candidate avoids copying the extra reference's text/chant and additional Vishnu depiction.
- **Character/deity contract:** Warm-brown torso patch at (900,320), 30×30 px: median RGB (185,104,45), R−B **140**; it reads warm brown within the captain's appearance ceiling. The unapproved-for-Narasimha white forehead stroke is centered around x=768–800, y=210–270; the high tiered crown spans approximately x=710–860, y=0–155. The extensive ornaments are easy to see at full size.
- **Verdict: needs-fix.** The undisclosed forehead mark and clearly excessive tiered crown/jewelry are conspicuous character-contract defects.

## Result and recommendation

Three candidates pass (S001, S002, S005); seven need-fix (S003, S004, S006–S010). No image is uncertain. Revisions should remove the undisclosed Narasimha forehead marks, reduce crowns/jewelry to the restrained character contract where noted, and correct the orange/copper skin in S006 and S008. The S001 and S002 reference mismatches and S003/S004/S005/S006/S007/S008/S010 deviations were disclosed in the plan and were present in the mapped photos; the candidates follow the canonical planned scene content. This is an independent review of exact candidate checksums only. It does not approve art or alter any approval manifest. No new unresolved captain choice was raised; the standing pending art approval remains unchanged.
