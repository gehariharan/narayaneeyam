# D050 S008 landscape v006 producer review

- Outcome: **needs-fix**
- Reviewer: producer review
- Inspected at: 2026-11-26T21:47:08Z
- Candidate: artifacts/d050/s008/landscape/candidate-v006.png
- Candidate SHA-256: f786b1bb90d7b63fe4c8e4f993a2c2ff005d03998a29e702baead8a8a52cb1cb
- Native dimensions: 1672 × 941
- Prompt: artifacts/d050/s008/landscape/prompt-v007.txt (SHA-256 c6a1c1c157971e9ad6c49cd75481844b0b76c61e4c4cc0ae77d3198de72cc6ba)
- Reference arguments: artifacts/d050/s008/landscape/reference-arguments-v007.json (SHA-256 d127af69fce346d8e10929d80a6eea07232b0af167aad473d5989337a7ceef59)
- Final plan: art/plans/d050.json (SHA-256 19a4472c541f584e5584706e8d644bc37082f61b63bd50b7274e1d76d8d97183)
- Character contracts:
  - art/bible/characters/krishna-vrindavan-youth/character.json (SHA-256 bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d)
  - art/bible/characters/d046-cowherd-boys/character.json (SHA-256 72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496)
  - art/bible/characters/d050-bakasura/character.json (SHA-256 71d51fcaea9a8a81733ce533e21a42e52daac5f8eb5dab1007def5950178bd42)

## Inspection

The selected v006 correctly presents the beak-splitting action with one crane and three startled boys. Krishna’s left foot visibly has only four toes; the beak-gripping hands have digits obscured by the beak and are uncertain. Three boys wear visible earrings absent from their character contract. The face-patch crops prepared for boys 1 and 3 include hair/edge pixels, so their patch medians are not valid skin-only measurements; do not treat those measurements as a pass. Krishna patch was also contaminated by hair/eye. Outcome needs-fix on the toe count and jewelry deviations.

This is a producer review of the exact candidate checksum above. It is not an independent or managed review and does not confer approval.
