# D055 S010 landscape candidate v012 — producer visual review

- Reviewed at: 2026-11-29T00:57:03Z
- Reviewer role: producer review; not independent and not art approval
- Outcome: needs-fix
- Candidate: `artifacts/d055/s010/landscape/candidate-v012.png`
- Candidate SHA-256: `f21b6db81733586396030458b847bb4eb947254191bf29a3f66a292095f7c208`
- Native dimensions: 1672×941 (16:9)
- Prompt SHA-256: `76a7469d355502cdf27a5a5aa4469879c2ad3856707b830dfb0bd786e488a9e9`
- Reference arguments SHA-256: `43b40ef430afd63ed150732a693a82bc52cf6b89df1ba8be74f4730c3e485ac6`
- Source reference: `intake/D055/010.jpg`, SHA-256 `9dfabc301a2bf4b3a08920fb11e8a31e0d598c7597cde423b23278afa7d0f7ff`
- Warm-brown guide: D049 S009 v009, SHA-256 `0085b476c49f53a1285b58c3ac2aa40cc5f592a32e94c75c3b9d13d403fe1474`
- Base candidate: S010 v011, SHA-256 `c243add38038aac9386b578e034462d4699998f6c64b193808d5b9d6918a681c`
- Plan SHA-256: `61c0235c3c25944e5dc0d9c3234b9c8b9010ed61b42b8cfbb17f00f57c634176` (unchanged)
- Character contract SHA-256s: Krishna youth `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`; Kaliya `53e4ef84c76bb42484ce7ee3d8df72acfead8d81ca6773a8fc0085be1b4dfd71`; gopas `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0`; sages `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c`; devas `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138`; Bhattathiri `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535`.
- Prior independent review: Review I report `/home/gehariharan/firstmate-narayaneeyam-mate/data/d055-review-i/report.md`, SHA-256 `9046fa969f59d2069637e32f2fa40fa580f5c5c82220e9a99d1d34e1bfc2b7cc`; it found S010 v011 needs-fix for witness skin, while hands, both feet, and a bare forehead passed.
- Focused details: native image inspected; gopas `artifacts/d055/s010/inspection-v012/gopas-2x.png` (132aa2dd6f533af2c3f8560e42e5bfd2e16663c4abaf44a0ea6f92a6291693c1), `gopa-hands-3x.png` (9c5bd29379e262782a347496bc03de1096b48457d06bd4dbdfdeff31b919f968), and `gopa-feet-3x.png` (c5f231dcfa0651624c506bf4fab42c3673878bef694e462bdee191d927414367); Bhattathiri `bhattathiri-2x.png` (f3c52451138df50f2dcf05670442d09404f2033fe9d944d1482c73acdb5d2867) and `bhattathiri-face-hands-3x.png` (25dccffdc78e8f6c4eeef1fc8b68ced4c0a09e479e220b4093f39698ee26aae2); Krishna `krishna-upper-body-2x.png` (aa06ef7753657033e794ec0ec407004cc63890457156b024bd0a52043113043d) and `krishna-feet-3x.png` (7dcbfd1bcba10393bec26edc87ae998c39715ee526e7ac99b63800b6b0d28b72); skin-only patches under `artifacts/d055/s010/inspection-v012/skin-patches/measured/`.

## Findings

I inspected the exact v012 PNG at native resolution, compared it with v011 and the D049 warm-brown color guide, and opened focused crops of all five gopas, Bhattathiri, Krishna, the hands, feet, and Kaliya. The edit visibly changes the gopas and Bhattathiri to natural warm-brown skin. Their measured samples now meet the captain's requested range. The gopas remain distinct, their feet and open hands show no new visible deformity, and Bhattathiri remains clean-shaven, seated, fully in frame, and praying with joined hands.

The authorized edit targeted only gopa and Bhattathiri skin. It did not change Krishna or Kaliya in any visible way: Krishna remains the same deep-blue youthful figure in the same pose and clothing, both open hands and both feet look unchanged from v011, and Kaliya retains its connected hood fan and body. Visual comparison crops do have nonzero pixel differences from the ImageGen return (absolute changed-pixel counts: face 1308/48,400; Krishna hands/upper figure 5,223/197,600; Krishna feet 2,730/89,600; Kaliya fan 14,833/400,000), showing subtle texture changes rather than byte-identical regions. I saw no new structural or anatomical change in those regions. Review I's prior findings for the bare forehead, open hands and five toe ends remain visually consistent with v012. The small pale diagonal detail above Krishna's brow remains visually unchanged; Review I read the forehead as bare, while my earlier v011 review described that detail as a possible stroke. This remains a marginal reading for the targeted reviewer; no forehead change was made under the captain's skin-only scope.

Skin-only patch medians below are per-channel RGB medians in 11×11 pixels centered at each listed v012 image coordinate. Patch images are preserved under `inspection-v012/skin-patches/measured/`:

- Gopas at (90,360), (190,360), (275,350), (390,360), (485,360): RGB (186,110,57), (177,106,57), (181,108,56), (185,112,60), (178,108,59); R−B 129, 120, 125, 125, 119.
- Bhattathiri at (140,760): RGB (182,107,55); R−B 127.
- Unchanged sages at (1310,330), (1420,330), (1515,330): RGB (170,102,58), (228,152,82), (243,165,87); R−B 112, 146, 156.
- Unchanged devas at (590,60), (1500,65): RGB (252,177,104), (237,162,88); R−B 148, 149.

The sages and devas still visibly read orange-gold; their samples at R−B 146, 156, 148 and 149 exceed the warm-brown target. They were outside the captain's explicitly authorized gopa/Bhattathiri edit scope, so I left them unchanged. This remaining witness-skin defect is why the producer outcome is needs-fix. The artwork remains unapproved.

This is a producer review only. No art approval or approval-manifest change was made.
