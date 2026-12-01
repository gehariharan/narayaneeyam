# D060 independent landscape candidate review

## Scope and result

I independently reviewed the eleven selected landscape candidates for dasakam 60 at native resolution and in focused crops made from the read-only source images. The review is bound to the exact candidate checksums and to the frozen final plan and contracts listed below. All candidates remain unapproved; this report does not confer artwork approval.

**Verdicts:** pass — stanzas 1, 2, 4, 5, 7, 8, 9, 10; needs-fix — stanzas 3, 6, 11; uncertain — none. The needs-fix findings are concrete: stanza 3 has a four-toed Krishna foot, stanza 6 has orange gopika skin above the bound tolerance, and stanza 11 has a four-toed Krishna foot.

## Inputs, checksums, and method

The supplied checksum list was checked exactly as instructed:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d060-review-a/expected.sha256'
```

All 11 candidate lines, the final plan, five frozen contracts, `reference-map.json`, and `photo-captions.txt` reported `OK`. I repeated this exact check after the visual review; every line again reported `OK`.

Actual hashes of the read contract files:

| File | SHA-256 |
|---|---|
| frozen final `art/plans/d060.json` | `93bdf024cf17260c62a5c0c3e5674c7b237a2d28a883107e47cb889bec13e679` |
| frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| frozen `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| frozen `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| frozen `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| frozen `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d060/reference-map.json` | `eee51a2e20a87d612a840dd253066604d20758a88fdfcb8b8e1d7d245022e12f` |
| `intake/D060/photo-captions.txt` | `b9747baed4aa9fe53457bed529a3c25ce288fa120428e75ee8d9b7c8d7bf7474` |

The reference map connects the eleven selected stanzas to `intake/D060/001.jpg` through `011.jpg` (map entries at lines 12–130); `content/daskams/d060.json` has matching stanza commentary anchors `#1` through `#11`. The two `nostanza-*.jpg` entries at map lines 135–150 remain unmapped. Each of the eleven local numbered photos has the same SHA-256 as its OneDrive counterpart; both copies were inspected as references. No selected stanza is marked as lacking a reference.

Plan evidence is in the frozen plan at stanza entries beginning on lines 51, 104, 157, 212, 267, 322, 377, 432, 487, 542, and 597; the corresponding reference assessments are on lines 82, 135, 190, 245, 300, 355, 410, 465, 520, 575, and 629. Character and style evidence: series rendering and palette at `series.json:6,34-51`; adult warm-brown group and sari rules at `gopikas/character.json:17-22`; original Krishna identity rules at `character.json:8-13`; the binding v002 Krishna rules (including optional small U-shaped namam, single feather band, and ordinary two-arm/two-leg anatomy) at `character-v002.json:8-13,47-49`; amendment tolerance and measurement at `series-amendment-v001.json:8-13`.

All candidates are 16:9 native landscape PNGs, 1672×941 except stanza 2, which is 1671×941. I used `magick identify -format '%wx%h'` and reviewed every full image. Focused crops were made with `magick ... -crop ...` into `.review-scratch/d060/` under this worktree; no source file was edited. The crops include face/group, hand, and foot details. For human skin, I sampled one skin-only 16×16 patch per image (patch origin is the native-image `(x,y)` below), exported RGB bytes with ImageMagick, and computed the median of the 256 per-pixel `R-B` values using Python standard-library `statistics.median`. These are independent measurements, not copied producer observations. The series amendment accepts approximately 140 only while skin still reads warm brown; clearly orange/copper skin or values beyond the bound fail.

## Per-candidate findings

### Stanza 1 — v002 — `pass`

- Candidate: `artifacts/d060/s001/landscape/candidate-v002.png`; SHA-256 `c011e63e2c7793e4af5ee6b92f7dbc70b0a958af36a906fec5c98d9baebd0718`.
- Reviewed: `2026-12-01T02:07:16Z`.
- Anatomy: Distinct adult worshippers and a small seated Girija sand image; no fused or duplicated person or malformed face is visible.
- Faces: The women have individually readable faces; the small sand image is intentionally miniature, with no visible anatomy defect at its scale.
- Hands/feet: Prayer gestures and offering work read naturally. The flower-placing hand is partly occluded by flowers; no wrong digit is visible. The few exposed feet/toes are too small to resolve reliably at native size, with no visible wrong digit.
- Clothing and cast: The group wears opaque, modest village saris and restrained jewelry; Krishna is absent as required.
- Text/signature artifacts: No readable text, signature, logo, or watermark in the scene, ground, water, or corners.
- Scene/reference fidelity: The Yamuna bank, group worship, offerings, and Girija image match the plan and the stanza 1 photo. The plan treats the photo's modern colorful rendering as context only; the candidate uses the bound mural style.
- Character/deity contract: Sample at `(210,455)` measured median R−B `120`; the skin reads warm brown. The sand image is single-faced and does not introduce a second physical deity or person.

