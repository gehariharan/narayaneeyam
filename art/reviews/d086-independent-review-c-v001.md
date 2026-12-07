# D086 independent landscape candidate review

## Scope and method

I independently reviewed three selected landscape candidates against the frozen final plan, the listed character contracts, the series bible, mapped source material, and numbered reference photos where applicable. Each candidate was opened at native resolution and in enlarged crops made with ImageMagick under this worktree at `.review-scratch/d086-review-c/`; source candidates and references were read-only. I inspected faces, limbs, hands and feet, clothing, the crowded groups, image edges and corners, grass/ground/water for generated text or signature artifacts, and scene fidelity. Pixel coordinates below use each candidate's native upper-left origin.

The supplied checksum gate passed: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d086-review-c/expected.sha256'` returned `OK` for all three candidates. The 18 frozen contract files listed below all matched their expected hashes. `magick identify` reported 1672×941 (s009), 1670×941 (s010), and 1671×941 (s011).

Source mapping and content were read at `art/plans/d086.json:177,194,211`, `content/sources/d086/reference-map.json:100,111,122`, and `content/daskams/d086.json:158,175,192`. The requested `content/sources/d086/photo-captions.txt` does not exist in the source worktree. The captions file actually present and referenced by the chapter content is `intake/D086/photo-captions.txt` (SHA-256 below; captions #9, #10, #11 begin at lines 65, 75, 83). I used that file. The 009–011 numbered photos in the worktree and their corresponding OneDrive copies have matching hashes.

Skin sampling used ImageMagick to export the specified native pixel patches, then Python's `statistics.median` independently computed median RGB. R−B is the median red channel minus the median blue channel. I sampled only skin-colored pixels, excluding outlines, cloth, jewelry, and background. For the report times I ran `date -u` after finishing each candidate's inspection; the times are distinct.

## Frozen contract hashes

All hashes below are the actual SHA-256 values of the exact files read; each matched the expected value in the brief.

| Contract file | SHA-256 |
|---|---|
| `art/plans/d086.json` | `5584d5d78b9d12c35479e9442cc22054918aa47a7b3ba399f43b65fe07346f1a` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama-dwaraka-adult/character-v001.json` | `bb1fab29c4bb31b38bd906b9775eed5522cf734f30c47d20e2782625ff99c25a` |
| `art/bible/characters/d086-arjuna/character.json` | `903765ce95f814519da2b886a48f1de9a40f5b20133b7cc6fc866e0bb5c85256` |
| `art/bible/characters/d086-bhishma/character.json` | `f194044365c96a417830ddcba1d8c37142c1f064f65a73ab18dca54f89d0cf3a` |
| `art/bible/characters/d086-dantavakra/character.json` | `17c14caac0664611de33866ccb59ade1d9aaf53c958fd8568abfac77c6bc3503` |
| `art/bible/characters/d086-draupadi/character.json` | `b0a1b6049c8970d942eff28736bc1bbad02465f1ac39437c217c0d92dd4f6438` |
| `art/bible/characters/d086-kurukshetra-heroes/character.json` | `207772ebb9eaef80afd81dfb05b4b6c2ed3c2ac5004e9c27f05f130d3655d753` |
| `art/bible/characters/d086-parikshit-fetus/character.json` | `f4079f2a3b401621944e1091fa79511857acd4de294a46d001ae0f0798d54e4b` |
| `art/bible/characters/d086-pradyumna/character.json` | `6bb810cf80958212ea019add123326f480c3f3bf376cfd09025dae910488768e` |
| `art/bible/characters/d086-salva/character.json` | `5f19084b48d1cb253479232862cf3d869f2e6e7668da794ff073f65174d30fd1` |
| `art/bible/characters/d086-uttara/character.json` | `5655424533882bd1d40d76faf0aa248dfbe44a4680192ec479656c6b38ba0c0c` |
| `art/bible/characters/d086-vishvarupa/character.json` | `e94289660b9be2448baa9c69e40f8b4fc4417cd01d7a1df36ab662ae008180d0` |
| `art/bible/characters/durvasa/character.json` | `46a15b14b1d07e086dbccc499330837ef7e7a67dbc9f55588c91edd8676c77ab` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |

Source/reference hashes:

- `content/sources/d086/reference-map.json`: `c2449abf6db0fbacb54f90b22cedde44e4ca8a25e39da73e763d211d996fb38b`
- `content/sources/d086/photo-captions.txt`: absent (no hash can be computed); actual `intake/D086/photo-captions.txt`: `797afbf2b27f22ba6116bf85b3e27ae58be701239fd1d802d42b439d504b32d0`
- `intake/D086/009.jpg`: `f8e856b6265e9c2d0a98480b76ea371880803a2b75594c65d1fa7a3015061f1c`
- `intake/D086/010.jpg`: `dc2dfa420722b522a932f297be1eab966db67420ff1bc39aa9592e7b6589fe3c`
- `intake/D086/011.jpg`: `e3f0b41fb46f3a6afb181ef7cff8877ec3b43d511a50d49286f2e8aa69bd9470`

The OneDrive copies of 009, 010, and 011 returned those same respective hashes.

## Candidate reviews

### Stanza 9 — landscape candidate v002

- Candidate: `artifacts/d086/s009/landscape/candidate-v002.png`
- SHA-256: `dd4edb99288fa83b1d391fb0af60b9ea0669c0915a5ffb88b2d55eeef51c8a58`
- Native size: 1672×941
- Inspection finished: **2026-12-06T07:58:02Z** (`date -u`)
- Anatomy: Balarama's face, shoulders, torso, arms, legs, and feet are connected and proportionate. The two distant duelists have distinct bodies and attached limbs; their small size makes finer digits unresolvable, with no visible error at that scale.
- Faces: Balarama's face is coherent and mature, with a distinct moustache. The distant warriors' faces are small but not malformed or duplicated.
- Hands/feet: Balarama's raised open hand has five visible digits. His staff-gripping hand is closed around the staff. The forward foot shows five toe tips; the turned rear foot has three discernible toes, the others occluded by its angle. No malformed digit is visible.
- Clothing and cast: Balarama wears a pale dhoti and muted blue-green shoulder cloth; his exposed upper torso is ordinary traditional dress. His ochre-gold ornaments are painted rather than metallic and do not read as excessive regalia. No exposed or sexualized framing.
- Text/signature artifacts: No text, signature, watermark, or mark was visible, including at the image edges and ground.
- Scene/reference fidelity: The image shows Balarama in the foreground with a water pot and travel cloth, turning toward a path and Dvaraka while Bhima and Duryodhana duel in the distance. This follows the verse-led plan. **The disclosed reference deviation is present:** picture 009 depicts Bhishma on arrows, not Balarama's pilgrimage, and is excluded by the plan; the candidate correctly does not reproduce that mismatched episode. I judged all other areas against the plan and contracts.
- Character/deity contract and skin: Balarama reads as natural warm brown, not orange. Skin-only upper-arm patch `x=390–411, y=290–311` has median RGB `(171, 94, 41)`, R−B **130**. This meets the Balarama contract's warm light-brown requirement and the plan's brown-skin constraint.
- **Verdict: pass.** This is an independent exact-checksum review only; it does not approve the artwork.

### Stanza 10 — landscape candidate v003

- Candidate: `artifacts/d086/s010/landscape/candidate-v003.png`
- SHA-256: `3365361f049890e5893178a1c15f206422d285f452322cb6d4f0e5e7b0d037a3`
- Native size: 1670×941
- Inspection finished: **2026-12-06T07:58:09Z** (`date -u`)
- Anatomy: Uttara's head, shoulders, arms, and seated body are coherent and connected. The miniature Krishna has two attached arms and a coherent face; the fetal figure is intentionally curled and non-detailed. Arjuna and Ashwatthama in the small upper-right vignette are separate, connected figures. No duplicate, fused, or malformed body is visible. The miniature digits are too small to resolve and show no visible defect.
- Faces: Uttara's downcast face is coherent. Krishna's face is recognizable, with no visible malformed feature. The upper-right figures' faces are small but individually distinct.
- Hands/feet: Uttara's upper hand has four visible fingertips with its thumb occluded by the hand's angle; her lower supporting hand shows five digits. Krishna's gesturing open hand shows five digits; digits on his discus hand are too small for reliable resolution. No extra or malformed digit is visible. Uttara's feet are covered; Krishna's miniature feet are not distinctly visible.
- Clothing and cast: Uttara is fully covered in cream and maroon clothing. The fetus is stylized and non-medical, with no open body or graphic detail. Arjuna and Ashwatthama wear modest traditional garments; bare male upper torsos are ordinary traditional dress. No sexualized framing.
- Text/signature artifacts: No text, signature, watermark, or mark was visible in corners, foliage, ground, or water.
- Scene/reference fidelity: Uttara and the large enclosed womb oval dominate the foreground; the fetus and protective Krishna with discus are inside. The distinct, smaller upper-right scene shows Arjuna taking Ashwatthama's crest jewel. This follows the plan. Photo 010 shows the womb-protection motif and broadly matches the stanza; the candidate uses its motif without copying its saturated palette or halo.
- Character/deity contract and skin: Krishna reads as deep matte blue with a bare forehead. Uttara's skin visibly reads orange. Skin-only patch on her exposed upper arm, `x=350–374, y=500–524`, has median RGB `(176, 58, 28)`, R−B **148**. This exceeds the contract's rejection threshold of about 145 and visibly reads orange in the full image. **Needs-fix region:** Uttara's exposed arm around `x=350–374, y=500–524`; a viewer notices the red-orange skin against the brown-skin requirement. This is a genuine full-image color-contract defect.
- **Verdict: needs-fix.** The verdict is bound to this candidate checksum only; no artwork approval is conferred.

### Stanza 11 — landscape candidate v002

- Candidate: `artifacts/d086/s011/landscape/candidate-v002.png`
- SHA-256: `b0697413eeceb066b330ec0911bfea5a97aa01108d77a3a48f3ad83d716ae5dc`
- Native size: 1671×941
- Inspection finished: **2026-12-06T07:58:37Z** (`date -u`)
- Anatomy: Bhishma is supported by arrows beneath his body; none pierce his face. His raised and resting arms remain attached, and the kneeling Yudhishthira is distinct. Krishna's limbs are connected. No fused or duplicated people or malformed anatomy is visible. The small ritual participants are too small for fine digit resolution; nothing visibly wrong at that scale.
- Faces: Bhishma's aged face and long white hair/beard are coherent. Yudhishthira and Krishna have recognizable, distinct faces. No malformed or copied face is visible.
- Hands/feet: Bhishma's raised open hand has five visible digits; his resting hand has separated visible digits without an extra digit. Yudhishthira's joined prayer hands are distinct and anatomically plausible. Krishna's hanging hands each show five digits. Krishna's two visible feet show five toe tips each; Bhishma's protruding foot shows five. No visible digit defect.
- Clothing and cast: Bhishma is modestly clothed on the arrow bed; Yudhishthira and surrounding figures wear traditional garments. Krishna's low circlet and single upright peacock feather fit the adult contract. His painted ochre-gold necklaces and armlets are visible but do not read as metallic. No exposed or sexualized framing.
- Text/signature artifacts: No text, signature, watermark, or stray mark was visible in corners, foliage, ground, or water.
- Scene/reference fidelity: Bhishma on the arrow bed teaches Yudhishthira while looking toward Krishna. Distant horses and ritual figures suggest the later sacrifices; the coastal road and Dvaraka skyline indicate return. Photo 011 shows the same Bhishma-on-arrows episode and broadly matches. The candidate is a wide, calm re-composition consistent with the plan.
- Character/deity contract and skin: Human skin reads warm brown. Yudhishthira skin-only arm patch `x=1050–1071, y=550–571` has median RGB `(176, 100, 41)`, R−B **135**; it visibly reads brown and is below the brief's 140–145 allowance. Krishna's blue skin reads matte indigo-blue. **Needs-fix region:** Krishna's forehead at approximately `x=324–331, y=143–160` contains a distinct vertical orange-white streak/fleck. The adult Krishna contract requires a bare, unmarked forehead and prohibits any line, streak, or fleck. The mark is visible in the full image and close crop, so this is a genuine contract defect.
- **Verdict: needs-fix.** The verdict is bound to this candidate checksum only; no artwork approval is conferred.

## Evidence and recommendation

The exact candidate checksum gate was `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d086-review-c/expected.sha256'` and all three lines returned `OK`. Contract checks used SHA-256 over the exact frozen files; all 18 actual hashes above matched the values supplied in the brief. Source/reference hashes were collected with `sha256sum`; dimensions with `magick identify`. Crops were created with `magick <read-only candidate> -crop ... +repage -resize ... <absolute path under this worktree>`, then inspected visually. No tests or generation were run.

Recommendation: retain stanza 9 v002 for this review pass; revise stanza 10 to bring Uttara's skin back to visibly warm brown and within its contract threshold; revise stanza 11 to remove the unauthorized forehead streak. Re-review any changed candidate against its own new checksum and current plan/contract bytes. All artwork remains unapproved. No captain decision was raised by this review; captain-call inventory: empty.
