# D082 stanza 1 landscape candidate v006 — independent review

## Scope and method

I independently reviewed the single selected candidate `artifacts/d082/s001/landscape/candidate-v006.png` at native resolution (1670 × 941; 16:9), then inspected enlarged scratch crops of Balarama’s face, torso and hands, both feet, Rukmi’s face, raised hand, planted hand and visible foot, the dice board, floor, and top edge. Crops were written only under this worktree at `.review-scratch/d082-s001/`; no input image was edited. The exact candidate checksum was checked before review and again afterward.

The image is stanza 1 / concept `d082-s001`. The final frozen plan maps `intake/D082/001.jpg` to stanza 1 (`art/plans/d082.json:94-108`); the reference map says numbered photos preserve caption numbers and canonical stanza numbers (`content/sources/d082/reference-map.json:5,11-20`). The chapter’s Sanskrit and stanza-1 commentary confirm the dice-game quarrel and Balarama killing Rukmi (`content/daskams/d082.json:16-21`). The photo depicts the dice-game quarrel and was used as story context; the candidate follows the final scene plan’s unarmed Balarama and fallen Rukmi instead of copying the photo’s framing (`art/plans/d082.json:111-119`).

The plan points to `intake/D082/photo-captions.txt#1` (`art/plans/d082.json:108`), but the requested `content/sources/d082/photo-captions.txt` is absent, as are `intake/D082/photo-captions.txt` in this input worktree and the matching OneDrive chapter file. No SHA-256 can be reported for that absent file. The numbered photo and reference-map entry remain available; photo 001’s actual checksum matches the map’s recorded checksum.

## Checksum binding

The candidate was independently verified with the provided checksum list:

```text
$ sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d082-tiebreak-s001/expected.sha256
/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/18/narayaneeyam/artifacts/d082/s001/landscape/candidate-v006.png: OK
```

The following actual hashes were recorded for the frozen review-contract files. They all match their expected hashes in the task brief.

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

Additional source and image hashes:

| File | SHA-256 |
|---|---|
| Candidate v006 | `e7dc93a0f90ba3be6ebd8e205bface1f8e0fff63beb0950418f6e8830ae42e15` |
| `content/sources/d082/reference-map.json` | `ca55420428aea845868c110294a711e0213dcd79ee684fc348ab30d47ca338c2` |
| Reference `intake/D082/001.jpg` | `533c7988b3a082a55264636a05a5591dbaad67c5457238725ab8a38d0a802ab7` |
| `content/sources/d082/photo-captions.txt` | absent; no hash available |

## Image-specific findings

**Inspection finished:** `2026-12-06T03:53:29Z` (UTC, recorded with `date -u` immediately after the final image inspection). This finding is bound only to candidate SHA-256 `e7dc93a0f90ba3be6ebd8e205bface1f8e0fff63beb0950418f6e8830ae42e15`.

