# D078 independent landscape candidate review

## Scope and method

This is an independent visual review of four D078 landscape candidate files, each bound to its verified SHA-256 and to the byte-exact frozen plan and series/character contracts listed below. I reviewed each candidate separately at full resolution and in enlarged crops of faces, hands, feet, torsos, scene groups, and image edges. The crops are scratch files under the disposable review worktree at `.review-scratch/d078-v002/`; no candidate, reference, project file, or approval manifest was changed. No artwork is approved by this review.

All four candidates passed the supplied mechanical checksum list. Each mapped numbered photo also matched the SHA-256 recorded in the reference map. The map assigns candidates to `003.jpg`, `004.jpg`, `007.jpg`, and `009.jpg` respectively. Their reference-photo SHA-256 values, each matching the map entry, are: `003.jpg` `2995b9fa1c5540c86d234df658627e1d7b0a23cb658371ea3a9542920dd05d0f`, `004.jpg` `62a9e9d995c70338995055160dd7ef7c0c351c1855b8efdd0c6a2de2347a5843`, `007.jpg` `3533ccce653388e95d80647340f8a8d0290dc3165def65561ce66d5fc264b36c`, and `009.jpg` `ea9697c55e83af8748a899811a766737500fd9c1c9ab9e563a79292c90fbf062`. The reference map itself hashes to `e66265376b397026f8643ac83e72717401095ce90bb6151b9cea3fff48bf87da`.

The requested `content/sources/d078/photo-captions.txt` path is absent in the candidate worktree. The plan and content point to `intake/D078/photo-captions.txt`, which exists and hashes to `63604a9bf78e2a29551d6b8b30314ff9346d39d6fefc5d94359cb59e229be71f`. I used its stanza captions at #3, #4, #7, and #9. The OneDrive intake directory exists and contains the same numbered reference set; the mapped review photos were read from the worktree intake.

## Frozen contract hashes

Every listed frozen file was hashed and matched its expected SHA-256. The plan, series bible, and the scene-specific character contracts for the four reviewed scenes were read for visual review. The remaining listed character files were checksum-verified; those characters are not cast in these four scenes.

