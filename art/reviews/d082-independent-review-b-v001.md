# D082 independent landscape candidate review

## Scope and method

I independently inspected landscape candidates for dasakam 82, stanzas 5–7, each at native resolution and in enlarged face/body/hand/foot/detail crops. The crops and scratch checksum list were written only under `.review-scratch/d082-review-b/` in this worktree. Candidate files, references, content, plan, contracts, and approval data were left unchanged. This is a visual review only; it does not approve artwork.

The frozen final plan and supplied frozen contract files were checked against the expected SHA-256 values in the task brief. The three candidate hashes were checked with `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d082-review-b/expected.sha256`; all three returned `OK`. I also generated a reference checksum list from `content/sources/d082/reference-map.json` and checked the mapped photos with `sha256sum -c`; all three returned `OK`.

Commands/evidence: `sha256sum -c …/expected.sha256`; `sha256sum` on the frozen contracts and source files; `identify -format '%f %wx%h'` on candidates and mapped photos; `magick <input> -crop … +repage -resize 200% <absolute .review-scratch output>` for focused inspection; and `date -u '+%Y-%m-%dT%H:%M:%SZ'` immediately after each image’s inspection. Pixel measurements used skin-only rectangular patches extracted from the original PNG with ImageMagick and channel medians computed from the emitted RGB pixels. I inspected the mapped local numbered JPGs only; the plan and reference map establish their stanza mapping.

The reference map SHA-256 is `ca55420428aea845868c110294a711e0213dcd79ee684fc348ab30d47ca338c2` (`content/sources/d082/reference-map.json`). The requested `content/sources/d082/photo-captions.txt` does not exist in this checkout (the source directory contains `intake-copy.json`, `provenance.json`, `reference-map.json`, and `source.json`); no SHA-256 can be reported for that absent file. The mapped stanza references and canonical stanza content remain available in the plan, reference map, and `content/daskams/d082.json`.

## Frozen contract hashes

All actual hashes below matched the expected values supplied for the frozen review contract. Paths are relative to `/home/gehariharan/firstmate-narayaneeyam-mate/data/d082-production/review-contract-b/`.