- **Anatomy:** Balarama reads as one adult figure with one face, two connected arms and two connected legs. Rukmi reads as one fallen adult with connected limbs. I saw no malformed or duplicated people, detached joints, or extra/missing limbs. Background celebrants remain distinct at the scale visible.
- **Faces:** Balarama’s face is distinct and intact; Rukmi’s face is distinct and intact. No facial distortion or accidental duplicate is visible. Balarama has a white U-shaped forehead stroke; it and the warm-orange skin are the captain-accepted residuals specified for this tie-break, noted here without treating them as new defects.
- **Hands and feet:** I counted five digits on Balarama’s open hand (candidate region approximately x=690–790, y=430–520). The visible curled hand is coherent. On the enlarged feet crops, Balarama’s screen-left foot (approximately x=300–430, y=820–925) has five toes; his screen-right, dice-side foot (approximately x=475–625, y=830–910) also has **five toes**. The producer’s reported four-toe reading is not borne out by the enlarged crop: the dice-side foot has a small outer toe at the far right plus four progressively larger toe ends. Rukmi’s raised open hand and planted open hand each show five digits; his one visible foot shows five toes. I found no visible digit defect on these main figures.
- **Clothing and cast:** Traditional garments cover the figures; Balarama’s bare upper torso is ordinary traditional male dress. No exposed or sexualised framing. The wedding couple and a small group of reacting Yādava guests fit the plan. Some peripheral lower legs naturally continue beyond the frame edge; no key extremity of Balarama or Rukmi is cut off.
- **Text/signature artifacts:** I checked the full image, the patterned floor, and the top edge/corners at enlarged scale. No readable text, caption, signature, logo, or watermark is visible. Dice pips and decorative cloth/floor patterns are scene details, not lettering.
- **Scene and reference fidelity:** The image shows the wedding pavilion, Balarama standing empty-handed, Rukmi fallen beside the dice board, scattered dice, and reacting guests. The board is pitched with its supports exposed and dice scattered, reading as the plan’s overturned game board. This matches the stanza and reference photo’s dice-game quarrel while using the planned recomposition. The caption-file absence noted above prevents direct caption-text comparison, but does not alter the map’s stanza-1/photo-001 mapping.
- **Character/deity contract:** Balarama is an adult with ordinary two-arm/two-leg anatomy and pale cream clothing, consistent with the relevant character sheet (`character-v002.json:1`); Rukmi and the Yādava group likewise remain distinct, clothed adults with ordinary anatomy (`rukmi/character-v001.json:1`; `yadavas/character-v001.json:1`). No deity appears in this scene. Skin-only patch medians measured from this image: Balarama cheek at (500,175), 28×24 px: median RGB (197,101,33), R−B **160**; Balarama upper arm at (335,400), 32×32 px: median RGB (205,102,32), R−B **171**; Rukmi cheek at (1365,510), 28×24 px: median RGB (202,100,32), R−B **168**. Each patch is orange rather than natural warm brown and exceeds the plan’s usual target; these are the expressly captain-accepted residuals and are recorded only, not raised as new defects in this tie-break.

**Verdict: pass.** The exact image passes this independent visual review, including the disputed toe count. The pass is not artwork approval: the candidate and all artwork remain unapproved.

## Evidence and commands

Checksum and dimension checks:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d082-tiebreak-s001/expected.sha256
  candidate-v006.png: OK
sha256sum /home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/18/narayaneeyam/artifacts/d082/s001/landscape/candidate-v006.png /home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/18/narayaneeyam/intake/D082/001.jpg
  e7dc93a0f90ba3be6ebd8e205bface1f8e0fff63beb0950418f6e8830ae42e15  candidate-v006.png
  533c7988b3a082a55264636a05a5591dbaad67c5457238725ab8a38d0a802ab7  001.jpg
file /home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/18/narayaneeyam/artifacts/d082/s001/landscape/candidate-v006.png
  PNG image data, 1670 x 941, 8-bit/color RGB, non-interlaced
sha256sum content/sources/d082/reference-map.json content/sources/d082/photo-captions.txt
  ca55420428aea845868c110294a711e0213dcd79ee684fc348ab30d47ca338c2  reference-map.json
  sha256sum: .../content/sources/d082/photo-captions.txt: No such file or directory
```

Enlargements were made with `magick <candidate> -crop ... +repage -filter Lanczos -resize ... <absolute .review-scratch/d082-s001 output>`; inspected crops include `balarama-face.png`, `balarama-hands.png`, `balarama-feet.png`, `balarama-left-foot.png`, `balarama-dice-side-foot.png`, `rukmi-face-hands.png`, `rukmi-raised-hand.png`, `rukmi-planted-hand-full.png`, `rukmi-foot.png`, `board-dice.png`, `ground-text-check.png`, and `top-text-check.png`. Outputs are under this worktree’s `.review-scratch/`, never under `artifacts/` or `intake/`.

Applied contract lines: final plan stanza 1 at `art/plans/d082.json:94-119`; mapped photo and mapping rule at `content/sources/d082/reference-map.json:5,11-20`; stanza text/commentary at `content/daskams/d082.json:16-21`; series skin amendment at `art/bible/series-amendment-v001.json:1`; relevant Balarama, Rukmi and Yādava sheets each have their rules on line 1.

## Recommendation and captain-call inventory

Retain this exact candidate as visually passed for the requested tie-break; do not change the approval manifest. No unresolved captain decision was discovered or raised by this review. The already-pending captain art approval remains the standing state and is not this review’s call. **Captain-call inventory: empty.**
