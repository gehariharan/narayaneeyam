# D025 landscape candidate review B

## Scope and method

I independently reviewed the seven exact landscape candidate versions listed below. Each image was opened at native resolution and checked in detail crops made from the read-only source image. The crops are in `.review-scratch/d025-review-b/` in the review worktree; no crop or scratch file was written under `artifacts/` or `intake/`. I compared each candidate with the frozen final plan, its applicable frozen character contracts, the series bible, and the mapped reference photo(s). The review is bound to plan SHA-256 `8c1a7e2410fc79e650d20006fdc3b1d4eedce9424e9a39cf63dd5384809f560b` and the exact candidate SHA-256 in each section.

The required `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d025-review-b/expected.sha256` reported `OK` for all seven candidates, the frozen plan, and all eight character contracts. I also ran `sha256sum` directly on the frozen series bible, reference map, and available caption file. Candidate dimensions are 1672×941 except S008, which is 1670×941.

The reference map says the numbered photos follow their own caption labels (`content/sources/d025/reference-map.json:5`); selected mappings are S003→003.jpg, S004→004.jpg and 004-2.jpg, S006→006.jpg, S007→007.jpg, S008→008.jpg, S009→009.jpg, and S010→010.jpg. These mappings also appear in the plan entries at `art/plans/d025.json:135,180,273,320,367,417,464` and captions at `intake/D025/photo-captions.txt:27,34,41,54,61,68,75,82`. The requested `content/sources/d025/photo-captions.txt` does not exist. The map points to the available `intake/D025/photo-captions.txt`, which I used; its hash is recorded below.

The disclosed reference deviations are present: S003’s photo has extra devotional attributes and is feature-only; S004-2 has a watermark and neither watermark nor framing was copied; S006’s photo is more graphic than the plan; S007’s photo is extremely graphic; S008’s photo depicts combat rather than distant praise; S010’s extra photo appends a separate chant. In each case I judged the candidate against the canonical plan and recorded its fidelity below. No source text was edited or inferred as an art requirement.

Visual criteria used include the series matte mineral palette and no-text rule (`art/bible/series.json:4-30,34-51`); Narasimha’s one face, normal two-arm form, warm-brown skin, restrained painted-ochre ornaments, and eight-arm S004 exception (`characters/narasimha/character-v001.json:8-13`); Prahlada’s child anatomy and explicit no-crown/minimal-ornament rule (`characters/prahlada-child/character-v001.json:8-10`); Hiranyakashipu’s modest crown and warm-brown skin (`characters/hiranyakashipu/character-v001.json:9-10`); and Brahma’s four-head/four-arm contract (`characters/brahma/character.json:33-38`). Reference photos and candidates were viewed individually; miniature distant witnesses in S007/S008/S010 are too small for reliable digit counts, and no visible anomaly at that scale was treated as a defect.

## Frozen contract hashes

| Read-only contract | SHA-256 |
|---|---|
| Final plan `art/plans/d025.json` | `8c1a7e2410fc79e650d20006fdc3b1d4eedce9424e9a39cf63dd5384809f560b` |
| Series bible `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Brahma `characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| Devas `characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Indra `characters/indra/character.json` | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| Shiva `characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| D025 Asura host `characters/d025-asura-host/character-v001.json` | `34d79d6aeabcd05e87c3e94c0dcfed660e158425de4401053e7a847e49fd15bf` |
| Hiranyakashipu `characters/hiranyakashipu/character-v001.json` | `2a0083141bef47681d7136e085f6d57dfa552d91b8c1a2d23d7f7637d4e6d7c1` |
| Narasimha `characters/narasimha/character-v001.json` | `2cbaa391e2ef1bd352d940c0be7ef6301202cf01f719b9aea19ef5088e59d99a` |
| Prahlada child `characters/prahlada-child/character-v001.json` | `014eee46cf162cdcd320c48a4f51a512025bce4a4277e745dca36fb5a69a9031` |
| Reference map `content/sources/d025/reference-map.json` | `a7fecda77bcc4cee920091abfb95dd57c2e2563051f90650bbf9dbb7d151b26b` |
| Captions actually present at `intake/D025/photo-captions.txt` | `85b5f72d32709e1fa133a522eaab8de7165c27dcff1a5fa38a2a801073f8b899` |
| Requested `content/sources/d025/photo-captions.txt` | Absent; no hash available |

