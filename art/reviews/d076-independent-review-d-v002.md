# D076 independent visual review

## Scope and method

I independently inspected the three requested landscape candidates at native resolution, then inspected focused crops of faces, hands, torsos, feet, crowd details, and image corners. All review crops are scratch files under the reviewer worktree at `.review-scratch/d076/`; no candidate, reference, plan, contract, source, or approval file was edited. Findings below are bound to the exact candidate SHA-256 and frozen contract hashes recorded here. These are review outcomes only: no artwork is approved.

I mapped each photo through the frozen plan and `content/sources/d076/reference-map.json`, inspected the numbered JPGs, and compared each candidate with the plan entry and the chapter stanza. The plan explicitly marks the selected photos as visual scene mismatches, and I judged each image against its planned Sanskrit scene rather than treating the mismatch as an image defect.

### Verification evidence

Commands and observed results:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d076-review-d/expected.sha256'` — all three candidate lines reported `OK`.
- `sha256sum <the nine frozen contract paths>` — every actual hash below matched the expected hash in the corrected task brief.
- `sha256sum` on the reference map and selected numbered photos — reference map hash and all three JPG hashes recorded below; each JPG hash matches its map entry.
- `sha256sum` on `content/sources/d076/photo-captions.txt` — that path does not exist in the candidate checkout. The caption file is at the map-declared `intake/D076/photo-captions.txt`; its hash is recorded below and matches the OneDrive copy.
- `identify -format '%f %wx%h\n' <candidate paths>` — native dimensions recorded per image below.
- `magick <candidate> -crop ... +repage <absolute .review-scratch/d076 output>` — created only review crops beneath the reviewer worktree; no in-place operation was used.
- `date -u '+%Y-%m-%dT%H:%M:%SZ'` was run immediately at the end of each separate image inspection; the distinct per-image finish times are recorded below.

### Exact bytes reviewed

