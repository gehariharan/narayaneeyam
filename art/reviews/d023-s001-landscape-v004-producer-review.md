# D023 S001 landscape candidate v004 — producer review

- Reviewer: producer; not independent or managed.
- Inspected at: 2026-11-30T07:35:17Z.
- Candidate: `artifacts/d023/s001/landscape/candidate-v004.png`
- Candidate SHA-256: `c21e3aea22af8b870d5d2b99e7c18b7c2e9da4867f96f167027b4b0b03ce2eb1`
- Native dimensions: 1672 x 941 (16:9).
- Plan SHA-256: `6482fb725e8da56c332c620c09333e812c3cf290c49f67d801002a011f26255c`.
- Contracts: D023 Daksha `3bdfe9473e87f7e889f2d2b09e99a8bfe46385ba15c890d7890df60998c6927e`; D023 Asikni `c2532434eae868a777ab29bf0189fcd53d6940aa13a20209a748e4af336ec350`; D027 Vishnu `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24`.
- Prompt SHA-256: `aa6931b0a1dd774d85ad6f07057dfb0b05014e6124bd1771231f85f85d472424`.
- Reference-arguments SHA-256: `51981fd3d1bf3af981b1401900cb734fdb8ff336200c25a6f14259a1a951f030`.
- Native image and focused face, hand, and feet crops were inspected under `artifacts/d023/s001/landscape/review-crops-v004/`.
- Anatomy/contract observations: the Lord has eight attached arms, but two open hands are bright pink while the rest of his skin is deep blue; these hands break the blue-deity contract. Asikni’s sari is olive green rather than the contract’s cream/ochre. Daksha and Asikni are visually distinct. No readable text or watermark was seen.
- Skin samples (9 x 9 native medians): Daksha shoulder (430,300) RGB (206,113,50), R-B 156; Daksha arm (450,345) RGB (201,109,46), R-B 155; Asikni face (255,245) RGB (213,126,59), R-B 154. These regions remain orange/copper. Vishnu face (1085,200) is RGB (78,99,142), R-B -64, consistent with deep blue. Pink hand sample (910,270) is RGB (252,150,131), R-B 121, but the hue is an obvious identity defect, not warm-brown skin.
- Verdict: **needs-fix** for incorrect blue deity hand color, Asikni clothing mismatch, and orange/copper human skin. This is an unselected fresh-generation alternative; v003 remains the best otherwise-passing composition with skin-only residuals.
