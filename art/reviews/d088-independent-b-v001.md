# Independent visual review — Narayaneeyam dasakam 88

## Scope and method

I independently inspected the four selected landscape candidates at native resolution and in focused crops. I compared each against its stanza entry in the frozen final plan, the relevant character contracts, the mapped intake photo, and the applicable series rules. Candidate/reference inputs were read only. Crops and enlargements were written to `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch/d088/`; none were written under `artifacts/` or `intake/`. No candidate or approval manifest was changed.

The candidate SHA-256 check was run exactly as required:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d088-review-b/expected.sha256
.../s005/.../candidate-v002.png: OK
.../s006/.../candidate-v004.png: OK
.../s007/.../candidate-v002.png: OK
.../s008/.../candidate-v005.png: OK
```

The frozen plan SHA-256 is `a064b508dc324ff97c3a77d1183f7e64fc05cc6cb57b9a94d45b9d27f6f9141a`, matching the required value. Each image verdict below binds only to that candidate checksum and that exact plan/contract byte set. Candidate artwork remains unapproved; this is an independent review, not approval.

## Contract and source hashes

All listed frozen contract files were hashed with `sha256sum`; every value below matched the expected digest in the task brief. The plan copy is the final frozen plan reviewed above.

| File read | SHA-256 |
|---|---|
| `art/plans/d088.json` | `a064b508dc324ff97c3a77d1183f7e64fc05cc6cb57b9a94d45b9d27f6f9141a` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `art/bible/characters/arjuna-d088/character-v001.json` | `3bbe01dfdcc5fceeb434d567724bd515e0c03195bb732988efbae7a0d60117ae` |
| `art/bible/characters/bahulaswa-d088/character-v001.json` | `ca03398d6a8b84812a37568802ffe2b524ecadcf217aecfaab34fd4689ac6459` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d031-mahabali/character.json` | `e334bbe06ab91249be71bfe5ed494b5b7dff837a32b30fe5391a29796854dfc9` |
| `art/bible/characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `art/bible/characters/krishna-dwaraka/character.json` | `000d85d0f0bfacb4efd61619ed70b7b8e0727740ca6230475ef7ccaee9f1f6cd` |
| `art/bible/characters/mahalakshmi/character.json` | `e88a9b8105d433fa2ef7668fc56bb4f39766e0493fcc42318c11ca192c98f999` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/shrutadeva-d088/character-v001.json` | `a8eb5941a2389f9144602cef524f46c2b31b76c64e77f45c64f22db3057e91a8` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |

Read-only source evidence:

- `content/sources/d088/reference-map.json`: `53420008bf2858f9f5385ca15f27e08065cab396265502ff4f4dd4284216cc6e`.
- Requested `content/sources/d088/photo-captions.txt` is absent from the inspected worktree (`ls -la content/sources/d088` showed no such file), so it has no hash to report. The preserved source captions file at `intake/D088/photo-captions.txt` exists and hashes to `aa0b1bc07f724d0c53f36c3f8b75c50e621dd8ac0789e9ca87ba4b902c6d3ab9`. It is the intake caption file named by the chapter content; the canonical stanza and plan remained the scene authority.
- The four mapped references were present at `intake/D088/005.jpg` through `008.jpg`; their actual hashes matched the values in the reference map and stanza plan: `a093d81dfc94f2b222d4d9f356f4594ca2eb2c6a257cb4000e0ba82e9a926687`, `ee4c85822584a83b3f811bf2b89c585d37244f854579382a8dbcf454619833d9`, `2bffb66a879f5fa7abdbc98934e636b54e17045f77893dbd3f7214d9e7d89aa5`, and `8bd06c1cbe50a13261a2d7d7bf0c9d1f9cb71bf6f40463f8895a10c9b1ab785f` respectively.

## Per-image findings

Coordinates below use the original candidate's pixel grid, origin at top left. Color medians were computed from skin-colored pixels inside the stated skin-only patch using ImageMagick raw RGB output piped to a Python standard-library median calculation; contours, cloth and background were excluded by the color mask. All four candidates are 16:9 landscape PNGs: s005, s006 and s007 are 1672×941; s008 is 1671×941.

### Stanza 5 — `candidate-v002.png`

