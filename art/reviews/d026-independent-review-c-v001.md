# D026 independent visual review

## Scope and method

I independently reviewed landscape candidate v006 for dasakam 26, stanzas 9 and 10, bound to the exact candidate checksums below and the byte-exact final plan plus frozen character and series contracts. I reviewed each 1672×941 image at native resolution, then inspected full-height halves and enlarged detail crops in `.review-scratch/d026-review-c/` under my worktree. The candidate and source-reference files were read-only; no approval manifest was changed. The image times below are the UTC times I finished reviewing each image.

Checksum verification: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-review-c/expected.sha256'` reported `OK` for both candidates, reference map, captions, plan and all seven listed bible files; there were no failures. Actual review-context hashes:

| File | SHA-256 |
|---|---|
| Frozen final plan `data/d026-production/review-contract-c/art/plans/d026.json` | `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6` |
| Frozen series bible `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen Agastya contract `.../characters/agastya/character.json` | `cddbcf389e760f25358eb8183b8ffbadb1709c8e6095b83b311b0ab15b6eaef7` |
| Frozen elephant-herd contract `.../characters/d026-elephant-herd/character.json` | `58d5e2093a33b0cedac25b420304583db0c559885e5a30af52660f7a19cb2d49` |
| Frozen Huhu contract `.../characters/d026-huhu/character.json` | `49c294f6a79a347f49d2e186cf72b6167f9a37fc42c0e56e6fb2f17440d06245` |
| Frozen Indradyumna contract `.../characters/d026-indradyumna/character.json` | `4a05a8ee2855c1549fe0159bf2b53cefb924c4f3f0ca73a9a947a0f470f600b2` |
| Frozen Garuda contract `.../characters/d027-garuda/character.json` | `af32201021f10c221be88f790e6aade6717902f6933458ce31249f6228ad51bb` |
| Frozen Vishnu contract `.../characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `content/sources/d026/reference-map.json` | `a06aeab5f7f60e273da82381b637e4b62f63fdbd6463377704489f039bf71519` |
| `intake/D026/photo-captions.txt` | `a8ff78ed331691af4f5e595c34881cb7bd25691dee9487698fe7fde2aec5d657` |

The expected list is the supplied absolute-path list; actual candidate hashes were rechecked with `sha256sum` after inspection. Reference mapping is recorded in `reference-map.json:133-147` for stanza 9 and `:155-161` for stanza 10. The plan binds stanza 9 to `009.jpg` and `009-2.jpg` (`art/plans/d026.json:409-429`) and stanza 10 to `010.jpg` (`:452-470`). Chapter Sanskrit and the two stanza entries are at `content/daskams/d026.json:152-160` and `:169-177`. I viewed the numbered JPGs from `intake/D026/`; no `mural-*.png` was used as a reference. Scratch crops were made with `magick ... -crop ...` into the absolute `.review-scratch/d026-review-c/` path only. `identify` reported both candidates as 1672×941 PNGs.

The supplied plan explicitly discloses that `010.jpg` shows Vishnu reclining with Adishesha and attendants rather than Gajendra’s departure; that mismatch is present. The stanza 10 candidate was judged against the canonical stanza and its plan, which require Vishnu and Gajendra departing for Vaikuntha.

## Stanza 9 — landscape v006

