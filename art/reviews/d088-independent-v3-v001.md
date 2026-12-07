# D088 independent visual review — v3

## Scope and method

I independently inspected each selected landscape candidate at native resolution and in focused enlarged crops. Each review is bound to the exact candidate SHA-256 and frozen plan/character-contract bytes listed below. Reference photos were mapped by the stanza entries in `art/plans/d088.json` and `content/sources/d088/reference-map.json`; the matching numbered photos in the worktree intake and OneDrive have identical SHA-256 values. Scratch crops were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch/`. No candidate, source, contract, project file, or approval manifest was changed. The report does not approve any artwork.

The mandated command `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d088-review-v3/expected.sha256'` returned `OK` for all three candidates. `identify -format '%f %wx%h %[colorspace] %[channels]\\n' ...` reported 1670×941, 1670×942, and 1670×942 sRGB images, respectively. Full image and detail crops were viewed with `view_image`; focused crops were made with ImageMagick `convert ... -crop ... -resize ... <absolute scratch path>`. Skin patch medians were computed from skin-only pixel patches converted to 8-bit PPM and calculated with Python's standard-library `statistics.median`; patch coordinates are in native candidate pixels. No review records or producer observations were consulted.

## Hash binding

All frozen plan and contract hashes below match the expected values in the task brief. Paths are relative to `/home/gehariharan/firstmate-narayaneeyam-mate/data/d088-production/review-contract-v3/` unless stated otherwise.

