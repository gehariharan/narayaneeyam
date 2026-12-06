# D082 independent visual review — v2

## Scope and method

I independently reviewed three landscape candidates from their exact checksums: S001 v006, S005 v006, and S006 v005. I opened each full image at native resolution and reviewed focused enlargements for faces, connected limbs, hands, feet, crowded groups, and frame edges. I also opened the stanza-mapped reference photos. Scratch crops were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch/d082-review-v2/`; source images remained read-only. No project file, candidate, master, or approval manifest was changed. This is independent review evidence, not producer observation or artwork approval.

Commands and inspection method:

- `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d082-review-v2/expected.sha256` — all three candidate lines returned `OK`.
- `sha256sum <the 18 frozen contract paths below>` — actual values recorded below; each matched the expected value supplied in the task.
- `sha256sum` on the reference map and the three mapped photos; photo hashes match the reference-map entries.
- `file` on candidates — S001 is 1670 × 941; S005 and S006 are 1672 × 941.
- `magick <candidate> -crop … +repage -resize … <absolute scratch output>` for focused details. Full images and crops were visually opened; skin medians were calculated from skin-only RGB patches by extracting raw RGB pixels with ImageMagick and taking the median of each pixel's R−B value.

## Exact source and contract binding

The frozen plan bytes read were `/home/gehariharan/firstmate-narayaneeyam-mate/data/d082-production/review-contract-v2/art/plans/d082.json` (SHA-256 `6c48d53d6cf55e6273557c4687db1ed531a2a634f075e2033d714414f3ba72ef`). The series bible, its amendment, and all character contract files below are the frozen copies read for this review. Actual SHA-256 values:

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d082.json` | `6c48d53d6cf55e6273557c4687db1ed531a2a634f075e2033d714414f3ba72ef` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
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

Reference/source evidence:

- `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/18/narayaneeyam/content/sources/d082/reference-map.json` SHA-256: `ca55420428aea845868c110294a711e0213dcd79ee684fc348ab30d47ca338c2`.
- Mapped local photos and actual SHA-256: `intake/D082/001.jpg` — `533c7988b3a082a55264636a05a5591dbaad67c5457238725ab8a38d0a802ab7`; `005.jpg` — `7d0f209f90b8a3855ddf03be70d4e185b977c333433b7ace61045c69d07ac4a9`; `006.jpg` — `2281808fb806478f1f3b27e561b9e50c3aa260887caea9591dc2897900aa570a`. These match the map entries (`reference-map.json`, `images` entries for stanzas 1, 5 and 6); the plan maps those same numbered photos at `art/plans/d082.json:101–108`, `314–321`, and `369–376`.
- The requested `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/18/narayaneeyam/content/sources/d082/photo-captions.txt` is absent, and no `photo-captions.txt` exists in the chapter intake directory or the checked OneDrive D082 intake directory. Therefore I could not hash those absent bytes. `content/sources/d082/intake-copy.json:caption_sha256` records the upstream caption-source hash as `0d6b00537fa620375fada97a0f60e21cd789d900611548d7f2010f78f5c862ab`; that is provenance metadata, not a locally verified hash for the absent file. Stanza `commentary_en` and `commentary_source` remain in `content/daskams/d082.json:20–21`, `88–89`, and `105–106`.
- The plan says every numbered photo maps to its own caption/stanza and discloses only the photo 004 and 009 deviations (`art/plans/d082.json:36–48`). None of the three selected stanzas is listed as a map mismatch.

## Candidate reviews

### S001 — landscape v006

- Candidate: `artifacts/d082/s001/landscape/candidate-v006.png`
- Verified SHA-256: `e7dc93a0f90ba3be6ebd8e205bface1f8e0fff63beb0950418f6e8830ae42e15`
- Finished inspecting: **2026-12-06T02:15:17Z**
- Contract/scene references: plan `art/plans/d082.json:94–123`; stanza and commentary `content/daskams/d082.json:16–30`; Rukmi, Balarama and Yādava character contracts (each file’s line 1); mapped photo `intake/D082/001.jpg`.

**Anatomy:** The full scene has distinct, connected figures with no duplicate or fused people. Balarama’s empty hands and Rukmi’s fallen pose are legible. The former four-toed-foot issue is corrected: the two visible Balarama feet each show five toes; Rukmi’s visible foot shows five. His other foot is covered by cloth. No key face or extremity is cut off.

