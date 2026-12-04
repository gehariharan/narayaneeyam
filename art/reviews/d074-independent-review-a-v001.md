# Independent D074 landscape candidate review

## Result

I independently reviewed the five exact candidate files at native resolution, then inspected enlarged face, hand, foot, torso, clothing, ground and corner details cropped into this worktree’s `.review-scratch/d074-review-a/`. I compared each image with the stanza plan, its mapped numbered photo, and the frozen series and character contracts listed below. The candidate files remained read-only. No approval manifest or project file was changed. This review does not approve artwork; all five candidates remain unapproved.

| Stanza | Version | SHA-256 (verified) | Inspection finished (UTC) | Verdict |
|---|---|---|---|---|
| 1 | v005 | `721b1fe6dad4bbc0d179ee58501da5d05e2550351572fdf0c53b409f41ddaee5` | 2026-12-04T00:24:25Z | **needs-fix** |
| 2 | v005 | `a811121c9bc322a348ab0246560f9cb2147f21e69001117bb3f5a8281be39cc2` | 2026-12-04T00:24:41Z | **pass** |
| 3 | v006 | `07b7131de8c655f125f987abbeef131d8cd55cd89ffa3204ee01fb1808a1f3e4` | 2026-12-04T00:13:43Z | **needs-fix** |
| 4 | v004 | `3280edd122b8e0176f248d51521c26369bb230da4cf58441dd09c6e8b816ccd7` | 2026-12-04T00:18:43Z | **pass** |
| 5 | v004 | `b05d70fd10103702e7bd5541a8e1b5e6c93b367534ff099494739f698bca23d9` | 2026-12-04T00:21:23Z | **needs-fix** |

The verdicts bind only to the candidate checksums in this table.

## Inputs and checksum evidence

The first verification command was `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d074-review-a/expected.sha256'`. It returned `OK` for all five candidate paths; no checksum failed. The reference-map and the numbered JPEGs also match the SHA-256 values recorded in the map. The five numbered photos in `/home/gehariharan/OneDrive/Pictures/Narayaneeyam Studio/intake/D074/` compared byte-for-byte equal to the corresponding worktree photos (`cmp -s` exit code 0 for 001.jpg through 005.jpg).

The task named `content/sources/d074/photo-captions.txt` for the captions hash, but that path does not exist in the supplied review worktree. The plan, reference map, and chapter content point to the actual file `intake/D074/photo-captions.txt`; I read and hashed that file. Its SHA-256 is `23e4c874bbe091db0d91196fc3a65096f7833256f9368752046947115ef9fbcb`. The reference map SHA-256 is `6000502ab70b3f2316a0a7f96c8faae40b4fa01df4ee5a4620badd8fd75a40b4`. The chapter content file `content/daskams/d074.json` has SHA-256 `721ff0c565447152374faa4dfc15f88ca66b86418b360e7a6e05c21a363bb60f`.

Mapped photos and verified SHA-256 values:

| Stanza | Reference | SHA-256 |
|---|---|---|
| 1 | `intake/D074/001.jpg` | `4a928632810b6fa1bab9a6406d6fdd0cf3abccb3fabe2ffc727ef5850b57f64c` |
| 2 | `intake/D074/002.jpg` | `1a627185651405de3afd6a570c146df96d6a5f0fbccd20ab760dc319935d75f2` |
| 3 | `intake/D074/003.jpg` | `0977fd7bc24b24d376b9ef6889e29741a265845077d54f8d91a4a919b239445b` |
| 4 | `intake/D074/004.jpg` | `154db5df4b43c20b804b93127196af838e91c5d31fea4fbbdd730848a23530a6` |
| 5 | `intake/D074/005.jpg` | `143b4957a96dab6a3a5635c7576506950c37055a656105e515e2fdb63757a576` |

## Frozen contract hashes

I computed each hash from the frozen file actually read. Every value matches the expected SHA-256 in the task brief.

