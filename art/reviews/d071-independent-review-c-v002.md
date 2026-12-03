# D071 independent landscape candidate review

## Scope and outcome

I independently inspected the four selected landscape candidates against the frozen final D071 plan, the bound character and series contracts, chapter content, and the mapped reference photos. Each verdict applies only to the candidate SHA-256 shown below and the exact plan and contract bytes listed here. The review is independent visual evidence; it does not approve artwork. All four images remain unapproved.

| Stanza | Candidate | Verdict | Inspection finished (UTC) |
| --- | --- | --- | --- |
| 1 | `candidate-v002.png` | **pass** | 2026-12-03T13:24:58Z |
| 3 | `candidate-v002.png` | **needs-fix** | 2026-12-03T13:26:55Z |
| 4 | `candidate-v005.png` | **needs-fix** | 2026-12-03T13:28:20Z |
| 6 | `candidate-v004.png` | **needs-fix** | 2026-12-03T13:31:24Z |

## Integrity and sources

The required checksum gate was run exactly as supplied:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d071-review-c/expected.sha256
.../s001/landscape/candidate-v002.png: OK
.../s003/landscape/candidate-v002.png: OK
.../s004/landscape/candidate-v005.png: OK
.../s006/landscape/candidate-v004.png: OK
```

The frozen contract files were individually hashed with `sha256sum`; each actual value matched the expected SHA-256 in the task brief. These are the actual values of the files read:

| Frozen contract file | SHA-256 |
| --- | --- |
| `art/plans/d071.json` | `e119780bebe09a17b3bc0ba9c47a39b50b913dca2845382448867d948f0ebad1` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| `art/bible/characters/d071-keshi-horse/character-v001.json` | `e39856c41ec499d16586bff4b6a8a5308d4fb11b21a58e812b152a2a38490197` |
| `art/bible/characters/d071-vyomasura/character-v001.json` | `2e8455d9be6b3ff5928454b373a674a7bdfe6d8b1cc898b39202217709766b88` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/kamsa/character.json` | `350e683816ad1e7a3edc8ecb6dac2b3a1c4a8dd910a34a3af9d2cf41983b0ab6` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Source hashes recorded:

- `content/sources/d071/reference-map.json`: `a82e35e9835e515c0b28aef06f08d70ace5e45da0d7f847b5b3fbe4ed7052197`.
- `content/sources/d071/photo-captions.txt` does not exist in the referenced checkout. The mapped captions were read from `intake/D071/photo-captions.txt`; its SHA-256 is `3cde047bad68b5fd6ea57d7981f7ec232ad1d98d878e671deba16d906e4f2ab0`. The same hash was found at the authorized OneDrive intake copy.
- The four mapped photos were hashed and match the values in the reference map: `001.jpg` `6f2bee8e3528857fc5a91433294f2fc82ab340266ef044d5fbc3f484093f4872`; `003.jpg` `995f070bfc5eeef052717a56e4f4c4cf02a683ce448389618239e29006c2fbaa`; `004.jpg` `1e89fb4060db2ec66996d81271155d98a4a69923890e58c6433e462b50d134be`; `006.jpg` `40a11d33994a4af119209edf267da3cab8be6ab41ee16c263fb6e94cc5071b57`.

