# D055 S010 landscape candidate v011 — producer visual review

- Reviewed at: 2026-11-28T23:38:22Z
- Reviewer role: producer review; not independent and not art approval
- Outcome: needs-fix
- Candidate: `artifacts/d055/s010/landscape/candidate-v011.png`
- Candidate SHA-256: `c243add38038aac9386b578e034462d4699998f6c64b193808d5b9d6918a681c`
- Native dimensions: 1672×941 (16:9)
- Prompt SHA-256: `f5714f481b04613c7e7311ac79733f161d7e207a7e60ab7b2aada5d18afe525d`
- Reference arguments SHA-256: `c70128f31bb31d00853c4f47e09bdc9f4cf1038294df17cd634eaf1304fbbc6b`
- Source reference: `intake/D055/010.jpg`, SHA-256 `9dfabc301a2bf4b3a08920fb11e8a31e0d598c7597cde423b23278afa7d0f7ff`
- Warm-brown reference: `artifacts/d055/references/warm-brown/d049-s009-candidate-v009.png`, SHA-256 `0085b476c49f53a1285b58c3ac2aa40cc5f592a32e94c75c3b9d13d403fe1474`
- Plan SHA-256: `61c0235c3c25944e5dc0d9c3234b9c8b9010ed61b42b8cfbb17f00f57c634176` (unchanged)
- Character contract SHA-256s: Krishna youth `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`; Kaliya `53e4ef84c76bb42484ce7ee3d8df72acfead8d81ca6773a8fc0085be1b4dfd71`; gopas `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0`; sages `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c`; devas `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138`; Bhattathiri `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535`.
- Focused details: full candidate inspected at native resolution; Krishna face `artifacts/d055/s010/inspection-v011/krishna-face-3x.png` (SHA-256 `5aed8d6518d443dfc5cac2a7263b55d7bfc3029c44538d3182a260e320cb25f8`); raised and extended hands `raised-hand-5x.png` (SHA-256 `d2de6751093b5e2369af940605f9e49c8dcadc98032f63f0fda10229e454f72b`) and `extended-hand-5x.png` (SHA-256 `85e75a095abf9c6ca1f9ce536a1fe5d09c83e5aa8a5f1d41a486f5bb0534509c`); feet `lifted-foot-8x.png` (SHA-256 `809a91dac603c6db7470de7b60a9e92aa44ccf7267c30331b75fb697629fb699`) and `planted-foot-8x.png` (SHA-256 `3855b51279d95b54dacdc1362f9e15b3d7237bc81b23b0bf5672fbacdaebb875`); witness crops `gopas-2x.png` (SHA-256 `379201d68791e5aab87f11adfd7e139588f29a855b435c36568b329100a97251`), `sages-2x.png` (SHA-256 `f082cb9d20808dd895fd44b977399948cb8be55dc5e03afbca83148951b15114`), and `bhattathiri-2x.png` (SHA-256 `6092cab354ab8dff2c4ca2051d7c8820645206160054197f6f7861484290e427`). Skin-only sample crops and hashes are under `artifacts/d055/s010/inspection-v011/skin-patches/measured/`.

## Findings

I inspected the exact candidate at native resolution against D055 photo #10 and the D049 warm-brown color reference, then inspected the face, both open hands, both feet, and the witness groups in focused crops. The candidate recomposes the source's central Kaliya dance as a wide scene with one youthful Krishna, a connected rising hood fan and continuous serpent body, distinct celebrating gopas, seated sages, flower-bearing devas, and one small praying Bhattathiri. The figures remain separate; I saw no duplicate Krishna, fused witnesses, detached limbs, malformed faces, readable text, signature, logo, or watermark. No light beams, rays, or shafts are visible.

Krishna has deep matte blue skin (a skin-only 11×11 median centered at image pixel (950,150) is RGB (59,115,188), B−R 129), dark curls, one low band and one upright feather, yellow dhoti, and muted red-orange shawl. His forehead is not bare: the focused face crop shows a narrow white diagonal stroke above the brow. This is recorded as a visible deviation from the captain's requested bare forehead; no correction was made. Both visible open hands appear to show a thumb and four fingers in the enlarged crops.

The lifted foot shows five separately outlined toe ends in the 8× crop. On the planted foot, I can distinguish four toe ends; the fifth is unresolved where the blue foot contour meets the hood surface. I cannot verify five clear toes on that foot, so this remains a needs-fix finding rather than a pass.

The exposed witness skin remains more orange than the D049 warm-brown reference and the requested R−B 110–130 range. Medians below were measured with an 11×11 channel median centered at each listed source-image pixel; each corresponding 11×11 patch is saved in the measured skin-patches directory:

- Gopas, centers (90,360), (190,360), (275,350), (390,360), and (485,360): RGB (189,113,57), (186,113,59), (202,122,62), (211,131,68), and (204,127,64); R−B 132, 127, 140, 143, and 140.
- Bhattathiri, center (140,760): RGB (222,127,49); R−B 173.
- Sages, centers (1310,330), (1420,330), and (1515,330): RGB (170,102,54), (219,145,64), and (240,152,63); R−B 116, 155, and 177.
- Devas, centers (590,60) and (1500,65): RGB (252,173,90) and (236,161,78); R−B 162 and 158.

The lifted-foot, planted-foot, forehead-mark, and warm-brown color findings remain disclosed; the candidate is unapproved. This report is a producer review only, not an independent review or approval.
