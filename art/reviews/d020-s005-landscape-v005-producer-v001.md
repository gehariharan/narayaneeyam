# Producer visual review — D020 S005 landscape v005

- Outcome: needs-fix
- Inspected at: 2026-11-29T15:42:47Z
- Candidate: artifacts/d020/s005/landscape/candidate-v005.png (1672 x 941), SHA-256 b3015974c35af430a9cba9605c85552bd545bafecd77cff2e35816fc4d362169
- Prompt: artifacts/d020/s005/prompts/landscape-v005.md, SHA-256 76b65d749a9660dd15b7ea3a38d8051987bc3c020570ee46dd3c05c0365bfba4
- Submitted call record: artifacts/d020/s005/runs/arguments-v005-capture-v001.json, SHA-256 39b0be7e222a38684f65d80a68053c131753db9486647c4e334676f8cfb7fe0f
- Final plan SHA-256: 52744e444ae4cf1debd0e8f10e85cc0751b12996e382d1445c208b13988bbc41
- Reference map SHA-256: ff091edf2621057d0d7b810622de6522b2b064a35f5de487ba6a49a83f989e21
- Mapped source photos: intake/D020/005.jpg (587aebab71623b4a812803f93b75392709292697c00e57a4a259d669616489d3, primary)
- Binding contracts:
- art/bible/series.json SHA-256 cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa
- art/plans/d020.json SHA-256 52744e444ae4cf1debd0e8f10e85cc0751b12996e382d1445c208b13988bbc41
- art/bible/characters/d020-rishabha/character.json SHA-256 aaba5abd885044afa45f517802f93b25100f95e07b1a7483fe057dfb51489e4f
- art/bible/characters/indra/character.json SHA-256 1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195

## Findings

The rain scene contains one blue deity, Indra on the elephant, two male worshippers and one woman worshipper; faces and limbs remain distinct. Enlarged foot crop shows four clearly separated toe tips on the target foot; a fifth is not clearly formed, so the repair remains needs-fix. Skin-only medians: Indra cheek RGB (187,112,59), R−B 128; woman cheek (178,106,50), 128; worshipper 1 chest (181,104,50), 131; worshipper 2 chest (181,107,54), 127. Skin reads warm brown. No duplicate/fused person, text, logo, watermark, beams or rays seen.

## Skin-only patch medians

- Indra cheek: ROI 10x10+320+80; median RGB (187,112,59), R−B 128.
- woman cheek: ROI 10x10+500+670; median RGB (178,106,50), R−B 128.
- worshipper 1: ROI 10x10+70+700; median RGB (181,104,50), R−B 131.
- worshipper 2: ROI 10x10+290+720; median RGB (181,107,54), R−B 127.

## Reference comparison

Compared with intake/D020/005.jpg (587aebab71623b4a812803f93b75392709292697c00e57a4a259d669616489d3). The native landscape candidate retains the stanza’s mapped scene while making the directed one-area repair.

This is a producer review only. It does not approve artwork.
