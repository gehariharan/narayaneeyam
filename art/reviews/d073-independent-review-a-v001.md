# D073 independent landscape candidate review

## Scope and method

I independently reviewed the five selected landscape candidates against the frozen final D073 plan, its bound series amendment and Krishna character sheet, the relevant cast contracts, the chapter content, and each mapped numbered reference photo. This report is bound to the exact candidate checksums and contract bytes listed below. It records visual review only; no candidate is approved, and no approval manifest was changed.

I ran `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d073-review-a/expected.sha256` exactly as supplied. All five candidates returned `OK`. I verified every listed frozen contract SHA-256 against the expected value; all match. I opened each full candidate and its mapped reference individually, checked the candidate at native 1672 x 941 resolution, and made enlarged inspection crops under `.review-scratch/d073-review-a/` only. Crop operations read the originals and wrote to explicit scratch paths. `identify` confirmed all five selected candidates are 1672 x 941.

For skin readings, I used skin-only rectangles from the original candidate pixels and computed the median per-pixel R-minus-B value (coordinates are x,y from the image's upper-left corner). For each verdict, I considered the full image as well as the detail crops. Small background figures whose digits or toes are not resolvable at native size are noted as such, not treated as defects.

The plan and map assign `intake/D073/001.jpg` through `005.jpg` to stanzas 1 through 5 respectively (reference-map lines 12–59). The plan documents the photo #2 Krishna/flute, #3 reclining mourners, and #4 physical-Krishna deviations; those disclosed mismatches are present in the references and each candidate is judged against its own canonical plan scene. Photo #1 broadly matches stanza 1 and photo #5 broadly matches the departure (plan stanzas 1–5, lines 74–306).

The requested `content/sources/d073/photo-captions.txt` is absent, and the local `intake/D073/photo-captions.txt` is also absent. The preserved OneDrive copy exists at `/home/gehariharan/OneDrive/Pictures/Narayaneeyam Studio/intake/D073/photo-captions.txt`, SHA-256 `2dd98a4d65de461179a986d5aa06116b8bfac150da836717081674e41af87069`. The local `content/sources/d073/reference-map.json` exists and its SHA-256 is `eb05f910dd0b67223fd7bc4df606c12c202504c52a1bb6f16347e7f29e1539df`. The missing local captions file is a provenance gap; the map, frozen plan, chapter content and mapped local photos were available for this review.

## Contract and source hashes

Every frozen contract file named in the task was SHA-256 checked against its expected value. These are the actual hashes:

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d073.json` | `e24dbdb9b33b8edf07ed6486802896919a11d03ba1e3a0e49126f66260b76916` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/d072-akrura/character.json` | `87842eebf4afd622f33f2002063e478737b79627ecdf5daab7003ce57f638e16` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/nandagopan/character.json` | `56c05bed530c956487d19773766dee57e2e1365511e99f084143491cb1241c36` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The scene text reviewed was the plan at stanza 1–5 entries (plan lines 74–306); the relevant character text reviewed included the bound Krishna v002 sheet (skin/forehead/crown/anatomy at lines 8–13), Gopikas (skin and group rules at lines 12–30), Gopas (lines 12–27), Nandagopan (lines 12–34), Akrura (warm-brown rather than orange and ordinary anatomy at lines 12–26), and Balarama (warm light-brown and ordinary anatomy at lines 12–26). Series style and palette rules are in `art/bible/series.json` lines 4–73; the bound skin amendment is in `art/bible/series-amendment-v001.json`.

The map's five local reference-photo hashes were also verified against `intake/D073/001.jpg` through `005.jpg`: `051e302938ad16156da3d1169663f3bc6e6e3919131501be6225bf51ab15cfa5`, `c30acb1f0f17486e1965d0972c27d4b2cd7affaa4b89230257575d47400beca5`, `4bd5018f896818e7e2319d1d1f705e1e4d14b2a5cee6236564486f5d4366bfad`, `4ea42c441dd0c36827c5453ca879d86b329d6ebb7a031d0e116af218cd23a84f`, and `72991221956fe92e49a7b384f3db8520d02b0730c5fbf35967b7572c6a530905`.

## Image-specific findings

### Stanza 1 — `candidate-v003.png`

- Candidate SHA-256: `7e3bfb1c476996bce4d79e3dd87b99f66a5499d24c847035db3ca08a85630767`
- Native dimensions: 1672 x 941
- Finished inspecting: `2026-12-04T00:54:49.547430647Z`
- **Anatomy:** Four distinct foreground women, ordinary proportions and attached arms; no visible extra, missing or fused limb. Intersecting comfort gestures are clear rather than fused.
- **Faces:** Four distinct grief expressions; no malformed or duplicated face.
- **Hands/feet:** The clearly open foreground hands each show five digits on close inspection. Fingers in the hand-over-mouth and shoulder-touch gestures are partly occluded but show no malformed digit. No feet are exposed at a scale that calls for a toe count.
- **Clothing and cast:** Four adult Gopikas in modest village saris with restrained jewelry. No Krishna, flute or chariot appears.
- **Text/signature artifacts:** No readable text, signature, watermark or border seen; checked corners, ground and foliage.
- **Scene and reference fidelity:** The courtyard, four grieving women and receding empty road follow stanza 1's plan. Photo #1 broadly matches the grieving group, though its reclining figure and square framing are not copied.
- **Character/deity contract:** Skin-only patch `(600,600)–(620,620)` has median RGB `(167,84,28)`, R-B `139`. It reads warm brown in the full image, within the captain's approximate 140–145 allowance when appearance remains brown. No deity is present.
- **Verdict: pass.**

### Stanza 2 — `candidate-v003.png`

- Candidate SHA-256: `250d3bbddcf904ecaef99b9c3fe831f21184f26001a4962575525fe2b6f0f564`
- Native dimensions: 1672 x 941
- Finished inspecting: `2026-12-04T00:54:53.993106992Z`
- **Anatomy:** The women remain distinct through the crowded grief group; no visibly duplicated or fused body, or extra/missing limb.
- **Faces:** Individual faces and sorrow poses remain legible; no malformed or duplicated face.
- **Hands/feet:** The clearly open palms at native/detail scale show five digits. Joined and face-covering gestures conceal overlapping digits; at the image's pixel size they do not reveal an error. Visible feet at the lower edge are small and partly under clothing; no wrong toe detail is visible.
- **Clothing and cast:** Modest muted saris and simple jewelry. No physical Krishna, flute, chariot or apparition is introduced, as required.
- **Text/signature artifacts:** No readable text, signature, watermark or border seen, including the road, ground and corners.
- **Scene and reference fidelity:** The empty road and inward grief follow stanza 2. The disclosed deviation is present in photo #2: it includes Krishna and a flute, absent from this stanza. The candidate correctly leaves both out.
- **Character/deity contract:** Skin-only patch `(145,465)–(165,485)` has median RGB `(104,33,21)`, R-B `83`; it reads brown. No deity is present.
- **Verdict: pass.**

### Stanza 3 — `candidate-v003.png`

- Candidate SHA-256: `4dcac0619cecabcf549c25dfea1079b9906098b29e5355e105edfd9651561b71`
- Native dimensions: 1672 x 941
- Finished inspecting: `2026-12-04T00:54:56.913033562Z`
- **Anatomy:** The foreground companion is one kneeling young man with two attached arms and legs; the smaller departing figures and chariot remain separate. No visible fused or extra limb, or malformed body.
- **Faces:** Companion and nearby Gopikas have distinct, coherent faces. Krishna is a single small blue figure in the chariot; no duplicate Krishna.
- **Hands/feet:** The companion's two open gesturing hands each show five digits. His two exposed feet show five toe shapes each at the native/detail view. Small background figures' digits are too small to resolve, with no visible error.
- **Clothing and cast:** Companion and Gopikas wear modest village clothing; Krishna has yellow dhoti, muted red-orange shawl, one low band and one feather. Forehead is unmarked. Nanda and a small Gopa group accompany the departing chariot.
- **Text/signature artifacts:** No text, signature, watermark or border seen, including the path and ground.
- **Scene and reference fidelity:** The two-part action follows the plan: departure at left before dawn and an unnamed friend consoling the Gopikas at right. The disclosed deviation is present in photo #3, which shows reclining mourners rather than the final-watch departure and sent companion. The candidate follows the stanza plan.
- **Character/deity contract:** Companion upper-arm patch `(690,495)–(710,515)` has median RGB `(188,103,44)`, R-B `144`. It reads warm brown, within the captain's approximate 140–145 allowance. Krishna's blue is matte and visually consistent with the bound youth contract; no nontraditional forehead mark.
- **Verdict: pass.**

### Stanza 4 — `candidate-v005.png`

- Candidate SHA-256: `08b41ddb6f657c0a4d5626f0c63587625655f80547a34c0f2d87564733981e4f`
- Native dimensions: 1672 x 941
- Finished inspecting: `2026-12-04T00:55:00.055198766Z`
- **Anatomy:** Messenger and four women have distinct bodies and connected limbs; no extra, missing or fused limb seen.
- **Faces:** The messenger and listening Gopikas have clear, distinct faces and expressions; no malformed or duplicate face.
- **Hands/feet:** The messenger's fully open hand shows five digits; his shawl-holding hand is partly closed but naturally attached. Prayer hands and smaller feet/toes are partly overlapped or too small to resolve at native size; no visible digit or toe defect.
- **Clothing and cast:** The young messenger and Gopikas are modestly dressed. Bare male upper torso is ordinary traditional dress. Krishna is absent, as the plan requires.
- **Text/signature artifacts:** No readable text, written message, signature, watermark or border seen.
- **Scene and reference fidelity:** The open riverbank setting, messenger and listening women fit stanza 4. The disclosed deviation is present in photo #4: it shows Krishna physically consoling a woman; the candidate instead uses the messenger to convey the promise, as planned.
- **Character/deity contract:** Messenger torso patch `(1435,325)–(1459,349)` has median RGB `(205,114,42)`, R-B `163`. The exposed torso and face visibly read orange/copper, and the median exceeds the captain's approximate 140–145 ceiling. This is readily visible in the full image, especially on the messenger's chest and extended arm, and fails the required warm-brown skin rule.
- **Verdict: needs-fix.** Redraw the messenger's skin to read naturally warm brown and bring the skin-only R-B median below the stated ceiling.

### Stanza 5 — `candidate-v004.png`

- Candidate SHA-256: `fed1a62939840c163ecb165d10fb40b74f85eb0408b378b99e97a8b0783f13fd`
- Native dimensions: 1672 x 941
- Finished inspecting: `2026-12-04T00:55:03.167108565Z`
- **Anatomy:** Krishna, Balarama and Akrura are distinct riders. The two horses, harnesses, reins, legs and visible wheels remain connected; no definite malformed horse leg or fused body is visible. No main human limb is cut off by the image frame.
- **Faces:** Krishna, Balarama and Akrura have distinct, coherent faces; no duplicate person. Krishna's small traditional U-shaped forehead mark is allowed.
- **Hands/feet:** Krishna's open hand shows five digits; his resting hand shows five; the visible blue foot shows five toe shapes. Balarama's visible hands show five digits each. Akrura's rein-holding fingers and distant Gopika digits are too small/overlapped to resolve at native size; no visible defect.
- **Clothing and cast:** Krishna's blue skin, yellow dhoti, red-orange shawl, low band and single feather are consistent with the youth contract. Balarama is distinct from Krishna in a blue garment and light skin; Akrura is mature and simply dressed. Gopikas remain behind the vehicle and do not touch it.
- **Text/signature artifacts:** No readable text, signature, watermark or border seen, including the canopy, wheel, ground and corners.
- **Scene and reference fidelity:** The principal departure moment broadly matches photo #5. The candidate includes the three riders and women behind the chariot. However, the chariot is not the plan's simple open chariot: the huge domed, tasselled canopy (approximately x=420–1120, y=0–240) and heavily carved ochre-gold body (approximately x=480–1230, y=370–760) make it read as ornate royal carriage rather than the requested simple vehicle.
- **Character/deity contract:** Balarama cheek patch `(595,155)–(607,167)` has median RGB `(232,126,20)`, R-B `212`; it reads orange rather than warm light-brown and is well above the captain's ceiling. Akrura chest patch `(1020,330)–(1044,354)` has R-B `121` and reads brown. Krishna torso patch `(800,330)–(830,360)` has B-R `81`, above the plan's minimum blue-minus-red value of 40; it reads matte blue. The Balarama cheek color is a visible character-contract defect. The oversized ornate chariot is a separate, full-image scene-contract defect.
- **Verdict: needs-fix.** Redraw Balarama's skin as natural warm light-brown and simplify the chariot to the planned open, simple form.

## Summary and recommendation

Three candidates pass this independent exact-checksum review: stanza 1 v003, stanza 2 v003 and stanza 3 v003. Stanza 4 v005 needs-fix for orange/copper messenger skin. Stanza 5 v004 needs-fix for orange Balarama skin and the oversized ornate chariot. No image is uncertain. These verdicts apply only to the listed exact candidate checksums; all five remain unapproved pending the normal human art approval decision.

This review raises no new unresolved captain choice. I attest an empty captain-call inventory for this review; the standing pending art approval remains the existing state and is not a decision made by this report.
