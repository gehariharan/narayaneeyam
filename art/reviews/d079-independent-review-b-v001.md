# Independent review — Dasakam 79 selected landscape candidates

## Scope and outcome

I independently reviewed the full native images and focused crops for s004 v005, s005 v004, and s006 v004, using the frozen final plan and listed character/series contracts. Candidate and reference files were read-only. All image crops were written under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/.review-scratch/d079-review-b/`.

All three candidates need fixes. Each Rukmini skin patch visibly reads orange/copper and exceeds the stated limit. Stanza 5 also has an uncontracted mark on Krishna's forehead and four-toed Krishna feet; stanza 6 has a four-toed Krishna foot and a four-toed Rukmini foot. Scene compositions otherwise follow the final plan. The mapped reference deviations are present in the reference photographs as the plan describes. No candidate is approved by this report; all remain unapproved.

## Checksum verification and files read

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d079-review-b/expected.sha256'` exactly as supplied. It returned `OK` for all three candidate paths:

- `artifacts/d079/s004/landscape/candidate-v005.png` — `1eac5492fd68bcd7c82843f009c537011489380d140adc4513867ac47991616e`
- `artifacts/d079/s005/landscape/candidate-v004.png` — `b9185964d60dffe9c8b05af43a0cddcebda5451dd3bf97e8a6d0c6fba7f4f9f7`
- `artifacts/d079/s006/landscape/candidate-v004.png` — `9c27034bad6e2332da2857046b53a31fb751a98a81071dce2a0e94b754b487f3`