The candidate files are all PNG, 1672 × 941 pixels. They were opened individually at native resolution. I then made and inspected face, limb, hand, foot, hoof, ground, and corner crops with explicit output paths under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/6/narayaneeyam/.review-scratch/d071/`; no input image was edited. Representative crop command:

```sh
magick <candidate.png> -crop 360x390+520+205 +repage -resize 250% <absolute-path-under-.review-scratch/d071>
```

I used `file`, `sha256sum`, `jq` to read the selected plan stanza entries, `rg -n` for the line references below, and `view_image` on each candidate, its mapped numbered photo, and the focused crops. I did not inspect prior review records or producer notes.

## Findings by candidate

### Stanza 1 — `artifacts/d071/s001/landscape/candidate-v002.png`

- **Verified SHA-256:** `9ec4d963b4a0a73b8f007d003f5f137867e30d6f8e1fb2f4e30dbc90c876561e`
- **Anatomy:** One recognizable horse with one head, two ears, four connected legs, and four coherent hooves. No extra or fused legs, duplicate body, or cut-off key anatomy.
- **Faces:** One coherent equine face; the open mouth and expression read fierce without grotesque distortion.
- **Hands/feet:** No human hands or feet. Four horse hooves are visible and connected.
- **Clothing and cast:** No human cast or clothing. The horse is the sole figure; no exposed-human-skin or sexualized framing issue.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark found, including the water, ground, and corners.
- **Scene and reference fidelity:** Reference `intake/D071/001.jpg` is a dark horse in a wooded setting. The plan explicitly notes the caption's Sindhu/Lakshmi thought is not pictured. That disclosed difference is present in the source. The candidate adds the planned pale shore/sea and land path, depicts one horse only, and invents no Lakshmi figure; it follows the stanza-led plan.
- **Character/deity contract:** Dark horse, coherent equine silhouette, and matte outlined mural treatment satisfy the Keśī scene contract. No skin sample applies.
- **Verdict — pass.**

### Stanza 3 — `artifacts/d071/s003/landscape/candidate-v002.png`

- **Verified SHA-256:** `c27bf364d5bc209a388536ceaf633f410ae917059d1d2917731502d759464c7e`
- **Anatomy:** Krishna and Keśī each read as one connected body. Krishna has one face, two attached arms, and two legs. The horse reads as one body with four legs; the hoof-to-chest action is clear and non-graphic. No duplicate people or horse bodies.
- **Faces:** Krishna's youthful face is legible and not malformed; Keśī's open-mouth horse face is coherent.
- **Hands/feet:** Both open Krishna hands show five distinct digits each. At native resolution and in the enlarged foot crops, the screen-left foot (roughly x=210–430, y=815–915) has only four distinct toe tips, and the screen-right foot (roughly x=620–825, y=820–890) has only two. The missing toe digits are visible in the full image and crops, not merely unresolved miniature detail.
- **Clothing and cast:** Krishna wears a yellow dhoti and muted red-orange wrap; his bare upper torso is ordinary traditional dress. No other human cast, exposed-skin issue, or sexualized framing.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark found, including along the ground and corners.
- **Scene and reference fidelity:** The mapped `003.jpg` shows the rearing horse before Krishna but does not clearly show chest contact. The plan's disclosed source discrepancy is present; this candidate makes the required hoof-to-chest contact clear and follows the verse-led composition.
- **Character/deity contract:** Krishna is youthful deep matte indigo-blue with one low band, one upright peacock feather, and a small U-shaped forehead mark allowed by the bound contract. The horse is dark and equine. No warm-brown skin measurement applies.
- **Verdict — needs-fix.** The visibly incomplete toe counts on both main-figure feet are the defect; a viewer can see the four-toe and two-toe shapes at the cited image regions.

### Stanza 4 — `artifacts/d071/s004/landscape/candidate-v005.png`

- **Verified SHA-256:** `8d1a5882887e53c3d6ec6ffe20f8d6f2496a28233aa51472b5e13af0e863a95d`
- **Anatomy:** Krishna has one connected body, one face, two attached arms and two legs. Keśī reads as one horse with one head and four connected legs. The grasped hoof is visibly attached to the horse leg and held by Krishna; no duplicate horse, fused body, or cut-off key extremity.
- **Faces:** Krishna's calm youthful face and the horse's fierce face are distinct and coherent.
- **Hands/feet:** Krishna's open screen-left hand shows five digits. His gripping hand shows a thumb and curled fingers around the hoof; the remaining digit(s) are occluded by the grip, with no visible malformed digit. The screen-left foot has five visible toes; the side-on screen-right foot's toes are too small to resolve at native scale and show no visible error.
- **Clothing and cast:** Yellow dhoti and muted red-orange shawl; bare upper torso is ordinary traditional dress. No additional cast or sexualized framing.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark found, including at the corners and ground.
- **Scene and reference fidelity:** The mapped `004.jpg` shows Krishna riding/standing over Keśī, the mismatch disclosed in the plan. The candidate correctly depicts Krishna gripping a hoof and hurling the horse rather than riding it. However, the plan also requires the horse's return in a smaller action echo, with the single dust trail and changed orientation implying that return. This frame shows only the horse flying away from Krishna (horse body approx. x=930–1500, y=20–380); the dust trail runs behind the throw and no return action or return orientation is visible. The required return beat is missing.
- **Character/deity contract:** Krishna's matte blue skin, youthful proportions, low band, single feather, and small U-shaped mark are consistent with the bound contract. Horse anatomy is coherent. No warm-brown skin measurement applies.
- **Verdict — needs-fix.** The image omits the plan-required return beat; the viewer sees only the throw, while the plan requires the horse to return in rage.

### Stanza 6 — `artifacts/d071/s006/landscape/candidate-v004.png`

- **Verified SHA-256:** `b5589fd378e0f38249bef5c191fb3bb9666a7f7549129493ca8ff0aea879a678`
- **Anatomy:** Three distinct deva witnesses each read with one face and two attached arms in a prayer pose. Krishna has one face, two arms, and two legs. No fused or duplicated people. The distant fallen-horse silhouette is very small; its digits and limbs are below useful native-pixel resolution, so I treated that as an observation, not a defect.
- **Faces:** The three deva faces are individually distinct and coherent. Krishna's youthful face is legible and not malformed.
- **Hands/feet:** The devas' hands are joined in prayer, not open, and show no visible malformed anatomy. Krishna's open screen-left palm shows five digits. His open screen-right palm (roughly x=1170–1280, y=465–580) shows four distinct digit ends (three fingers and a thumb); one finger is absent or fused at a scale visible to a full-image viewer. Krishna's screen-right foot shows five toe tips. The foreshortened screen-left foot is too small at native size to resolve all toe edges; there is no separate visible error there. The devas' feet are small supporting figures and show no visible limb error.
- **Clothing and cast:** Three modestly crowned devas in cream/ochre/maroon dress praise Krishna; no duplicate witnesses or extra cast. Bare male upper torsos are ordinary traditional dress. No sexualized framing.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark found, including in the grass, river edge, and corners.
- **Scene and reference fidelity:** The mapped `006.jpg` is a Govardhana-lifting scene. That disclosed reference mismatch is present. The candidate correctly omits Govardhana and depicts three devas praising Krishna after Keśī's defeat; the small distant fallen-horse silhouette is consistent with the plan, and no sacrifice or killing is staged.
- **Character/deity contract:** Krishna is deep matte blue, youthful, and wears the allowed low band, one feather, and a small U-shaped namam. The deva contract requires warm-brown skin. I sampled three skin-only 18×18-pixel cheek patches in the original candidate using ImageMagick median channel statistics: left deva at (188,202): R=203, G=112, B=41, R−B=162; middle deva at (382,195): R=209, G=114, B=46, R−B=163; right deva at (615,204): R=210, G=118, B=54, R−B=156. All three read visibly orange/copper, and all R−B medians exceed the bound 140–145 ceiling. This fails the warm-brown contract.
- **Verdict — needs-fix.** Deva skin is visibly orange/copper and measures above the allowed ceiling. Krishna's screen-right open hand also has only four distinct digits.

## Recommendation and captain-call inventory

Revise the stanza 3 feet, add the stanza 4 return beat, and redraw the stanza 6 deva skin (and Krishna's screen-right hand) in new candidate versions. Stanza 1 passes this independent visual review. These are clear production corrections; the review raises no unresolved captain choice. Artwork approval remains pending and unchanged for every candidate.

The full semantic captain-call inventory for this review is empty. The pending captain art approval is the standing state, not a decision raised by this review. No approval manifest or project file was changed.

## Evidence locations and line references

- Final plan stanza 1: frozen `art/plans/d071.json:49-89`; reference nuance and composition at `:59-80`.
- Final plan stanza 3: `art/plans/d071.json:134-172`; chest-contact reference note and required scene at `:147-165`.
- Final plan stanza 4: `art/plans/d071.json:177-216`; riding-photo mismatch, return requirement, and composition at `:190-207`.
- Final plan stanza 6: `art/plans/d071.json:263-303`; Govardhana mismatch and required deva scene at `:276-294`.
- Source mapping: `content/sources/d071/reference-map.json:12-20` (stanza 1), `:34-42` (stanza 3), `:45-53` (stanza 4), `:67-75` (stanza 6). Chapter stanza text and source anchors are in `content/daskams/d071.json:16-31`, `:50-65`, `:67-82`, and `:101-116`.
- Series matte/no-text rules: `art/bible/series.json:4-17`, `:52-61`; youth Krishna identity, anatomy, and forehead: `art/bible/characters/krishna-vrindavan-youth/character-v002.json:6-15`; horse anatomy: `art/bible/characters/d071-keshi-horse/character-v001.json:6-16`; deva appearance/anatomy: `art/bible/characters/devas/character.json:5-18`; warm-skin amendment: `art/bible/series-amendment-v001.json:8-14`.
- Source caption mapping entries: `intake/D071/photo-captions.txt:1-9`, `:21-29`, `:30-38`, `:48-56`. The project review and explicit-approval procedure is `STUDIO.md:24-35`.
