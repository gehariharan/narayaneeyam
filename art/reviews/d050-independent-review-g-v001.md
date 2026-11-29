# Independent visual review — D050 stanza 1 landscape candidate v023

## Scope and method

I independently reviewed the single selected candidate at native resolution and in enlarged scratch crops. I inspected the complete image and enlarged the Krishna upper body, both supporting groups, visible hands, and feet. Crops and measurement scratch files were written only under this worker’s `.review-scratch/d050-review-g/`; the candidate, intake references, contracts, source files, and approval manifest were not modified. This report is an independent review, not a producer observation and not artwork approval.

I built `.review-scratch/d050-review-g/expected.sha256` from the expected-digest/path mapping in the launch brief and ran `sha256sum -c` against it. All 13 entries returned `OK`: the selected candidate and all 12 frozen plan/series/character contract files. The candidate’s native size is 1672 × 941 pixels (`identify`). The native D050 intake photo 001.jpg and its OneDrive copy have identical SHA-256 `ade0ccaa298071838a32286c205d7008868d43bf22fc413bedebfef1efb6a7da`.

The plan maps stanza 1 to `intake/D050/001.jpg`, anchored at `photo-captions.txt#1` (`art/plans/d050.json:46-54`; `content/sources/d050/reference-map.json:5-16`; `intake/D050/photo-captions.txt:1-6`). The caption describes Krishna, Balarama, cowherd boys, cows and calves departing in Brindavana. The plan requires one Krishna and one Balarama, a small group of boys and calves, flute and herding staff, and a flowering grove; it says not to copy the photo’s crowded composition or add its building, peacock, many cattle, horn, or other absent props (`art/plans/d050.json:53-69`).

## Contract and source hashes actually read

All frozen contracts below match their expected launch-brief SHA-256 values and passed `sha256sum -c`:

| Frozen file | SHA-256 |
|---|---|
| `art/plans/d050.json` | `c22feded10dcdd2a0d432e38a478b6a1fb1b721c9e604ae3052f63977b6f20f1` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| `art/bible/characters/d050-bakasura/character.json` | `71d51fcaea9a8a81733ce533e21a42e52daac5f8eb5dab1007def5950178bd42` |
| `art/bible/characters/d050-vatsasura/character.json` | `e71775bf42e95156f8338b2f1e31b76a690d1e0be944f35922202a75b3ff61d7` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/nandagopan/character.json` | `56c05bed530c956487d19773766dee57e2e1365511e99f084143491cb1241c36` |
| `art/bible/characters/yashoda/character.json` | `4184ee9aaad05fe1ecb5e2cf392ed82c88cba7ae20bb51b6527ddb6ea8601d1d` |

Additional read-only source hashes:

- `content/sources/d050/reference-map.json`: `77fed3e8c4d53249d2cd416a52d0dac97e574d420d0b37f09be72f69d93ffd6d`
- `intake/D050/photo-captions.txt`: `5660eb4e4c87350f5f040e98e8e3beaacce1e1f343556f155e2053d7241cc5d5`
- mapped reference photo `intake/D050/001.jpg` (also identical OneDrive copy): `ade0ccaa298071838a32286c205d7008868d43bf22fc413bedebfef1efb6a7da`

## Candidate review

- **Stanza/version:** D050 stanza 1, landscape, v023
- **Candidate:** `artifacts/d050/s001/landscape/candidate-v023.png`
- **Verified SHA-256:** `a64d673346784b653b2c88992c0626f504f72942ce876cce125238e3eac15791` (`sha256sum -c`: `OK`)
- **Review time:** 2026-11-28T08:35:40Z

### Findings

- **Anatomy:** Krishna and Balarama each have one connected head, two arms and two legs. The three boys are separate figures with connected limbs. Three calves have coherent heads and bodies; no extra or fused limbs or duplicate animal is visible. The visible feet are attached and not cut off at the frame.
- **Faces:** Krishna, Balarama and the three boys have readable, intact faces. I see one Krishna, one Balarama and three distinct companion figures; no malformed or duplicated face is apparent in the full scene or face crops.
- **Hands and feet:** In enlarged views, the boy’s open gesturing hand at approximately x=1010–1100, y=340–385 shows four fingers and one thumb. Balarama’s hand resting on the calf at approximately x=260–330, y=475–520 also shows four fingers and one thumb. Krishna’s flute and staff grips are closed and show no apparent extra digit. The enlarged full-width foot view shows five toes on each legible exposed human foot, including Krishna’s two blue feet and Balarama’s two feet; the other boys’ visible feet also show no apparent extra or missing toes. No visible hand or foot is malformed.
- **Clothing and cast:** The scene has the required pair, three boys and three calves. Dhoti and draped cloth cover the figures in ordinary traditional dress; the boys’ and Balarama’s bare upper torsos are ordinary male dress. There is no sexualised framing. No horn, water, building, or separate peacock is added. Krishna’s peacock feather is the required character marker.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark is visible. I inspected the corners, ground and foliage in the full image and crops.
- **Scene and reference fidelity:** The candidate depicts the departure/tending scene with a small group, distinct calves, flowering grove, flute and herding staff. It follows the mapped photo’s story cue while avoiding its crowded herd, building, peacock and exact arrangement. No plan-disclosed mismatch or no-reference deviation applies to this stanza.
- **Character/deity contract:** Krishna is youthful, deep blue, curly-haired, in a yellow dhoti and muted red-orange shawl, with one low gold band, one upright peacock feather and a plain forehead. No tilak or tall crown is visible. His measured blue torso sample at x=730–745, y=365–380 has median RGB (65,113,182), B−R=117, above the plan’s minimum of 40. The two warm-brown skin samples on the boys and one on Balarama visibly read orange. Median skin-only samples are: left boy cheek x=175–187, y=286–298, RGB (193,110,52), R−B=141; Balarama chest x=460–473, y=294–307, RGB (203,121,61), R−B=142; middle-right boy cheek x=1167–1179, y=299–311, RGB (201,116,55), R−B=146; far-right boy cheek x=1467–1479, y=320–332, RGB (208,116,56), R−B=152. A far-right boy forearm sample x=1360–1373, y=474–487 has median RGB (212,120,58), R−B=154. These skin readings exceed the plan’s R−B below 120 limit and are visibly orange rather than natural warm brown. The strong smooth shading and saturated palette are also more digitally smooth than the series’ flat matte mural description, though the color defect above independently determines the verdict.

### Verdict: needs-fix

The full image makes the orange skin color immediately apparent across the children and Balarama (notably the faces and exposed torso/arm regions listed above). The plan and character contracts require muted natural warm-brown skin, and the skin patches measure R−B 141–154 against a limit below 120. This is a viewer-noticeable contract defect. Rework the human skin toward natural warm brown, then obtain a fresh exact-checksum review. This verdict binds only to candidate SHA-256 `a64d673346784b653b2c88992c0626f504f72942ce876cce125238e3eac15791`; the artwork remains unapproved.

## Review inventory and recommendation

The only review selection is the one candidate above. It needs revision for the specified skin-color defect. This independent review raises no unresolved captain decision; the pending captain art approval remains the standing state and is not a decision raised by this review. I attest an empty captain-call inventory for this review. I did not update `art/approved/` or confer artwork approval.

## Evidence commands

- Programmatically generated `.review-scratch/d050-review-g/expected.sha256` from this task’s expected digest/path mapping; `sha256sum -c .review-scratch/d050-review-g/expected.sha256` returned `OK` for the candidate and every frozen contract.
- `identify -format '%f %wx%h %[colorspace]\n' <candidate> <001.jpg>` returned `candidate-v023.png 1672x941 sRGB` and `001.jpg 343x378 sRGB`.
- `sha256sum <reference-map.json> <photo-captions.txt>` returned the additional source hashes listed above.
- `sha256sum <intake/D050/001.jpg> <OneDrive intake/D050/001.jpg>` returned the same hash for both copies.
- `sha256sum <all frozen contract paths> <candidate>` returned the actual hashes listed above.
- Created and inspected independent enlarged crops in `.review-scratch/d050-review-g/`: `krishna-upper.png`, `left-group.png`, `right-group.png`, `krishna-feet.png`, `all-feet.png`, `balarama-upper.png`, `balarama-hand.png`, `wave-hand.png`, `left-boy-face-hand.png`, `open-hand-face.png`, and `feet-ground.png`; these are scratch derivatives, not review evidence copied from another record.
- Measured skin-only patch channel medians from the candidate with ImageMagick crop output and a small Python standard-library calculation; pixel boxes and values are recorded above.
