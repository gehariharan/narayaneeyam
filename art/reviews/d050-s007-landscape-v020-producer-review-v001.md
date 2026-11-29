# D050 S007 landscape candidate v020 — producer review

Reviewed: 2026-11-28T23:27:13Z
Review type: producer review; not an independent or managed review
Outcome: uncertain; targeted independent review requested

## Exact inputs

- Candidate: `artifacts/d050/s007/landscape/candidate-v020.png`
- Candidate SHA-256: `1a3f85d4f17cca7d08fd7b6604e5569a092f820cb535dc7b490a6afc0a87b63f`
- Dimensions: 1672 × 941 (native landscape)
- Edit target: `artifacts/d050/s007/landscape/candidate-v019.png`, SHA-256 `49dc76fc8d5d445018d1d87d273e19a664e88fc4cad296ca50b8c9bb7a813166`
- Submitted prompt: `artifacts/d050/s007/landscape/prompt-v020.txt`, SHA-256 `b3c2738bc0327d6c0b2f947ed83b46407a4031f093462926ee8c3bdd3e7f25e6`
- Reference arguments: `artifacts/d050/s007/landscape/reference-arguments-v020.json`, SHA-256 `84ceb6e98419f9e8750d357fd58d51bf94581517e79b5b7dfb89320bf1dffd9b`
- Native-return provenance: `artifacts/d050/s007/landscape/provenance-v020.json`
- Final plan: `art/plans/d050.json`, SHA-256 `8e860a9d985339654dc0bdce5a671b8fd592c2cdeabd82c785201428e281c7e0`
- Krishna continuity: `art/bible/characters/krishna-vrindavan-youth/character-v002.json`, SHA-256 `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`
- Cowherd boys: `art/bible/characters/d046-cowherd-boys/character.json`, SHA-256 `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496`
- Bakasura: `art/bible/characters/d050-bakasura/character.json`, SHA-256 `71d51fcaea9a8a81733ce533e21a42e52daac5f8eb5dab1007def5950178bd42`

I inspected the whole native candidate and enlarged detail crops stored under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d050-production/crops/s007-v020/`, including the repaired foot, the other foot, the other visible human feet, both Krishna hands, faces, whole crane, and right wing margin. Candidate bytes were not altered. The v020 PNG matches the native ImageGen return SHA-256 exactly.

## Review findings

The target foot at x=478–555, y=850–884 now presents five distinct toe ends in the enlarged view. Krishna's nearby foot also shows five toes. Krishna's raised hand shows one thumb and four fingers; his lowered hand shows the same five-digit count. The boys' occupied/cupped hands obscure some digits; no definite extra or missing digit is visible. The other visible human feet show no definite digit defect; small toes are partly obscured by pose/clothing. Faces remain distinct and connected; no duplicate person or bird, fused body, malformed face, or disconnected limb is visible.

The overall composition remains the pre-attack Yamuna scene with Krishna, four distinct boys and one coherent crane demon. The crane remains fully inside the frame, with both wings, tail, closed beak and both bird feet visible; the right margin is approximately 75 px (4.5%) and appears visually unchanged from v019. Krishna's forehead remains bare. His youth, deep blue skin, curls, band, single feather and costume remain visually consistent; boys' modest wraps and the mural style remain in place. No readable text, signature, watermark, rays, beams, attack, fallen people, cattle or gore is visible.

The localized ImageGen edit also produced small whole-image pixel changes beyond the foot. A v019/v020 pixel difference comparison found 46,602 changed pixels (about 2.96% of the image); the difference bounding box spans the frame, though the composition and scene features appear unchanged at native visual inspection. The requested edit did not preserve every pixel outside its target. The sampled skin patch medians also shifted slightly from v019, so I record those values rather than claiming literal no-change:

| Figure | Patch top-left | v019 median RGB; R−B | v020 median RGB; R−B |
|---|---:|---:|---:|
| Standing boy at left | (110,460) | (185,99,40); 145 | (188,100,42); 146 |
| Standing boy beside Krishna | (295,465) | (184,98,40); 144 | (187,99,41); 146 |
| Seated boy at lower left | (155,690) | (189,101,40); 149 | (193,104,42); 151 |
| Kneeling boy at river | (630,620) | (187,98,37); 150 | (189,100,40); 149 |

All are 25 × 25 px skin-only patches. The same arm region reviewer J measured on v019 at R=184, B=39, R−B=145 now measures R=189, B=41, R−B=148 on v020. My native-scale impression remains more orange than natural muted umber/chestnut, and three representative patch medians exceed the plan's approximate 145 upper allowance; all exceed the 110–130 target stated in the latest steer. Independent reviewer J judged the v019 skin warm brown at R−B=145 and passed it. The visual and measurement judgments conflict, and v020 has small upward changes in the skin samples, so I mark the current overall outcome **uncertain** on skin rather than claiming a pass. Krishna's cheek sample at (480,382), 25 × 25 px, measures RGB (70,87,134), B−R 64, consistent with deep indigo-blue.

## Verdict

The requested toe defect appears corrected: the target far foot now shows five distinct toes. The rest of the scene appears visually stable, but ImageGen changed fine pixels across the canvas and the human-skin evaluation remains uncertain against reviewer J's v019 finding. **Overall producer outcome: uncertain.** The candidate remains unapproved. Per Decision B, I made only this one localized edit and am requesting one targeted independent exact-checksum review of v020; no further S007 generation is authorized by this decision.