**Faces:** Balarama, Rukmi and the wedding guests have distinct, normally formed faces. No undisclosed forehead mark is visible.

**Hands/feet:** Balarama’s visible open gesture has five digits. Rukmi’s visible open hands each show five digits. Main-foot toe counts are as above; small guest digits are too small to resolve and show no visible error.

**Clothing and cast:** The two central men and a few distinct wedding guests are present in ordinary, modest traditional clothing. Balarama’s bare upper torso is ordinary traditional dress. No sexualized framing or conspicuous ornament outside the scene contract.

**Text/signature artifacts:** None visible in the full frame, corners, ground, or background foliage.

**Scene and reference fidelity:** The pavilion, wedding guests, dice board between Balarama and Rukmi, fallen Rukmi and spilled dice follow the stanza and composition. Photo 001 is the mapped dice-game reference; its more violent action is treated as story context, as the plan directs. The displayed board is tipped on the floor with dice spilled around it; I do not find a missing required scene element.

**Character/deity contract:** Adult Balarama and Rukmi have the required two-arm forms; the Yādava group is distinct. However, the sampled skin patch at candidate pixels `x=450–474, y=320–344` (25 × 25, Balarama) has median R−B **167**. At full-image scale, the human skin reads orange/copper rather than warm brown, so it fails the standing skin rule (the series/plan requires visibly brown skin; the captain rule also fails values above about 145).

**Verdict: needs-fix.** The visible orange/copper skin is a genuine full-image color defect, despite the toe-count touch-up being corrected.

### S005 — landscape v006

- Candidate: `artifacts/d082/s005/landscape/candidate-v006.png`
- Verified SHA-256: `9f04c2d93524ad097304965cd362125ed284f4411f50242eb0e41949a2c8361f`
- Finished inspecting: **2026-12-06T02:17:35Z**
- Contract/scene references: plan `art/plans/d082.json:304–336`; stanza/commentary `content/daskams/d082.json:84–98`; mapped photo `intake/D082/005.jpg`; Bana, Krishna, Sātyaki, Skanda, Pradyumna and Shiva contracts (each file’s line 1).

**Anatomy:** Bāṇa now has **exactly eight distinct, attached arms**, with eight separate hands; the six-arm defect is corrected. Sātyaki, Skanda, Pradyumna and Krishna each show two arms. Shiva has one face and two attached arms. No fused bodies, malformed faces or accidental duplicates are visible. The broad army rows are separate miniature figures, not duplicate focal people. Bāṇa’s lower body is clipped by the bottom frame edge: in the bottom-left/left focal region (candidate `x=0–770, y=900–940`), his garment exits the frame with no legs or feet visible. This is a main duel participant, not a peripheral background figure, and the crop is conspicuous against the plan’s full-body, attached-limbs composition.

**Faces:** The principal faces are distinct and normally formed. Krishna’s face is deep indigo; Shiva’s face is blue-grey. No undisclosed forehead stroke is visible.

**Hands/feet:** Bāṇa’s eight weapon-gripping hands are attached and distinct; no open hand is present among the principal fighters. The former Shiva-foot crop is corrected: both of Shiva’s feet, including the toes, are fully inside the image. Sātyaki, Skanda, Pradyumna and Krishna have visible feet; resolvable toe groups show no malformed or missing digit. Bāṇa’s feet are not visible because of the frame crop described above. Tiny ranks in the background are below useful digit-resolution and are not defects.

**Clothing and cast:** The three separate duels are readable, with Shiva’s host and the opposing army behind them. Clothing is modest traditional battle dress. The pictured ochre ornament is painted, not metallic; no sexualized framing.

**Text/signature artifacts:** None visible in the full image, corners, earth, or foliage.

**Scene and reference fidelity:** The mapped photo 005 depicts a broad battle. The candidate follows the plan’s three separated matchups—Bāṇa/Sātyaki, Skanda/Pradyumna, Krishna/Shiva—and does not copy the crowded reference composition. The previous arm-count and Shiva-foot faults are corrected. The frame truncation of Bāṇa’s lower body remains a visible composition defect.