### Stanza 2 — v002 — `pass`

- Candidate: `artifacts/d060/s002/landscape/candidate-v002.png`; SHA-256 `8c11375cc1151dea011c4736bc2548dbe1751b7a6f681163714b9521edeb46b2`.
- Reviewed: `2026-12-01T01:57:15Z`.
- Anatomy: The devotional group is distinct; no duplicated or fused person or malformed face is visible.
- Faces: Faces are readable and distinct at image scale. The small Girija image remains intentionally simplified.
- Hands/feet: Hands join in prayer or hold offerings; these are not open hands with resolvable digits. Feet are covered by seated saris. No wrong digit or limb is visible.
- Clothing and cast: The adult gopikas remain fully clothed in opaque saris; Krishna is absent as required.
- Text/signature artifacts: No readable text or signature/watermark artifact, including around the ground, water, or corners.
- Scene/reference fidelity: Morning light, broad river, devotional gathering, Girija image, and many offerings match stanza 2. The photo is broad river and gathering context; incidental photo figures and rendering are not copied.
- Character/deity contract: Sample at `(190,505)` measured median R−B `120`; skin reads warm brown. The painting has matte mineral-like fields and no disallowed deity depiction.

### Stanza 3 — v003 — `needs-fix`

- Candidate: `artifacts/d060/s003/landscape/candidate-v003.png`; SHA-256 `7d5db39e4f1bd3f668f623608d3689d506d5b2d148ebf0619a8f589414de7f4c`.
- Reviewed: `2026-12-01T01:57:47Z`.
- Anatomy: Krishna and the gopikas are distinct, with attached limbs; no duplicate person or malformed face is visible. **Defect:** Krishna's trailing/left foot has four distinct toes in native crop `x=220–459, y=790–919` (the foot itself is around `x=280–370, y=840–875`); the other visible foot has five. The four-toe foot is large and clear enough to notice in the full image and is below the five-toe contract.
- Faces: Krishna is youthful and calm; gopika faces are distinct and readable.
- Hands/feet: Krishna's open hand shows five digits. Gopikas' joined hands are not open hands. The trailing foot has four toes; forward foot has five.
- Clothing and cast: All adult gopikas are clothed in opaque saris; the bare male upper torso is ordinary traditional dress. Krishna is the only Krishna in the scene.
- Text/signature artifacts: No readable text, signature, logo, or watermark found.
- Scene/reference fidelity: Krishna arrives at the riverbank among the vow-keeping gopikas as planned. The reference is a generalized group image with flute-playing; that disclosed reference detail is absent from the candidate, as the plan requires.
- Character/deity contract: Krishna has deep matte blue skin, one low band and feather, and a small U-shaped forehead mark allowed by v002. Gopika patch at `(930,295)` measured median R−B `138` and reads warm brown. The toe-count defect is the needs-fix finding.

### Stanza 4 — v002 — `pass`

- Candidate: `artifacts/d060/s004/landscape/candidate-v002.png`; SHA-256 `ac8b983d2c2ce09e4a33adac49e358d30c6b52eef11c92b721a65012131af1d9`.
- Reviewed: `2026-12-01T01:58:46Z`.
- Anatomy: Krishna and four gopikas are separate, naturally attached figures; no extra limb, duplicate, or malformed face is visible.
- Faces: Faces are coherent and legible. Krishna has one face.
- Hands/feet: Krishna's open hand shows five fingers and both exposed feet show five toes each in the focused crops. Gopika hands are water-play/face gestures, not open palms with a visible digit defect.
- Clothing and cast: Gopikas are fully covered in opaque saris even in the water; Krishna's bare upper torso is ordinary traditional dress. No sexualized framing.
- Text/signature artifacts: No readable text or signature/watermark artifact.
- Scene/reference fidelity: The gopikas play in shallow Yamuna water and turn toward Krishna on the bank, matching the plan. The plan discloses that photo #4 does not clearly show the full group or garments; that limitation is present in the photo, while the candidate follows the planned clothed group scene.
- Character/deity contract: Krishna is matte blue with low feather band and bare forehead. Gopika patch at `(1035,250)` measured median R−B `90`; despite the darker patch, the skin visibly reads natural warm brown. No elaborate or palace-like regalia.

### Stanza 5 — v003 — `pass`

