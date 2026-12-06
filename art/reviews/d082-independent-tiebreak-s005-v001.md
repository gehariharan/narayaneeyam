# Independent review — D082 stanza 5 landscape candidate v006

## Scope and binding

I independently inspected the selected candidate at native resolution and in enlarged detail crops. This is a read-only review; it does not approve artwork. Verdict applies only to candidate SHA-256 `9f04c2d93524ad097304965cd362125ed284f4411f50242eb0e41949a2c8361f` and the exact frozen plan bytes SHA-256 `6c48d53d6cf55e6273557c4687db1ed531a2a634f075e2033d714414f3ba72ef`.

The review scope is stanza 5 of dasakam 82, concept `d082-s005`, landscape v006 (1672×941). Its plan entry maps reference `intake/D082/005.jpg`; the source map labels it stanza 5, primary, caption #5, and confirms the caption's three paired battles against the canonical stanza (plan `d082.json:304-339`; source map `reference-map.json:63-74`; chapter content `d082.json:84-89`). The disclosed photo is the crowded battle scene; the plan explicitly uses it for cast and scale context and calls for three readable duels. This disclosed reference treatment is present. There is no disclosed stanza/reference mismatch or no-reference exception.

The expected checksum list was checked exactly as supplied:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d082-tiebreak-s005/expected.sha256
artifacts/d082/s005/landscape/candidate-v006.png: OK
```

The expected checksums of the frozen contract files all matched. The source map actual SHA-256 is `ca55420428aea845868c110294a711e0213dcd79ee684fc348ab30d47ca338c2`. The requested `content/sources/d082/photo-captions.txt` does not exist in the candidate worktree; `sha256sum` returned “No such file or directory.” The map itself provides the stanza 5 photo/caption mapping and verse check noted above. The OneDrive `intake/D082` reference directory was absent; the local numbered JPEG set was present, and local `005.jpg` matched the source-map hash.

## Contract hashes

Frozen contract hashes recorded from the supplied review-contract directory:

| Contract | SHA-256 |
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

The scene contract at plan lines 325-336 requires the three specific duels, Bāṇa's eight attached arms, one face and two arms for Shiva, and ordinary two-arm anatomy for the remaining cast. Bāṇa's character contract at `character-v001.json:13-21` independently specifies eight distinct attached arms in this battle and countable limbs. The adult Krishna contract requires one face and two arms; the Shiva contract prohibits extra arms or heads. The series and amendment establish matte mural rendering and the captain's accepted residual for this review's warm-brown/orange skin note.

## Candidate v006 findings

Inspection finished: **2026-12-06T02:36:23Z** (UTC, from `date -u` immediately after the image inspection).

- **Anatomy:** Bana has eight countable, attached arms. In the enlarged arm crop I traced eight separate shoulder-to-hand limbs; none is detached or fused. Both legs and both feet are fully inside the frame. In the enlarged lower-body crop, the left foot ends around x≈10 and y≈812 and the other around x≈625 and y≈814 in the 1672×941 source; both have visible margin from the bottom edge. Each foot shows five toe marks. Bana's lower legs and feet are therefore **not clipped**. The other five foreground duelists have ordinary two-arm, two-leg bodies; no malformed or duplicate foreground figures are visible. The small background ranks are too small for digit-level resolution and show no visible defect at their pixel size.
- **Faces:** Foreground faces are individually distinct and readable; Bana has one face, Shiva one face. No malformed face or accidental duplicate person is visible. Shiva's crescent, topknot, serpent and trident are ordinary iconography.
- **Hands/feet:** Bana's eight hands are distinct and attached; they grip separate weapons/shield, with no visible extra or missing hand. The principal figures' hands are gripping bows, arrows, spear, discus, trident, mace or drum rather than presented as open palms; no malformed visible grip is evident at the enlarged scale. Bana's two feet each show five toes; the other foreground feet that resolve at this size show ordinary toe groupings without a visible digit defect.
- **Clothing and cast:** Traditional dhoti, draped cloth, battle garments, and restrained painted ochre ornaments are present. Shiva's bare upper torso is ordinary traditional male dress. No sexualized framing or exposed skin beyond ordinary dress is visible. The foreground cast matches the six planned roles; background ranks read as the Bhūta/Yādava host. No clear palace-like regalia or tall tiered crown is visible.
- **Text/signature artifacts:** No readable text, signature, logo or watermark is visible. I checked the sky, ground, corners and other broad textured areas at full view and in crops; no lettering-like artifact is apparent.
- **Scene and reference fidelity:** All three planned pairings are plainly legible: Bāṇa–Sātyaki at left, Skanda–Pradyumna at center, Krishna–Shiva at right. The opposing host fills the back plane, echoing the mapped broad-battle reference while remaining a newly arranged mural scene. No required scene element is missing.
- **Character/deity contract:** Bāṇa shows exactly eight attached arms and one face. The other foreground humans have two arms. Krishna is blue and has two attached arms, one face, peacock-feather ornament, and restrained ochre ornaments; Shiva is gray, with one face and two arms. These deity colors and forms are distinct and consistent with the scene contracts. The warm-skin figures read orange/copper in the image. For documentation, I sampled four 21×21 skin-only patches on the source image using ImageMagick channel medians: at `(250,455)` R=226/B=41, R−B=185; `(526,425)` R=104/B=45, R−B=59; `(749,386)` R=200/B=13, R−B=187; `(1033,386)` R=233/B=43, R−B=190. The orange/copper appearance and these measurements are recorded as the captain-accepted residual specified for this tie-break; they do not change this verdict.

**Verdict: pass.** The specific disputed Bana clipping is not present: both legs and feet are visibly complete inside the frame, and all eight required arms are attached and countable. No other genuine viewer-noticeable defect was found. This is an independent review only; the artwork remains unapproved.

## Evidence and method

Commands used included `sha256sum -c` on the exact supplied checksum-list file; `sha256sum` for the frozen contract set, candidate, local reference and reference map; `identify` for native image dimensions; `jq`/`cat` for the frozen plan, chapter stanza, source map and character contracts; `view_image` for native candidate and source reference; and ImageMagick `convert -crop ... -resize 200%` to create read-only inspection crops in `.review-scratch/` under this worktree. Crop files were `bana-arms.png`, `bana-lower.png`, `center-duel.png`, and `krishna-shiva.png`. Image inputs were not modified. Source-map lines 66-74 establish the local reference identity and its caption/verse alignment; chapter stanza lines 84-89 provide the Sanskrit and commentary naming these encounters.

The source map's actual SHA-256 is `ca55420428aea845868c110294a711e0213dcd79ee684fc348ab30d47ca338c2`. The requested `content/sources/d082/photo-captions.txt` hash could not be recorded because that file is absent. Local reference `intake/D082/005.jpg` SHA-256 is `7d0f209f90b8a3855ddf03be70d4e185b977c333433b7ace61045c69d07ac4a9`; candidate SHA-256 is `9f04c2d93524ad097304965cd362125ed284f4411f50242eb0e41949a2c8361f`.

## Recommendation and captain-call inventory

Keep candidate v006 eligible for human review; the alleged bottom-edge crop is not borne out by the pixels. Do not mark it approved based on this report. No unresolved captain decision was raised by this review; the pending captain art approval remains the standing state. Captain-call inventory for this review: **empty**.