The frozen contract hashes below are the actual SHA-256 values of the files read; each matched its expected value from the task brief.

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d079.json` | `560d16da02500d0aad26585195cc41702f5b31f7d02f87434871c8d2819d1b9d` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama-dwaraka-adult/character-v001.json` | `bb1fab29c4bb31b38bd906b9775eed5522cf734f30c47d20e2782625ff99c25a` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d079-chariot-horses/character-v001.json` | `da68c2713d9a450aeb47ebe9e2b318d5e65399acc1f80df3f032bcb28516b982` |
| `art/bible/characters/d079-royal-groups/character-v001.json` | `48604d2123ec4d842a3ad6f3bb912395077ad5dc3d6db93d64a32c8d4db7325e` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/rukmi-d079/character-v001.json` | `87f657939867de440baee11facb02412fb90a42eae50133f1bc24e37884ddf33` |
| `art/bible/characters/rukmini-d079/character-v001.json` | `f86fa85e0c0ebfc27e815ae1c224fe809093caef7709189dba065d06bf355315` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/characters/uma-d029/character.json` | `10a67fe2054d31325697e899df1f9905700e4145fed6acf4a9c8bb7ed10e8d03` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

The read-only source files in the specified `/12/narayaneeyam` tree had these results:

- `content/sources/d079/reference-map.json` — SHA-256 `f21a9415351aa9cfcd4f06f896820e5d518fbde23f6e66ac32e5768a0b433fd1`.
- `content/sources/d079/photo-captions.txt` — missing at the specified path; no hash could be computed. A file listing of `content/sources/d079/` contained `intake-provenance-v001.json`, `provenance.json`, `reference-map.json`, and `source.json`, but no `photo-captions.txt`. The plan's caption anchors and caption-text hashes were not treated as a substitute file hash.

The candidates are 1671/1672 × 941 PNGs (`file` output). I opened each at native resolution, then used explicit `magick ... -crop ... +repage -resize ... <absolute scratch output>` commands for detail views; examples include `s004-detail-1.png`, `s004-hands.png`, `s004-feet.png`, `s005-detail-2.png`, `s005-krishna-face.png`, `s005-feet-krishna-wide.png`, `s006-detail-1.png`, `s006-detail-3.png`, `s006-feet-krishna.png`, and `s006-rukmini-foot1-tight.png` under the scratch directory above. Skin values below are medians from skin-only patches sampled from the originals with ImageMagick channel medians, not estimates from resized crops.

## Candidate reviews

### Stanza 4 — landscape v005

- **Candidate checksum:** `1eac5492fd68bcd7c82843f009c537011489380d140adc4513867ac47991616e` (verified against the supplied checksum list).
- **Inspection finished:** `2026-12-05T03:11:11Z` (`date -u`).
- **Anatomy:** Rukmini has one connected body and a coherent prostrating pose. The two attendants are separate figures. Parvati is one seated, two-armed murti; I saw no extra or detached limb. Rukmini's joined prayer hands are legible as pressed palms, not an obvious malformed hand.
- **Faces:** Rukmini, both attendants, and the goddess have distinct, readable faces. No malformed or accidentally duplicated person was visible.
- **Hands/feet:** Rukmini's joined hands show five aligned fingertip shapes with the side thumb visible; her visible foot has five toes. Parvati's raised open hand shows five fingers; her other hand holds a lotus. Small attendant digits do not resolve as clearly at native size and show no visible error.
- **Clothing and cast:** Rukmini is modestly covered in a traditional sari. Two distinct noble women stand behind her. No exposed skin beyond ordinary dress or sexualised framing.
- **Text/signature artifacts:** None visible. I checked the architectural field, floor, and image edges; no readable text, caption, signature, logo, or watermark.
- **Scene and reference fidelity:** The candidate follows the canonical plan: Rukmini prostrates before a single Parvati murti with two women behind her. The mapped reference is `intake/D079/004.jpg` (reference-map stanza 4); it shows upright prayer before a temple deity rather than prostration. That disclosed partial mismatch is present. The candidate correctly follows the plan rather than reproducing the reference's pose.
- **Character/deity contract:** The Rukmini forearm skin-only patch at source pixels `x=690–709, y=820–839` has median RGB `(212,107,45)`, so median R-B is **167**. It visibly reads orange/copper and exceeds the captain limit of about 145; this is a clear, viewer-visible defect. The single two-armed Parvati form and ordinary traditional iconography are otherwise consistent with the scene contract.
- **Verdict: needs-fix.** Redraw the human skin to read warm brown and meet the bound palette limit.

### Stanza 5 — landscape v004

- **Candidate checksum:** `b9185964d60dffe9c8b05af43a0cddcebda5451dd3bf97e8a6d0c6fba7f4f9f7` (verified against the supplied checksum list).
- **Inspection finished:** `2026-12-05T03:16:24Z` (`date -u`).
- **Anatomy:** The kings are distinct and not accidental duplicates; Rukmini and Krishna each have one connected body. The scene is not crowded enough to fuse the cast. A clear digit defect appears on Krishna's feet, detailed below.
- **Faces:** Main faces are coherent and distinct. Krishna has a pale pink/white vertical fleck on his forehead at approximately source pixels `x=1372–1379, y=206–220`. It is plainly visible in the enlarged face crop and is not disclosed by the plan. The adult Krishna contract requires a bare, unmarked forehead, so this is a genuine defect.
- **Hands/feet:** Rukmini's open hand at her side shows four fingers and a thumb; her visible forward foot shows five toes. Krishna's hands are clasped, not open. Both of Krishna's bare feet visibly show **four toes each** in the native image and the enlarged lower-body crop (approximately `x=1325–1410, y=875–910` and `x=1455–1510, y=875–910`). The missing fifth toe on each distinct main-figure foot is countable at native size and is a viewer-noticeable anatomy defect.
- **Clothing and cast:** Rukmini's maroon sari, muted green blouse, and cream accents provide modest traditional coverage. The kings wear ordinary traditional dress; visible bare male upper torsos are an observation, not a defect. Krishna's low circlet and single upright peacock feather match the contract.
- **Text/signature artifacts:** None visible in the sky, foliage, ground, temple, or corners; no text, signature, logo, or watermark.
- **Scene and reference fidelity:** Rukmini exits the temple at center, a few kings watch from one side, and Krishna waits apart at the other, matching the composition in the plan. The mapped `intake/D079/005.jpg` is a solo temple portrait holding a lamp and omitting the kings, Krishna, and exit; that disclosed mismatch is present. The candidate correctly follows the planned stanza instead.
- **Character/deity contract:** Rukmini's skin-only cheek patch at `x=850–864, y=230–244` has median RGB `(232,124,49)`, median R-B **183**; it reads orange/copper and fails the warm-brown requirement. Krishna's forehead fleck is a separate contract defect under `character-v001.json` lines 19 and 26. His deep blue skin patch at `x=1360–1379, y=350–369` has median RGB `(54,90,153)`, B-R **99**, meeting the numeric blue-minus-red minimum; I found no separate color-threshold defect.
- **Verdict: needs-fix.** Redraw the human skin, remove Krishna's forehead fleck, and restore five toes on both Krishna feet.

### Stanza 6 — landscape v004

- **Candidate checksum:** `9c27034bad6e2332da2857046b53a31fb751a98a81071dce2a0e94b754b487f3` (verified against the supplied checksum list).
- **Inspection finished:** `2026-12-05T03:17:40Z` (`date -u`).
- **Anatomy:** Rukmini, Krishna, and the five kings are distinct; their bodies and limbs are connected. One Rukmini foot and one Krishna foot visibly have four toes each. The other Krishna foot shows five toes. The other Rukmini foot is angled and partly overlaps the first; its toe count is not used as a separate defect finding.
- **Faces:** Rukmini and Krishna have distinct, coherent faces; no accidental duplicate or malformed face. Krishna's forehead is bare in this image.
- **Hands/feet:** Krishna's raised open hand shows five fingers; his lowered hand has five visible digits. Rukmini's hands are clasped over the flower garland rather than shown as open palms. Rukmini's forward foot at approximately source pixels `x=245–310, y=890–935` shows **four toes**; Krishna's screen-left foot at `x=1330–1405, y=850–915` also shows **four toes**. These main-figure digit omissions are identifiable in the enlarged crops and at native resolution. Krishna's other foot shows five toes.
- **Clothing and cast:** Rukmini is modestly covered in a maroon sari and muted green blouse. Krishna's bare upper torso with a traditional drape is ordinary traditional dress and is not treated as a defect. The royal group remains in traditional clothing and distinct from the couple.
- **Text/signature artifacts:** None visible in the temple, foliage, water, ground, or corners; no text, signature, logo, or watermark.
- **Scene and reference fidelity:** The candidate places Rukmini and Krishna on opposite sides of a temple threshold, sharing a sidelong glance while a small group of kings watches in the middle distance. The mapped `intake/D079/006.jpg` is a close private couple scene without the assembly or sidelong glance; that disclosed mismatch is present. The candidate follows the required public temple-threshold scene.
- **Character/deity contract:** Rukmini's skin-only cheek patch at `x=265–279, y=190–204` has median RGB `(220,113,39)`, median R-B **181**; it visibly reads orange/copper and fails the warm-brown requirement. Krishna's blue torso patch at `x=1400–1419, y=250–269` has median RGB `(64,96,179)`, B-R **115**, above the numeric minimum. His forehead is bare as required. The contract allows a bare male upper torso in traditional dress for this visual review.
- **Verdict: needs-fix.** Redraw Rukmini's skin to warm brown and restore five toes on the identified feet.

## Evidence references and commands

- The frozen plan binds all three selected concepts and canonical scenes: `/home/gehariharan/firstmate-narayaneeyam-mate/data/d079-production/review-contract-b/art/plans/d079.json` lines 214–262 (stanza 4), 266–314 (stanza 5), and 317–366 (stanza 6). Its reference assessments and composition requirements are at lines 230–238, 282–290, and 334–342 respectively.
- Plan-to-photo mapping is in `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/content/sources/d079/reference-map.json` lines 45–53, 56–64, and 67–75. The canonical commentary is in `content/daskams/d079.json` lines 67–105.
- Skin, dress, anatomy, and forehead rules are in `rukmini-d079/character-v001.json` lines 14–26, `krishna-dwaraka-adult/character-v001.json` lines 14–27, `d079-royal-groups/character-v001.json` lines 13–22, and `uma-d029/character.json` lines 8–12. The bound series skin amendment is in `series-amendment-v001.json` lines 6–13; series rendering rules are in `series.json` lines 3–20.
- Verification commands included the exact supplied `sha256sum -c` file, `sha256sum` on every listed frozen contract and source-map file, `file` on the three candidate PNGs, `find` on the specified D079 source directory and numbered reference JPEGs, `magick` native-resolution crops written only under `.review-scratch/d079-review-b/`, and three separate `date -u '+%Y-%m-%dT%H:%M:%SZ'` calls after completing each image's inspection. The supplied checksum check returned all `OK`; every frozen contract SHA matched the expected task value; the caption file existence check returned absent.

## Recommendation and captain-call inventory

Revise all three candidates and repeat exact-checksum visual review before any release selection. Keep all three artworks unapproved until the explicit approval process. This review raises no new captain decision; the standing captain art approval remains pending and is not a decision raised here. **Captain-call inventory for this review: empty.**