| Frozen contract | SHA-256 |
|---|---|
| `art/plans/d074.json` | `db5b9ba5a57340c81a6e8d5c280d111916e061c14fd0308166eda86f582f408c` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/d057-shridama/character.json` | `8c4d72f474416f0f440d4c6b40384ba59430bc77ee535f486d063a7d40093963` |
| `art/bible/characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/kamsa/character.json` | `350e683816ad1e7a3edc8ecb6dac2b3a1c4a8dd910a34a3af9d2cf41983b0ab6` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/kubja-mathura-woman/character-v001.json` | `21eb1960f2c303a10682b1f104d6423121ced800c6d36edde5670ee56e50f727` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The plan binds these scenes to Krishna’s v002 character file and the series amendment. That binding allows a small, traditional U-shaped namam on young Krishna; it does not make an undisclosed forehead mark on Kubja acceptable. The older Krishna character file is included in the checksum record but is superseded for these scenes by the explicit v002 plan binding.

## Review findings

Human-skin values below are the median of per-pixel `(R − B)` values in the named skin patch, read from the candidate’s RGB pixels. Patches and focused crops were written only under `.review-scratch/d074-review-a/` in this worktree. The captain amendment accepts values up to about 140–145 only when the skin still visibly reads as warm brown; orange or copper reading fails regardless of the number.

### Stanza 1 — v005 — needs-fix

- **Anatomy:** Krishna’s seated proportions and the three distinct cowherd companions are otherwise coherent. The near/left Krishna foot at approximately pixels **x=465–515, y=745–790** has only **four visible toes**. The toe pads and separations are large and clear in the full mural and the enlarged crop, so this is a viewer-noticeable missing-digit defect. His other foot shows five toes.
- **Faces:** Krishna and the companions have distinct, readable faces; no malformed or duplicated person is visible.
- **Hands and feet:** The companions’ visible open greeting hand has four fingers and one thumb. Krishna’s hands are occupied with food and the plate rather than open. The foot count above is the sole visible digit defect; the foreground companion feet are normal at the resolved scale.
- **Clothing and cast:** Krishna wears the youthful cowherd costume and the gopas wear simple traditional wraps. Their bare male upper torsos are ordinary traditional dress and are observations only. No sexualized framing or disallowed ornament is visible.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark appears, including in the ground and corners.
- **Scene and reference fidelity:** The candidate follows the planned garden meal with companions, city gate, and waiting townspeople. The disclosed deviation is present in reference `001.jpg`: the source picture shows a formal city welcome rather than the caption’s garden meal. The candidate correctly follows the canonical garden-meal plan rather than copying that photo’s procession. Map entry: `reference-map.json:12–20`; plan: `d074.json:178–186`.
- **Character/deity contract:** Krishna is one youthful, two-armed figure with deep matte blue skin, yellow dhoti, muted red-orange shawl, low band, one upright peacock feather, and a small U-shaped forehead mark allowed by v002. A 24×24 skin-only gopa-arm patch at **(95,445)** has median **R−B = 134** and reads warm brown, within the amended range. No other contract defect is visible.

### Stanza 2 — v005 — pass

- **Anatomy:** One Krishna and four distinct adult women are present. Bodies and limbs remain connected and proportionate; no fused or duplicated person is visible.
- **Faces:** Faces are legible and distinct. Krishna’s small U-shaped forehead mark is allowed by the bound v002 contract.
- **Hands and feet:** Krishna’s extended open hand and relaxed hanging hand each show four fingers and one thumb. His two visible feet each show five toes. The women’s prayer hands are joined; the tray-holding hands are occupied. No visible hand or foot has an extra, missing, or fused digit.
- **Clothing and cast:** The women are fully clothed and modestly posed at respectful distance; none touches Krishna. Krishna’s painted ochre-gold necklaces, pendant, armlets, and bangles are comparable in restraint to the captain-liked D066 S002 identity reference. There is no tall tiered crown or disallowed ornament.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or stray mark is visible in the scene, ground, or corners.
- **Scene and reference fidelity:** The candidate shows the women arriving around Krishna with lotus motifs, cloud-like drapery, and floral hair ornaments. It does not reproduce the source photo’s pose. Reference `002.jpg` broadly matches the women’s encounter; its caption is truncated after “majestic,” as documented. Map entry: `reference-map.json:23–31`; plan: `d074.json:230–240`.
- **Character/deity contract:** Krishna has the required youthful blue form, yellow dhoti, muted red-orange shawl, low band, single feather, and allowed small U-shaped namam. A 16×16 cheek patch at **(1478,265)** has median **R−B = 128** and reads warm brown. His skin remains matte blue; the women’s skin reads warm brown. No defect found.

