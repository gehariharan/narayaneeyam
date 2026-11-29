# Independent visual review — D021 landscape selection

## Scope and method

I independently reviewed each exact candidate listed below against the frozen final plan, its bound character/series contracts, the mapped numbered reference photo and caption, and the scene contract. Each full image was opened at native resolution, then inspected in enlarged figure/detail crops saved only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/.review-scratch/d021-review-b/`. No candidate, reference, contract, source, or approval manifest was changed. The OneDrive numbered references for all seven selected stanzas were present and byte-identical to the local numbered references.

The worktree's `STUDIO.md` review workflow calls for individual native-size viewing and close views. The frozen plan entry locations are `art/plans/d021.json` lines 58, 103, 147, 192, 368, 412, and 458 for S001, S002, S003, S004, S008, S009, and S010. The reference map assigns each stanza to `intake/D021/NNN.jpg` and its caption `#N`; `content/sources/d021/reference-map.json` records the map. It identifies S010's photo as a labelled modern map unsuitable for copying. The brief named `content/sources/d021/photo-captions.txt`, which is absent; the map's actual caption source is `intake/D021/photo-captions.txt`, whose hash is recorded below.

The standing captain rule says the observed skin and forehead residuals are auto-accepted; I record them faithfully but do not use them to change these verdicts. This review does not approve any artwork. All candidates remain unapproved.

## Hash evidence

The prescribed command `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d021-review-b/expected.sha256` returned `OK` for all seven candidate files, the reference map, the intake captions, and all 21 frozen contract files. No mismatch occurred.

### Frozen contracts actually read

