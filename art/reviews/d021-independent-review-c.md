# Independent visual review — Dasakam 21, stanza 10, landscape v006

Reviewed 2026-11-29 19:30:50 UTC. This is an independent, exact-checksum visual review of one candidate. I inspected the complete 1672×941 image at native resolution, then enlarged Brahma's face and arms/hands and the wind figure's full body and face. Crops and enlargements were written only under this worktree's `.review-scratch/`; inputs remained read-only. No approval was given or inferred.

## Exact inputs and binding

The supplied expected-checksum list was checked exactly as instructed:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d021-review-c/expected.sha256
```

Every line returned `OK`, including the candidate, reference map, captions, frozen plan, series bible, and all listed frozen character files. No mismatch occurred.

Candidate: `artifacts/d021/s010/landscape/candidate-v006.png`  
SHA-256: `7765981f40066e5b8108af6c5a00fb11f9bd694e2879cc7fcfd6a33f46f17506`  
Dimensions: 1672×941; aspect is landscape 16:9 within the image's stored dimensions.

Contract files read and their actual SHA-256 values:

| File | SHA-256 |
| --- | --- |
| Frozen final `art/plans/d021.json` | `cfde5f611ae1de18d40f765ef8b7792e7580cb9f7f05494abef1ff19f062ad7c` |
| Frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| Frozen `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |

Additional source hashes recorded as requested:

| File | SHA-256 |
| --- | --- |
| `content/sources/d021/reference-map.json` | `bf2c17c8f9d53cc814b3321a4f47a0c2cffb43364aa6bd1c847cb51293b40420` |
| `intake/D021/photo-captions.txt` | `e01078b0944311062f6ba2d1cd918248a9ca096b3e049eb118f5d126f208077a` |

## Findings for this image only

**Anatomy.** The full scene has six discrete elemental/island bands and no fused or duplicate figures. Brahma's four arms are distinct and visibly attached. The wind figure at the top is fully inside the frame from head through folded legs; neither body nor extremity is cut off. The smaller Sun, Moon, Fire, and Water forms are too small for reliable digit inspection at native size; nothing visibly wrong at their rendered scale. Brahma's feet/toes are covered by the cross-legged robe and are not visible. No anatomy defect is apparent.

**Faces.** Enlarged Brahma crop (candidate coordinates x=650–1009, y=630–899): three distinct faces are visible, with no merged or duplicated facial features. **Yes, the v005 issue of four visible faces in one row is fixed in v006.** The fourth head is hidden behind the central head as required by Brahma's contract; there is no fourth face in the row. The top wind figure's profile is coherent. No malformed or duplicated person is visible.

**Hands and feet.** In the enlarged Brahma arm/hand crop (x=610–1039, y=710–939), the open lower-right hand shows five digits (four fingers and thumb); the open upper-right lotus-supporting hand shows five digits. The other two hands hold beads and a water pot; their digits are partly wrapped around/occluded by those props, but no extra or missing digit is visible. No Brahma foot is exposed, so there are no visible toes to count. The wind figure's two open hands are visible at small scale but their individual digits do not resolve clearly at native size; this is an observation only, with no visible digit error.

**Clothing and cast.** Brahma is seated on a lotus in cream/saffron clothing with restrained ochre ornaments and sacred thread; the attire is modest. The other forms are clothed and distinct. No exposed skin beyond ordinary traditional dress or sexualized framing is present. The ochre ornaments read as painted sacred attributes, not palace regalia.

**Text and signature artifacts.** No readable text, lettering, signature, logo, watermark, or stray mark is visible in the scene, including the corners, water, ground, or foliage. The candidate does not reproduce the reference map's labels.

**Scene and reference fidelity.** The mapped reference is `intake/D021/010.jpg`: reference-map lines 111–115 map stanza 10 to that photo and give its checksum. The same numbered photo exists in OneDrive and both copies hash to `b146b00f3ae5cd287a961c9f9773a81cb6102192e34e4740fab5780d8b37359e`. It is a labelled modern-style world map, a disclosed mismatch to the canonical scene; this deviation is present in the reference, and the candidate correctly follows the plan instead of copying the map. The candidate presents Sun, Moon, Fire, Water, Wind, and Brahma in six separate shallow concentric zones, without labels or modern geography, matching the Sanskrit sequence and plan (`art/plans/d021.json`, lines 458–484; chapter stanza source at `content/daskams/d021.json`, lines 169–177). The wind figure is completely in frame. No required motif is missing.

**Character/deity contract; skin and forehead.** Brahma shows three front-facing faces and four attached arms, consistent with `characters/brahma/character.json`, lines 22–38. The hidden fourth head is not shown from the front. The wind/Vishnu figure reads as blue-indigo; it has no pale vertical forehead streak in the enlarged face crop. Brahma's visible skin is rose-ochre/copper rather than warm brown, consistent in hue family with Brahma's specific `warm muted rose-ochre` character palette. Skin-only 7×7 px samples from the three Brahma cheek areas measured median RGB (224,117,54), R−B 170 at (800,760); (195,103,27), R−B 168 at (735,757); and (190,109,9), R−B 181 at (875,757). These values are reported as measured; these are Brahma's character-specific rose-ochre patches, not warm-brown human skin samples. The three visible Brahma foreheads have small red/ochre devotional marks; the wind figure has no pale streak. Per the standing captain instruction for this review, skin and forehead residuals are auto-accepted and do not change this verdict. No other contract mismatch is visible.

## Verdict and recommendation

**PASS**, bound only to candidate SHA-256 `7765981f40066e5b8108af6c5a00fb11f9bd694e2879cc7fcfd6a33f46f17506` and the frozen contract hashes above. Brahma's prior four-faces-in-a-row issue is fixed, the wind figure is fully in frame, and I found no new visible defect meeting the review threshold. Retain v006 as a visually reviewed candidate; it remains unapproved pending the separate human art-approval step.

## Evidence and commands

- `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d021-review-c/expected.sha256` — all entries `OK`.
- `sha256sum` over the frozen plan, series, and character contracts and the two source files — values recorded above; the candidate was separately re-hashed and matched the expected value.
- `identify candidate-v006.png` — `PNG 1672x941`.
- Inspected the complete candidate and the mapped reference with the image viewer. Created native crops and 2×–4× enlargements with ImageMagick `convert` into `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/.review-scratch/`; no crop path was under `artifacts/` or `intake/`.
- Used a read-only pixel sampling script on the three noted Brahma cheek patches to calculate channel medians and R−B values.
- Relevant source line references: final scene plan stanza 10 at `art/plans/d021.json:458–484`; Brahma head/skin/anatomy contract at `art/bible/characters/brahma/character.json:22–38`; stanza 10 reference map at `content/sources/d021/reference-map.json:111–115`; canonical stanza at `content/daskams/d021.json:169–177`.

Captain-call inventory for this review: **empty**. The standing pending captain art approval is unchanged and was not raised or decided by this review. This review does not approve artwork or update an approval manifest.