### Stanza 3 — v006 — needs-fix

- **Anatomy:** Krishna, the fallen washerman, and the two bystanders are distinct, connected figures. No extra limb, fused body, duplicate person, or malformed face is visible.
- **Faces:** Faces are readable and calm; the fallen washerman is not graphic or disfigured.
- **Hands and feet:** Krishna’s gesturing open hand and lowered hand each show four fingers and one thumb; both visible feet show five toes. The washerman’s visible hands and both feet show ordinary digit counts. The bystander’s open hand has four fingers and one thumb. No digit defect is visible.
- **Clothing and cast:** The washerman has a traditional lower wrap and shoulder cloth, with a bare male upper torso. That is ordinary traditional dress and is an observation only. The scene is non-graphic, with no exposed injury or severed head.
- **Text/signature artifacts:** No text, signature, logo, watermark, or drawn sound symbol is visible, including on the ground and corners.
- **Scene and reference fidelity:** The candidate depicts the cloth exchange and non-graphic fall. The source photo `003.jpg` is a small framed narrative; the candidate omits its frame as the plan requires. Map entry: `reference-map.json:34–42`; plan: `d074.json:281–291`.
- **Character/deity contract:** A 24×24 skin-only patch on the washerman’s exposed torso at **(940,535)** has median **R−B = 156**. It visibly reads orange/copper in the full image and is above the amended approximately 140–145 ceiling. The torso is a broad, prominent skin area, so a viewer would notice the color deviation. Redraw this human skin as warm brown. Krishna otherwise follows the bound youthful blue character contract.

### Stanza 4 — v004 — pass

- **Anatomy:** Krishna and the two benefactors are separate, naturally connected figures. The kneeling garland maker’s folded legs and visible foot are coherent; no extra, missing, or fused limb is visible.
- **Faces:** Faces are readable and distinct, without malformed features or duplicates.
- **Hands and feet:** Krishna’s raised blessing hand shows four fingers and one thumb; his flower-holding hand is occupied. Both Krishna feet show five toes. The clothing giver’s hands hold the folded clothes; the garland maker’s hands are joined in prayer. Visible feet have ordinary counts; his tucked leg is not fully exposed.
- **Clothing and cast:** The clothing giver carries folded garments, while the separate garland maker kneels beside flower baskets. The men’s bare upper torsos with traditional lower wraps are ordinary traditional dress and are observations only. Krishna’s garland is scene-appropriate; his other painted ochre-gold ornament is restrained.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or stray ground/corner artifact is visible.
- **Scene and reference fidelity:** The image recomposes the source photo’s two adjacent scenes as one coherent street exchange, as required; both benefactors and their distinct gifts are clear. Map entry: `reference-map.json:45–53`; plan: `d074.json:332–342`.
- **Character/deity contract:** Krishna has one youthful face and two arms, the established clothing, low band, and single upright feather. The small U-shaped forehead mark is permitted. A 24×24 skin-only upper-arm patch at **(280,380)** has median **R−B = 138** and reads warm brown. No contract defect found.

### Stanza 5 — v004 — needs-fix