## Image-specific findings

### Stanza 3 — candidate-v005 — reviewed 2026-11-30T15:51:12Z

- Candidate SHA-256: `8d4a8b541947ddd59143dd2d84f11ae79f96dffc3687cb33405c1b2a76a3002c`
- Plan entry: `art/plans/d025.json:135`; mapped photo: `intake/D025/003.jpg`.
- Anatomy: The close portrait contains one connected upper torso and one leonine head. The broad muzzle, open mouth, long tongue, and exactly two prominent upper fangs are legible and intact. Hands and feet are outside this planned close portrait; no key extremity is cut off.
- Faces, hands, and feet: One coherent face with two eyes; no extra face, malformed facial feature, or forehead mark. No hands or feet are shown.
- Clothing and cast: Narasimha alone, bare upper torso and a simple red shoulder cloth. The plain paired ochre disc earrings are restrained; no crown or excessive jewelry is visible.
- Text and signature artifacts: None visible in the sky, foliage, rocks, ground, or corners.
- Scene and reference fidelity: The scene follows the plan’s single-face feature portrait. The mapped photo’s extra devotional attributes are disclosed by the plan as reference-only and are not reproduced.
- Character/deity contract: Tawny-orange mane and ochre eyes are appropriate. Skin-only shoulder patch at `(650,785)`, 150×100 px, median RGB `(160,83,38)`, red-minus-blue **122**; the humanlike shoulder reads warm brown, not orange.
- **Verdict: pass.**

### Stanza 4 — candidate-v005 — reviewed 2026-11-30T15:51:20Z

- Candidate SHA-256: `2be0b1cef747d83740d2e372c495880aa8d49276c3ea1881803d445ffe739b7d`
- Plan entry: `art/plans/d025.json:180`; mapped photos: `intake/D025/004.jpg`, `004-2.jpg`.
- Anatomy: One torso, one face, and exactly eight distinct attached arms, four fanned on each side as required by the S004 exception. I inspected all eight hands individually; each displays five clawed digits, with no extra, missing, fused, or detached digit. The deliberate many-armed form is not a defect. Feet are outside the waist-up composition.
- Faces, hands, and feet: Narasimha’s single face is coherent. All eight hands are individually separated and attached; each has five visible digits. No feet are shown.
- Clothing and cast: Narasimha alone, bare torso and simple maroon/ochre waist cloth. Single ochre wrist bands and waist ornament remain painted and restrained; no crown or unrequested character appears.
- Text and signature artifacts: No text, signature, watermark, or logo appears, including the corners and foliage.
- Scene and reference fidelity: The orderly eight-arm roar directly follows the plan’s controlled evocation of the verse’s hundred arms. The source photo with the watermark is a contextual reference only; no watermark or source framing is copied.
- Character/deity contract: Skin-only torso patch at `(750,620)`, 120×100 px, median RGB `(167,92,46)`, red-minus-blue **121**; skin reads warm brown. Mane and eyes are ochre; arm count and one-face depiction meet the specific contract.
- **Verdict: pass.**

### Stanza 6 — candidate-v006 — reviewed 2026-11-30T15:51:27Z