| Frozen contract file | Actual SHA-256 |
|---|---|
| `art/plans/d078.json` | `28c6a137dca9114ce7faaf06e660d407e1bf3f660688dd8ae1d34f8034b649ae` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama/character-v002.json` | `9ff529ae4fd200b03436145c117d20b7ee748feb6b9f76f4332a6830b14ebc3e` |
| `art/bible/characters/d078-brahmin-messenger/character-v001.json` | `984c3ddc03fc083bb3cda1b43de9af44c8b06e28c95bd0857d824a55731efc1f` |
| `art/bible/characters/d078-krishna-dwaraka/character-v001.json` | `db39de1c2d18c57dde3965dde271158764ede272c112499ccdd5a3f10466a5a5` |
| `art/bible/characters/revati/character-v001.json` | `6c2bd88b3a7d6ab32b805612ba3d33d62c7739f1267e2b977c115abe915d0f1a` |
| `art/bible/characters/rukmi/character-v001.json` | `5a7167f0cc0525d493bb90a443566fc695aa9762d3232442ce87f62414e0c65e` |
| `art/bible/characters/rukmini/character-v001.json` | `eb54e518a1bfe9becd38ee6d4ed53c011960f52efd8b8c5d6d1d355c3ecb1315` |
| `art/bible/characters/shishupala/character-v001.json` | `9aca8df53a203e8dc732d9b788323c1ed51812780fbc94b695d9cc89704b8c24` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |

## Candidate findings

### Stanza 3 — landscape candidate-v006

- **Candidate path:** `artifacts/d078/s003/landscape/candidate-v006.png`
- **Candidate SHA-256:** `e776d24607caffdb093f3e9ffa669f19a80e79b026b1671d39e83a720507fa78` (verified `OK`)
- **Dimensions:** 1671 × 941 px
- **Inspection finished:** `2026-12-05T03:35:57Z`
- **Anatomy:** Three distinct, connected adult figures with ordinary two-arm/two-leg silhouettes; no fused or duplicated person. No facial deformation is apparent at full size or in the face crops.
- **Faces:** Rukmini, Rukmi, and Shishupala have distinct, legible faces. Rukmini’s lowered expression reads as distress. No visible malformed face.
- **Hands/feet:** Rukmi’s raised open hand shows five digits; his lower open/cupped hand has five discernible digits. Rukmini’s visible lap hand and Shishupala’s resting hand show no extra or fused digits. The visible bare feet show five toes each where individually discernible; overlap and small toe detail on the seated figure do not reveal an error.
- **Clothing and cast:** Rukmini is modestly dressed. Rukmi and Shishupala have bare upper torsos in ordinary traditional dress, which is not a defect. The image contains the three planned figures and no physical Krishna.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark in the candidate, including the corners and ground.
- **Scene and reference fidelity:** The candidate follows the plan’s restrained court negotiation: Rukmini is separated at left while Rukmi addresses Shishupala, without contact or violence. The mapped reference `intake/D078/003.jpg` is a close portrait of Rukmini alone with a visible “Shri Rukmini” overlay, so the candidate’s additional court figures are not present in the photo; they follow the plan’s canonical scene. This is a reference-image difference, not a departure from the plan.
- **Character contract / skin:** The Rukmini, Rukmi, and Shishupala skin patches visibly read orange/copper rather than warm brown. Skin-only patch median R−B measurements from the original candidate pixels: Rukmini cheek, box `(270,335,25,25)`, **161**; Rukmi torso, `(640,275,35,35)`, **148**; Shishupala cheek, `(1415,200,20,20)`, **153**. All exceed the stated 145 upper limit; the Rukmini and Rukmi coloring is conspicuously orange in the full image.
- **Verdict: needs-fix.** The warm-brown contract violation is visible at full-image scale and is supported by all three measured skin patches.

### Stanza 4 — landscape candidate-v005

- **Candidate path:** `artifacts/d078/s004/landscape/candidate-v005.png`
- **Candidate SHA-256:** `cebc0233ab7a3da28c23b02366511e21ba6e971c11570801ab463b6774c44c5b` (verified `OK`)
- **Dimensions:** 1672 × 941 px
- **Inspection finished:** `2026-12-05T03:36:05Z`
- **Anatomy:** Two distinct, connected adults with plausible proportions and no duplicated people or malformed faces. The four hands meet around the packet but remain separable; no limb fusion is visible.
- **Faces:** Rukmini and the mature messenger are clear and distinct; no facial defect is visible.
- **Hands/feet:** Both figures’ packet-holding hands show plausible grips. Digits partly hidden by the packet are naturally occluded; no extra, fused, or malformed digit is visible. Each visible foot has five toes, with no toe anomaly.
- **Clothing and cast:** Rukmini wears a modest cream and muted-maroon sari. The messenger has a simple cream dhoti and upper cloth and a shaved head with a small tuft. No sexualized framing or inappropriate exposure.
- **Text/signature artifacts:** The palm-leaf packet has a small red seal-like ornament but no readable writing. No caption, signature, logo, or watermark is visible elsewhere, including the corners.
- **Scene and reference fidelity:** The candidate shows the planned discreet exchange in a garden setting, with both figures and the sealed palm-leaf packet plainly visible. Reference `004.jpg` also depicts Rukmini with an older Brahmin messenger handing over a message, so the central action is faithful to the reference and plan.
- **Character contract / skin:** Rukmini’s skin reads warm brown; her skin-only cheek patch `(1155,205,25,25)` measures median R−B **143**, within the stated upper limit. The messenger’s skin reads copper-orange; his skin-only torso patch `(340,350,32,32)` measures median R−B **147**, above the 145 upper limit. The messenger’s color is the defect; Rukmini’s patch passes.
- **Verdict: needs-fix.** The messenger’s warm-brown skin is over the permitted range and reads copper/orange at full size. The rest of the image is visually coherent.

### Stanza 7 — landscape candidate-v006

- **Candidate path:** `artifacts/d078/s007/landscape/candidate-v006.png`
- **Candidate SHA-256:** `2049b61e54083ac24c7e9fb037261e070f5eeaeab24202d48c22cbbecb9a07b0` (verified `OK`)
- **Dimensions:** 1672 × 941 px
- **Inspection finished:** `2026-12-05T03:36:15Z`
- **Anatomy:** The foreground Rukmini is a single connected figure with two arms; no extra, fused, or duplicated limb/person is visible. The small distant procession is miniature-scale: its digits and fine limbs cannot be resolved at the image’s own pixel size, and nothing visible at that scale is wrong. Her lower body is naturally outside the composition; no extremity appears visibly severed.
- **Faces:** Rukmini’s large foreground face is legible and not malformed. The distant figures are too small for fine facial review, with no visible face defect at native size.
- **Hands/feet:** Rukmini’s raised open hand shows five digits; the prayerful hand at her chest shows four fingers with the thumb naturally obscured by the gesture. No feet are visible within the composition. The miniature procession is not large enough for reliable digit counts, which is an observation rather than a defect.
- **Clothing and cast:** Rukmini’s sari is modest and the scene contains the expected distant court procession; no coercive contact or sexualized framing.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark is visible, including the frame edges and background.
- **Scene and reference fidelity:** The foreground shrine alcove, supplicating Rukmini, and small procession beyond the arch match the plan. Reference `007.jpg` shows a similar woman looking toward a distant figure in a palace garden; the candidate translates that setup into the planned shrine-arch composition.
- **Character contract / skin:** Rukmini’s skin visibly reads orange/copper. Her skin-only cheek patch `(590,230,25,25)` measures median R−B **155**, over the 145 upper limit and above the contract’s warm-brown range.
- **Verdict: needs-fix.** The warm-brown skin departure is clear in the foreground and measurable above the limit.

### Stanza 9 — landscape candidate-v006

- **Candidate path:** `artifacts/d078/s009/landscape/candidate-v006.png`
- **Candidate SHA-256:** `30d98258f5d349d6dc6fe37e42fb51a081c14399c11889c02a768c34f66287a0` (verified `OK`)
- **Dimensions:** 1671 × 941 px
- **Inspection finished:** `2026-12-05T03:36:23Z`
- **Anatomy:** Krishna and the messenger are distinct, connected figures with no duplicate or fused person. Krishna has one face, two arms, and two legs as required; the messenger’s anatomy is plausible. No malformed face is visible.
- **Faces:** Both faces are clear at native size and in enlarged crops; no unexplained facial mark is visible.
- **Hands/feet:** Krishna’s open gesture shows five digits and his hanging hand shows five. The messenger’s joined prayer hands have no visible extra or fused digits. Krishna’s two visible feet each show five toes; the messenger’s visible foot shows five toes. Other covered extremities are naturally occluded.
- **Clothing and cast:** Krishna’s ochre/yellow garments and painted ochre ornaments are matte. His low headband with a small peacock feather is traditional iconography, not a tall tiered crown. The messenger’s cream dhoti and upper cloth are modest; his bare upper torso is ordinary traditional dress.
- **Text/signature artifacts:** A line of pseudo-script-like glyphs is visible along the lower yellow border of the messenger’s rug, approximately original-image region **x=950–1620, y=885–912 px**. The marks are not legible words, but they visibly resemble writing and read as an unintended text artifact. No signature, logo, or watermark is visible elsewhere.
- **Scene and reference fidelity:** The candidate follows the plan’s Krishna–messenger conversation and includes a distant Vidarbha court motif. The plan explicitly records that mapped reference `009.jpg` is a Krishna–Rukmini portrait without the messenger or assembled court; that disclosed mismatch is present. The image follows the canonical scene plan rather than reproducing the different reference, and I judged all other areas against the plan and contracts.
- **Character contract / skin:** Krishna’s skin reads blue in the established blue-deity family, with no clearly different color departure from the deep indigo-blue contract. The messenger’s skin reads copper/orange; a skin-only cheek patch `(1210,330,25,25)` measures median R−B **148**, over the 145 upper limit.
- **Verdict: needs-fix.** The messenger’s skin exceeds the warm-brown limit and the rug border contains visible pseudo-writing at full size.

## Review evidence and recommendation

Commands and evidence used:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d078-review-v002/expected.sha256'` — all four candidate lines returned `OK`.
- `sha256sum` over all frozen contracts above — every actual hash matched the expected value in the task brief. The same command hashed `content/sources/d078/reference-map.json` and the existing intake caption file.
- `identify -format '%w %h'` on each candidate and mapped photo — candidate dimensions are recorded per image above; photo hashes matched map entries.
- `magick <input> -crop <region> +repage -resize <scale> <absolute scratch output>` — full-resolution views and focused crops were saved only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/.review-scratch/d078-v002/`. Skin medians were computed from RGB bytes of the explicitly listed skin-only crop boxes; each crop was visually checked.
- `date -u '+%Y-%m-%dT%H:%M:%SZ'` — separate actual inspection-finished UTC times are recorded for all four images.

Relevant source locations: frozen plan stanza 3 begins at line 181, stanza 4 at 230, stanza 7 at 372, and stanza 9 at 467 in `art/plans/d078.json`; the plan’s stanza 9 `reference_visual_mismatch` is at line 512. The corresponding reference-map entries begin at lines 34, 45, 78, and 100. Canonical content stanza entries begin at lines 50, 67, 118, and 152. The caption file’s `#3`, `#4`, `#7`, and `#9` anchors begin at lines 19, 26, 47, and 61 in `intake/D078/photo-captions.txt`.

**Recommendation:** retain these exact versions as unapproved review candidates and create new candidate versions correcting the warm-brown character colors in all four scenes; also remove the rug-border pseudo-writing from stanza 9. Do not overwrite any candidate or update `art/approved/`. This independent review records no unresolved captain choice. The captain art approval remains the existing pending state and is not a decision raised by this review; captain-call inventory for this review is empty.