- **Candidate SHA-256:** `066b95d4d638a4e98d8d8ceda2ff749dcdb0590f092e909eb22994e1ec3cb631`
- **Finished inspection (UTC, from `date -u`):** `2026-12-06T20:49:01Z`
- **Reference:** `intake/D088/005.jpg`, hash verified above. The plan's disclosed partial mismatch is present: the reference is a fire-altar scene and omits Arjuna and the Brahmin family. The candidate uses the altar motif but shows Arjuna's vow and the family as the plan requires; I judged the rest of the image against the plan rather than treating the disclosed source mismatch as a candidate defect. Plan lines 254–286; map lines 56–64; source stanza 5 at `content/daskams/d088.json:84`.
- **Anatomy:** Krishna and Arjuna have one face, two attached arms and connected adult proportions; no fused or duplicated people. A genuine digit defect is visible on Krishna's two blue feet: each shows four toes at approximately `(1345,820)–(1455,855)` and `(1530,785)–(1605,830)`. Arjuna's planted foot at approximately `(1035,840)–(1125,905)` also shows four distinct toes. These feet are large enough in the full image to read as incomplete, and the viewer would notice the repeated four-toe anatomy.
- **Faces, hands and feet:** Faces are distinct and not malformed; no undisclosed forehead mark found. Krishna's presenting hand has five visible digits and his relaxed hand has five; Arjuna's hand at his chest has five. The Brahmin's two gesturing hands each show five. The second Arjuna foot is strongly foreshortened; only a few toe separations resolve, with no separate anomaly visible there. The three four-toe feet cited above are defects.
- **Clothing and cast:** Modest traditional clothing. The grieving family is present; ordinary bare male upper torso is not a defect. Krishna's flat ochre ornaments read as painted mural ornament, not reflective gold.
- **Text/signature artifacts:** None found after checking the full image, ground, vegetation and corners.
- **Scene/reference fidelity:** The Arjuna–Brahmin vow is the focal action; the controlled altar is secondary and safe, and Krishna is arriving at the right edge. The source's fire-only mismatch is the disclosed one described above.
- **Character/deity contract:** Krishna is matte indigo-blue, two-armed, with a small U-shaped namam; his crown/ornaments are ochre and not metallic. Warm-brown skin patch on Arjuna's torso `(880,300,160,130)`: median RGB `(175,92,42)`, median R−B `133`. A Brahmin-arm patch `(420,300,140,90)` measured `(170,93,43)`, R−B `127`. Both read visibly copper-orange in this warm scene despite being below the numeric ceiling; the larger Arjuna torso reads orange/copper rather than natural warm brown. This independently fails the visual skin requirement.
- **Verdict: needs-fix.** Four-toe feet and orange/copper-reading human skin are genuine full-image defects.

### Stanza 6 — `candidate-v004.png`

- **Candidate SHA-256:** `0220811e1ecf926098d1965204d59f90cfb27882c525cab16b6947f24953f94e`
- **Finished inspection (UTC, from `date -u`):** `2026-12-06T20:49:03Z`
- **Reference:** `intake/D088/006.jpg`, hash verified above. The disclosed partial match is present: the source depicts Krishna reassuring Arjuna but has no guarded birth room, failed search, or vow-stopping fire scene. The candidate follows the planned stopping moment and retains the respectful relationship. Plan lines 303–347; map lines 67–75; source stanza 6 at `content/daskams/d088.json:101`.
- **Anatomy:** Krishna and Arjuna each have two attached arms and natural proportions; no duplicate or fused people. Krishna's forward blue foot at approximately `(785,865)–(870,905)` has four visible toes. It is in the foreground at full size and the missing fifth toe is noticeable. Arjuna's two visible feet each show five toes; Krishna's other foot is partly occluded by the altar, with no visible digit defect there.
- **Faces, hands and feet:** Faces are clean; Krishna has the permitted small U-shaped namam and Arjuna has no visible extra forehead mark. Krishna's upright stop hand has a thumb and four fingers (five total); his lower open hand also shows five. Arjuna's joined gesture and bow grip show no fused or malformed hand. Foot count as above.
- **Clothing and cast:** Traditional, modest garments and restrained scene cast; the Brahmin family remains distant. Arjuna's uncovered torso is ordinary dress. Ochre ornament is matte, not metallic.
- **Text/signature artifacts:** None found, including ground and corners.
- **Scene/reference fidelity:** Krishna's calm raised palm halts Arjuna below a contained fire; Arjuna's bow is lowered and his step is halted. No dangerous leap, injury, infant or beam is depicted. Disclosed reference omissions are present as described.
- **Character/deity contract:** Krishna is matte indigo-blue, two-armed and appropriately marked. Arjuna's skin-only upper-arm patch `(285,285,90,90)` has median RGB `(188,111,33)`, median R−B `152`; at the full image it reads distinctly orange/copper and exceeds the contract's approximately 145 ceiling. This is a second independent defect.
- **Verdict: needs-fix.** The four-toe Krishna foot and orange/copper Arjuna skin are visible defects.

