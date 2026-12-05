# D075 S004 candidate v006 producer inspection

- Review kind: producer review, not independent review.
- Inspection time: 2026-12-04T13:31:40Z.
- Candidate: `artifacts/d075/s004/landscape/candidate-v006.png`
- Candidate SHA-256: `f0cb83593a8f6a62f717c1ad1b3d74289e6a96f076cc880cbf376b9a28f12d02`
- Native dimensions: 1671 x 941 px.
- Native return: `/home/gehariharan/.codex-b/generated_images/01a24013-b9f7-79b2-8d15-52bd43019a82/exec-2e16d9d0-3590-428f-8770-39fa931c2af4.png` (same SHA-256 as candidate).
- Prompt: `artifacts/d075/s004/landscape/prompt-v006.txt`, SHA-256 `0da2d6cf13617ada11d4580ab433a924adeae81802d3c14f40dafde7c658618d`.
- Submitted reference arguments: `artifacts/d075/s004/landscape/reference-arguments-v006.json`, SHA-256 `81f87734ca965948aafb35816eabd0d009f16cac940dde17f27e89fdea510da2`.
- Provenance: `artifacts/d075/s004/landscape/provenance-v006.json`, SHA-256 `b022d4c2b59d2ca26caf163a363f0e557acf9a41c2b0249d123a536b2fb7ffe3`.
- Frozen plan SHA-256: `387bb9cadd0dc277280ded32b65681b550a5d2f05e17bb7b53617984e8941bf4`.
- Bound contracts: series amendment `art/bible/series-amendment-v001.json` SHA-256 `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476`; Balarama youth `art/bible/characters/d072-balarama-vraja-youth/character.json` SHA-256 `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc`; Krishna youth `art/bible/characters/krishna-vrindavan-youth/character-v002.json` SHA-256 `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`.
- Producer result: needs-fix / uncertain; do not record as a clean pass.

## Observations

Compared with candidate v005, Krishna still carries the elephant tusk on his shoulder, and Balarama's garments are corrected to a cool-blue dhoti and cream upper cloth. The gate, crowd, brothers' positions and matte mural composition remain intact. The selected scene reads correctly.

Balarama's exposed skin remains copper/orange. Skin-only patch medians in v006 are: cheek rectangle `(x=518,y=203,w=18,h=18)`, RGB `[190,102,45]`, R−B `145`; chest `(440,300,24,24)`, RGB `[193,102,46]`, R−B `147`; upper arm `(368,395,24,30)`, RGB `[194,104,47]`, R−B `147`. The cheek reaches the ceiling and the chest and arm exceed it. These patches still read copper/orange beside the D049 warm-brown anchor; a face patch at `(330,205,20,20)` in the anchor measures RGB `[160,94,48]`, R−B `112`.

Krishna's forehead has a narrow pale orange-brown diagonal streak below the hairline. It is not a small U-shaped namam. It is visible in the focused crop `s004-v006-producer-inspection-v001/krishna-forehead-detail.png` and remains a forehead residual for Firstmate to decide.

The exact-image focused crops are in `/home/gehariharan/firstmate-narayaneeyam-mate/data/d075-production/s004-v006-producer-inspection-v001/`. Krishna's tusk hand shows one opposing thumb and four fingers over the tusk. The relaxed hanging hand and the rear feet are foreshortened; I cannot confidently separate all four fingers on the hanging hand or all five toes on each rear foot. The foreground feet show five distinct toe forms. I do not report the uncertain hand or rear-foot counts as passed; please include them in the independent exact-checksum inspection. No additional limb or duplicate-body fault was apparent in the full-resolution composition.

## Request

Please obtain one independent exact-checksum review of this single S004 v006 candidate, covering the corrected garment assignment, tusk bearer, Balarama skin, Krishna forehead, and the close-view hand/toe counts above. The plan remains frozen; no plan bytes were changed.