| Contract file | SHA-256 |
|---|---|
| `art/plans/d082.json` | `6c48d53d6cf55e6273557c4687db1ed531a2a634f075e2033d714414f3ba72ef` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama/character-v002.json` | `9ff529ae4fd200b03436145c117d20b7ee748feb6b9f76f4332a6830b14ebc3e` |
| `art/bible/characters/d078-krishna-dwaraka/character-v001.json` | `db39de1c2d18c57dde3965dde271158764ede272c112499ccdd5a3f10466a5a5` |
| `art/bible/characters/d082-aniruddha/character-v001.json` | `ef2ccf152b749b0ac37be7314c76f779d0ebfe69fc03b930df434a8500750505` |
| `art/bible/characters/d082-bana/character-v001.json` | `f35cf932fde01cc37928278431a0f7070067340e4fc4cf170446ed2b0c0e05a4` |
| `art/bible/characters/d082-chitralekha/character-v001.json` | `cf8aec52cdfafefef29909c2cbb6ba9692c754eb3f8aabf6c62b2530fd5d5606` |
| `art/bible/characters/d082-jvaras/character-v001.json` | `92d788d53f3f4625c04d78f371b426dc9913b8b2c99d779d3027be00b9dae492` |
| `art/bible/characters/d082-kumbhanda/character-v001.json` | `bf2b0672483515a0012aa6c540e295a5cba9a22a7cfb05a2d769c8e5436a9cdc` |
| `art/bible/characters/d082-nrga/character-v001.json` | `f6a78f92e3a4dd258738896f900011752015efcd07cde253040f64b6db80e3f2` |
| `art/bible/characters/d082-pradyumna/character-v001.json` | `812b1d162263c5230fa936f4589aea60fb3872d729aa5f66a4ab15fc0c97e2bb` |
| `art/bible/characters/d082-satyaki/character-v001.json` | `c7b3ec169afa74b635ff325232886644bd29b8042eaf60f8c04ff92002a61c2f` |
| `art/bible/characters/d082-skanda/character-v001.json` | `91e13d4e885197a00bcd855a10df6a42e38a6bad7d890a620e065ea371a5dfb8` |
| `art/bible/characters/d082-usha/character-v001.json` | `5ac2c0dd8dba6d1b1d6c07d74c08761186e97fc7a6000c43911f43a83ba134fe` |
| `art/bible/characters/rukmi/character-v001.json` | `5a7167f0cc0525d493bb90a443566fc695aa9762d3232442ce87f62414e0c65e` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

The plan’s selected stanza scene contracts are at frozen `art/plans/d082.json` lines 304–359 (stanza 5), 363–408 (stanza 6), and 413–459 (stanza 7). The relevant mapping records are in `content/sources/d082/reference-map.json` lines 64–100, and stanza texts/commentary are in `content/daskams/d082.json` lines 84–134. The D082 series amendment requires human skin to read warm brown and treats R-B values above about 140 as needing redraw; the scene plan further targets R-B 110–130.

## Candidate reviews

### Stanza 5 — `candidate-v005.png`

- **Exact image:** `artifacts/d082/s005/landscape/candidate-v005.png`; 1672 × 941 px.
- **SHA-256:** `3150c07ef9351607a9df8563edc5c08407c8dd3a125bbfbcc994fa882cb9dd7e` (verified `OK`).
- **Reference:** `intake/D082/005.jpg`, SHA-256 `7d0f209f90b8a3855ddf03be70d4e185b977c333433b7ace61045c69d07ac4a9` (verified `OK`). The plan maps it to stanza 5 and describes it as broad battle context; canonical Sanskrit controls the duels (plan lines 304–330; reference-map lines 64–76; chapter text line 84).
- **Inspection finished:** `2026-12-06T01:26:53Z`.
- **Anatomy:** Faces and torso/limb attachments are distinct across the three pairs. **Needs-fix:** Bāṇa at roughly x=0–710, y=230–700 shows six attached arm/hand endpoints, not the eight explicitly required by the scene and Bāṇa contract. At full-image size this is a visible shortfall in the defining shorthand for his thousand-arm boon. Shiva’s right-side lower leg/foot is also cut by the right frame edge around x=1640–1671, y=780–940; Shiva is a required duel participant, so this is a cropped key extremity rather than a peripheral background limb.
- **Faces:** No malformed or duplicated faces observed. Krishna has one face and a deep indigo-blue complexion; Shiva is blue-grey. Bāṇa, Sātyaki, Skanda, and Pradyumna each read as separate figures.
- **Hands/feet:** No open hands on the main duelists. I counted five toes on Bāṇa’s visible foreground foot; five on each of Sātyaki’s two visible feet; and five on Krishna’s clearly separated foreground foot. Other small/overlapped toe details are not resolved at native size and show no visible digit error. Shiva’s edge-cut foot is the crop defect noted above. Bāṇa’s weapon grips are closed around props; their fingers are too occluded to count individually.
- **Clothing and cast:** Modest traditional battle garments; bare male upper torsos are ordinary dress. The six duelists and distant army are present, with no exposed or sexualized framing. Battle duels are non-graphic.
- **Text/signature artifacts:** None visible in the sky, ground, vegetation, or corners.
- **Scene/reference fidelity:** The composition shows the planned three distinct duels and the blocking army. The photo is crowded and differently arranged; the plan explicitly says it is story context and asks for readable duels. The candidate follows that direction. No required duel is missing.
- **Character/deity contract and color:** Main skin patch on Bāṇa’s exposed torso (original-image patch x=260–304, y=455–489) has median RGB `(232, 152, 80)`, R-B **152**. The patch and other exposed human skin visibly read orange/copper, exceeding the amended ~140 ceiling; this independently requires redraw. Krishna’s indigo and Shiva’s blue-grey are visually distinct and appropriate. Bāṇa’s six arms also fail the exact eight-arm contract; Shiva’s frame-cut foot fails the safe-margin requirement.
- **Verdict: needs-fix.**

### Stanza 6 — `candidate-v004.png`

- **Exact image:** `artifacts/d082/s006/landscape/candidate-v004.png`; 1672 × 941 px.
- **SHA-256:** `cf0efc1da847592d195cf0a2177c805870581838ad0d4420b2bb8fee0b8069a5` (verified `OK`).
- **Reference:** `intake/D082/006.jpg`, SHA-256 `2281808fb806478f1f3b27e561b9e50c3aa260887caea9591dc2897900aa570a` (verified `OK`). The photo shows Krishna and Shiva facing one another, while the plan specifically directs the canonical Balarama–Kumbhāṇḍa action as the focal scene (plan lines 363–384; reference-map lines 77–89; chapter text line 101). This disclosed reference/scene difference is present; I judged all other areas against the plan and contracts.
- **Inspection finished:** `2026-12-06T01:27:23Z`.
- **Anatomy:** Balarama and Kumbhāṇḍa each have one face and two attached arms. Kumbhāṇḍa’s body remains humanlike and intact beside the broken pot; joints and proportions read cleanly. Three fleeing Bhūta silhouettes are distant and intentionally too small for digit inspection; nothing visibly wrong at that scale.
- **Faces:** Both foreground faces are distinct and legible, with no malformed or duplicated face observed.
- **Hands/feet:** Balarama’s raised open hand has five visible digits; Kumbhāṇḍa’s ground-supporting open hand has five. Balarama’s two visible feet each show five toes. Kumbhāṇḍa’s feet are occluded by his pose and garment, not malformed or cut off.
- **Clothing and cast:** Traditional cream and muted maroon/ochre clothing; Kumbhāṇḍa’s bare upper torso is ordinary traditional male dress. No exposed or sexualized framing. The small fleeing silhouettes fit the plan.
- **Text/signature artifacts:** None visible in the sky, foliage, ground, water, or corners.
- **Scene/reference fidelity:** The clear foreground strike and cracked-clay-pot metaphor match the composition brief. However, the must-show list also requires Krishna checking Shiva’s weapons and Pradyumna overcoming Skanda. Neither duel appears anywhere in the image (the visible cast is Balarama, Kumbhāṇḍa, and three distant fleeing silhouettes; the background field at x=0–1671, y=0–610 contains no Krishna/Shiva or Pradyumna/Skanda pair). This is a missing-required-scene-elements defect. The plan’s disclosed reference difference is present: the candidate follows the canonical Balarama–Kumbhāṇḍa focal action instead of copying photo 006’s Krishna–Shiva subject. The broken-pot simile is visual metaphor; Kumbhāṇḍa is not turned into a vessel.
- **Character/deity contract and color:** Warm-brown skin reads brown, not orange. Skin-only patch medians: Balarama torso at x=850–904, y=380–419: RGB `(174, 94, 43)`, R-B **131**; Kumbhāṇḍa abdomen at x=1240–1284, y=535–569: RGB `(172, 92, 42)`, R-B **130**. Both are within the bound amendment and visually warm brown. Balarama’s clothing and mature proportions fit his sheet; Kumbhāṇḍa’s broad abdomen is the only pot-like body feature. No contract defect found.
- **Verdict: needs-fix.**

### Stanza 7 — `candidate-v001.png`

- **Exact image:** `artifacts/d082/s007/landscape/candidate-v001.png`; 1672 × 941 px.
- **SHA-256:** `fc1eb6bf696db02cd26767c7e258333b177058e2bce6ceaa10dbf0da5fef9cd7` (verified `OK`).
- **Reference:** `intake/D082/007.jpg`, SHA-256 `c2705a2e575eea36f970c9c38bee004f0fb3ce210a102f50c317f4a7241fe25e` (verified `OK`). The plan describes the photo as a battle-and-fever composite and limits it to narrative context (plan lines 413–434; reference-map lines 90–102; chapter text line 118).
- **Inspection finished:** `2026-12-06T01:28:16Z`.
- **Anatomy:** Three figures are cleanly separated: Krishna, the standing indigo Vaiṣṇava fever, and the kneeling ash-grey/maroon Śaiva fever. Krishna has two attached arms; each fever figure reads as two-armed, with no fusions or duplicates. The two standing figures’ visible feet each show five toes; the kneeling figure’s two visible feet each show five. Krishna’s extended open hand and lowered visible hand each show five digits. The joined hands on the kneeling figure are not open; finger separations within the small standing fever figure are too small to resolve and show no visible defect.
- **Faces:** Faces are distinct and not malformed. **Needs-fix:** undisclosed forehead markings are plainly visible in enlarged face crops: a white/red vertical U-like mark on Krishna at about x=742–762, y=137–167; a white U-like forehead mark on the standing indigo fever at about x=222–242, y=190–218; and three white horizontal strokes on the kneeling Śaiva fever at about x=1122–1154, y=346–366. The stanza 7 scene plan, Dwaraka Krishna sheet, and fever sheet disclose no such marks for these figures. These marks are identifiable even in the full image and violate the task’s forehead-mark rule.
- **Hands/feet:** Counts as described above; no extra, missing, fused, or malformed visible digits found. Arrow fragments do not fuse with limbs.
- **Clothing and cast:** Modest cream/ochre and maroon garments with restrained painted ochre ornaments. Bare upper torsos are ordinary traditional dress. No sexualized framing. The broken bows recall the preceding battle as planned.
- **Text/signature artifacts:** None visible in foliage, ground, water, or corners.
- **Scene/reference fidelity:** The scene shows the planned two fever personifications before Krishna, including the kneeling prayer and broken bows. It uses the reference’s fever contrast only as context; no visible lettering or reference watermark is reproduced.
- **Character/deity contract and color:** Krishna’s skin is matte deep indigo-blue; the fever figures use the contracted indigo/cream and ash-grey/maroon palettes. No warm-brown human skin is required by this scene, so no R-B warm-brown sample applies. Face marks are the contract defect; clothing and figure color otherwise fit.
- **Verdict: needs-fix.**

## Recommendation and approval state

Keep the exact-version outcomes bound to the candidate hashes above. Rework stanza 5 to restore eight clearly attached Bāṇa arms, warm-brown (not orange/copper) human skin, and a complete Shiva figure inside the frame. For stanza 6, include the omitted Krishna–Shiva and Pradyumna–Skanda duels while retaining Balarama–Kumbhāṇḍa as the clear focal action. Remove the three undisclosed forehead markings from stanza 7. All three artworks remain unapproved; this report confers no approval and changes no approval manifest.

Captain-call inventory: empty. The pending captain art approval is the standing state; this review raises no new captain decision.