- Candidate: `artifacts/d060/s005/landscape/candidate-v003.png`; SHA-256 `68ad648785309681af6cbb29671b3656fcddfd398cf311a4c792b425d99ebc3e`.
- Reviewed: `2026-12-01T01:59:07Z`.
- Anatomy: Krishna sits securely on a substantial branch; the group below is distinct. The visible hanging foot has five toes. Hands supporting the folded bundle remain attached and plausible; no fused limb or malformed face is visible.
- Faces: Krishna is youthful; gopikas bow their heads, with no malformed or duplicated face.
- Hands/feet: The bundle-holding hands are partly occluded by cloth; no wrong digit is visible. Krishna's exposed foot shows five toes. Gopika lower bodies and feet are submerged, not clipped by the frame.
- Clothing and cast: All gopikas remain clothed in opaque saris; no undressing or exposed bodies. Krishna's bare upper torso and restrained jewelry are ordinary traditional dress.
- Text/signature artifacts: No readable text, signature, logo, or watermark in the image or corners.
- Scene/reference fidelity: Krishna holds a folded garment bundle on a tree branch while the bowed gopikas remain in the shallow water, matching the plan. The reference's flute and garments hung on branches are disclosed deviations; both are absent from the candidate.
- Character/deity contract: Gopika patch at `(285,530)` measured median R−B `125.5` and reads warm brown. Krishna is deep matte blue, with the permitted simple low band and feather; forehead is bare.

### Stanza 6 — v004 — `needs-fix`

- Candidate: `artifacts/d060/s006/landscape/candidate-v004.png`; SHA-256 `94332bdf3ed2c3aaa6157632f975e4a273dbcc98c8576ebe46dff06c8ede7979`.
- Reviewed: `2026-12-01T01:59:24Z`.
- Anatomy: Krishna and the group have attached, distinct limbs; Krishna's visible foot shows five toes. The open palm of the foreground green-sari gopika shows five digits; Krishna's extended open palm also shows five. No malformed or duplicated person is visible.
- Faces: Faces are coherent and readable, with no duplicate.
- Hands/feet: Digit checks above show five on the clearly open hands and visible Krishna foot. Other gopika feet are submerged.
- Clothing and cast: All adult gopikas remain covered in opaque saris; Krishna sits on a sturdy branch with the folded clothing. No nudity, sexualized framing, or exposed gopika body.
- Text/signature artifacts: No readable text or signature/watermark artifact.
- Scene/reference fidelity: Krishna invites the group to take their clothes, as planned. The reference's extra shrine figure is omitted; its tree setting is retained as the plan directs.
- Character/deity contract: **Defect:** A skin-only gopika forearm patch in native pixels `x=750–765, y=580–595` measured median R−B `170` and visibly reads orange/copper in the full scene. This exceeds the bound warm-brown tolerance and is noticeable on the gopikas. Krishna's blue skin, single face, low feather band, and small U-shaped namam comply.

### Stanza 7 — v002 — `pass`

- Candidate: `artifacts/d060/s007/landscape/candidate-v002.png`; SHA-256 `d179ccc92e624755653479829c31536c3241022475e198f959fa4df2682470cc`.
- Reviewed: `2026-12-01T01:59:46Z`.
- Anatomy: Three gopikas and Krishna are separate, natural figures; no duplicate or fused anatomy. Krishna's two visible feet each show five toes in the focused crops.
- Faces: All faces are coherent; Krishna appears youthful and smiling.
- Hands/feet: Krishna's open reply gesture shows five fingers. The gopikas' joined hands are appropriately folded. Their feet are small at native size; no incorrect digit is visible.
- Clothing and cast: The gopikas are fully clothed in opaque saris at the bank. Krishna's bare torso is ordinary traditional dress; the folded clothes are on the branch.
- Text/signature artifacts: No text, signature, logo, or watermark found.
- Scene/reference fidelity: The gopikas plead with joined hands, Krishna smiles, and the clothes rest on the branch. The unrelated bathers disclosed in photo #7 are absent.
- Character/deity contract: Patch at `(975,330)` measured median R−B `141`; the skin still reads warm brown and remains within the captain's stated approximately 140–145 appearance-conditioned allowance. Krishna is matte blue with one simple band/feather and a small allowed U-shaped namam.

### Stanza 8 — v002 — `pass`

- Candidate: `artifacts/d060/s008/landscape/candidate-v002.png`; SHA-256 `5466626d7a7a2d05398c2c1cf0d25b2323d737915412778b02ff857f870ba321`.
- Reviewed: `2026-12-01T02:00:38Z`.
- Anatomy: Krishna and the clothed group are distinct, with no malformed face or fused limb. No frame cuts a face or key extremity.
- Faces: Readable, individual faces; Krishna is youthful and serene.
- Hands/feet: Krishna's open hand shows five fingers and both visible Krishna feet show five toes. Gopikas' hands are joined; visible feet under sari hems are small but show no wrong digit at native scale.
- Clothing and cast: Gopikas are out of the water, fully clothed in opaque saris. Krishna carries the returned bundle; no other physical Krishna appears.
- Text/signature artifacts: No text or signature/watermark artifact, including ground and water.
- Scene/reference fidelity: Joined-hand gopikas receive the garments from Krishna at the bank, as planned. The disclosed photo additions (flute and extra water figures) are absent.
- Character/deity contract: Patch at `(930,240)` measured median R−B `136` and reads warm brown. Krishna is deep matte blue, with low feather band and permitted small U-shaped namam.