| File | Actual SHA-256 |
|---|---|
| `art/plans/d088.json` | `a064b508dc324ff97c3a77d1183f7e64fc05cc6cb57b9a94d45b9d27f6f9141a` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `art/bible/characters/arjuna-d088/character-v001.json` | `3bbe01dfdcc5fceeb434d567724bd515e0c03195bb732988efbae7a0d60117ae` |
| `art/bible/characters/bahulaswa-d088/character-v001.json` | `ca03398d6a8b84812a37568802ffe2b524ecadcf217aecfaab34fd4689ac6459` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d031-mahabali/character.json` | `e334bbe06ab91249be71bfe5ed494b5b7dff837a32b30fe5391a29796854dfc9` |
| `art/bible/characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `art/bible/characters/krishna-dwaraka/character.json` | `000d85d0f0bfacb4efd61619ed70b7b8e0727740ca6230475ef7ccaee9f1f6cd` |
| `art/bible/characters/mahalakshmi/character.json` | `e88a9b8105d433fa2ef7668fc56bb4f39766e0493fcc42318c11ca192c98f999` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/shrutadeva-d088/character-v001.json` | `a8eb5941a2389f9144602cef524f46c2b31b76c64e77f45c64f22db3057e91a8` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |

Source-file hashes:

| File | Actual SHA-256 / result |
|---|---|
| Worktree `content/sources/d088/reference-map.json` | `53420008bf2858f9f5385ca15f27e08065cab396265502ff4f4dd4284216cc6e` |
| Worktree `content/sources/d088/photo-captions.txt` | Missing (`sha256sum` returned `No such file or directory`; no hash exists at this path) |
| Worktree `intake/D088/photo-captions.txt` (the caption file cited by the plan and present in intake) | `aa0b1bc07f724d0c53f36c3f8b75c50e621dd8ac0789e9ca87ba4b902c6d3ab9` |

Mapped references are present at `intake/D088/006.jpg`, `008.jpg`, and `010.jpg`; their SHA-256 values match the plan and reference map. The same numbered photos in `/home/gehariharan/OneDrive/Pictures/Narayaneeyam Studio/intake/D088/` match byte-for-byte.

## Candidate reviews

### Stanza 6 — landscape v006

- **Candidate and binding:** `artifacts/d088/s006/landscape/candidate-v006.png`; SHA-256 `8fe866ac8e9153b54d560752defd3c90681f10e4ff1f3b145ba9a328d2f399d0`; 1670×941. Actual UTC time finished inspecting this image: **2026-12-07T02:20:57Z**.
- **Anatomy:** Arjuna and Krishna each have one face, two attached arms, and two legs. No fused bodies, accidental duplicate people, or other visible anatomy errors. Krishna’s blue feet are proportionate; the visible left foot has five toes. Arjuna’s front/rear foot revision targeted by the task now shows five toe tips in the enlarged lower-left foot region (approximately x=240–375, y=810–910); the earlier four-toe fault is fixed. The other forward foot’s toe divisions are soft at native size but show no wrong digit.
- **Faces:** Krishna, Arjuna, and the four family members have distinct, readable faces. Krishna’s small U-shaped namam is allowed. No malformed or duplicated face is visible.
- **Hands and feet:** Krishna’s raised halting hand has a thumb and four fingers; his lower open hand also shows five digits. Arjuna’s raised open hand shows five digits; the bow hand is naturally closed around the bow. No fused or missing digit is visible. The family’s joined prayer hands are small background details and show no visible defect.
- **Clothing and cast:** Traditional modest garments. Bare male upper torsos are ordinary traditional dress. The adult pair and two children form a coherent family at respectful distance; no exposed skin beyond ordinary dress or sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or suspicious mark is visible in the sky, ground, plants, fire, or corners.
- **Scene and reference fidelity:** The image depicts Krishna stopping Arjuna beside a contained fire, Arjuna’s bow lowered, and the family standing apart, matching the scene brief [plan `d088.json:315–325`](../d088-production/review-contract-v3/art/plans/d088.json) and the open-hand requirement at `:335`. The plan explicitly labels reference 006 a partial match because it omits the guarded birth room, failed search, and fire-stopping moment (`:310–313`); that disclosed deviation is present in the source photo. The candidate follows the canonical plan rather than copying the incomplete photo.
- **Character/deity contract:** Krishna reads as deep indigo-blue with a small allowed forehead namam, two arms, and painted ochre ornaments. Arjuna’s cheek skin-only patch at native x=520–539, y=185–204 measured median RGB (191, 106, 39), median R−B **152**. It visibly reads orange/copper at full view and exceeds the captain’s approximately 145 upper limit for required warm-brown skin; the family skin has the same orange cast. This is a visible contract defect under Arjuna’s warm-brown rule (`arjuna-d088/character-v001.json:12–14`) and the plan’s D049 skin guidance (`d088.json:329–335`).
- **Verdict: needs-fix.** The target rear-foot digit fault is fixed. The orange/copper warm-brown skin is a separate genuine defect visible across the main figure and group.

### Stanza 8 — landscape v008

- **Candidate and binding:** `artifacts/d088/s008/landscape/candidate-v008.png`; SHA-256 `fba20a764d8f2bbde8529a2753293650628f11aff5440ee3fe484ff68a05fd91`; 1670×942. Actual UTC time finished inspecting this image: **2026-12-07T02:28:24Z**.
- **Anatomy:** Krishna has exactly two attached arms. Adishesha is one continuous couch/body with a calm, symmetrical odd-numbered seven-hood fan; no disconnected coil, extra serpent body, aggressive face, or malformed anatomy is visible. Arjuna has one face and natural limbs. No accidental duplicate people or creatures.
- **Faces:** Krishna’s face is unobscured; Arjuna and Lakshmi have distinct, intact faces. Krishna’s U-shaped namam is allowed. No malformed face is visible.
- **Hands and feet:** Arjuna’s visible foot at approximately x=45–160, y=850–915 now has five toes in the enlarged crop; the earlier four-toe fault is fixed. His joined prayer hands are plausible and show no fused digit. Krishna’s visible feet each have five toe marks; the other hand/arm is naturally bent behind his head. No anatomy fault is visible.
- **Clothing and cast:** All figures are modestly dressed in traditional garments. Lakshmi’s head ornament is a low compact floral band, not an oversized tiered crown; the earlier crown fault is fixed. Her devotional placement at Krishna’s chest is reverent and does not read as a second Krishna.
- **Text/signature artifacts:** No writing, logo, signature, watermark, or suspicious ground/water/corner marks are visible.
- **Scene and reference fidelity:** The reclining Krishna, prostrating Arjuna, and continuous serpent couch match the plan (`d088.json:413–425`). The mapped source photo (`reference-map.json:89–97`) shows four arms and fireworks; the plan discloses that mismatch and requires the shared two-arm contract and no fireworks (`d088.json:408–411, 418, 423`). Those source differences are present and correctly omitted from the candidate.
- **Character/deity contract:** Krishna is deep indigo-blue and two-armed; Lakshmi is at his chest; the Adishesha couch and canopy follow the character contract (`adishesha/character.json:15, 18–23`). Arjuna’s skin-only cheek patch at x=204–219, y=448–463 measured median RGB (201, 115.5, 18), median R−B **183**; Lakshmi’s skin-only cheek patch at x=758–769, y=365–376 measured median RGB (221.5, 123.5, 40.5), median R−B **181**. Both visibly read orange rather than warm brown/golden-brown at native and enlarged views, and both are over the captain’s approximate 145 limit. Arjuna’s skin conflicts with `arjuna-d088/character-v001.json:12–14`; Lakshmi’s skin conflicts with her warm golden-brown contract (`mahalakshmi/character.json:11–16`) and the captain’s color rule.
- **Verdict: needs-fix.** The target foot and crown faults are fixed. The orange skin on both Arjuna and Lakshmi remains a genuine visible defect.

### Stanza 10 — landscape v004

- **Candidate and binding:** `artifacts/d088/s010/landscape/candidate-v004.png`; SHA-256 `328a90de71887874fa8debf77d7d310cc4660f3ac218c194a74168b73edaf606`; 1670×942. Actual UTC time finished inspecting this image: **2026-12-07T02:24:20Z**.
- **Anatomy:** Krishna has two attached arms, two visible feet with five toes on each, and no extra limb. His outstretched hand and lowered hand each show five digits. The foreground devotee’s joined hands form two plausible hands without a visible fused or missing digit. The large group contains distinct figures; no malformed or duplicated person is apparent.
- **Faces:** Faces are intact and distinct at the image’s native scale. The foreground prayer figure is clean-shaven: the earlier moustache defect is fixed. However, the face and hair do not match the specified older Bhattathiri identity, as detailed below.
- **Clothing and cast:** Traditional modest garments throughout; bare male upper torsos are ordinary dress. The women, musicians, Yadavas, and priests are distinct, and the ritual scene is not sexualized. The foreground figure wears a cream wrap/dhoti and prayer beads.
- **Text/signature artifacts:** No text, signature, logo, watermark, or suspicious marks are visible on the ground, water, foliage, or corners.
- **Scene and reference fidelity:** Krishna is central among Yadavas, with celebratory activity and a small Brahmin sacrifice scene; the lotus motif is modest underfoot. This follows `d088.json:512–523`. Reference 010 is explicitly a symbolic oversized-lotus-foot reference and not a community-scene template (`:507–510`); the disclosed mismatch is present, and the candidate correctly recomposes the stanza rather than copying the close-up.
- **Character/deity contract:** Krishna reads as deep indigo-blue, with two arms and a small U-shaped namam. A skin-only patch on the foreground devotee’s cheek at x=1125–1140, y=390–405 measured median RGB (182, 97, 43), median R−B **139**; it reads warm brown in the image and is within the captain’s approximate 140–145 allowance. The focus figure has no moustache, so the targeted fault is fixed. But in the face/hair region approximately x=1100–1205, y=360–475, he has dense curls, a smooth youthful face, and no horizontal sacred-ash stripes or central forehead mark. Bhattathiri’s frozen contract requires an older scholar with a lined face, ash markings, and a largely shaved scalp with a small tuft (`bhattathiri/character.json:14, 17–23`), and forbids changing his apparent age, ash markings, or hair tuft (`:25–30`). This is a visible identity/continuity mismatch in the requested foreground Bhattathiri figure.
- **Verdict: needs-fix.** The earlier moustache fault is fixed. The foreground figure still does not meet Bhattathiri’s required older, marked, mostly shaved identity.

## Recommendation and captain-call inventory

Do not treat any of these images as approved. Rework the warm-brown skin in S006 and both Arjuna/Lakshmi skin in S008. Rework the foreground Bhattathiri identity in S010 to restore the contract’s older face, ash markings, and shaved scalp/tuft while keeping the corrected clean-shaven cheeks. The mapped photo deviations are already disclosed by the frozen plan and are not additional candidate defects.

I found no unresolved question requiring a captain decision. The pending captain art approval remains the standing state; this review neither raises a new call nor approves artwork. Captain-call inventory for `d088-review-v3`: **empty**.

## Commands and evidence references

Commands used included:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d088-review-v3/expected.sha256'` — three `OK` results.
- `sha256sum <frozen plan and character contract paths> <reference-map.json> <photo-captions paths>` — all listed frozen hashes match; source captions path is absent; intake caption file was hashed separately.
- `identify -format '%f %wx%h %[colorspace] %[channels]\\n' <three candidate paths>` — native dimensions and sRGB reported above.
- `convert <candidate> -crop <region> +repage -resize <scale> <absolute .review-scratch output>` and `view_image <absolute .review-scratch output>` — focused visual inspection.
- `date -u '+%Y-%m-%dT%H:%M:%SZ'` — separate actual inspection timestamps recorded per image above.

Plan and reference-map evidence locations: frozen plan stanza 6 `d088.json:303–335`, stanza 8 `:400–434`, stanza 10 `:500–532`; reference mappings `content/sources/d088/reference-map.json:67–75, 89–97, 111–119`. Series rules: `series.json:4–6, 20–24, 34–48, 51–64`. Relevant character rules: Arjuna `arjuna-d088/character-v001.json:9–19`; Krishna `krishna-dwaraka/character.json:11–21`; Adishesha `adishesha/character.json:15–23`; Lakshmi `mahalakshmi/character.json:11–18`; Bhattathiri `bhattathiri/character.json:14–30`; Yadava group `yadavas/character-v001.json:1`.
