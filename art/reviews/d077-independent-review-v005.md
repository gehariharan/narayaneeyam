# D077 independent candidate review v005

## Scope and method

I independently reviewed the two selected landscape candidate files against the byte-frozen v005 plan and the listed character/series contracts. I inspected each full 1672 × 941 image at native resolution, then inspected enlarged crops of faces, hair, hands, feet, torsos, the S009 foreground group, and the S009 gate group. Crop/enlargement outputs were written only beneath this worktree's `.review-scratch/d077-review-v005/`; source images were read-only. I did not inspect existing review records or producer notes, alter project files, change approvals, or approve artwork.

The supplied checksum list was checked with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d077-review-v005/expected.sha256'
```

Both listed candidate lines returned `OK`. I separately ran `sha256sum` on the frozen contract files and reference inputs. Every contract file's actual hash below matches the expected hash in the task brief. The reference photos also match their hashes in `content/sources/d077/reference-map.json`.

The plan maps S005 to `intake/D077/005.jpg` and S009 to `intake/D077/009.jpg` (plan lines 358–394 and 571–605; map lines 58–104). The chapter content has the corresponding Sanskrit and commentary at `content/daskams/d077.json` lines 84–105 and 152–173. The requested `content/sources/d077/photo-captions.txt` does not exist in this checkout; the source captions are at `intake/D077/photo-captions.txt`, SHA-256 `54571a3312d0f84b250d13a2dcc75ea0913882d9bf390484fc05d62337e7f03c`.

## Exact contract bytes reviewed

| Contract file | SHA-256 |
|---|---|
| `art/plans/d077.json` (frozen v005 plan) | `225c38782583426835788e854e6ab5bf856314a0323fd8eb2fc053e5b32f717b` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/d072-akrura/character.json` | `87842eebf4afd622f33f2002063e478737b79627ecdf5daab7003ce57f638e16` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/d077-jarasandha/character-v001.json` | `223c01b3e45caf8804a74e82a625ab0e462573e1f0f064bcfab4fe1822e75a0a` |
| `art/bible/characters/d077-kalayavana/character-v001.json` | `e4ad653cfdc75b2fe2c4c0c011183b56dd3d0715f7a37f3c6f99ec42d0da9bea` |
| `art/bible/characters/d077-muchukunda/character-v001.json` | `cab64c999fe6518afe2b7f7cc895b95d0e7a11ac699ba6d3aeb4f3f359425cae` |
| `art/bible/characters/d077-tvashta/character-v001.json` | `5e4bd922ad207f902bae28cb46ef78e42f34a46a956575f597d37237316885ee` |
| `art/bible/characters/d077-upashloka/character-v001.json` | `5d91d1c7ace7f217397aeb003fb378f65a19ab935915fc33c88ee5eb8a5945d0` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/kubja-mathura-woman/character-v001.json` | `21eb1960f2c303a10682b1f104d6423121ced800c6d36edde5670ee56e50f727` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |

Reference/provenance hashes recorded: `content/sources/d077/reference-map.json` is `06aac605d75ded611d0dbfaca42f0bd3a9d1067c2081a3b4d010982e6ecd8b5c`; `intake/D077/005.jpg` is `2047fbe822aaee9c31baaf4083a8c0a91fb5bb959eff8b7b4ee15462d016080e`; `intake/D077/009.jpg` is `df81040886936c552d3daa9be575efd6f65d57d4307395ec83967ea3534ae582`; and `content/daskams/d077.json` is `b37f1941fa074f80c8ae54c5afa6610d51146db34c4cc9eb3a78ea6d9f4930a0`.

## S005 — landscape candidate v004

