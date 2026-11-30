# D023 S008 landscape candidate v002 — producer review

- Reviewer: producer; not independent or managed.
- Inspected at: 2026-11-30T09:28:17Z.
- Candidate: `artifacts/d023/s008/landscape/candidate-v002.png`
- Candidate SHA-256: `c907268cc6cf0937007faa7527b89cc323f279bff681afef35faa8a0667faeaa`
- Native dimensions: 1671 x 941 (16:9).
- Plan SHA-256: `c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28`.
- Contracts: D023 Chitraketu `8447f44ba03ed2e4b279a8320086de875615c0cf2769a650cb04dccface9e14e`; Apsaras `7cb70047c6f0788f396556702e428409ca82ff6bd51eb289d423fc9eabf1a6cc`.
- Prompt SHA-256: `66e4cb044c5a9852ac03d091c40fce82beb84e108b5ed6611f447d4124ec0bae`.
- Reference-arguments SHA-256: `1ff6cb991cbb0d9b858d57afd092d96bebfdc3d8dd284df509f7121598b00b8d`.
- Native ImageGen return: `/home/gehariharan/.codex/generated_images/01a22b49-f184-7603-a43e-1a62103888c2/exec-48251880-91d1-40c4-9026-fa60622693ff.png`; preserved byte-exact at candidate path above.
- Inspected the full native image and enlarged crops in `artifacts/d023/s008/landscape/review-crops-v002/`. Scene, cast, faces and connected anatomy are unchanged. The large Chitraketu open hand and the right Apsara's open hand each show a thumb and four distinct fingers at enlarged detail; no extra or detached limbs. Other hands hold instruments. Feet are concealed by robes. No duplicated people, text, watermark, beams or shafts.
- Human skin-only 9 x 9 native median samples: Chitraketu cheek (615,220) RGB (183,102,42), R-B 141; arm (620,420) (177,101,46),131; left Apsara cheek (330,305) (181,100,44),137; arm (300,500) (172,97,41),131; right Apsara cheek (1060,300) (184,104,47),137; arm (1120,490) (172,100,48),124. Samples improved from v001 and now read brown rather than saturated copper in the enlarged view, but Chitraketu's cheek remains 11 points above the 130 target. D049 reference patch is RGB (161,96,50), R-B 111.
- Verdict: **needs-fix** for skin target only; first localized edit spent. A second focused skin edit follows.
