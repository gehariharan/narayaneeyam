# D023 S001 landscape candidate v005 — producer review correction

This versioned correction replaces the malformed contract-summary line in producer-review-v001; it preserves that earlier report.

- Reviewer: producer; not independent or managed.
- Inspected at: 2026-11-30T11:55:24.985Z.
- Candidate: `artifacts/d023/s001/landscape/candidate-v005.png`; SHA-256 `493298a014578c7fe340edd7dbf2a8d6a5811a7b3f0ac10b1b4b10ab852d4b1d`; native dimensions 1672 x 941 (16:9).
- Plan SHA-256: `c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28`.
- Contract SHA-256: `art/bible/characters/d023-daksha/character.json` `3bdfe9473e87f7e889f2d2b09e99a8bfe46385ba15c890d7890df60998c6927e`; `art/bible/characters/d023-asikni/character.json` `c2532434eae868a777ab29bf0189fcd53d6940aa13a20209a748e4af336ec350`; `art/bible/characters/d027-vishnu/character.json` `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24`.
- Submitted prompt: `artifacts/d023/s001/landscape/prompt-submitted-v005.txt` SHA-256 `c1e92abb10d946897ea950f477c946a9209f3c6bd972757546dfe660ce6d1b6e`; reference arguments: `artifacts/d023/s001/landscape/reference-arguments-submitted-v005.json` SHA-256 `26a106580844486569146a077279d97edab3c1a8e7e0b191467526928888e50f`.
- Native ImageGen output: `/home/gehariharan/.codex/generated_images/01a22b49-f184-7603-a43e-1a62103888c2/exec-aca0aad6-ad09-4923-a65b-007d7331170f.png`; candidate is byte-exact.
- Full native image and enlarged Vishnu forehead, all arm/hand groups, human faces/arms and feet were inspected in `artifacts/d023/s001/landscape/review-crops-v005-inspection-v001/`. Vishnu has eight attached arms; humans have coherent attached limbs, joined hands and five-toe feet. No duplicate people, malformed face, readable text or watermark observed.
- Skin-only 25 x 25 medians: Asikni upper arm (230,330) RGB (224,111,12), R-B 212; Daksha arm (485,410) RGB (197,107,38), R-B 159. Both patches visibly read orange/copper. Vishnu's torso appears muted blue, but a clearly visible orange U-shaped mark remains on his forehead near (1040,110), outside his character contract.
- Verdict: **needs-fix** for orange/copper human skin and the uncontracted forehead mark. This fresh post-review version improves Vishnu's blue tone but leaves the forehead defect and has broader skin-tone defects than the previously selected v003. No approval implied.