- Candidate SHA-256: `6dc7aa9f53a652eaf8ad93679737d52a40cb52aa077f107f5860fdcadb3e0ee5`
- Plan entry: `art/plans/d025.json:273`; mapped photo: `intake/D025/006.jpg`.
- Anatomy: Narasimha and Hiranyakashipu each have coherent faces and attached limbs. The visible open hand on Hiranyakashipu has five digits; Narasimha’s two grasping/clawing hands are attached, and no extra or fused digit is visible. Three feet are visible (one on Hiranyakashipu, two on Narasimha); each shows five toes. The second leg of Hiranyakashipu is obscured by the lap and drapery, not visibly malformed.
- Faces, hands, and feet: Narasimha’s lion face and Hiranyakashipu’s face are readable; no undisclosed forehead mark is visible. Prahlada’s face is distinct and has no visible forehead mark. No limb is cut off by the frame.
- Clothing and cast: Traditional cloth is intact and nonsexualized. A clearly visible young Prahlada is added at the right of the scene (head and torso approximately x=1000–1200, y=220–455); the plan’s composition and character list specify Narasimha and Hiranyakashipu only. This changes the planned two-character scene. The child also wears a tall, tiered gold crown and large earrings despite the child contract’s explicit “no crown and minimal ornaments” (`prahlada-child/character-v001.json:9`).
- Text and signature artifacts: None visible in the architecture, plants, ground, or corners.
- Scene and reference fidelity: Doorway, twilight, lap-at-threshold action, and small red pigment wound on cloth follow the plan; no graphic gore is copied from the disclosed more-graphic reference. The unplanned child is a conspicuous cast deviation. The crown on Prahlada is a separate visible contract defect.
- Character/deity contract: Skin-only patches: Narasimha chest/shoulder `(760,325)`, 90×75 px, median RGB `(193,97,32)`, red-minus-blue **161**; Hiranyakashipu arm `(1260,445)`, 90×70 px, median RGB `(218,110,43)`, red-minus-blue **175**. Both exceed the 145 hard ceiling and visibly read orange/copper rather than warm brown. Narasimha otherwise has one face and two arms.
- **Verdict: needs-fix.** The orange/copper skin, extra Prahlada, and crowned child are viewer-noticeable: respectively the broad exposed skin areas, the child at x=1000–1200/y=220–455, and the crown at approximately x=1010–1175/y=225–335.

### Stanza 7 — candidate-v003 — reviewed 2026-11-30T15:51:35Z

- Candidate SHA-256: `5cb4a7ced344f4456989090848f101979586cb6237ec6c56a499e02d149a7133`
- Plan entry: `art/plans/d025.json:320`; mapped photo: `intake/D025/007.jpg`.
- Anatomy: Narasimha has one face, one torso, two attached arms, and two legs. Both visible feet show five toes; both hands are closed fists, with no anomalous digit visible. The distant Asuras remain separate figures; at that scale their digits are too small to resolve and no visible distortion is apparent.
- Faces, hands, and feet: Narasimha’s face is intact with no undisclosed mark. The nearer kneeling and prone Asuras are distinct, not duplicated or fused. The fists and toes show no visible anomaly.
- Clothing and cast: Simple maroon/ochre waist cloth and restrained single armlets/bangles; no crown or excessive jewelry. Distant Asuras are clothed and non-graphic.
- Text and signature artifacts: None visible in sky, water, ground, or corners.
- Scene and reference fidelity: Narasimha rises alone amid distinct withdrawing or fallen Asuras, broken standards, scattered weapons, tilted hills, and restless sea. The plan discloses the mapped source as extremely graphic; the candidate avoids eating and graphic injury and uses restrained pigment marks.
- Character/deity contract: Skin-only torso patch at `(525,290)`, 100×80 px, median RGB `(185,101,42)`, red-minus-blue **143**. It is near the ceiling but visibly reads warm brown, so it passes under the stated 140–145 allowance; no orange/copper appearance is apparent.
- **Verdict: pass.**

### Stanza 8 — candidate-v005 — reviewed 2026-11-30T15:51:42Z

