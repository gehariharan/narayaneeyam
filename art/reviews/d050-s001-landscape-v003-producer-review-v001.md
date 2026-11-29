# D050 S001 landscape v003 producer review

- Outcome: **needs-fix**
- Reviewer: producer review
- Inspected at: 2026-11-26T08:55:04Z
- Candidate: artifacts/d050/s001/landscape/candidate-v003.png
- Candidate SHA-256: 9c8fa3951b48c3426ebce093c5250158fe059a9cc4ed0549f5cb63206807e3c6
- Native dimensions: 1672 × 941
- Prompt: artifacts/d050/s001/landscape/prompt-v003.txt (SHA-256 e644bb18d3c8d59d82911b39ab72329b948e5418f3828b4d83f6b8a3669f8047)
- Reference arguments: artifacts/d050/s001/landscape/reference-arguments-v003.json (SHA-256 63c4aac0d57a195d7a0fa42a556861c3a8ccf54be12f544634410f2587bb1b51)
- Final plan contract: art/plans/d050.json (SHA-256 40127f3902ad1a5ffaeaaab1553895b4714174e6fcf75108951c3dfdfcb613ea)
- Krishna contract: art/bible/characters/krishna-vrindavan-youth/character.json (SHA-256 bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d)

## Inspection

I inspected the full native image and a 150% enlarged crop of the cowherd companions. The scene shows one Krishna with calves and distinct boys, with a flute and herding staff, and no readable text. Krishna's visible forehead appears bare beneath the low band and upright feather. A 15 × 15 px skin-only face patch on Krishna measures median RGB (89, 111, 146), B−R 57, meeting the deep indigo-blue threshold.

Four 15 × 15 px skin-only companion face patches measure median RGB (206, 122, 50), (234, 138, 54), (209, 124, 50), and (159, 84, 28), giving R−B values 156, 180, 159, and 131. Each exceeds the plan limit R−B < 120 and reads as saturated orange/ochre rather than muted brown. This is a clear scene-wide skin-tone failure despite the stronger wording in prompt v003.

I did not certify finger or toe counts for this candidate. The skin-tone failure is enough to keep it needs-fix; this candidate is not a selection and is not approved.