### Stanza 9 — v002 — `pass`

- Candidate: `artifacts/d060/s009/landscape/candidate-v002.png`; SHA-256 `8407bedbfa5caf43f4011e1bb7c38940072fee87a462ca24265ff5b5a5a9b352`.
- Reviewed: `2026-12-01T02:01:10Z`.
- Anatomy: Seated Krishna and four gopikas are separate and naturally proportioned; no duplicate or fused person.
- Faces: Krishna's face is serene and youthful; gopika faces are distinct.
- Hands/feet: Krishna's open gesture shows five fingers and his visible foot shows five toes. Gopika hands are listening/prayer poses; no visible wrong digits.
- Clothing and cast: All adult gopikas are fully clothed in opaque saris; no eroticized contact or framing.
- Text/signature artifacts: No readable text, signature, logo, or watermark.
- Scene/reference fidelity: Moonlit Yamuna bank, Krishna speaking, and attentive gopikas match the plan. The photo's flute and deer are disclosed noncanonical additions and are omitted.
- Character/deity contract: Gopika patch at `(1020,340)` measured median R−B `136`, reading warm brown. Krishna is deep matte blue with one face, one simple feather band, and a small U-shaped namam allowed by v002.

### Stanza 10 — v002 — `pass`

- Candidate: `artifacts/d060/s010/landscape/candidate-v002.png`; SHA-256 `6dbcdd33ce64470a0b652d8b6f05550f45924eac5394e2c729ca0462efeb3c64`.
- Reviewed: `2026-12-01T02:01:29Z`.
- Anatomy: Krishna remains at the bank while the gopikas walk away; people are distinct, with no fused or duplicated body. No face or extremity is clipped by the frame.
- Faces: Krishna's youthful face and the gopikas' faces are readable and coherent.
- Hands/feet: Krishna's open hand shows five fingers and visible foot five toes. Gopikas' walking feet are small at native size and partly covered by sari hems; no wrong digit is visible.
- Clothing and cast: Five adult gopikas wear opaque, modest saris; Krishna wears the established dhoti and shawl. No sexualized framing.
- Text/signature artifacts: No readable text or signature/watermark artifact.
- Scene/reference fidelity: The women look back toward Krishna while walking toward the village homes, matching the stanza plan. The plan's disclosed #10 photo mismatch is present: the source photo shows a seated group rather than departure. The candidate follows the canonical departure scene.
- Character/deity contract: Patch at `(910,280)` measured median R−B `139` and still reads warm brown. Krishna is deep matte blue with low feather band and an allowed small U-shaped namam.

### Stanza 11 — v002 — `needs-fix`

- Candidate: `artifacts/d060/s011/landscape/candidate-v002.png`; SHA-256 `810dfb29830eb57b87b1aeac19959debd25ac88cdc3f3e89ae76e496584bb152`.
- Reviewed: `2026-12-01T02:01:46Z`.
- Anatomy: Krishna is one natural youthful figure with two attached arms and legs; face and torso are coherent. **Defect:** In the rear/left foot, the native focused crop `x=610–839, y=790–894` shows four toes; the forward/right foot shows five. The rear foot is visible in the full image and the missing fifth toe is confirmed in the enlargement.
- Faces: Single, youthful Krishna face; no malformed feature.
- Hands/feet: Krishna's extended open hand shows five fingers. Rear/left foot has four toes; forward/right foot has five.
- Clothing and cast: Krishna is alone in the forest, dressed in the established yellow dhoti and red-orange shawl; no extra figure is present.
- Text/signature artifacts: No prayer text, readable text, signature, or watermark.
- Scene/reference fidelity: Krishna walks alone through a quiet forest path as planned; the reference's flute-playing is disclosed as absent from the canonical stanza and is omitted.
- Character/deity contract: No human-brown skin is present to sample; Krishna reads deep matte blue, has a single face and ordinary two-arm/two-leg anatomy, and wears the permitted low band with one feather and small U-shaped namam. The toe-count defect is the needs-fix finding.

## Recommendation and captain-call inventory

Create new candidate versions for stanzas 3, 6, and 11 to correct, respectively, the four-toed Krishna foot, orange/copper gopika skin, and four-toed Krishna foot. Preserve the reviewed candidates and do not mark any artwork approved. The other eight candidates pass this independent visual gate only for their stated exact checksums; they remain unapproved.

**Empty captain-call inventory attested.** The pending art approval is the existing standing state, not a decision raised by this review. No user approval or art approval was inferred, and the report does not change `art/approved/`.
