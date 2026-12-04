# D075 independent landscape candidate review

## Scope and result

I independently inspected these four landscape candidates at full native resolution (1672 × 941) and in focused crops saved only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/.review-scratch/d075-review-e/`:

| Dasakam stanza | Candidate | SHA-256 | Inspection finished (UTC) | Verdict |
|---|---|---|---|---|
| 7 | `candidate-v006.png` | `a3f8d789daf9aef038000ae1012c3128132c320bccd83b57bc7f0b022b1f0218` | 2026-12-04T11:11:18Z | **needs-fix** |
| 8 | `candidate-v003.png` | `96ac4b1b842ace99620b290ec078a272577f9938f97111dec5f390aa3cf5a3c3` | 2026-12-04T10:59:02Z | **needs-fix** |
| 9 | `candidate-v006.png` | `b65ccbdcd90ab386a35e8892290a11ad9e1c8a1e5c52431fd0c595ae79473d74` | 2026-12-04T11:09:00Z | **needs-fix** |
| 10 | `candidate-v006.png` | `2a0b8a5fa65184854a5943c92f43c25d40beac72e2ccaf7169238f6664e6a8a6` | 2026-12-04T11:04:28Z | **needs-fix** |

The review is bound to the byte-exact final plan SHA-256 `387bb9cadd0dc277280ded32b65681b550a5d2f05e17bb7b53617984e8941bf4`. The contract and source hashes actually read are recorded below. These are independent exact-checksum findings, not producer observations and not artwork approval. Every candidate remains unapproved.

## Verification and inspection evidence

Commands run:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d075-review-e/expected.sha256'` — all four candidate lines returned `OK` before inspection.
- `sha256sum '<each frozen contract path>'` — all actual values matched the expected hashes from the brief; see the complete actual-hash table below.
- `identify '<each candidate path>'` — each returned `PNG 1672x941`.
- `magick '<candidate>' -crop <WxH+X+Y> +repage '<absolute .review-scratch output>'` and `magick '<candidate>' -crop <WxH+X+Y> +repage -format '...median...' info:` — used for focused views and channel medians. No input was edited; no `mogrify` was used.
- Each candidate and its numbered JPG reference were opened individually with `view_image`; detail crops were opened separately. The scratch directory is inside the current `/12/narayaneeyam` worktree and outside `artifacts/` and `intake/`.

The source-reference map actually read is `content/sources/d075/reference-map.json`, SHA-256 `0eb70781dfeae98ada6ba54894b1bea46dcaf127716fbe5cbb87d14f006381f3`. It maps numbered photo/caption #7, #8, #9 and #10 to the like-numbered stanzas with no gaps (`/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/content/sources/d075/reference-map.json:78-115`). The requested `content/sources/d075/photo-captions.txt` path does not exist in that checkout, so it has no hash. The caption file actually referenced by the source map and chapter is `intake/D075/photo-captions.txt`, SHA-256 `0aa887ec015d3937572e11792b970b47f13c01ab735704f06af3fc4db794fda8`.

### Contract hashes actually read

All hashes below match the expected values in the task brief. Paths are relative to `data/d075-production/review-contract-e/` unless shown otherwise.

