# D050 S007 landscape candidate v019 — producer review

Reviewed: 2026-11-28T20:51:38Z
Review type: producer review; not an independent or managed review
Outcome: needs-fix

## Exact inputs

- Candidate: `artifacts/d050/s007/landscape/candidate-v019.png`
- Candidate SHA-256: `49dc76fc8d5d445018d1d87d273e19a664e88fc4cad296ca50b8c9bb7a813166`
- Dimensions: 1672 × 941 (native landscape)
- Submitted prompt: `artifacts/d050/s007/landscape/prompt-v019.txt`, SHA-256 `0fc27da596d3b6fe798574693ddcf1da5535f2ae6c2e8ce20610978d8a9784e9`
- Reference arguments: `artifacts/d050/s007/landscape/reference-arguments-v019.json`, SHA-256 `bc4f810293af8c75a48f3804748aada33c927e05838a9f9959c8d83b717f56f9`
- Native-return provenance: `artifacts/d050/s007/landscape/provenance-v019.json`
- Final plan: `art/plans/d050.json`, SHA-256 `8e860a9d985339654dc0bdce5a671b8fd592c2cdeabd82c785201428e281c7e0`
- Series bible: `art/bible/series.json`, SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- Series amendment: `art/bible/series-amendment-v001.json`, SHA-256 `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476`
- Krishna continuity: `art/bible/characters/krishna-vrindavan-youth/character-v002.json`, SHA-256 `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`
- Cowherd boys contract: `art/bible/characters/d046-cowherd-boys/character.json`, SHA-256 `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496`
- Bakasura contract: `art/bible/characters/d050-bakasura/character.json`, SHA-256 `71d51fcaea9a8a81733ce533e21a42e52daac5f8eb5dab1007def5950178bd42`

I inspected the candidate at native resolution and opened enlarged crops for the crane and both wing edges, all five human faces, Krishna's two hands, the human feet, and skin-only sample patches. Crops are stored under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d050-production/crops/s007-v019/`; they are inspection derivatives only and the candidate bytes were not altered.

## Findings against the stanza plan and contracts

The scene shows Krishna and four distinct cowherd boys at the Yamuna before the attack, facing one enormous crane-like Baka with one closed beak. The image follows the caption and final plan's pre-attack moment, not the attack shown in mapped photo 007. Baka has one coherent head, body, two attached legs, tail and two separately attached spread wings; the whole bird is inside the frame. Faces are distinct, connected limbs are present, and no duplicate person or bird is visible. Krishna is youthful with a bare forehead, one low band and one peacock feather, yellow dhoti and muted red-orange shawl. The boys wear complete modest wraps. No text, signature, watermark, attack, fallen person, cattle, gore, beam, ray or shaft is visible.

The crane now has a visible right-side margin, approximately 75 px (4.5% of the 1672 px image width), improved from v018. This is still below the prompt's approximately 8% target (134 px). The outer wing is not clipped and does not touch the edge. The top margin also remains clear. This framing deviation is secondary to the skin defect.

Human skin still reads orange/terracotta, not muted natural warm brown. I measured four 25 × 25 px skin-only patches at native coordinates:

| Figure | Patch top-left | Median RGB | R−B |
|---|---:|---:|---:|
| Standing boy at left | (110,460) | (185,99,40) | 145 |
| Standing boy beside Krishna | (295,465) | (184,98,40) | 144 |
| Seated boy at lower left | (155,690) | (189,101,40) | 149 |
| Kneeling boy at river | (630,620) | (187,98,37) | 150 |

All four R−B measurements exceed the requested 110–130 target; two exceed the plan's approximate 145 upper allowance and the other two sit at or just below it, but all four visibly read orange. This is a continuing human-skin contract defect after two localized edits and the one authorized fresh generation. Krishna's cheek at (480,382), 25 × 25 px, measures median RGB (70,84,124), B−R 54, consistent with deep indigo-blue.

Krishna's raised open hand has a visible thumb and four fingers; his lowered hand also shows the ordinary five digits. Krishna's two feet show five toes each. The left standing boy's visible foot shows five toes, while several companions' toes are small or partly overlapped by clothing; no definite malformed or extra digit is visible. The drinking boys' cupped/occupied hands partly obscure individual digits. Faces and body attachments remain coherent in the enlarged crops.

## Verdict

**Needs-fix.** The four human skin samples measure R−B 144–150 and visibly read orange/terracotta, above the authorized target. The crane is fully within the frame with about 75 px (4.5%) right margin, short of the approximate 8% composition target; this is improved from v018 and does not clip a feather. This is S007's final authorized generation, so no more generation was attempted. Per Firstmate's instruction, one targeted independent exact-checksum review is requested for v019. The candidate remains unapproved.