| File | SHA-256 |
|---|---|
| Frozen final plan `art/plans/d076.json` | `bf5c51e212cb1acdec29d37a06b416ea8896bf75ad0d16ef72bf5bc518797617` |
| Frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen `art/bible/characters/balarama/character.json` | `8a02d67fd36a52f70d1a1a37cc6c91e65bfd87aa32105fa424d641bd6024d6c9` |
| Frozen `art/bible/characters/d067-radha/character.json` | `b3a0003ed8c1c1977b393ef7c7abe5f010acff254f9395a889231935570f35d6` |
| Frozen `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| Frozen `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Frozen `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| Frozen `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Frozen `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `content/sources/d076/reference-map.json` | `c7ead10f81865d3819797f977152d1b8107248a1c49799f47cf8710821c29814` |
| `content/sources/d076/photo-captions.txt` | **Absent at this path.** The actual map-declared `intake/D076/photo-captions.txt` SHA-256 is `aba593ee6d489536eb5261bcd7ce73bac82f9c4ba64a02c1aef2c28786eda7f6`; the OneDrive copy has the same hash. |
| Mapped reference `intake/D076/004.jpg` | `cfa8d866f1f6601ba9ef34ea5e3c1643ddcb0b73cde6d6533fa155c0eb348cd7` |
| Mapped reference `intake/D076/008.jpg` | `d87cddbd3eda6971a92213c78c66b8fe4b8e8e46f9b487bee9efff9ba67cdc09` |
| Mapped reference `intake/D076/009.jpg` | `99247638903eed5c7440e7a0bc1fda23706f9b778c839577279f5b1ffbcbc2df` |

The source map binds stanzas 4, 8, and 9 to 004.jpg, 008.jpg, and 009.jpg respectively (`reference-map.json:45-47,89-91,100-102`). The frozen plan records the visual deviations (`plans/d076.json:73-79,109-124`) and defines the selected planned scenes (`plans/d076.json:332-390,528-575,577-624`). The chapter content for those stanzas is at `content/daskams/d076.json:67-93,135-150,152-168`.

The frozen plan's embedded landscape candidate metadata names earlier versions (S004 v002, S008 v001, S009 v002); this review follows the task's explicit selected versions and binds each result to the exact hashes below. The plan and contract hashes are unchanged and exact.

## Candidate findings

### Stanza 4 — landscape v003

- **Candidate:** `artifacts/d076/s004/landscape/candidate-v003.png`
- **Verified SHA-256:** `ba06d001fe18567d6dd414ee20839b00696ced0167d4783c927ff138975a3303`
- **Native dimensions:** 1672 × 941
- **Finished inspecting (UTC):** 2026-12-04T12:08:36Z
- **Anatomy:** Uddhava and the four gopikas have distinct, connected bodies and ordinary proportions. No extra, missing, or fused limbs are visible.
- **Faces:** Uddhava is composed and attentive; the gopikas visibly weep and look toward him, as planned. Faces are distinct and not malformed or duplicated.
- **Hands/feet:** Uddhava's outward open hand has five digits; the hand at his chest has five. The foreground gopika's two gesturing open hands each show five digits. Uddhava's two visible feet and the foreground gopika's visible foot each show five toes. Other hands are clasped or near faces; no visible digit defect.
- **Clothing and cast:** Uddhava wears cream clothing with a muted maroon shoulder cloth, echoing Krishna's colors. The adult gopikas wear modest village saris. Simple jewelry is restrained. No sexualized framing or exposed skin beyond ordinary male traditional dress.
- **Text/signature artifacts:** None visible in the water, foliage, ground, or inspected corners.
- **Scene and reference fidelity:** The candidate follows the plan: tearful gopikas face Uddhava. The disclosed mismatch is present in 004.jpg: it depicts physical blue Krishna among women and a separate Radha-like figure, rather than Uddhava with the gopikas (plan `:73-79`; source-map `:45-47`).
- **Character/deity contract:** Cast matches the planned Uddhava and gopikas. Uddhava's cream and maroon clothing is correct; no physical Krishna appears, as the plan requires. **Skin defect:** skin required to read warm brown instead reads conspicuously saturated copper-orange at native size. In a skin-only 40 × 40 patch on Uddhava's upper chest at x=1285–1324, y=285–324, median RGB was (165, 58, 43), median R−B 120. In a 24 × 24 patch on the foreground gopika's cheek at x=255–278, y=390–413, median RGB was (174, 98, 42), median R−B 129. Both are numerically within the stated outer allowance, but their visible orange/copper appearance fails the contract's appearance condition.
- **Verdict: NEEDS-FIX.** Redraw the brown-required skin to read as natural warm brown. The visible copper-orange cast is the reason for failure; no other defect was found.

### Stanza 8 — landscape v002

- **Candidate:** `artifacts/d076/s008/landscape/candidate-v002.png`
- **Verified SHA-256:** `34539e84390e359904e6afccd590ba2e78434d84f24de754658c2cd623d9dc68`
- **Native dimensions:** 1672 × 941
- **Finished inspecting (UTC):** 2026-12-04T12:08:52Z
- **Anatomy:** Uddhava and the village women have connected limbs and ordinary proportions. The several women remain distinct; no duplicate or fused person or malformed creature is visible. Distant figures are too small for digit resolution and show no visible error.
- **Faces:** Uddhava's thoughtful, observant expression and the women's open, conversational expressions are clear. Faces are individually drawn without visible malformed features.
- **Hands/feet:** Uddhava's chin and knee hands each show five fingers; his two visible feet each show five toes. The seated woman gesturing while speaking has an open hand with five digits and a visible foot with five toes. Other nearby hands are visibly occupied with household tools, a basket, or flowers; no visible digit defect.
- **Clothing and cast:** Adult women wear modest, opaque village saris; Uddhava wears a cream dhoti and muted maroon shoulder cloth. His bare upper torso is ordinary traditional dress. Jewelry is simple and restrained.
- **Text/signature artifacts:** None visible on the house, ground, foliage, or inspected corners. The white wall motif is a simple decorative border, not readable writing.
- **Scene and reference fidelity:** Candidate depicts women doing household work and flower making while speaking or singing, with Uddhava observing from the home threshold, matching the plan. The disclosed mismatch is present in 008.jpg: it is a Krishna-and-gopika pastime montage rather than Uddhava observing household work (plan `:109-115`; source-map `:89-91`).
- **Character/deity contract:** Uddhava and gopikas match the scene contract. Human-skin samples: Uddhava chest patch x=1450–1489, y=440–479 had median RGB (214, 161, 120), R−B 93; a gopika forearm patch x=805–828, y=430–453 had median RGB (238, 180, 120), R−B 117. At native view, both read as natural warm brown/tan rather than orange or copper. Krishna is correctly off-scene; no deity appears.
- **Verdict: PASS.**

### Stanza 9 — landscape v003

- **Candidate:** `artifacts/d076/s009/landscape/candidate-v003.png`
- **Verified SHA-256:** `49a145fdf343bb162fee908cd5f00f88e3f5cdbf15458d4716e32165783cf4c0`
- **Native dimensions:** 1670 × 942
- **Finished inspecting (UTC):** 2026-12-04T12:09:37Z
- **Anatomy:** Uddhava and Radha have ordinary, connected proportions and distinct bodies. No extra, missing, or fused limbs are visible.
- **Faces:** Uddhava speaks with a gentle expression; Radha listens with a softened, pleased face. Neither face is malformed or cut off.
- **Hands/feet:** Uddhava's open explanatory hand shows five digits and his hand on his knee shows five. His visible foot shows five toes; the other is naturally obscured by his seated pose. Radha's clasped hands show no visible digit error, and her visible foot shows five toes. No key extremity is cut off by the frame.
- **Clothing and cast:** Radha is fully and modestly dressed in a village sari. Uddhava's bare upper torso with a cream dhoti and muted maroon cloth is ordinary traditional dress. Their separation is respectful; jewelry remains modest.
- **Text/signature artifacts:** None visible in foliage, water, ground, or inspected corners.
- **Scene and reference fidelity:** Candidate places Uddhava recounting Krishna's affectionate words to Radha in a quiet grove; the water, vegetation, and respectful two-person composition fit the plan. The disclosed mismatch is present in 009.jpg: it depicts Krishna and Radha physically together, with no Uddhava (plan `:118-124`; source-map `:100-102`). The candidate correctly follows the plan instead.
- **Character/deity contract:** Uddhava and Radha match their scene contracts; Krishna is correctly off-scene. Uddhava upper-chest sample x=230–269, y=385–424 had median RGB (178, 110, 62), R−B 116. Radha face sample x=1280–1303, y=245–268 had median RGB (168, 103, 56), R−B 112. Both read as warm brown at native size, not orange or copper. No unapproved forehead mark or excessive ornament is visible.
- **Verdict: PASS.**

## Recommendation and approval state

The S004 v003 skin needs a redraw before it can pass. S008 v002 and S009 v003 pass this independent visual review for their exact hashes. Keep all three artworks unapproved; this review does not modify or imply approval in `art/approved/`.

I inventoried the review for captain calls and found none. The pending captain art approval is the standing workflow state; this review raises no new captain decision. Completion attestation is therefore `--none`.