| Contract file | SHA-256 |
|---|---|
| `art/plans/d075.json` | `387bb9cadd0dc277280ded32b65681b550a5d2f05e17bb7b53617984e8941bf4` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/d075-chanoora/character.json` | `995d1d5552270ce7d9da235826dc80390e22053d2aab43975511c9b24002c120` |
| `art/bible/characters/d075-mushtika/character.json` | `84ea9e293f5623f4613294237f314ea9a15c789f2bf66c36f06b80fe578b947e` |
| `art/bible/characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/kamsa/character.json` | `350e683816ad1e7a3edc8ecb6dac2b3a1c4a8dd910a34a3af9d2cf41983b0ab6` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/kuvalayapida/character.json` | `d4a64b51bb346ace041b55ad852e7a7223d0473d5085c05c5e47f18b3758ff35` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/characters/ugrasena/character.json` | `715d8a8b6722d40f91e0706d3e710ca0196d7bd6a8027486f474eafa9e738cd2` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

## Image-specific findings

### Dasakam 75, stanza 7 — v006

**Anatomy.** Krishna and Balarama each read as one youthful, two-armed figure. Chanoora and Mushtika read as separate adult wrestlers with attached limbs; I saw no fused or duplicated people, malformed faces, or graphic injury. Krishna brings Chanoora down, Balarama stands over Mushtika, and three fleeing wrestlers are distinct in the gateway. The reference photo is a crowded photorealistic wrestling scene; this candidate simplifies it in the planned matte mural mode and keeps both defeats and flight (`art/plans/d075.json:514-570`).

**Faces, hands and feet.** Krishna's face is coherent; his forehead mark is a small U-shaped namam, allowed by the bound Krishna v002 contract (`art/bible/characters/krishna-vrindavan-youth/character-v002.json:8-13`). Chanoora's two visible open hands each show five digits. Mushtika's exposed floor hand at x=1300–1429, y=720–839 shows four separated fingers and no thumb in the enlarged crop; the palm is large and unobstructed enough for this missing digit to be noticeable. Krishna's visible foot shows five toes; Balarama's two visible feet show five toes each; Chanoora's two visible feet show five toes each; Mushtika's two visible feet show five toes each. Distant spectators' small fingers are not individually resolvable at native size; no wrong anatomy is visible there.

**Clothing and cast.** Clothing is modest and traditional. Krishna has the contracted yellow dhoti, red-orange shawl, low band and one feather; his painted ochre necklace, armlets and bangles are restrained. Balarama has a blue shoulder cloth and cream dhoti, reversed from the Balarama contract's blue dhoti and cream/red-orange upper cloth (`art/bible/characters/d072-balarama-vraja-youth/character.json:16-19`); this is a visible continuity observation. The main actionable issue is skin below.

**Text/signature artifacts.** I found no readable text, signature, logo or watermark on the arena floor, crowd, corners or borders.

**Scene and reference fidelity.** It shows the planned combined moment: Krishna bringing down Chanoora without visible injury, Balarama over Mushtika, and remaining wrestlers fleeing. This follows the mapped #7 source at `intake/D075/007.jpg` and its caption assessment without copying its photorealistic finish or crowded overlaps (`art/plans/d075.json:531-570`). The repeated decorative edge frame is visible despite the series/plan's no-outer-border direction (`art/bible/series.json:20-23`; `art/plans/d075.json:535-570`); recorded as a style observation.

**Character/deity contract and verdict.** A skin-only Balarama torso patch at candidate pixels x=1090–1129, y=270–309 measured median RGB 205,122,64, R−B **141**; in the focused crop it reads orange/copper rather than natural warm brown. Chanoora's skin-only patch x=500–539, y=730–769 measured RGB 190,115,56, R−B **134**, and reads warm brown. Krishna's skin-only patch x=370–419, y=300–349 measured RGB 79,105,150, B−R **71**. The series amendment allows values up to about 140 only when the skin still reads warm brown (`art/bible/series-amendment-v001.json:8-14`); the visible copper reading fails that appearance condition at Balarama's large exposed torso, which is noticeable in the full image.

**Verdict: needs-fix.** Restore a visible thumb on Mushtika's floor hand at x=1300–1429, y=720–839; the four-finger silhouette is a clear digit error in a large hand. Redraw Balarama's exposed skin patch at x=1090–1129, y=270–309 to read warm brown; the copper color is apparent at full image size.

### Dasakam 75, stanza 8 — v003

**Anatomy.** Krishna and Kamsa each have ordinary attached two-arm/two-leg anatomy and one face. Krishna grips Kamsa at the head and arm; Kamsa is disarmed, with the sword visibly on the floor away from the bodies. No injury, duplicate figure, malformed face, or fused limb is visible. The crowd is distinct at its scale.

**Faces, hands and feet.** Krishna has a small U-shaped forehead mark. Kamsa's raised open palm shows five digits and his ground-side open hand shows five; his visible foot shows five toes. Krishna's two visible feet each show five toes. The attendants are small and their fingers cannot all be resolved at native size; nothing visibly wrong at that scale.

**Clothing and cast.** The contracted young Krishna's yellow dhoti, red-orange shawl, low feather band and ochre ornaments are present; his necklace, armlet and bangles remain painted rather than metallic. Kamsa wears restrained royal cloth and a compact crown. No exposed skin beyond ordinary traditional dress.

**Text/signature artifacts.** No text, signature, logo or watermark found on the floor, walls, throne area, sword, or corners.

**Scene and reference fidelity.** The image shows Krishna seizing Kamsa in front of the throne platform and disarming him, with no Garuda, matching the plan's scene and its instruction to treat the Garuda comparison metaphorically (`art/plans/d075.json:589-628`). The mapped #8 reference `intake/D075/008.jpg` likewise shows Krishna over Kamsa at the throne; the candidate recomposes it in matte mural style.

**Character/deity contract and verdict.** Krishna's skin-only face patch x=680–709, y=250–279 measured median RGB 76,101,164, B−R **88**, consistent with deep indigo-blue. Kamsa's skin-only chest patch x=820–859, y=510–549 measured RGB 195,104,46, R−B **149**. It visibly reads orange/copper and is above the bound approximately 140–145 ceiling for human skin (`art/bible/series-amendment-v001.json:8-14`; `art/bible/characters/kamsa/character.json:12-17`).

**Verdict: needs-fix.** Redraw the exposed Kamsa chest at x=820–859, y=510–549 to read warm brown and bring R−B below the accepted ceiling; the orange/copper patch is apparent at full image size.

### Dasakam 75, stanza 9 — v006

**Anatomy.** Krishna and Kamsa are distinct, normally proportioned, one-faced figures. Krishna pins Kamsa without visible injury. The devas remain a distinct small group, each visibly two-armed where limbs resolve; I saw no malformed or duplicated person. No light rays or prior-birth scene appear.

**Faces, hands and feet.** Krishna's U-shaped forehead mark is allowed. Kamsa's outstretched open hand shows five digits; his two visible feet show five toes each. Krishna's planted hand shows five digits and his visible foot shows five toes. Deva hands are small and digits are not resolvable at native size; no defect is visible at that scale.

**Clothing and cast.** Kamsa's maroon/ochre royal cloth and the devas' modest cream/ochre/maroon clothes and crowns fit the scene. Krishna wears the contracted yellow dhoti, red-orange shawl, low feather band and restrained painted ochre ornaments. No sexualised framing or excessive exposed skin.

**Text/signature artifacts.** No readable text, caption, signature, logo or watermark found in the arena, among the petals, or at the image corners.

**Scene and reference fidelity.** Krishna is above fallen Kamsa in the arena and devas scatter flowers, matching the plan and mapped #9 reference `intake/D075/009.jpg`. The caption's devotional liberation commentary is kept symbolic; the image does not add a prior-life scene or rays (`art/plans/d075.json:645-684`).

**Character/deity contract and verdict.** Kamsa's skin-only chest patch x=860–899, y=780–819 measured median RGB 208,113,45, R−B **163**; it visibly reads copper/orange. A deva skin-only upper-chest patch x=1080–1119, y=150–189 measured RGB 241,170,89, R−B **152** and reads yellow-orange rather than the contract's warm brown. Krishna's skin-only patch x=750–789, y=480–519 measured RGB 100,116,144, B−R **44**. The Kamsa and deva patches violate the appearance requirement and exceed the human-skin allowance (`art/bible/series-amendment-v001.json:8-14`; `art/bible/characters/kamsa/character.json:12-17`; `art/bible/characters/devas/character.json:8-18`).

**Verdict: needs-fix.** Correct the Kamsa torso at x=860–899, y=780–819 and deva upper chest at x=1080–1119, y=150–189 to warm-brown skin; both regions are visible at full image size.

### Dasakam 75, stanza 10 — v006

**Anatomy.** Krishna, Devaki, Vasudeva, Ugrasena and the gift-giving Yadavas are separate, normally proportioned people. I saw no missing, fused or extra limb, duplicate person, malformed face or injury. Krishna bows before his parents. Devaki's raised open hand shows five digits; Vasudeva's raised open hand shows five. Krishna's joined hands are partly occluded by the namaste pose, with no malformed digit visible. Krishna's visible foot shows five toes; the parents and seated Ugrasena have no feet exposed for counting. Hands holding gifts in the supporting group are small and partly occluded; no wrong anatomy is visible.

**Faces, hands and feet.** Krishna's forehead mark is a small U-shaped namam, allowed. Devaki has a small pale/gold circular mark with a red-orange vertical streak below it (approximate image region x=730–748, y=350–375); her contract specifies a small red bindi only. Vasudeva has two pale horizontal/slanted forehead strokes (approximate image region x=930–975, y=340–370), instead of his character contract's vertical Vaishnava tilak. Both markings are visible on the enlarged face crops and are not disclosed by the bound contracts.

**Clothing and cast.** Devaki wears a modest muted-maroon sari, Vasudeva an ivory dhoti and cream shawl, and Ugrasena sits as an elderly king on the modest throne. The two figures exchanging a cloth at right and the seated Yadavas make the planned gifts/friend group present; Uddhava is generic and no likeness is claimed. Bare male upper torsos are ordinary traditional dress. Krishna's ornaments are restrained painted ochre and within the stated allowance.

**Text/signature artifacts.** No text, signature, logo or watermark found on the floor, gift cloth, architecture, plants, or corners.

**Scene and reference fidelity.** The mapped #10 photo `intake/D075/010.jpg` shows an embrace and omits Ugrasena/Uddhava. That disclosed deviation is present in the reference. This candidate instead follows the canonical stanza and plan: salutation to the parents, Ugrasena enthroned, Yadava gifts and a distinct nearby friend (`art/plans/d075.json:703-742`).

**Character/deity contract and verdict.** Skin-only patch medians: Devaki neck/cheek x=780–819, y=390–429 measured RGB 221,138,66, R−B **155**; Vasudeva face x=940–979, y=330–369 measured RGB 206,121,54, R−B **152**; Ugrasena face x=520–559, y=120–159 measured RGB 197,116,53, R−B **144**. All three read orange/copper in the enlarged and full views; Ugrasena's number is within the approximate numeric edge but fails the required warm-brown appearance condition. Krishna's skin-only shoulder patch x=340–369, y=550–579 measured RGB 101,114,150, B−R **49**. The human skin appearance fails the bound amendment (`art/bible/series-amendment-v001.json:8-14`; Devaki `art/bible/characters/devaki/character.json:16-21`; Vasudeva `art/bible/characters/vasudeva/character.json:18-24`; Ugrasena `art/bible/characters/ugrasena/character.json:13-17`). The Devaki and Vasudeva forehead marks also fail their contracts (Devaki `art/bible/characters/devaki/character.json:16-24`; Vasudeva `art/bible/characters/vasudeva/character.json:18-29`).

**Verdict: needs-fix.** Redraw the orange/copper skin of Devaki, Vasudeva and Ugrasena to read warm brown; replace Devaki's extra forehead streak and pale/gold dot with only the contracted small red bindi; render Vasudeva's contracted vertical Vaishnava tilak instead of the two crosswise strokes. These are visible on full-image faces and the measured skin patches.

## Recommendation and captain-call inventory

Regenerate all four selected candidates with the image-specific corrections above, then perform fresh checksum-bound independent reviews. Keep all current candidates unapproved. No approval decision is inferred or requested by this review. My captain-call inventory is **empty**: the already-pending captain art approval remains the standing state and this review adds no captain decision.

The review changed no source text, candidate, master, approval manifest or other project file. No image was generated or edited.