- **Anatomy:** One Krishna and one Kubja are present. Kubja is stooped but her single body and limbs are connected and natural; no duplicate or grotesque deformation is visible.
- **Faces:** Both faces are readable. Kubja has an **undisclosed white loop/U-shaped forehead mark** at approximately **x=697–725, y=153–169**. The scene plan and Kubja character file do not disclose this mark. It is distinct and visible in the full image and enlarged face crop, so it is a genuine character-mark defect. The allowed small namam applies to Krishna only.
- **Hands and feet:** Krishna’s chin-lifting hand is in contact with Kubja rather than open; his relaxed hanging hand has four fingers and one thumb. Both Krishna feet show five toes. Kubja’s hands hold the sandal-paste tray; both feet show five toes. No extra or missing digits are visible.
- **Clothing and cast:** Kubja is fully clothed in a muted sari and blouse; Krishna wears his required costume. The single tray and one Kubja match the plan. There is no sexualized framing or palace-like regalia.
- **Text/signature artifacts:** The white mark is on Kubja’s forehead, not readable text; no text, signature, logo, watermark, or ground/corner artifact is visible.
- **Scene and reference fidelity:** The candidate depicts one modest chin-lifting encounter and does not copy the source photo’s two-panel collage or bright arrow overlay. The source broadly matches the sandal-paste encounter and transformation. Map entry: `reference-map.json:56–64`; plan: `d074.json:384–394`.
- **Character/deity contract:** Kubja’s warm-brown skin reads brown in this image. A 24×24 skin-only arm patch at **(560,445)** has median **R−B = 142**, near the upper accepted range but still visibly warm brown. Krishna follows the v002 youth contract. The forehead mark remains the needs-fix defect.

## Evidence commands and file references

Commands used included:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d074-review-a/expected.sha256'
sha256sum <the eleven frozen contract paths listed above>
sha256sum '<worktree>/content/sources/d074/reference-map.json' '<worktree>/intake/D074/photo-captions.txt'
cmp -s '<worktree>/intake/D074/00N.jpg' '/home/gehariharan/OneDrive/Pictures/Narayaneeyam Studio/intake/D074/00N.jpg'
magick '<candidate>' -crop '<box>' +repage '<absolute path under worktree/.review-scratch/d074-review-a/>'
```

The sample medians were computed from ImageMagick’s native RGB pixel enumeration and the median of each pixel’s R−B value. Candidate PNG dimensions were read from their PNG headers: 1672×941 (S001), 1670×941 (S002), 1672×941 (S003), 1671×941 (S004), and 1671×941 (S005). Full-resolution views and focused crops were inspected separately for every candidate.

Relevant contract references: frozen plan `art/plans/d074.json:24–25` (skin and photo mapping), stanza 1 lines 178–189, stanza 2 lines 230–240, stanza 3 lines 281–291, stanza 4 lines 332–342, and stanza 5 lines 384–394. Frozen Krishna v002 permits the small U-shaped namam at `character-v002.json:11,48`; the older Krishna file’s no-mark rule is superseded by the v002 binding. Kubja is required to read warm-brown at `kubja-mathura-woman/character-v001.json:19` and remain fully clothed at line 22. The amendment’s accepted range and visual condition are in `series-amendment-v001.json`.

Reference mapping is in `content/sources/d074/reference-map.json:5,12–64`; the source captions are in `intake/D074/photo-captions.txt:5,12,24,31,38`. The photo map and captions map each selected stanza to its own numbered photo.

## Recommendation and captain-call inventory

Redraw stanza 1 v005 to correct Krishna’s four-toed near foot, stanza 3 v006 to make the prominent human skin read warm brown and measure within the accepted range, and stanza 5 v004 to remove Kubja’s undisclosed forehead mark. Stanzas 2 v005 and 4 v004 pass this independent review at their exact checksums.

The review raises no captain decision. The pending captain art approval remains the standing state and is not a decision raised by this review. Captain-call inventory for this review: **empty**. No artwork approval is conferred.
