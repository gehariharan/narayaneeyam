# D080 independent visual review (v3)

## Scope and method

I independently reviewed only the two selected landscape candidates, each at native resolution (1671 × 941) and in enlarged detail crops saved under the worktree at `.review-scratch/d080-review-v3/`. I inspected the corresponding numbered reference photos, the exact frozen final plan, the series bible/amendment, and the listed character contracts. No candidate, source, plan, contract, or approval manifest was changed. Crops are scratch-only; the review does not approve either image.

The plan maps S007 to `intake/D080/007.jpg` and S009 to `intake/D080/009.jpg` (`content/sources/d080/reference-map.json:78,100`). The local and OneDrive copies of both photos have matching SHA-256 values. The S007 plan explicitly records that its photo shows only Krishna and Satyabhama and omits the departure, murder, and theft; that disclosed omission is present (`art/plans/d080.json:365-407`). The S009 plan records that its reference isolates a large hand and jewel without clearly showing the canonical exchange; that disclosed mismatch is present (`art/plans/d080.json:459-499`). Both images were judged against all other plan and contract requirements.

Checksum gate: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d080-review-v3/expected.sha256'` returned `OK` for both selected candidate paths. Every frozen contract hash below matched the supplied expected value. The source-map and caption hashes were recorded directly. `identify` confirmed both candidates are 1671 × 941. Detail crops were created with ImageMagick `convert` using explicit paths below the worktree scratch directory; no input was modified.

## Frozen contract hashes read