- **Candidate:** `artifacts/d026/s009/landscape/candidate-v006.png`
- **Verified SHA-256:** `dcc3a03e3b490a7270e266eecc7fa484af180107466050bebfc67ed50157940f`
- **Finished inspection:** `2026-12-01T20:32:53Z`
- **Anatomy:** One elephant, one crocodile, and the two distinct humanlike post-transformation figures are visible. The elephant’s head, trunk, ears, tusks and four legs are coherent. The crocodile has one head and a connected body, legs and tail. No duplicate or fused people or creatures, malformed face, or disconnected limb is visible.
- **Faces:** All four visible faces are legible and proportionate at the crop scale. No accidental forehead mark on either human figure.
- **Hands and feet:** The open hand extended toward kneeling Gajendra shows five separated digits. The two human figures’ joined hands are small but show no visible digit defect. The elephant’s raised foot has four visible toenails; the three grounded feet show small, regular nail marks. The standing human’s bare feet and submerged kneeling figure’s lower extremities are too small or obscured to resolve digit counts at native size; nothing visible at that scale is wrong.
- **Clothing and cast:** The two humanlike figures wear ordinary traditional draped cloth; the bare male torsos are ordinary traditional dress. One Gandharva stands at left and Gajendra’s divine humanlike form kneels beside his elephant form, as planned. Vishnu has a simple diadem and one short necklace; no disallowed jewellery is apparent.
- **Text/signature artifacts:** None seen, including the water, shoreline, foliage and corners. No border, logo or watermark.
- **Scene and reference fidelity:** The calm lake rescue follows the stanza 9 plan: Vishnu supports Gajendra, Huhu remains as the crocodile, and the freed Gandharva and Gajendra forms are distinct. The two mapped source paintings are contextual rescue imagery; the candidate’s simpler canonical composition is consistent with the plan. No additional source mismatch is disclosed for stanza 9.
- **Character/deity contract:** Vishnu has one head and four attached arms, holding conch and discus; no extra arm is visible. His skin is vivid cobalt blue rather than the contracted deep muted indigo-blue. Skin-only 24×24 px patch at `(1330,365)` has median RGB `(24,82,159.5)`, consistent with the visibly saturated blue. The two human skin-only patches are both outside the target range and visibly read copper-orange: Gandharva patch `(124,345)`, 24×24, median RGB `(200,116.5,60)`, R−B **140**; kneeling Gajendra patch `(1035,438)`, 24×24, median RGB `(202,116,60)`, R−B **142**. Both are below the absolute 145 cap, but the plan’s target is 110–130 and the skin visibly reads copper-orange, so the cap does not rescue it.
- **Verdict: needs-fix.**

**Remaining flaw:** The human skin reads copper-orange (R−B 140 and 142), and Vishnu’s saturated cobalt skin is visibly brighter than the contracted deep muted indigo.

## Stanza 10 — landscape v006

- **Candidate:** `artifacts/d026/s010/landscape/candidate-v006.png`
- **Verified SHA-256:** `8e1448d159fca6c0929a75f81655d231a2d160a473817564d1256b5e3690b0fd`
- **Finished inspection:** `2026-12-01T20:34:40Z`
- **Anatomy:** Vishnu has one face and four attached arms, with no extra limb. Gajendra is one complete elephant with four legs, one trunk and two ears. No malformed face, fused body or disconnected limb is visible.
- **Faces:** Vishnu’s face is intact and readable. A clear white U-shaped forehead namam is visible in the crop at approximately `(807–836,142–164)` in the 1672×941 image. The plan does not disclose a forehead mark on Vishnu, and the captain rule permits the small U-shaped mark only on young Krishna; this is a defect.
- **Hands and feet:** The forward protection palm has five separated digits; the relaxed lower hand shows five visible digits. The upper hands hold the conch and discus without visible hand distortion. Vishnu’s feet and the elephant’s small toe details are too small to resolve reliably at native size; no visible toe or foot defect.
- **Clothing and cast:** The crown is a low, modest diadem, not a tall tiered crown. One short neck strand is visible; no layered necklace, long garland, earring, armlet or wrist jewellery is apparent. The elephant’s painted caparison is traditional and does not create an anatomy or cast issue. No exposed or sexualized framing.
- **Text/signature artifacts:** None seen in the full image, clouds, ground or corners. No logo, border or watermark.
- **Scene and reference fidelity:** The candidate shows Vishnu blessing as he and Gajendra depart toward the Vaikuntha gate, in the open composition required by stanza 10. The disclosed `010.jpg` mismatch is present in the mapped source; it does not match the candidate scene, as recorded above. The candidate follows canonical Sanskrit and the final plan instead.
- **Character/deity contract:** The diadem and single necklace follow the stated restraint. Vishnu’s skin reads matte, desaturated slate-blue (skin-only torso patch at `(785,340)`, 24×24 px median RGB `(100.5,107,128)`); it remains visibly blue and no warm-brown human skin is present to sample. The undisclosed forehead mark is the remaining contract defect.
- **Verdict: needs-fix.**

**Remaining flaw:** An undisclosed white U-shaped namam is visible on Vishnu’s forehead (approximately x=807–836, y=142–164).

## Recommendation and approval state

Revise both candidates to correct the image-specific remaining flaws, then review the new versions against the exact final plan and contracts. This report is an independent review only. Neither image is approved, and no approval manifest was changed. The captain-call inventory raised by this review is empty; the already-pending art approval remains the standing state, not a new decision from this review.

This report was based on the supplied exact-checksum list, the frozen plan and bible hashes above, native-size inspection, and enlarged scratch crops. It is bound only to these candidate checksums and contract bytes; it does not pass any other version.