- Candidate SHA-256: `1988ec7aba6c778c62319679c0a435969c61c9431b0c54838a27e719f4282553`
- Plan entry: `art/plans/d025.json:367`; mapped photo: `intake/D025/008.jpg`.
- Anatomy: Narasimha has one face, one connected torso, and two attached arms. His raised open hand shows five digits; the other is a closed fist. No visible limb is fused, missing, or detached. Witnesses are separate figures; their small hands and feet are not resolvable at native scene scale.
- Faces, hands, and feet: Narasimha’s face is intact, with no forehead mark. Brahma is represented with the four-faced creator form; no malformed face is apparent at this scale. The named witnesses remain recognizable, with Shiva’s cool blue-grey and Brahma’s rose-ochre distinct from Narasimha’s brown.
- Clothing and cast: The witnesses wear traditional clothing and remain well back from Narasimha. Narasimha wears a tall, visibly tiered crown (approximately x=760–900, y=95–205), a large bead necklace and central pendant, prominent armlets, multiple bracelets, and a broad decorated belt. The crown is not part of his character contract; the number and scale of ornaments visibly exceed its restrained-ornament rule (`narasimha/character-v001.json:12`).
- Text and signature artifacts: No text, watermark, or signature is visible in the hall, floor, foliage, or corners.
- Scene and reference fidelity: The plan’s assembly and distant praise are present. The mapped S008 photo depicts combat, a mismatch disclosed in the plan; the candidate follows the stanza plan rather than copying that combat scene.
- Character/deity contract: Narasimha skin-only torso patch at `(740,300)`, 100×80 px, median RGB `(170,97,48)`, red-minus-blue **122**, visibly warm brown. A separate visible warm-brown witness patch at `(1480,390)`, 10×10 px, median RGB `(175,99,45)`, red-minus-blue **130**. Crown and excessive jewelry are visible contract defects; no skin defect is apparent.
- **Verdict: needs-fix.** The tall tiered crown and stacked large bead jewelry are obvious at full size and violate the un-crowned, restrained Narasimha contract.

### Stanza 9 — candidate-v005 — reviewed 2026-11-30T15:51:50Z

- Candidate SHA-256: `4f5f81a53b9cc16ba0c8dd8e8e96a5f5a0ccc9223ed8eea2a17b1a6c793ad6fe`
- Plan entry: `art/plans/d025.json:417`; mapped photo: `intake/D025/009.jpg`.
- Anatomy: Narasimha and child Prahlada each have a single distinct face, connected body, two attached arms and two legs. Narasimha’s hand rests gently on the child’s head; digits are partly occluded by the head and the other hand hangs naturally at his side. Prahlada’s joined hands overlap in prayer, so individual digits are not all exposed. No extra or malformed digit is visible. All visible feet—two on Narasimha and two on Prahlada—show five toes each.
- Faces, hands, and feet: Both faces are coherent and age-appropriate; no unrequested forehead mark is visible. The hand-on-head gesture and prayer pose remain legible. No extremity is cut off.
- Clothing and cast: Child Prahlada wears a simple cream dhoti and no crown; Narasimha’s bare upper torso, red waist cloth, and small paired ochre armlets/wrist ornaments are within ordinary traditional dress and restrained ornament. No extra person appears.
- Text and signature artifacts: None visible on the architecture, foliage, ground, or corners.
- Scene and reference fidelity: The bowing child and compassionate blessing match the plan and the mapped photo’s action; the candidate uses the warm matte series palette.
- Character/deity contract: Narasimha torso patch `(940,270)`, 100×80 px, median RGB `(160,94,52)`, red-minus-blue **108**; Prahlada shoulder patch `(425,480)`, 70×70 px, median RGB `(159,94,52)`, red-minus-blue **107**. Both read warm brown, not orange/copper. Narasimha’s lion face and two-arm form are correct.
- **Verdict: pass.**

### Stanza 10 — candidate-v006 — reviewed 2026-11-30T15:51:58Z