| Frozen file | SHA-256 |
|---|---|
| `art/plans/d080.json` | `f7e4180f4c7d792873cc896c2b05362c6b7a5e3ee58471cf2316ad477344656e` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d031-jambavan/character.json` | `588f6794a03fc0a6b139c945bfda57bc249a2bd5576a2aad37ff9d3ab9c96586` |
| `art/bible/characters/d072-akrura/character.json` | `87842eebf4afd622f33f2002063e478737b79627ecdf5daab7003ce57f638e16` |
| `art/bible/characters/d080-balarama/character-v001.json` | `b1b7eb94474aa8a5b60276ff605c8c7943af10673649c20c6da3bd3f00b17958` |
| `art/bible/characters/d080-duryodhana/character-v001.json` | `b86a5c59e304106d87d2abf32c649c2a89941b1a4f507397d3ce5f559d571bcd` |
| `art/bible/characters/d080-jambavan-cub/character-v001.json` | `10bd8a86346df90e1cef03bfe9e71bac5cc8436412bd7cd68de7e8c7b9cada7e` |
| `art/bible/characters/d080-krishna-dwaraka/character-v001.json` | `e3639e913e16a98848c9bd44300f9af99582193045f5b00ebdba4ca4560074e5` |
| `art/bible/characters/d080-kritavarma/character-v001.json` | `d3fa93b5a3126298b0ed98ba4df73b3ef7b00410e2d1392d19a75c661736a648` |
| `art/bible/characters/d080-lion/character-v001.json` | `1e5d175b257ae51545936c915e32a1ae1faa2e3ff6fd4beeba2a3c51dc778b84` |
| `art/bible/characters/d080-prasena/character-v001.json` | `993c88e0c4735a65be3ea80f3c2ac4063e8b58a9a0627a5db9ae7dc4ed24ca39` |
| `art/bible/characters/d080-satrajit/character-v001.json` | `ee5cdfdef9a5e9f28dce22b2fb29771020e0b8d2921f75a6cd0ba1771898c39d` |
| `art/bible/characters/d080-satyabhama/character-v001.json` | `b7d8cb969ddfca537c744a950c1bd7f413d63af1801a14c8713f4ecc8798250a` |
| `art/bible/characters/d080-search-party/character-v001.json` | `bcdc0afeb784e25c5c359108268927e67f42d181654f03c35cd8bd0a6fa7d308` |
| `art/bible/characters/d080-shatadhanva/character-v001.json` | `580823c17cf47ef57600128b3093b07373492e5ce125456b3dd0e6bbdd32e1c3` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

Source hashes: `content/sources/d080/reference-map.json` — `ec51e076f929ce91820d94a4362807410c4ed1b9c49ad6ea8205f410593ce84c`; `content/sources/d080/photo-captions.txt` — `e2a1834f5461bd300e995848776a969391d442056e1b3f0dade99a680be466ec`.

Reference-photo hashes (local intake; OneDrive copies match): `007.jpg` — `136a1abd7e6bd227c93bec3f306ea0ace1082610ee5e0ef5739d57ee6fc7fb1e`; `009.jpg` — `e38088bb7682457f3f2b61e8043253655c5d10b84dd8b85c7ca9dc06238c4d07`.

## Candidate: stanza 7, landscape v004

- **Image / checksum:** `artifacts/d080/s007/landscape/candidate-v004.png`; `b5d955699f4a3d69496b038def222f2761162930a1f0f9f9dc2c6944b0b52f58` (verified by the supplied checksum list).
- **Inspection finished:** `2026-12-05T16:33:58Z` (UTC, from `date -u` immediately after finishing this image’s inspection).
- **Anatomy:** The single horizontal composition reads as two linked moments, with one Krishna on the departure side and Shatadhanva at Satrajit’s jewel on the other. Faces and bodies are distinct; no duplicate or fused people, malformed faces, or missing/cut-off key extremity. Shatadhanva’s visible foot still has **four toes**, not five. The enlarged scratch crop shows the foot at candidate pixels approximately **x=976–1035, y=688–709**; the four toe ends are individually visible at native resolution. This is an obvious digit defect and repeats the targeted touch-up fault.
- **Faces:** Krishna is adult and composed; Satyabhama, Satrajit, and Shatadhanva have legible adult faces. No malformed features or uncontracted forehead marks were seen. Krishna’s forehead mark is a small U-shaped namam, allowed by his contract.
- **Hands / feet:** Krishna’s two visible hands and both visible feet have five discernible digits each. Satyabhama’s lowered hand and visible foot show five digits; her other hand is holding her sari. Shatadhanva’s jewel-taking/supporting hands read as connected, natural grasping hands; his exposed foot is the four-toed defect above. Satrajit’s relaxed visible hand is coherent; his feet are covered. No other visible digit anomaly was found.
- **Clothing and cast:** Traditional, modest sari, dhoti, shawl, and ordinary bare male torsos; no exposed skin beyond ordinary traditional dress and no sexualized framing. Satyabhama accompanies Krishna’s departure; the right-side act has Shatadhanva taking the jewel from Satrajit’s reclining, uninjured-looking body. Akrura and Kritavarma are not added as visible instigators, as the plan requires.
- **Text / signature artifacts:** No readable text, caption, signature, logo, or watermark found, including in corners, paving, foliage, or patterned areas.
- **Scene / reference fidelity:** The candidate depicts the planned departure and theft beats, while the reference photo `007.jpg` depicts only Krishna and Satyabhama. The plan’s disclosed omission is present. Satrajit’s body is presented without gore or visible injury, as required.
- **Character / deity contract:** Krishna is a single, two-armed adult Dwaraka figure with blue skin, restrained painted ochre crown/ornaments, and allowed forehead mark. Satyabhama is adult and modestly dressed. Satrajit and Shatadhanva have ordinary human anatomy and roles; Shatadhanva is not monster-styled. Warm-skin measurements from skin-only 20 × 20 pixel patches, median RGB then R−B: Satyabhama cheek **(228, 128, 53), R−B 175**; Shatadhanva torso **(183.5, 114, 24), R−B 159.5**; Satrajit cheek **(214, 138, 95), R−B 119**. Satyabhama and Shatadhanva visibly read orange/copper and exceed the normal numeric target; this is the captain-accepted residual explicitly directed for these stanzas, so it is recorded but not used to decide this verdict.
- **Verdict: needs-fix.** Correct Shatadhanva’s four-toed foot; visible pixel region above. The disclosed reference omission is not a defect.

## Candidate: stanza 9, landscape v004

- **Image / checksum:** `artifacts/d080/s009/landscape/candidate-v004.png`; `dcfe62b2547468173eca08d9a6534def9d4eab1e1e77dd5af3e32d55b204ea1b` (verified by the supplied checksum list).
- **Inspection finished:** `2026-12-05T16:34:37Z` (UTC, from `date -u` immediately after finishing this image’s inspection; distinct from S007).
- **Anatomy:** One adult Krishna and one mature Akrura are distinct, proportionate figures with connected limbs. No duplicate/fused person, malformed face, extra/missing limb, or extremity cut off by the frame. Krishna’s open blessing hand shows four fingers and a thumb; his resting hand’s four fingers are visible, with the thumb tucked/out of view. His visible foreground foot has five toes. Akrura’s supporting hand has five discernible digits; the other hand is mostly occluded by the cloth and jewel. His foreground foot has five visible toes; the rear foot is partly obscured by the draped garment, with no visible digit fault.
- **Faces:** Both faces are mature and legible. Krishna’s mark is a small U-shaped namam. Akrura’s forehead is bare; no uncontracted stroke, fleck, or streak was seen.
- **Hands / feet:** No hand or foot defect was seen. The jewel is supported in Akrura’s hands on the cloth; Krishna’s raised hand is a natural open blessing gesture.
- **Clothing and cast:** Krishna wears a muted yellow dhoti, maroon upper drape, and restrained painted ochre ornaments. Akrura wears a simple cream dhoti/shawl and restrained necklace, with an ordinary bare upper torso. This is ordinary traditional dress, not exposed skin beyond the dress contract. His expression and posture are humble/devotional, not villainous or royal.
- **Text / signature artifacts:** No readable text, caption, signature, logo, or watermark found, including corners and the floor/background.
- **Scene / reference fidelity:** The candidate shows a restrained two-figure assembly exchange, Krishna’s blessing, and the jewel remaining with Akrura. Reference `009.jpg` instead isolates a large hand and pendant and does not clearly show the exchange; this mismatch is explicitly disclosed in the plan and is present. The candidate follows the canonical plan rather than copying that composition.
- **Character / deity contract:** Krishna reads as the mature adult Dwaraka form, blue-skinned, two-armed, and appropriately adorned. Akrura reads as a mature masculine devotee, in simple clothing, with hair swept back and gathered low at the nape; **there is no high bun**. Skin-only cheek patch median RGB is **(200, 108, 45.5), R−B 154.5**. It reads orange/copper and exceeds the ordinary skin ceiling; this is the captain-accepted residual explicitly directed for these stanzas, so it is recorded but not used to decide this verdict.
- **Verdict: pass.** No other visible defect under the stated review gate. This is an independent review result only and does not approve the artwork.

## Evidence and recommendation

Commands used for checksum and dimensions: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d080-review-v3/expected.sha256'`; `sha256sum` over the frozen contract files and source/reference files listed above; `identify` on both candidates; `date -u '+%Y-%m-%dT%H:%M:%SZ'` separately after each image review. Native candidate images and numbered reference photos were opened for visual inspection. ImageMagick detail crops were written only under `.review-scratch/d080-review-v3/` (including S007 face/hand/foot crops and S009 Akrura head/hands, Krishna hand, and feet crops).

Recommendation: revise S007’s Shatadhanva foot in a new candidate version, then obtain a fresh exact-checksum review against these frozen plan and contract bytes. S009 v004 passes this review gate. Both images remain unapproved; this review makes no approval decision. Captain-call inventory for this review is empty: the standing pending art approval is not a decision raised by this review.
