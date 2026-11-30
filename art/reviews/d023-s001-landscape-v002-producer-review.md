# D023 S001 landscape candidate v002 — producer review

- Reviewer: producer; not independent or managed.
- Inspected at: 2026-11-30T07:29:34Z.
- Candidate: `artifacts/d023/s001/landscape/candidate-v002.png`
- Candidate SHA-256: `8d5efec56a40a493dbbf8c0437218af274b9c4f571a63c15808114945abee3ab`
- Native dimensions: 1672 x 941 (16:9).
- Plan SHA-256: `6482fb725e8da56c332c620c09333e812c3cf290c49f67d801002a011f26255c`.
- Contracts: D023 Daksha `3bdfe9473e87f7e889f2d2b09e99a8bfe46385ba15c890d7890df60998c6927e`; D023 Asikni `c2532434eae868a777ab29bf0189fcd53d6940aa13a20209a748e4af336ec350`; D027 Vishnu `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24`.
- Prompt SHA-256: `5649efa44a48bb263dae93b06970fcc97c01d544041949ea4da21fa527bf3095`.
- Reference-arguments SHA-256: `c95843f143a32863dfd3618a095c977e9b969e9086b3ad3b07f02e67b9ec5137`.
- Focused native-resolution views of faces, arms/hands, and feet are under `artifacts/d023/s001/landscape/review-crops-v002/`.
- Composition remains close to v001; the eight-arm arrangement, faces, scenery, props, and silhouettes are preserved. No added text or watermark, duplicate person, fused body, or disconnected limb was seen. All eight arms remain attached; open hands and feet were reviewed in focused crops.
- Skin samples (9 x 9 skin-only medians, native RGB): Asikni cheek (270,260) = (163,90,36), R-B 127; Asikni upper arm (220,365) = (217,103,22), R-B 195; Daksha cheek (462,233) = (143,74,32), R-B 111; Daksha shoulder (450,315) = (176,99,42), R-B 134; Daksha arm (467,400) = (177,98,41), R-B 136. The cheek samples improved, but Asikni’s arm remains conspicuously orange/copper and Daksha’s exposed skin reads copper in the native image. The D049 reference skin patch at (330,280) is RGB (161,96,50), R-B 111.
- Verdict: **needs-fix** for orange/copper exposed skin. This is the first localized edit and does not resolve the flaw; one localized edit and the allowed fresh generation remain for this stanza.
