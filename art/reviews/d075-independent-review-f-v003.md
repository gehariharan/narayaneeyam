# D075 independent visual review

## Scope and method

I independently inspected the full native-resolution image and focused crops for each requested candidate, along with its stanza-mapped source photograph. Scratch crops were written only under this worktree at `.review-scratch/d075-review-f/`; the candidate, reference, plan, source, and bible files were read-only. No artwork or approval manifest was edited. This review does not approve any artwork.

The expected candidate checksum file was checked exactly as supplied with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d075-review-f/expected.sha256'
```

All three candidate entries reported `OK`. I also ran `identify` on the candidates, `sha256sum` on each candidate and mapped reference, and created/viewed detail crops with ImageMagick `convert` and `view_image`. Color patches were 40×40 pixels; ImageMagick histograms were reduced to per-channel medians. Every verdict below applies only to its named candidate checksum and the exact frozen plan bytes recorded here.

## Contract and source hashes

Every supplied frozen contract hash matched its expected value. These are the actual SHA-256 values of the bytes read:

| Contract file | SHA-256 |
|---|---|
| `art/plans/d075.json` (frozen final plan) | `387bb9cadd0dc277280ded32b65681b550a5d2f05e17bb7b53617984e8941bf4` |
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

Source hashes:

- `content/sources/d075/reference-map.json`: `0eb70781dfeae98ada6ba54894b1bea46dcaf127716fbe5cbb87d14f006381f3`.
- The requested `content/sources/d075/photo-captions.txt` is absent from this worktree. The mapped captions file exists at `intake/D075/photo-captions.txt`; its SHA-256 is `0aa887ec015d3937572e11792b970b47f13c01ab735704f06af3fc4db794fda8`, matching the plan's `caption_text_sha256`.

The mapped references also match the hashes recorded in the reference map: `001.jpg` `50a3b030cff9b9c6d0674eafb1968272db3f63e9dbc567b23147c07d58546d6b`; `007.jpg` `48ae363e7201cdc670fa0caba2fded7f426408ebfb16875a03ed9032cec01ed2`; `008.jpg` `59a9f7a79cf2800c14899268fb69d24a60541bbaf77cf68fb52d2a39fd8369ff`.

## Candidate reviews

### Stanza 1 — v008 landscape

- **Candidate:** `artifacts/d075/s001/landscape/candidate-v008.png`
- **Dimensions:** 1672×941.
- **SHA-256:** `a4aca1b9d2bd621df6c652134d610b708566937e11aa7ce1c68f7e6963e28ca9` (verified).
- **Finished inspecting:** 2026-12-04 11:44:39 UTC.
- **Plan and reference:** Plan concept `d075-s001` calls for Krishna and Balarama at the arena entrance, the single agitated Kuvalayapida blocking the gateway, and Kamsa watching from the raised gallery. The mapped source is `intake/D075/001.jpg` (plan lines 176–234; reference map lines 12–15; chapter stanza at `content/daskams/d075.json:16`). The reference depicts the elephant confrontation at the entrance; the candidate re-composes it in the planned matte mural scene.
- **Anatomy:** Krishna and Balarama each have one coherent head, two attached arms, and two legs. The elephant has one head and trunk, two tusks, and four distinct weight-bearing legs. No malformed or duplicated foreground figure is visible. Feet and hands remain inside the image.
- **Faces:** Main faces are distinct and normally formed at native and crop scale. Krishna's forehead is bare. Kamsa is a small, readable figure in the gallery; his features are too small for finer facial detail, with no visible defect.
- **Hands and feet:** Both youths' hands are closed fists, so there are no visible open hands to count. All four exposed human feet show five toes each. The elephant's four feet are distinct with natural toenail groups.
- **Clothing and cast:** Krishna's yellow dhoti, muted red-orange shawl, dark curls, low band and single upright feather fit his youth contract. His painted ochre necklace and armlets are restrained. Balarama wears a blue dhoti and cream upper cloth, with warm light-brown skin. Both are modestly dressed; bare male upper torso is ordinary traditional dress. Kamsa's small royal headwear and muted garments read as restrained. The few spectators remain secondary.
- **Text/signature artifacts:** No readable text, caption, signature, logo, watermark, or border is visible, including the ground and corners.
- **Scene and reference fidelity:** The gateway, elephant at the threshold, two youths standing before it, distant gallery, and small Kamsa figure are all present. The source photo's action is retained as context without copying its composition or glossy finish. No required element is missing.
- **Character/deity contract and skin:** Krishna reads as deep blue; no extra adornment or forehead mark is present. A 40×40 skin-only patch on Balarama's chest at `(x=240,y=450)` has median RGB `(248,200,146)`, **R−B=102**. It reads as warm light-brown rather than orange/copper.
- **Verdict: PASS.**

### Stanza 7 — v007 landscape

- **Candidate:** `artifacts/d075/s007/landscape/candidate-v007.png`
- **Dimensions:** 1671×941.
- **SHA-256:** `8410492d288b122fa024584899ab6ed813728d039d195c89ce600104abb58c71` (verified).
- **Finished inspecting:** 2026-12-04 11:45:53 UTC.
- **Plan and reference:** Plan concept `d075-s007` calls for Krishna bringing Chanoora down, Balarama standing over defeated Mushtika, a few wrestlers withdrawing, and reacting spectators. The mapped source is `intake/D075/007.jpg` (plan lines 514–571; reference map lines 78–81; chapter stanza at `content/daskams/d075.json:118`). The source depicts both wrestling defeats and fleeing wrestlers; the candidate presents a coherent aftermath without the source's photorealistic finish.
- **Anatomy:** Krishna, Balarama, Chanoora, and Mushtika have ordinary attached limbs and proportions. The wrestlers' bodies are not fused; no extra or missing limb or accidental duplicate is visible. The distant runners are miniature at native size, and their digits are not resolvable; nothing visible at that scale is wrong. Main faces and extremities remain legible and are not cut off.
- **Faces:** Krishna's face is calm and youthful; the two wrestlers have distinct faces. No malformed face or unapproved face mark is visible. Background spectator faces are small; no specific cloned person is discernible at native resolution.
- **Hands and feet:** Chanoora's open hand on the ground shows five digits. Krishna and Balarama's visible hands are curled or partly occluded, not open palms. The visible main feet were counted individually: Krishna 5 toes on each foot; Balarama 5 on each; Chanoora 5 on each exposed foot; Mushtika's exposed feet show five toes each. No wrong digit is visible.
- **Clothing and cast:** Krishna and Balarama match their youthful contracts and remain modestly dressed. Chanoora's maroon wrestling cloth and Mushtika's muted green cloth fit their contracts; their bare torsos are ordinary traditional dress. The crowd is dense but remains behind the railing; three distinct wrestlers withdraw through the gate.
- **Text/signature artifacts:** No readable text, caption, signature, logo, watermark, or ground/corner artifact is visible. The source photo's signature is not reproduced.
- **Scene and reference fidelity:** The fall of Chanoora, Balarama standing over Mushtika, fleeing wrestlers, and spectators reacting are readable in one scene. No required scene element is missing. The mural treatment is matte and does not reproduce the photo's gloss.
- **Character/deity contract and skin:** Krishna is deep blue with a small U-shaped forehead namam, which the bound `character-v002.json` and captain amendment allow. A 40×40 skin-only patch on Chanoora's torso at `(x=430,y=720)` has median RGB `(201,116,57)`, **R−B=144**. This is near the allowed upper range but within the captain's stated approximate 140–145 tolerance; in the full image it reads as warm brown with terracotta highlights, not orange/copper. No elaborate or palace-like Krishna regalia is present.
- **Verdict: PASS.**

### Stanza 8 — v005 landscape

- **Candidate:** `artifacts/d075/s008/landscape/candidate-v005.png`
- **Dimensions:** 1671×941.
- **SHA-256:** `1daa6a17515958dd706c7d7dec89ee9fc4efc335ccbc16cb2d65a0e2e1a39163` (verified).
- **Finished inspecting:** 2026-12-04 11:45:55 UTC.
- **Plan and reference:** Plan concept `d075-s008` calls for Krishna leaping to the raised platform, disarming and seizing Kamsa, with elders and court in the distance; Garuda is metaphorical and must not appear. The mapped source is `intake/D075/008.jpg` (plan lines 572–629; reference map lines 89–92; chapter stanza at `content/daskams/d075.json:135`). The source shows Krishna overcoming Kamsa at the throne; the candidate's dropped sword is visible on the floor away from both bodies, and no Garuda is depicted.
- **Anatomy:** Krishna and Kamsa each have one normally formed head, two attached arms, and two legs. The grip is readable without fused limbs; the dropped sword is separate from the bodies. No duplicate person or malformed face is visible. Kamsa's raised hand and exposed foot are not cut off.
- **Faces:** Krishna's face reads youthful and composed; Kamsa's face is expressive but not caricatured. Krishna wears a small gold U-shaped namam, expressly allowed by the bound character amendment. No other forehead stroke or fleck is visible.
- **Hands and feet:** Kamsa's raised open hand shows one thumb and four fingers (five digits); his supporting open hand on the floor also shows five. Krishna's hands are engaged in closed grips. Krishna's two exposed feet each show five toes; Kamsa's exposed foot shows five toes. His other foot is covered by cloth. Smaller background digits are not resolvable at native size and show no visible error.
- **Clothing and cast:** Krishna's yellow dhoti, muted red-orange shawl, low band and single feather are in contract. The necklace, armlets, and bangles are painted ochre ornaments, not reflective gold or palace-like regalia. Kamsa's muted royal cloth and restrained headwear fit his contract. The distant court and elders are secondary; no exposed skin beyond ordinary traditional male dress is present.
- **Text/signature artifacts:** No readable text, caption, signature, logo, watermark, or accidental lettering is visible, including the floor and corners.
- **Scene and reference fidelity:** The raised throne and steps, Krishna seizing Kamsa, and the dropped sword make the planned confrontation clear. The court suggests the ordered removal of elders. The source scene is used contextually; its gloss and incidental marks are absent. No required element is missing.
- **Character/deity contract and skin:** Krishna reads as deep blue; his forehead mark is the permitted U-shaped namam. A 40×40 skin-only patch on Kamsa's torso at `(x=900,y=470)` has median RGB `(171,92,41)`, **R−B=130**. In the full image it reads as warm brown with terracotta shading, not orange/copper. No unapproved ornament or crown is visible.
- **Verdict: PASS.**

## Review gate notes and recommendation

The review evidence is bound to frozen plan SHA-256 `387bb9cadd0dc277280ded32b65681b550a5d2f05e17bb7b53617984e8941bf4` and to each candidate's exact checksum above. The frozen plan's landscape `candidate_version` fields do not identify these selected files: stanza 1 records v005 at line 221 while this review is v008; stanza 7 records v005 at line 560 while this review is v007; stanza 8 records v002 at line 618 while this review is v005. Keep that provenance mismatch visible and reconcile the plan metadata through its authorized update path before relying on the plan to name these selections. It does not alter the image-specific visual verdicts above.

No captain decision is raised by this independent review. The artwork remains unapproved pending the standing explicit captain approval. Empty captain-call inventory attestation is handled separately through the required completion command.
