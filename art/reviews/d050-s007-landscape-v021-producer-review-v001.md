# D050 S007 landscape candidate v021 — producer review

Reviewed: 2026-11-29T00:51:26Z
Review type: producer review; not an independent or managed review
Outcome: pass, pending targeted independent review

## Exact inputs

- Candidate: `artifacts/d050/s007/landscape/candidate-v021.png`
- Candidate SHA-256: `f23581c3e6f80fe87550a80e0be5efb9161d7b46610b5b8922efdf8c95426f5f`
- Native dimensions: 1671 × 941 px; native aspect ratio 1.7768 (16:9 target ratio 1.7778)
- Prior selected candidate: `artifacts/d050/s007/landscape/candidate-v020.png`, SHA-256 `1a3f85d4f17cca7d08fd7b6604e5569a092f820cb535dc7b490a6afc0a87b63f`
- Submitted prompt: `artifacts/d050/s007/landscape/prompt-v021.txt`, SHA-256 `d1462f446ee51e1d4419ce10f166e3ecbf727a8e2168a62937de33b6e3d4b94e`
- Reference arguments: `artifacts/d050/s007/landscape/reference-arguments-v021.json`, SHA-256 `19697fc5d0c8ce4e0dfbeb64615cfa2e8c3620a5833c0b0409c71fefc58dce7f`
- Native-return provenance: `artifacts/d050/s007/landscape/provenance-v021.json`
- Final plan: `art/plans/d050.json`, SHA-256 `8e860a9d985339654dc0bdce5a671b8fd592c2cdeabd82c785201428e281c7e0`
- Krishna continuity: `art/bible/characters/krishna-vrindavan-youth/character-v002.json`, SHA-256 `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`
- Cowherd boys: `art/bible/characters/d046-cowherd-boys/character.json`, SHA-256 `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496`
- Bakasura: `art/bible/characters/d050-bakasura/character.json`, SHA-256 `71d51fcaea9a8a81733ce533e21a42e52daac5f8eb5dab1007def5950178bd42`

I inspected the full native candidate and focused crops under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d050-production/crops/s007-v021/` for all four boys, faces, the crane and wing margins, hands, Krishna's two feet, and the four human skin patches. The candidate PNG checksum matches the native ImageGen return exactly. All earlier candidate versions remain preserved.

## Findings

The edit makes the four boys' human skin visibly muted warm brown. Four 16 × 16 px representative skin-only patch medians, with native top-left coordinates, are:

| Figure | Patch | Median RGB | R−B |
|---|---:|---:|---:|
| Standing boy at left | (115,478) | (165,96,52) | 113 |
| Standing boy beside Krishna | (280,450) | (171,100,54) | 117 |
| Seated boy at lower left | (170,676) | (169,99,54) | 115 |
| Kneeling boy at river | (650,642) | (167,96,54) | 113 |

All four samples fall within the requested 110–130 range and read brown rather than orange/copper. The two arm regions reviewer K identified as defects were also remeasured: the left boy patch at (87,472) is RGB (167,97,53), R−B 114; the other boy patch at (294,444) is RGB (169,98,52), R−B 117. Krishna's cheek at (480,382), 25 × 25 px, is RGB (71,94,141), B−R 70, consistent with deep indigo-blue.

Krishna's far foot, previously repaired in v020, remains visible and now shows five distinct toe ends in the enlarged crop. His nearby foot also shows five toes. Krishna's open hand has one thumb and four fingers; his lowered hand shows five digits. Smaller companion hands are cupped/occupied and partly obscure exact digits, but no extra or malformed digit is visible; other human feet show no definite toe fault in the focused views.

The scene remains the planned pre-attack Yamuna moment: Krishna and four distinct cowherd boys face one coherent crane demon with closed beak and two attached spread wings. The full bird remains inside the frame; the right-wing margin is about 75 px (approximately 4.5%) and visually unchanged. Krishna retains his bare forehead, youthful face, deep indigo skin, low band, one feather, and required costume. No duplicate figure, text, signature, watermark, beam, ray, shaft, attack, fallen person, cattle or gore is visible. Clothing, ornaments and matte mural rendering remain consistent with the contracts.

The actual native output is 1671 × 941 px, ratio 1.7768, about 0.05% below the mathematical 16:9 ratio of 1.7778. I did not crop, resize, or otherwise alter it; this is the native ImageGen return.

## Verdict

**Producer pass.** The v021 skin samples meet the captain-directed range and read warm brown; the five-toed far foot remains correct; the wing and bare forehead are preserved. Per Decision C, this is the one skin-only localized edit. Request one targeted independent exact-checksum review of v021 before treating the stanza as settled. Artwork remains unapproved.