### Stanza 7 — `candidate-v002.png`

- **Candidate SHA-256:** `4365d42d3b69c421d994b4efd48288e55b91ad27e9de76892fc556ab9fbed12e`
- **Finished inspection (UTC, from `date -u`):** `2026-12-06T20:44:38Z`
- **Reference:** `intake/D088/007.jpg`, hash verified above. The plan's partial mismatch is present: the reference emphasizes Krishna and the discus but omits Arjuna, the chariot and Lokāloka's darkness. The candidate adds the planned travelers and chariot. Plan lines 352–395; map lines 78–86; source stanza 7 at `content/daskams/d088.json:118`.
- **Anatomy:** Krishna and Arjuna are distinct and attached naturally. Four distinct horses are visible, with no duplicate horse, malformed head or extra wheel. Their legs overlap in the gallop, but the close crop shows no definite extra or fused limb. Chariot wheel and horse hooves meet the rocky ground/dust line; the chariot reads as grounded. No visible human foot is exposed in this seated chariot pose.
- **Faces, hands and feet:** Both faces are clean, with no undisclosed mark found. Arjuna's hands are joined; Krishna holds the reins and supports the discus. The supporting hand is only about 25 pixels across in the native image, so individual digits cannot be resolved there; nothing visibly wrong at that scale, which is an observation under the miniature rule, not a defect or uncertainty. No main-figure feet are visible.
- **Clothing and cast:** Modest traditional warrior and deity clothing. Ochre ornament is flat painted color.
- **Text/signature artifacts:** None found in sky, ground, rocks and corners.
- **Scene/reference fidelity:** Both travelers ride westward through deep indigo darkness. The small controlled discus remains distinct from the dark boundary; it emits no ray, shaft or beam. The horses and wheel contact the ground with dust, satisfying the grounded chariot requirement. The reference's omissions are the plan-disclosed mismatch, not a candidate omission.
- **Character/deity contract:** Krishna remains a two-armed indigo-blue driver with a small U-shaped namam. Arjuna's skin-only arm patch `(250,285,100,95)` measures median RGB `(172,93,35)`, median R−B `135`. It reads warm brown at full size, not orange/copper, and is below the 140–145 cap. No contract defect found.
- **Verdict: pass.** No genuine full-image defect found. This is review clearance only; it does not approve the artwork.

### Stanza 8 — `candidate-v005.png`

- **Candidate SHA-256:** `8cea0939a84b4642f243d61f6732de2f29f4012803586fcae57602805f636d34`
- **Finished inspection (UTC, from `date -u`):** `2026-12-06T20:46:20Z`
- **Reference:** `intake/D088/008.jpg`, hash verified above. The plan's close iconographic match and disclosed deviations are present: the source has a four-armed Krishna and fireworks; the candidate has two arms and no fireworks, as this stanza's plan requires. Plan lines 400–447; map lines 89–97; source stanza 8 at `content/daskams/d088.json:135`.
- **Anatomy:** Krishna has two attached arms as required; no duplicated people, fused bodies or malformed serpent. Adishesha reads as one coherent couch/body under a symmetrical seven-hood canopy. A genuine toe-count defect appears on Krishna's exposed blue foot at the lower right, approximately `(1510,600)–(1585,695)`: four toes are clearly separated and visible at native size. Arjuna's one visible foot at lower left shows five toes; the other leg is under his garment.
- **Faces, hands and feet:** Krishna's face is unobscured with the permitted U-shaped namam; Arjuna's face is clean with no extra mark. Krishna's resting hand on the yellow cloth shows five fingers; the hand behind his head is partly occluded and has no visible malformed digit. Arjuna's hands are joined in prostration; individual digits overlap in the pose and show no visible anomaly. Foot count as above.
- **Clothing and cast:** Traditional, modest garments. Lakshmi is distinct and placed against Krishna's chest; she is not a second Krishna. The nearby discus and conch read as small emblems, not extra hands. No sexualized framing.
- **Text/signature artifacts:** None found in sky, water, ground, conch/discus area or corners.
- **Scene/reference fidelity:** The reclining tableau, Arjuna's bow, continuous serpent couch and seven calm hoods match the plan. The candidate omits the source's fireworks and four-armed depiction as required.
- **Character/deity contract:** Arjuna's face patch `(170,385,75,75)` has median RGB `(192,106,38)`, median R−B `153`; the skin reads copper-orange and exceeds the approximately 145 ceiling. Krishna's crown at approximately `(500,155)–(680,285)` is a conspicuous tall, multi-tiered ochre crown rather than the restrained crown required by the adult Dwaraka contract. Both are visible at full size and exceed the contract. Krishna's ochre is flat paint, not metallic.
- **Verdict: needs-fix.** Four toes on Krishna's visible foot, copper-orange Arjuna skin, and the tall tiered crown are genuine contract/anatomy defects.