**Character/deity contract:** Krishna has two arms and deep matte indigo-blue skin; Shiva is a single-faced, two-armed blue-grey figure. Bāṇa’s required eight-arm shorthand is correct. A skin-only 25 × 25 patch on Bāṇa’s arm at candidate pixels `x=255–279, y=330–354` has median R−B **173** and reads orange, not warm brown. The standing skin rule fails.

**Verdict: needs-fix.** Two visible defects remain: orange/copper warm-human skin at the cited patch, and Bāṇa’s lower body clipped at the bottom edge (`x=0–770, y=900–940`). A viewer can notice the missing legs/feet because Bāṇa is a large, focal participant in the left-hand duel.

### S006 — landscape v005

- Candidate: `artifacts/d082/s006/landscape/candidate-v005.png`
- Verified SHA-256: `f43d57b9ee8821ff577a3d50a63c1501fc2713125264daa55abd4326c6b155b6`
- Finished inspecting: **2026-12-06T02:18:06Z**
- Contract/scene references: plan `art/plans/d082.json:363–390`; stanza/commentary `content/daskams/d082.json:101–115`; mapped photo `intake/D082/006.jpg`; Balarama and Kumbhāṇḍa contracts (each file’s line 1).

**Anatomy:** Balarama and Kumbhāṇḍa have connected, humanlike forms; no fused bodies, extra limbs or malformed anatomy are visible. Kumbhāṇḍa’s raised open hand has five digits. Balarama’s two exposed feet each show five toes. Kumbhāṇḍa’s visible foot has five toes; the other foot is hidden by his garment. Distant duel figures are small; their digits are too small to resolve, with no visible error at that scale.

**Faces:** Balarama and Kumbhāṇḍa have distinct, normally formed faces. The smaller duel figures’ faces are simplified but not malformed. No undisclosed forehead mark is visible.

**Hands/feet:** No extra, missing or fused digits are visible on the foreground figures. Kumbhāṇḍa’s raised hand count and the foreground toe counts are above. The miniature Krishna/Shiva and Skanda/Pradyumna duels are not rendered at digit-counting scale; this is an observation, not a defect.

**Clothing and cast:** The foreground strike is non-graphic and the figures wear modest traditional clothing; Balarama’s bare upper torso is ordinary traditional dress. A cracked clay pot sits beside Kumbhāṇḍa. No sexualized framing.

**Text/signature artifacts:** None visible in the full image, corners, ground, or foliage.

**Scene and reference fidelity:** The plan discloses that mapped photo 006 shows only Krishna and Shiva facing one another while stanza 6 additionally names the fleeing Bhūtas, Skanda/Pradyumna and Balarama/Kumbhāṇḍa (`art/plans/d082.json:375–384`). This disclosed photo-versus-stanza deviation is present. The candidate follows the canonical scene plan: Krishna checks Shiva’s weapons, Bhūta silhouettes flee, the Skanda/Pradyumna duel is shown at right, and Balarama strikes Kumbhāṇḍa beside the broken pot in the foreground. All three required action groups are present; the prior two-missing-duels defect is corrected.

**Character/deity contract:** The foreground forms are humanlike and Balarama has ordinary two-arm anatomy. A skin-only 25 × 25 patch on Kumbhāṇḍa’s torso at candidate pixels `x=1100–1124, y=620–644` has median R−B **156** (median RGB `201, 112, 46`) and visibly reads orange/copper. Balarama’s separate skin patch at `x=300–324, y=470–494` measures R−B **143**; it reads warmer brown than Kumbhāṇḍa’s patch. Kumbhāṇḍa’s patch violates the standing rule.

**Verdict: needs-fix.** The required duels and foreground action are now present. Kumbhāṇḍa’s visible orange/copper skin at the cited torso patch is a genuine full-image color defect.

## Recommendation and captain-call inventory

The S001 toe correction, S005 eight-arm count and fully framed Shiva feet, and S006 three-action composition all pass their explicit touch-up checks. The selected set still has visible needs-fix findings above, so none is cleared for approval. Keep all three artworks unapproved; regenerate/review the reported color issues and S005’s focal Bāṇa framing in new versions before considering them further.

I independently inventoried this review’s unresolved captain decisions: **none**. The pending captain art approval remains the standing state; this review neither raises nor grants an approval decision.