| Contract file | SHA-256 |
|---|---|
| `art/plans/d021.json` (FINAL frozen plan) | `cfde5f611ae1de18d40f765ef8b7792e7580cb9f7f05494abef1ff19f062ad7c` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/aryama/character.json` | `ce0cb8285ee40f547c2585cd6ee8595f2dd350786f28e19e96fd350d28d4fa41` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/bhudevi/character.json` | `8fba662e0bf6f7257c4b09e3efd6d75a78fa242728f66fa5e39a73562dad04bf` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/d027-kurma/character.json` | `0e88aac21ec005cc069c7f0e7a467bfbf64d8e795978c20ea47ae0ea14a525b6` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/d031-prahlada/character.json` | `36d52eab32fa0cd267acef13136e96d8fbe4bd3ba9498de9ba9bca2c30b409b7` |
| `art/bible/characters/d056-naga-wives/character.json` | `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666` |
| `art/bible/characters/hanuman/character.json` | `f9293002bf7389ea3bee583a5cd2c4f4d5b20642ae44a6590ce0c614e244b8a9` |
| `art/bible/characters/lakshmi/character.json` | `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c` |
| `art/bible/characters/matsya/character.json` | `a9a4c1bb33d50c6ad9f6f58c43e256647e6f4393193e99ae0d4919d485b58ff9` |
| `art/bible/characters/nara/character.json` | `d471169d678bac66c0dbbc738db053428631dd89457f8f21d2596965419be628` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/rama/character.json` | `6cddaa94cec95d18971ae728ec1dce2a77e99f5b673d1e17353d4df030912063` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/shishumara/character.json` | `5c364f0d2784ebc20b1c1457f03d942853214deb33abc76dddd9d697dc0caa6b` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/characters/uma-d029/character.json` | `10a67fe2054d31325697e899df1f9905700e4145fed6acf4a9c8bb7ed10e8d03` |
| `art/bible/characters/varaha/character.json` | `76a352c0d1a766a95deec6db9c42bdf13eeafd3aac48fbefb3545f5df1f94ed3` |

### Source/reference hashes

- `content/sources/d021/reference-map.json`: `bf2c17c8f9d53cc814b3321a4f47a0c2cffb43364aa6bd1c847cb51293b40420`
- `intake/D021/photo-captions.txt` (actual mapped caption file): `e01078b0944311062f6ba2d1cd918248a9ca096b3e049eb118f5d126f208077a`
- `content/sources/d021/photo-captions.txt`: absent.
- The local/OneDrive reference bytes matched for each selected stanza. Reference hashes: S001 `ad84f894746f6302dd3ace27adff5193ea2f5a271cb19b16153952559f3a43a6`; S002 `90ed2ac3aca4016f1e5536400f0e4324c93be70e3ba4b32d9299c80d8ec17b67`; S003 `1e3e61e5b926f3642eecf85901fd7ec8c76ca140c966fa23e951ac07dfacccc7`; S004 `11bc27e43815678ae10a066237425fa3e6bebdff2add687508685c5c56f6d485`; S008 `cb3c04ee6ee3e5e1bcba6f49ad8657d9024221e6c128dc63972ff34f397f27e4`; S009 `032b19e5d4fbdfa7f40143aa01575a809ce0344875661d75abf9cc52a2ebe67a`; S010 `b146b00f3ae5cd287a961c9f9773a81cb6102192e34e4740fab5780d8b37359e`.

## Image-by-image findings

### S001 — v005 landscape

- Candidate: `artifacts/d021/s001/landscape/candidate-v005.png`; 1672×941; SHA-256 `834f7d400343fb6dabbe64db6226d76f6fdfb9413086b03658922282407eb90a`.
- Independent review time: `2026-11-29T15:52:24Z`.
- Review-A repair: **fixed**. Shiva is kneeling at lower left with joined hands beside his offering; he is not standing.
- Anatomy/faces: Shiva, Sankarshana, Gauri, and three distinct women have connected natural forms and calm, distinct faces. Sankarshana has one head and the planned four arms; no duplicate or fused figure.
- Hands/feet: Shiva's raised open hand shows five fingers; joined hands elsewhere are intentionally closed together. The visible feet of the principal figures are connected; Sankarshana's visible foot shows five toes and Shiva's visible feet show five toes each. The women's small toes are not individually resolvable at native scale and show no visible error.
- Clothing/cast: ordinary traditional dress; no exposed skin beyond the bare male torso/ascetic dress. Three women plus Gauri are distinct. No sexualized framing.
- Text/signature: none seen in grass, ground, corners, or sky; no watermark or signature.
- Scene/reference fidelity: the mapped 001 photo and caption depict Shiva's worship under a tree; this painting follows the canonical plan with an Ilaavrita grove, kneeling Shiva, Gauri and three women, and no collage or battle.
- Character/deity contract and skin: deep matte blue deity reads as blue. A skin-only 80×80 patch on a woman's upper arm at candidate x310,y300 has median RGB (204,120,26), R−B **178**; it reads orange/copper rather than natural warm brown. This is recorded under the standing auto-accept rule. Crown and ochre ornaments are conspicuous but not clearly palace-like regalia beyond the contract at full-image scale.
- **Verdict: pass.**

### S002 — v004 landscape

- Candidate: `artifacts/d021/s002/landscape/candidate-v004.png`; 1670×942; SHA-256 `8e986cf9c3f03932caef1d7da02ee381d0a302fc49eea155e9a89395798a7947`.
- Independent review time: `2026-11-29T15:52:33Z`.
- Review-A repair: **fixed**. The horse-headed Lord's crown is smaller and reads as a low, restrained crown rather than the prior tall crown.
- Anatomy/faces: one calm horse-headed Lord with an unmistakable muzzle, one head, and four attached arms; three distinct sages. Faces are composed and readable; no fused or duplicate people.
- Hands/feet: the open blessing hand shows five fingers. The Lord's visible feet each show five toes; the other hands hold the planned attributes and show no malformed digit. Sages' hands are folded; their small toes remain miniature detail with no visible error.
- Clothing/cast: modest traditional garments and sacred ornaments; bare male torsos are ordinary ascetic dress. The sages are distinct.
- Text/signature: none visible in ground, water, foliage, or corners.
- Scene/reference fidelity: mapped 002 photo shows the horse-headed Lord beneath a tree; the candidate follows the canonical Bhadrasva scene and keeps the sages at one side, with no unrelated crowd.
- Character/deity contract and skin: Lord's blue is matte and blue, not purple. A skin-only sage torso patch at x350,y560 (80×80) has median RGB (161,98,49), R−B **112** and reads warm brown. The former crown issue is corrected.
- **Verdict: pass.**

### S003 — v004 landscape

- Candidate: `artifacts/d021/s003/landscape/candidate-v004.png`; 1672×941; SHA-256 `456d8a59961fad84122c028f7e85844cfb9b6c2dcb75096d95d72fd6c6039c97`.
- Independent review time: `2026-11-29T15:52:42Z`.
- Review-A repair: **fixed**. Prahlada reads as a mature adult devotee, with a beard and adult proportions, rather than a child.
- Anatomy/faces: one calm pale cream-white Narasimha with a restrained lion face, one head and four connected arms; Prahlada kneels before him and two distinct devotees stand behind. No throne, demon, duplicated person, or malformed face.
- Hands/feet: Narasimha's open teaching hand shows five fingers; the other three hands hold attributes with connected fingers. Both visible Narasimha feet show five toes. Prahlada's joined hands are correctly posed; visible bare feet are connected and show five toes each.
- Clothing/cast: modest traditional devotional and ascetic garments; bare male torsos are ordinary traditional dress. The calm pose matches the knowledge-giving scene.
- Text/signature: none seen in foliage, ground, corners, or sky.
- Scene/reference fidelity: mapped 003 photo is the ornate throne scene that the plan explicitly rejects. The candidate instead follows the planned quiet forest teaching, two witnesses, and pale form.
- Character/deity contract and skin: Narasimha is pale warm cream, not an incorrect deity palette. Prahlada's skin-only upper-arm patch at x520,y540 (80×80) has median RGB (216,123,44), R−B **172**, and reads orange/copper. This is recorded under the standing auto-accept rule. The crown and small ornaments do not read as clearly palace-like regalia at full scale.
- **Verdict: pass.**

### S004 — v004 landscape

- Candidate: `artifacts/d021/s004/landscape/candidate-v004.png`; 1672×941; SHA-256 `39aef5ac8d765452bf54f0a29439ff6d6d7924913a4aa59608141afbb7478b1d`.
- Independent review time: `2026-11-29T15:52:51Z`.
- Review-A repair: **fixed**. The Lord's full standing foot is inside the frame, with ground visible below it; neither foot is clipped.
- Anatomy/faces: the two-armed indigo Lord is centered with Lakshmi and exactly three distinct praying Prajapati sons. One green parrot is perched at his shoulder. Faces and limbs are connected; no duplicate deity or extra limb.
- Hands/feet: in the enlarged foot crop, both of the Lord's feet are fully visible and each has **five toes**. The open hand holding the bow shows five fingers; his other hand is relaxed on the lap. Lakshmi's prayer hands are joined; sons' joined hands are small but plausible. No malformed digit is visible.
- Clothing/cast: traditional garments cover the figures modestly; male bare torsos are ordinary dress. The scene is devotional, not romantic.
- Text/signature: none visible in water, ground, foliage, or corners.
- Scene/reference fidelity: the mapped 004 photo is an ornate divine image; this candidate follows the plan's Kamadeva-form scene with Lakshmi, three worshippers, small bow, and single parrot, without copying the source's unrelated composition.
- Character/deity contract and skin: deep matte indigo is consistent. A skin-only Lakshmi forearm patch at x1320,y470 (80×80) has median RGB (231,137,31), R−B **200** and reads orange/copper. This is recorded under the standing auto-accept rule. The visible jewelry is traditional and not clearly palace-like excess at full scale.
- **Verdict: pass.**

### S008 — v002 landscape

- Candidate: `artifacts/d021/s008/landscape/candidate-v002.png`; 1671×941; SHA-256 `cbc9a4420fd87ed01e9e860f9cbc32da5cb706da1e79ae75c4f8d296863ccfc8`.
- Independent review time: `2026-11-29T15:53:00Z`.
- Review-A repair: **fixed**. The enlarged full forehead view of Rama from hairline to brow is clean; the prior mark is absent. Hanuman's forehead is also clear.
- Anatomy/faces: one youthful two-armed blue Rama and one distinct simian-faced Hanuman with two arms, two legs, and one connected tail. Both faces are calm; no extra Rama, inset scene, or fused figure.
- Hands/feet: Rama's open hand shows five fingers; his bow hand is connected. Hanuman's joined hands are intact. Rama's two visible feet and Hanuman's visible feet each show five toes. No visible malformed digit.
- Clothing/cast: Rama wears a simple topknot and traditional prince's dress; Hanuman wears a modest dhoti. His small traditional ornaments/headpiece are not a visible anatomy issue. No exposed skin beyond ordinary dress/fur.
- Text/signature: none in rocks, ground, water, or corners.
- Scene/reference fidelity: mapped 008 photo is a Hanuman/Ram Darbar collage; the candidate correctly uses one standing Rama and one kneeling Hanuman, with a quiet landscape and no inset figures.
- Character/deity contract and skin: Rama's muted blue reads blue. A Hanuman upper-arm/fur patch at x480,y470 (80×80) has median RGB (200,105,24), R−B **176**; tawny fur reads orange-brown. Recorded under the standing auto-accept rule.
- **Verdict: pass.**

### S009 — v003 landscape

- Candidate: `artifacts/d021/s009/landscape/candidate-v003.png`; 1672×941; SHA-256 `cae9d108b1287cf712c6dd53c312722965eabab5cdb01bd6840a6884f89cf873`.
- Independent review time: `2026-11-29T15:53:09Z`.
- Review-A repair: **fixed**. Nara's entire figure, including both feet and ground beneath them, is inside the frame. Narada is the planned mature ascetic sage, clearly distinct, with simple clothing and a small veena.
- Anatomy/faces: one four-armed Narayana, one adult warm-brown Nara, Narada, and two distinct background sages. No duplicate divine figure, malformed face, or fused person.
- Hands/feet: Nara's two open gesturing hands each show five fingers; both feet show five toes. Narayana's open blessing hand shows five fingers and his lotus hand is attached; the other two hands hold attributes. Narada's hands remain connected to the veena. Narayana's two visible feet show five toes. No visible digit error.
- Clothing/cast: Nara's plain ascetic clothing and topknot distinguish him from Narayana. Sages wear ordinary traditional garments; bare male torsos are not a defect. Narada's ascetic styling and instrument match the plan.
- Text/signature: none seen in ground, hut, foliage, water, or corners.
- Scene/reference fidelity: mapped 009 photo shows a gathering of sages; candidate keeps the planned Nara–Narayana pair central, Narada forward, and only a few witnesses.
- Character/deity contract and skin: Narayana's blue is matte. A skin-only Nara torso patch at x1160,y470 (80×80) has median RGB (191,157,41), R−B **150** and looks ochre-orange rather than natural warm brown. The enlarged Narayana forehead also has one pale vertical tilak stroke, from hairline toward brow (approximately candidate x810,y115); this is not a U-shaped namam and is not disclosed by the plan/contract. Both are reported as residuals covered by the standing captain auto-accept rule. The restrained scene remains legible and faces/limbs remain distinct.
- **Verdict: pass.**

### S010 — v005 landscape

- Candidate: `artifacts/d021/s010/landscape/candidate-v005.png`; 1672×941; SHA-256 `095fa7682b825ab4f41d401ce4eb802578e7582566f31da922fa765b08101059`.
- Independent review time: `2026-11-29T15:53:18Z`.
- Review-A repair: **fixed**. The wind figure is fully inside the upper frame with visible margin above the head and below the seated body. The enlarged forehead shows no pale vertical streak.
- Anatomy/faces: the symbolic island/element sequence is clear. Wind's small seated figure has a connected torso, two arms and legs. Brahma's four arms are attached and distinct. However, the enlarged Brahma crop at the lower center (candidate roughly x720–1040,y630–870) shows **four faces visible in a row**. The Brahma contract requires three visible front faces with the fourth head facing away behind the central head. The fourth visible face is a genuine contract mismatch, obvious at native scale and not an intentional extra limb/head ambiguity.
- Hands/feet: Brahma's four hands are distinct: one with beads, one with a pot, one with a lotus, and one open palm showing five fingers. His folded legs/feet are covered by the robe and lotus seat. Wind's hands and digits are too small to resolve at native image size; that is a miniature observation, not a defect. No visible wrong digit at this scale.
- Clothing/cast: the small elemental figures are clothed in traditional forms; Brahma wears the planned creator's garments and lotus seat. No sexualized framing.
- Text/signature: no labels, lettering, watermark, or signature in the concentric zones, water, ground, sky, or corners.
- Scene/reference fidelity: **the disclosed source deviation is present**: mapped 010 is a modern labelled world map, while the plan says not to copy its labels/geography. Candidate uses a text-free concentric cosmological panorama with distinct sun, moon, fire, water, wind and Brahma motifs. The image otherwise follows the planned symbolic treatment.
- Character/deity contract and skin: the blue elemental forms read matte blue. Brahma's rose/ochre palette is appropriate. A small pale forehead mark is visible on Brahma's central face; it is recorded under the standing captain auto-accept rule. Four visible faces remain the non-accepted defect.
- **Verdict: needs-fix.** Recompose Brahma so the rear-facing fourth head is behind the central head and only three faces show from the front.

## Commands and recommendation

Evidence commands included:

- `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d021-review-b/expected.sha256` — every line `OK`.
- `sha256sum` over the frozen plan, series bible, and all listed character files — actual values recorded above and matched the expected values.
- `identify` on the seven selected candidate images — native dimensions recorded per image.
- `magick` crops written only to the absolute `.review-scratch/d021-review-b/` directory; they were opened individually for detail review.
- A read-only SHA-256 comparison of the seven local numbered references against the same OneDrive intake files — all seven were byte-identical.

Recommendation: retain S001, S002, S003, S004, S008 and S009 as visual-review passes for these exact checksums. Revise S010's Brahma head arrangement and submit a new version for independent review. Do not change `art/approved/`; none of these images has been approved by this report.

Captain-call inventory: empty. The pending captain art approval remains the standing state and this review raises no new captain decision. I attest completion with `fm-captain-hold.sh complete --none`.