## Evidence commands and references

Commands and key output:

- `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d088-review-b/expected.sha256` — four candidate lines, all `OK`.
- `sha256sum <all 17 absolute frozen plan/series/character paths>` — all values in the contract table above; each equals its task-expected digest. The same `sha256sum` invocation covered the reference map, mapped photos 005–008 and the surviving intake caption file; values are recorded above.
- `identify <four absolute candidate paths>` — 1672×941 for stanzas 5–7 and 1671×941 for stanza 8, all PNG.
- `jq ' .stanzas[] | select(.n>=5 and .n<=8) ' <absolute frozen art/plans/d088.json>` (without the spacing after the quote in the executed command) — returned the four final plan entries and their mapped reference paths.
- `convert <absolute candidate path> -crop <native-pixel rectangle> +repage -filter point -resize <enlargement> <absolute .review-scratch/d088 output>` — focused faces, hands, feet, horses, crown and scene crops. Every crop output path was checked to be under the worktree `.review-scratch/d088/`, outside `artifacts/` and `intake/`.
- `python3` median script read ImageMagick `RGB:-` bytes via `subprocess`, selected skin-colored pixels in the stated skin-only patches, and calculated median RGB and median per-pixel R−B. No pixel data was written outside the scratch directory.
- `date -u '%Y-%m-%dT%H:%M:%SZ'` — run after each candidate inspection; individual outputs are recorded with the candidate findings.
- `FM_HOME='/home/gehariharan/firstmate-narayaneeyam-mate' bash '/home/gehariharan/firstmate-narayaneeyam-mate/bin/fm-captain-hold.sh' complete 'd088-review-b' --none` — `complete: d088-review-b captain-call inventory reviewed`.

I opened each complete image and each mapped reference photo independently with the image viewer, then inspected the enlarged crops for anatomy and artifacts.

Source and contract line anchors:

- Frozen plan: `art/plans/d088.json:254–300` (stanza 5), `:303–349` (6), `:352–397` (7), `:400–448` (8).
- Frozen series style and palette: `art/bible/series.json:4–48`; no text/signature and no extra fingers/hands: `:51–57`.
- Krishna adult Dwaraka contract: `art/bible/characters/krishna-dwaraka/character.json:11–21`.
- Arjuna D088 skin/anatomy/clothing: `art/bible/characters/arjuna-d088/character-v001.json:9–19`.
- Brahmin group skin/clothing/anatomy: `art/bible/characters/brahmins/character.json:14–29`.
- Adishesha cosmic couch/hood contract: `art/bible/characters/adishesha/character.json:15–29`.
- Reference mapping: `content/sources/d088/reference-map.json:56–97`.
- Canonical chapter stanzas: `content/daskams/d088.json:84–150`.

## Recommendation and captain-call inventory

Revise stanza 5, stanza 6, and stanza 8 candidates for the cited skin/anatomy/ornament defects, then have each revised exact checksum reviewed independently. Stanza 7 passes this visual gate for its exact checksum. No image is approved by this report.

The captain-call inventory raised by this independent review is empty. The standing pending art-approval state is unchanged and is not a decision created by this review.
