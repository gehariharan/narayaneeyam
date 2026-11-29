# D050 S007 landscape candidate v018 — producer review

Reviewed: 2026-11-28T20:43:26Z
Review type: producer review; not an independent or managed review
Outcome: needs-fix

## Exact inputs

- Candidate: `artifacts/d050/s007/landscape/candidate-v018.png`
- Candidate SHA-256: `57f5f9de6f83e23f1afaadbec5f3a5b3d4273d377ed7c33065658f9df09702b9`
- Dimensions: 1672 × 941 (native landscape)
- Submitted prompt: `artifacts/d050/s007/landscape/prompt-v018.txt`, SHA-256 `ef2c860eec2613b2833207a790797552e861099c87657a1fabf99d364b7cd788`
- Reference arguments: `artifacts/d050/s007/landscape/reference-arguments-v018.json`, SHA-256 `f52bb791c0f5c9b68b2c3489c2d7a372a7877ca2a228dc3058355c9293ec9a1d`
- Native-return provenance: `artifacts/d050/s007/landscape/provenance-v018.json`, SHA-256 `edd9701b0f85b2d4d20f125249d248e4c135eb3dd8598ff156fe72640430344e`
- Final plan: `art/plans/d050.json`, SHA-256 `8e860a9d985339654dc0bdce5a671b8fd592c2cdeabd82c785201428e281c7e0`
- Series bible: `art/bible/series.json`, SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- Series amendment: `art/bible/series-amendment-v001.json`, SHA-256 `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476`
- Krishna continuity: `art/bible/characters/krishna-vrindavan-youth/character-v002.json`, SHA-256 `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`
- Cowherd boys contract: `art/bible/characters/d046-cowherd-boys/character.json`, SHA-256 `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496`
- Bakasura contract: `art/bible/characters/d050-bakasura/character.json`, SHA-256 `71d51fcaea9a8a81733ce533e21a42e52daac5f8eb5dab1007def5950178bd42`

I inspected the native candidate and enlarged crops under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d050-production/crops/s007-v018/`, including the full figure group, crane and wing perimeter, Krishna's hands, human feet, and skin-only sampling patches. These are inspection crops only; the candidate bytes were not altered.

## Findings against the stanza plan and contracts

The candidate shows Krishna and four distinct cowherd boys at the Yamuna before the attack, facing one immense crane-like Baka with a closed beak. The setting and timing follow the frozen plan and the mapped caption rather than the later attack shown in photo 007. The crane has one coherent head and beak, two connected legs, and two spread wings; both wings are inside the image. The main figures' limbs are connected and their faces are legible. Krishna is youthful, wears the low band and single peacock feather, and has a bare forehead. The image has no visible attack, fallen people, cattle, duplicate human, readable text, signature, watermark, beam, ray, shaft, or gore.

The right wing is inside the frame, but its outer feather tip has only about 35 px (about 2.1% of the 1672 px width) to the right edge. The submitted prompt asked for at least 8% (about 134 px) of clear right margin. The main wing framing therefore misses that explicit composition target despite no longer being clipped. The leftmost boy is partly out of frame at the left edge; this is visible but peripheral.

Human skin reads saturated orange/terracotta, not muted umber/chestnut brown. Median RGB channels were measured from four 25 × 25 px skin-only patches (coordinates are top-left, native pixels):

| Figure | Patch | Median RGB | R−B |
|---|---:|---:|---:|
| Standing boy at left | (110,460) | (184,98,41) | 143 |
| Standing boy beside Krishna | (310,455) | (180,94,38) | 142 |
| Seated boy at lower left | (160,675) | (193,99,38) | 155 |
| Kneeling boy at river | (640,620) | (182,93,35) | 147 |

Three of the four patch medians exceed the plan's approximately 145 upper allowance; all four patches visually read orange. This remains a clear skin-contract defect. Krishna's blue cheek sample at (480,382), 25 × 25 px, has median RGB (70,98,152), B−R 82, consistent with the deep indigo threshold.

Krishna's raised open hand visibly has one thumb and four fingers. Several other hands are occupied/cupped or partly occluded, so their individual digit counts cannot all be certified from this candidate. Krishna's two feet are visible with five toes each; the smaller companions' feet overlap clothing or one another in places, making some toe counts uncertain. No definite extra or missing digit is visible in the enlarged crops.

The deep indigo sky is absent here; the scene uses a red patterned evening sky, which is not forbidden by the plan. Clothing is simple cowherd wraps and Krishna's specified dhoti/shawl; ornaments remain modest. The bird's two wings are distinct and attached.

## Verdict

**Needs-fix.** The human skin remains clearly orange/terracotta, with measured R−B values 142–155; the wing's right margin is approximately 35 px (2.1%), below the prompt's 134 px (8%) target. Some small hand/foot digits also remain uncertain due to occlusion. This was the one authorized fresh S007 generation after two localized edits; I have not generated another candidate. A targeted independent exact-checksum review is requested for this version to assess the remaining framing and visual findings. The candidate remains unapproved.
