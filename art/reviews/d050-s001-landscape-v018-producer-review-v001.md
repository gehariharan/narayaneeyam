# D050 S001 landscape v018 producer review

- Reviewed at: 2026-11-27T23:10:18Z
- Review type: producer review; not independent and not an art approval
- Candidate: `artifacts/d050/s001/landscape/candidate-v018.png`
- Candidate SHA-256: `415a630a7c5a2f417a90a5d8050ef690e2170743a97488091170cbe756bd1ff9`
- Native dimensions: 1672x941
- Plan SHA-256: `b0147714e422b9faac0e8682939f7ed9a716edbae255fd786287ddfcdbb6368e`
- Prompt SHA-256: `6b183da383529539a0ed8ff37fae3d70a1c53f7c32a0864e2c0fa38f4295c6e2`
- Reference arguments SHA-256: `37a017ddc39645a3f8202f4dd05bda6960fa4b51e1a1de76c22892a3afdee404`
- Provenance SHA-256: `8fdd6a34d8388c88bc427776059dc310659d1860cc40ffc53486abf89fdb3640`
- Character contract hashes:
  - `art/bible/characters/krishna-vrindavan-youth/character.json`: `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d`
  - `art/bible/characters/d072-balarama-vraja-youth/character.json`: `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc`
  - `art/bible/characters/d046-cowherd-boys/character.json`: `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496`
- Result: uncertain; a few prop grips obscure finger separation, so exact five-digit hand counts cannot be certified in every visible grip.

I inspected the full native image and focused face, hand and foot views against the stanza plan. It depicts one youthful Krishna with Balarama and three distinct cowherd boys among four calves in a flowering grove. Krishna carries a flute and herding staff. There is no horn, duplicate person, extra building, visible text, detached or fused limb, ray, shaft or beam. Krishna's forehead is bare beneath the simple low band, with one upright peacock feather; his yellow dhoti and muted shawl match the youth contract.

Skin-only 10x10 patch medians: left boy at (185,305) RGB (149,95,55), R−B 94; Balarama at (500,215) (150,96,56), R−B 94; white-wrap boy at (1280,255) (150,97,56), R−B 94; red-wrap boy at (1425,380) (149,95,54), R−B 95. Krishna cheek at (870,195) is (50,67,104), B−R 54, meeting the plan's deep-indigo minimum. The sampled human patches are muted brown and below the R−B 120 limit.

Enlarged views show five toes on Krishna's two visible feet and Balarama's two visible feet. Several flute and staff grips overlap their props; I cannot certify thumb-plus-four counts for every visible hand at these angles. The open gesture on Balarama is distinct, but this does not resolve the instrument and staff grips. Record the candidate as uncertain for independent exact-checksum review.

Version v018 is a fresh generation from v017 using the existing broad composition as a reference; its blue correction moves Krishna from B−R 34 in v017 to B−R 54 in v018. Both versions remain preserved.
