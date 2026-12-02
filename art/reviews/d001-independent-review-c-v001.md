# D001 landscape candidate review

Independent exact-checksum review of four selected landscape candidates. I opened every full image at native resolution, then made and inspected focused enlargements in `.review-scratch/` inside this worktree. The enlargements were written to new absolute paths and did not modify candidate, reference, or master files. I compared the rendering to D001 S004 and S008, checked the plan and character contracts, and inspected the available D001 photo reference. This review does not approve any artwork or change an approval manifest.

## Verification and review basis

The required checksum list was checked exactly as supplied:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d001-review-c/expected.sha256
```

All nine lines returned `OK`: the four selected candidates and five frozen contract files. No candidate checksum failed. Native candidate dimensions reported by `identify -format '%f %wx%h\n'` were 1671×941 (S001), 1670×941 (S002), 1671×941 (S005), and 1671×941 (S006).

### Contract hashes actually read

| File | SHA-256 |
| --- | --- |
| Frozen final plan `data/d001-production/review-contract-c/art/plans/d001.json` | `70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9` |
| Frozen series bible `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen Bhattathiri contract `.../art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| Frozen Guruvayurappan contract `.../art/bible/characters/guruvayurappan/character.json` | `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456` |
| Frozen Lakshmi contract `.../art/bible/characters/lakshmi/character.json` | `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c` |

The plan in the candidate checkout had the same SHA-256 as the frozen plan. The reference photo `intake/D001/001.jpg` has SHA-256 `47cafd89d2c1f453ca2b41f058109eab43493be7a34e937fc81c0abef8e29bc6`; the OneDrive copy has the same hash. The specified checkout paths `content/sources/d001/reference-map.json` and `content/sources/d001/photo-captions.txt` do not exist (the d001 source directory contains only `provenance.json`), so there is no reference-map hash to report and that map could not be independently checked. The OneDrive `intake/D001/photo-captions.txt` exists and hashes to `89a69a641c29940d778578576a9aafd0a532940e8c8addc0787c263419077791`; this is an alternate-path hash, not a substitute for the missing source file. The plan entries for S001, S002, S005, and S006 each directly list `intake/D001/001.jpg`; that is the photo compared here. Chapter content was read at `content/daskams/d001.json` (SHA-256 `4808cde1cce0b89a259478da4115de237ff5105cb84841726f851d4ac186deb8`).

Contract locations used: `series.json` lines 5–60 specify matte temple-mural treatment, D001 S004/S008 as rendering anchors, ochre rather than reflective gold, and no glossy skin/lips; `guruvayurappan/character.json` lines 20–22 specify deep blue skin and a tasteful, not oversized, feathered crown/head ornament; the frozen plan stanza entries begin at lines 17 (S001), 62 (S002), 194 (S005), and 241 (S006). The respective `reference_guidance`, `must_show`, `composition`, and `avoid` clauses set the scene checks reported below. The plan makes the S001 source murti pale ivory-white; S002, S005, and S006 use the youthful deep-blue identity. S006 also places Lakshmi at the Lord’s chest/Srivatsa rather than as a separate figure. The ordinary bare male upper torso in S006 is traditional dress, not a defect.

## Candidate findings

### S001 — v005 landscape

- **Reviewed at:** 2026-12-01T20:41:56Z
- **Exact candidate:** `artifacts/d001/s001/landscape/candidate-v005.png`
- **Verified SHA-256:** `3e70521cb8441478b5c226dec3dfdfaacc9306df1ade5ad1b404cb4f72dcb9c7`
- **Anatomy:** The full central murti has two attached arms and complete legs. Both elephant guardians read as stone sculptures, with distinct raised/curling trunk poses. No extra or fused people or limbs are visible.
- **Faces:** The murti’s calm round face matches the pale reference’s frontal identity. No malformed face is visible. The central forehead stroke matches the supplied reference’s devotional marking.
- **Hands/feet:** The open blessing hand has five visible fingers. The two feet each show five toe divisions in the enlarged pedestal crop. Small devotees’ digits are too small to resolve at native size; nothing visible there is wrong.
- **Clothing and cast:** The murti is fully clothed in the simple pale garments and layered light garlands shown by the photo. The small traditionally dressed devotees are fully within frame; no exposed or sexualised framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including corners and ground.
- **Scene and reference fidelity:** The full-bleed sanctum, central pale idol, garlands, oil lamps, and two flanking guardian elephants follow the S001 plan and photo 001. The elephants’ guardian poses are distinct. The source photo’s outer black frame is omitted as required. No source-map deviation could be checked because the map file is absent.
- **Character/deity contract:** The idol remains pale ivory-white and two-armed as required for this stanza; no blue narrative-Krishna substitution. The compact crown and forehead mark match the source; no crown defect. Rendering is substantially more saturated, finely textured, and metallic-looking than the matte, muted S004/S008 anchors: bright gold architecture and jewelry have shiny highlight bands, and the idol has glossy facial/body modelling. This is visible at full-image size and violates the series’ matte, painted-ochre treatment.
- **Verdict: needs-fix.**

**Remaining flaw:** The highly polished gold and glossy idol modelling visibly depart from the required matte temple-mural treatment.

### S002 — v007 landscape

- **Reviewed at:** 2026-12-01T20:45:16Z
- **Exact candidate:** `artifacts/d001/s002/landscape/candidate-v007.png`
- **Verified SHA-256:** `072859d99a740d048bbae47a0906b79f2104ccd02a8fb9293dd7e9e8b65cdecc`
- **Anatomy:** The two-armed murti and all three foreground focal devotees are distinct and naturally attached. The left foreground man has adult proportions and stays fully in frame. No duplicated or fused focal person is visible.
- **Faces:** The deity and foreground devotee faces are legible and not malformed. The deity’s U-shaped namam is the allowed traditional mark. No stray face mark is visible.
- **Hands/feet:** The deity’s raised blessing hand shows five fingers; the lowered hand is attached and shows no extra digit. The deity’s two visible feet each show five toe divisions. The left foreground devotee’s two complete feet each show five toes. His pouch-holding hands are joined naturally around the pouch; no visible digit artifact.
- **Clothing and cast:** The foreground devotees wear modest traditional clothing; the man’s bare upper torso is ordinary traditional dress. Distant worshippers are separated background figures, not a fused crowd. No exposed or sexualised framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including ground and corners.
- **Scene and reference fidelity:** The shrine murti, separate devotional/restless paths, book reader, kneeling worshipper, and solitary pouch-seeker are present. Figures are spaced apart. The photo 001 link is present in this plan entry; the S008 rendering anchor is visibly not followed in finish. No source-map deviation could be checked because the map file is absent.
- **Character/deity contract:** Deep-blue skin, two arms, peacock feather, and a compact crown are consistent with the character contract; the crown is not oversized or tiered in a way that reads as palace regalia. Skin-only crop at candidate pixel rectangle `20x20+205+430` (foreground man’s chest) has median RGB `[202,112,44]`, R−B `158`. It reads orange/copper rather than natural warm brown and is above the stated ~145 limit. The image also has bright reflective gold and high-contrast, finely textured modelling throughout the shrine and deity, unlike the flatter matte S004/S008 anchors; this is an obvious full-image style mismatch.
- **Verdict: needs-fix.**

**Remaining flaw:** The reflective, glossy finish misses the matte series style, and the foreground man’s skin is orange/copper (R−B 158).

### S005 — v007 landscape

- **Reviewed at:** 2026-12-01T20:43:24Z
- **Exact candidate:** `artifacts/d001/s005/landscape/candidate-v007.png`
- **Verified SHA-256:** `4a2c8d2024781c2da3168b96a84c22b41936a8420b3f0c05d07d439860aaf516`
- **Anatomy:** The sole human-like figure is the complete two-armed deity. No duplicate deity or other human figure appears; no limb or body fusion is visible.
- **Faces:** The deity’s face is calm and intact; the U-shaped namam is traditional and allowed.
- **Hands/feet:** Both open hands show five digits each. The two feet each show five toe divisions in the enlarged crop. No malformed extremity is visible.
- **Clothing and cast:** The deity is modestly dressed in dhoti and shawl. The frame contains no humans, devotees, sages, or silhouettes, as required.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including the dark sky, ground, and corners.
- **Scene and reference fidelity:** A patterned seed-like motif, lotus/nature symbols, and one central murti provide the planned primordial-to-manifestation reading. The candidate has the linked photo 001 and character references in its plan; there is no second pale form. No source-map deviation could be checked because the map file is absent.
- **Character/deity contract:** Deity skin reads deep blue; the feathered head ornament is compact, not an oversized tiered crown. No warm-brown human skin is present to sample. The overall finish is bright, highly detailed, and metallic-looking, with shiny gold halos/jewelry and pronounced specular highlights; it departs clearly from the required matte ochre mural paint and S004/S008 rendering anchors.
- **Verdict: needs-fix.**

**Remaining flaw:** The bright specular gold and glossy, over-modelled finish remain visibly outside the matte series treatment.

### S006 — v005 landscape

- **Reviewed at:** 2026-12-01T20:45:20Z
- **Exact candidate:** `artifacts/d001/s006/landscape/candidate-v005.png`
- **Verified SHA-256:** `7023ba9df7544cfe58497f5f315e4e8a25b602445370dfee8d3e286b030b2f23`
- **Anatomy:** The full two-armed deity and seated devotee are separate, complete figures. No fused bodies, duplicate figures, or malformed limbs are visible. No flanking elephant sculptures remain.
- **Faces:** Both faces are intact and calm. The deity has the permitted U-shaped namam; no stray face mark is visible.
- **Hands/feet:** Both open deity hands show five fingers each. Both deity feet show five toe divisions. The devotee’s joined meditation hands show no visible digit error; the visible bare foot has five toes, while the other foot is occluded naturally by the seated pose.
- **Clothing and cast:** The devotee wears a modest traditional dhoti and shoulder cloth; his bare upper torso is ordinary traditional dress. No exposed or sexualised framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including ground and corners.
- **Scene and reference fidelity:** The meditating devotee, blue lotus forms, rain clouds, shrine, and chest-level Lakshmi presence follow the plan. Lakshmi appears integrated as the central chest ornament, not as a side idol or independent figure. No source-map deviation could be checked because the map file is absent.
- **Character/deity contract:** Guruvayurappan reads deep blue and the feathered crown is compact, not oversized/tiered. A skin-only crop at candidate pixel rectangle `20x20+290+650` (devotee’s torso) has median RGB `[197,106,36]`, R−B `161`; it visibly reads copper-orange and exceeds the ~145 ceiling. The saturated, finely modelled shrine/gold also remains glossy and more specular than the matte S004/S008 treatment.
- **Verdict: needs-fix.**

**Remaining flaw:** Copper-orange devotee skin (R−B 161) and the glossy, specular finish both violate the intended warm-brown, matte mural treatment.

## Review conclusion

All four exact versions are **needs-fix**, not approved. S002, S005, and S006 do not show an oversized tiered crown on this inspection; the visible feathered head ornaments are compact. S005 contains no humans. The confirmed visual defects are matte-style drift on all four candidates and orange/copper human skin in S002 and S006. The missing reference map and source captions in the specified worktree are a provenance limitation; the plan’s direct photo-001 references and the available photo were still checked. No artwork approval or approval-manifest change is made.

Captain-call inventory for this review: **empty**. The pre-existing pending captain art approval remains standing and is not a decision raised by this review.