- Candidate SHA-256: `6c57a19d7eeb88ad30efc63be35df5c728819cc68d2d7bb5f6dbdf765f3049c5`
- Plan entry: `art/plans/d025.json:464`; mapped photos: `intake/D025/010.jpg`, `010-2.jpg`.
- Anatomy: Narasimha has one face, a connected torso, two attached arms, and two legs. His relaxed hands each show four hanging fingers; thumbs are tucked/occluded in this pose. Both Narasimha feet show five toes. Prahlada’s prayer hands overlap and hide some digits; both feet are visible with five toes each. Brahma’s witness form is malformed against its specific contract: the enlarged witness crop (source region approximately x=1500–1650, y=250–370) shows **five distinct heads/faces**, all visibly forward-facing, while the contract requires exactly four total heads and three front-visible faces (`brahma/character.json:34-35`). This is an obvious extra-head error, not an intentional multi-head exemption.
- Faces, hands, and feet: Narasimha and Prahlada are coherent and have no undisclosed forehead mark. Shiva’s horizontal ash marks are appropriate; Indra is distinct. Brahma’s five-face cluster is visibly excessive in the native scene and resolves clearly in the crop.
- Clothing and cast: The quiet throne scene, child, three named deva witnesses, and herb bowl match the plan. Narasimha’s large bead necklace and pendant, beaded armlets, thick beaded bracelets, and decorated belt form an over-ornamented ensemble inconsistent with “restrained painted-ochre ornaments only” (`narasimha/character-v001.json:12`). No crown is on Narasimha; the crowns on Indra and Brahma are appropriate to their contracts. Clothing is traditional and nonsexualized.
- Text and signature artifacts: No text, signature, or watermark is visible, including the corners and ground.
- Scene and reference fidelity: Candidate is a contemplative closing invocation, not a duplicate of S009’s action scene, and contains the requested herb bowl. The extra mapped S010 photo’s separate appended chant is disclosed; no text from it is copied.
- Character/deity contract: Narasimha torso patch `(700,340)`, 110×85 px, median RGB `(175,98,51)`, red-minus-blue **124**; Prahlada face patch `(300,300)`, 35×35 px, median RGB `(180,102,52)`, red-minus-blue **128**; Indra face patch `(1332,300)`, 15×15 px, median RGB `(179,104,59)`, red-minus-blue **120**. All three read warm brown. Shiva reads cool blue-grey and Brahma rose-ochre. The over-ornamented Narasimha and Brahma’s five heads are clear defects.
- **Verdict: needs-fix.** The fifth forward-visible Brahma head at x≈1500–1650/y≈250–370 and the over-scale stacked bead ornaments on Narasimha are visible in the full image and violate the explicit contracts.

## Summary and recommendation

| Stanza | Version | Verdict | Primary finding |
|---|---|---|---|
| 3 | v005 | pass | Close single-face portrait and natural warm-brown humanlike skin. |
| 4 | v005 | pass | Correct eight attached arms; all eight hands have five digits. |
| 6 | v006 | needs-fix | Both skin patches exceed the ceiling and read orange/copper; unplanned crowned Prahlada is added. |
| 7 | v003 | pass | Cosmic aftermath is restrained; skin reads warm brown at R−B 143. |
| 8 | v005 | needs-fix | Narasimha has a tall tiered crown and excessive stacked jewelry. |
| 9 | v005 | pass | Compassionate blessing and child continuity meet the plan and contracts. |
| 10 | v006 | needs-fix | Brahma has five forward-visible heads; Narasimha’s bead regalia exceeds restraint. |

Recommendation: retain S003, S004, S007, and S009 as independent review passes for these exact checksums. Regenerate S006, S008, and S010 to correct the stated visible defects, then inspect those new exact versions against the same frozen plan and character contracts. These findings are independent visual review only. No candidate is approved, no approval manifest was changed, and no approval is inferred.

I inventoried captain calls after reviewing the entire report and found none. The standing pending art approval remains the ordinary approval state; this review raises no captain decision. No existing review report, review record, producer note, review artifact, or approval manifest was read or modified.

Evidence commands: `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d025-review-b/expected.sha256` (all `OK`); `sha256sum` on the frozen contracts, reference map, and available captions; `identify` on the seven candidates (dimensions above); ImageMagick `magick ... -crop ... +repage <absolute .review-scratch path>` for focused views; ImageMagick channel medians via `-channel R/G/B -separate -format '%[fx:median]' info:` for the stated skin patches; and `date -u +%Y-%m-%dT%H:%M:%SZ` after each image’s final inspection for its separate reviewed time.