- Candidate: `artifacts/d077/s005/landscape/candidate-v004.png`
- Verified SHA-256: `207e9b01714ffe13f3ef33d4c5ab1089a1c82ab2609aa7e31ce222b89aa8dc68`
- Inspection finished: `2026-12-05T03:03:21Z` (UTC; obtained with `date -u` immediately after this image's inspection)
- **Anatomy:** Four planned people are present and visually separate. Each has one face, two attached arms, and two legs; no fused or duplicated body is visible. Akrura's high bun is gone: the left seated figure has short, curly dark hair close to the head, not a tall bun. The mature face and moustache/beard read masculine and adult.
- **Faces:** Faces are legible and expressions are coherent. Krishna has one face and one small U-shaped forehead mark, allowed by the frozen character contract. Akrura has three short horizontal white forehead strokes in approximately source pixels `x=274–306, y=266–295`; Balarāma has a white U-shaped forehead mark around `x=1140–1185, y=235–268`; Uddhava has a white forehead stroke around `x=1365–1395, y=265–300`. The plan and these characters' contracts do not disclose these marks. They are visible at full-image scale and are defects under the review rule.
- **Hands/feet:** Krishna's open palm shows one thumb and four fingers. Akrura's joined prayer hands are not an open hand; their individually overlapped digits are not fully separable, with no visible malformed digit. Balarāma and Uddhava's hands rest naturally on their knees or chin. Akrura's exposed foot and Krishna's visible foot each show five toes; the other seated figures' feet are covered. No extra or fused digits are apparent.
- **Clothing and cast:** The cast and scene are appropriate to the plan; traditional dhoti and shoulder cloth are modest. Akrura's bare upper torso is ordinary traditional dress. Krishna's gold band and restrained wrist ornaments are painted ochre, not elaborate regalia. No tall crown or duplicate Krishna.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or accidental lettering is visible. The tied scroll is blank.
- **Scene and reference fidelity:** The candidate shows Akrura welcoming Krishna, Balarāma, and Uddhava in conversation, with a scroll suggesting news, as required by plan lines 376–394. It does not reproduce the mapped photo's depicted action. This deviation is explicitly recorded in the reference map's S005 `visual_note` at line 68: that #5 photo shows Krishna with a woman and a kneeling devotee offering items, rather than Akrura with Balarāma and Uddhava. The candidate follows the canonical scene plan and caption, not that inconsistent photo content. The photo-to-caption stanza mapping itself remains correct.
- **Character/deity contract and skin:** Krishna reads deep matte blue with youthful features, yellow dhoti, muted red-orange shawl, low band, one upright feather, and allowed U-shaped mark. Akrura's hair correction passes. Human skin does not read warm brown overall; the painted faces and torsos read orange/copper. Skin-only patch medians measured from the candidate with ImageMagick crops and per-channel medians: Akrura cheek `x=315–330,y=335–350`, RGB `(171.5,88,35)`, R−B `136.5`; Balarāma cheek `x=1168–1184,y=275–291`, RGB `(150.5,74,31)`, R−B `119.5`; Uddhava cheek `x=1385–1401,y=355–371`, RGB `(205,105,36)`, R−B `169`. Akrura and Balarāma patches are numerically below the limit but visibly orange/copper; Uddhava is both visibly orange/copper and above the stated limit. This is a viewer-noticeable palette defect.
- **Verdict: needs-fix.** The forehead marks on Akrura, Balarāma, and Uddhava are undisclosed and visible, and human skin reads orange/copper (with Uddhava's measured patch above the threshold). These findings are tied to this candidate checksum only.

## S009 — landscape candidate v004

- Candidate: `artifacts/d077/s009/landscape/candidate-v004.png`
- Verified SHA-256: `7a71ba6813bff6ad44341dcff9fe591d9e1500fe3b8eb42e7402ef07933c73be`
- Inspection finished: `2026-12-05T03:04:07Z` (UTC; obtained with `date -u` immediately after this image's inspection)
- **Anatomy:** Krishna and Tvaṣṭṛ each have one face, two attached arms and two legs. The foreground contains three residents (adult man, woman, child); a separate trio enters at the gate (sack-bearing adult, woman with basket, and adult carrying a bundle). They differ in clothing, size, hair, and pose; none appears duplicated. Construction workers are a separate group. No malformed, extra, fused, or detached limbs are visible. Tiny gate digits are too small to resolve at native size; this is an observation only, with no visible digit error.
- **Faces:** Main faces are distinct and coherent. Krishna's small U-shaped forehead mark is permitted. I see no malformed face or other readable face artifact.
- **Hands/feet:** Krishna's raised open hand and Tvaṣṭṛ's raised open hand each show one thumb plus four fingers. Other foreground hands are folded, holding the scroll, or gripping/holding tools and bundles; they show no visible malformed digits. The foreground adult's toes and the child's visible toes resolve normally; Krishna's two visible feet show five toes each. The small gate figures' digits are unresolved at this scale and are not treated as defects.
- **Clothing and cast:** People wear ordinary modest traditional garments. The plan's small procession, construction workers, Tvaṣṭṛ, and Krishna are present. No sexualized framing or exposed skin beyond ordinary dress.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or accidental lettering is visible. Tvaṣṭṛ's scroll contains a drawn city plan, not readable text.
- **Scene and reference fidelity:** The candidate depicts an island city in the sea, Tvaṣṭṛ supervising construction, and residents entering. It follows the canonical plan. The plan's disclosed caption/Sanskrit difference is present: the caption/reference tradition names Viśvakarman while the Sanskrit and plan call for Tvaṣṭṛ (plan lines 584–605); the candidate depicts Tvaṣṭṛ. The eighteenth-confrontation force is not shown, as the plan says it is unnecessary for this city-transfer composition. The mapped photo `009.jpg` shows a sea city, construction, and Krishna; its detail and rendering differ from the mural composition, but the candidate retains the planned city-transfer scene.
- **Character/deity contract and skin:** Krishna has the required youthful indigo skin, yellow dhoti, muted red-orange shawl, low band, single upright feather, and allowed U-shaped mark. Tvaṣṭṛ appears as one mature artisan, with a city-plan scroll and ordinary limbs. Human skin fails the frozen warm-brown appearance rule: the child and Tvaṣṭṛ read orange/copper in the full image. Skin-only patch medians measured from the candidate: foreground adult face `x=187–197,y=258–268`, RGB `(173,100,39.5)`, R−B `133.5`; foreground adult upper arm `x=177–195,y=388–406`, RGB `(188.5,108,47)`, R−B `141.5`; foreground woman's cheek `x=300–310,y=301–311`, RGB `(184,106,44)`, R−B `140`; child cheek `x=280–290,y=480–490`, RGB `(188.5,107.5,38.5)`, R−B `150`; Tvaṣṭṛ cheek `x=916–926,y=307–317`, RGB `(196,114.5,49)`, R−B `147`. The child and Tvaṣṭṛ exceed 145 and visibly read orange/copper; the adult's patches are at or near the upper tolerance and the whole human palette also leans copper rather than warm brown.
- **Verdict: needs-fix.** The child and Tvaṣṭṛ skin patches exceed the stated ceiling and visibly read orange/copper. The targeted gate-resident distinction is corrected: three gate residents are separate from the three foreground residents. Findings are tied to this candidate checksum only.

## Review disposition

Both candidates remain unapproved. Recommend new versions addressing the S005 undisclosed forehead marks and warm-brown skin, and the S009 warm-brown skin, followed by a fresh independent checksum-bound review. The S005 short/simple hair correction and S009 cast-separation touch-up are present. No captain decision was raised by this review; the standing artwork-approval call remains pending and is outside this review's decision inventory.

Scratch crops were produced using `magick <read-only-input> -crop ... -resize ... <absolute .review-scratch output>`; skin samples used `magick` crop-to-`txt:-` followed by a Python standard-library median calculation. Reference and candidate source files were not edited. No tests were run because this was a read-only visual review.
