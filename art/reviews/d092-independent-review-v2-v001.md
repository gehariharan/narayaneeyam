# D092 independent landscape candidate review

## Scope and method

I independently reviewed the eight selected landscape candidates against the byte-exact final plan and the frozen series and character contracts. This is a per-image visual review only. It does not approve any artwork, update an approval manifest, or treat producer notes as review evidence. Every finding below is bound to the candidate SHA-256 shown in its section and the final plan SHA-256 `735aeca16959eeb89e2825f51fe28c88bf19223ae23598687faeb93a870bd14d`.

Each original was opened at its native resolution (about 1670 × 941 pixels) and enlarged crops were made from the original into `.review-scratch/` under this worktree. Full frames, faces, relevant hands and feet, groups, deity anatomy, and ground/background corners were inspected. Numbered JPG references were mapped via `reference-map.json` and the plan entry for each stanza; I viewed photo 001 individually and photos 002–009 in a labeled comparison sheet. The JPGs are contextual references; the plan and canonical stanza govern the scene. The plan discloses the stanza 7 caption mismatch: its caption adds Vaigai, whereas the canonical stanza names Kaveri, Tamraparni, Kritamala, and west-flowing rivers. The candidate has unlabeled waterways and does not assert Vaigai.

Skin medians below are 8-bit RGB medians from the stated skin-only pixel patches in the original candidate. `R-B` means median red minus median blue. Coordinate origin is the image's top-left; each `(x,y,w,h)` patch covers `w × h` pixels. The bound amendment asks for visibly warm-brown skin and says values above about 140 need a redraw. Where a value is near that limit, visible orange/copper appearance still fails the acceptance condition.

## Contract and source hashes

Every frozen contract hash matched the expected SHA-256 in the task brief. These are the actual hashes of the files read:

| File | SHA-256 |
|---|---|
| `art/plans/d092.json` (frozen final plan) | `735aeca16959eeb89e2825f51fe28c88bf19223ae23598687faeb93a870bd14d` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/d092-kali-personification/character.json` | `fe2e4938557cba3e0d60a3c3f61d4f45f518eb139a7da5fbe31ad24f66023e7f` |
| `art/bible/characters/d092-parikshit/character.json` | `8a022ca39403f02c5714c2951d76551029e59979609a1599f0197472dba76037` |
| `art/bible/characters/d092-unnamed-worshippers/character.json` | `ee0cc7ff3de3e75396c412b4b3ba33ee8458f33c218512765711f469a9182373` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d092/reference-map.json` | `a0597e4432c6bb2178621286f80519446ee511d970e36fe20fa58523ebef19f3` |
| `content/sources/d092/photo-captions.txt` | `26a79dda3f79d0d8cd34fbbebefcab95fb09a06d831c0fcb4a562292964587bf` |

Relevant source references: final plan entries at `art/plans/d092.json:34,77,121,164,207,246,288,370`; mapped primary photos at `content/sources/d092/reference-map.json:12,23,34,45,56,67,78,100`; canonical stanza entries at `content/daskams/d092.json:16,33,50,67,84,101,118,152`. The warm-brown amendment is at `series-amendment-v001.json:8-14`; Bhattathiri face and skin contract at `characters/bhattathiri/character.json:18-19`; Vishnu indigo and four-arm rules at `characters/d027-vishnu/character.json:15-18`.

## Candidate findings

### Stanza 1 — landscape v005

- **Candidate SHA-256:** `bf2161d47c38d7210f57afb066aaa75d2b3774e5794fda5a5a1469538dd5cf15` (verified `OK` by `sha256sum -c`). Native size: 1672 × 941.
- **Inspection finished:** 2026-12-07T04:25:23Z.
- **Anatomy:** Bhattathiri is a connected kneeling figure; limbs and proportions read naturally. Vishnu is one coherent seated figure with exactly four attached arms.
- **Faces:** Bhattathiri is clean-shaven with ash stripes and a clear, dignified face. Vishnu has one calm face. No malformed or duplicate faces.
- **Hands/feet:** Bhattathiri's palms are joined; four fingers on the front hand are distinct, while the thumb and second hand are hidden by the prayer pose. One exposed foot shows five toes; the other is tucked and not separately countable. Vishnu's raised open palm has five visible digits; attribute-holding hands are naturally occupied. No visible digit defect.
- **Clothing and cast:** Simple cream dhoti, sacred thread and beads; bare upper torso is ordinary traditional dress. No extra cast member. Modest ritual objects are present.
- **Text/signature artifacts:** None seen, including in ground, water, and corners.
- **Scene and reference fidelity:** Quiet shrine courtyard, ritual offerings, kneeling devotee, and calm four-armed Vishnu follow plan entry 1. Photo 001 depicts a devotee before Krishna; the candidate uses it as context and recomposes as directed.
- **Character/deity contract:** Vishnu is deep indigo, one face, four arms, with no peacock-feather headwear. Bhattathiri's skin patch at `(480,425,20,20)` has RGB median `(176.5,93,38)`, `R-B=138.5`. This is numerically near the allowed ceiling, but the exposed face and torso read orange-copper rather than natural warm brown at full size. That visible color fails the appearance condition.
- **Verdict: needs-fix.** The orange-copper cast is a viewer-visible defect across Bhattathiri's face and upper body (sample patch `(480,425,20,20)`).

### Stanza 2 — landscape v006

- **Candidate SHA-256:** `48831862d6d5907b848f776a8cc9d1f83e82b39489c8238e14f82d6740153eb6` (verified `OK`). Native size: 1670 × 942.
- **Inspection finished:** 2026-12-07T04:25:34Z.
- **Anatomy:** Bhattathiri's seated limbs connect naturally. The small clay Vishnu icon has one face and exactly four attached arms; no duplicate or malformed body.
- **Faces:** Both faces are legible and proportionate at their depicted sizes. No malformed or duplicate person.
- **Hands/feet:** The flower hand is a pinch grip; the flower partly covers the curled digits, with no visible anomaly. The bowl-supporting hand shows four fingers and a thumb. Bhattathiri's feet are covered by his seated dhoti. The icon's open palm has five visible digits; the other hands hold attributes. No visible digit defect.
- **Clothing and cast:** Bhattathiri wears modest cream dhoti, sacred thread, and beads; bare upper torso is ordinary traditional dress. Only the devotee and the intended icon appear.
- **Text/signature artifacts:** None seen, including in ground and corners.
- **Scene and reference fidelity:** The low household altar, small clay-colored icon, a few flowers, and paste offering match plan entry 2. Photo 002 shows an array of offerings; the candidate preserves the affordable-worship context without copying its arrangement.
- **Character/deity contract:** Bhattathiri's skin patch at `(465,515,20,20)` has RGB median `(165,83,38)`, `R-B=127`; it reads warm brown. The icon is uniformly clay-orange as an unpainted clay object, not deity skin. Its one face and four arms meet the stanza-specific contract; no Krishna-coded headwear.
- **Verdict: pass.** No genuine visible defect found.

### Stanza 3 — landscape v005

- **Candidate SHA-256:** `d8b3d4cf1cf2ff39b2f33b5d359c5d4e346bb1eaefc935558edfd911f1f31ed7` (verified `OK`). Native size: 1672 × 941.
- **Inspection finished:** 2026-12-07T04:25:43Z.
- **Anatomy:** Bhattathiri and the three officiants are distinct, connected figures. The small ritual group's digits are too small to resolve at native size; nothing visible is malformed or fused.
- **Faces:** Bhattathiri's face is coherent and dignified. The three smaller faces are distinct; no visible duplicate or malformed face.
- **Hands/feet:** Bhattathiri's prayer pose shows four distinct front fingers; the thumb and second hand are hidden by the joined pose. The exposed foot shows five toes. The officiant at the fire extends a coherent spoon-holding hand; finer digits on the two smaller figures are not resolvable at native size, with no visible defect.
- **Clothing and cast:** Three restrained officiants in traditional dress and Bhattathiri in cream dhoti, sacred thread and beads. No community is caricatured. Ordinary bare male torsos are traditional dress.
- **Text/signature artifacts:** None seen.
- **Scene and reference fidelity:** Modest fire altar and ritual group contrast with Bhattathiri praying beside a nonfigurative shrine symbol. No anthropomorphic deity appears. Photo 003 broadly concerns ritual and worship; the candidate follows the plan's canonical, non-caricatured interpretation.
- **Character/deity contract:** No deity figure is present, as required. Bhattathiri's cheek patch at `(1115,430,20,20)` has RGB median `(174,90,34)`, `R-B=140`. Despite being at the amendment's approximate numerical limit, the face and torso visibly read orange-copper, not warm brown.
- **Verdict: needs-fix.** Orange-copper skin is visible on Bhattathiri's face and body; sample region `(1115,430,20,20)`.

### Stanza 4 — landscape v006

- **Candidate SHA-256:** `2fce1c38530d432d3f948a80c8f46f561ec746ebe5f607234d1999cc8ac7eccc` (verified `OK`). Native size: 1670 × 941.
- **Inspection finished:** 2026-12-07T04:25:53Z.
- **Anatomy:** The seated Bhattathiri is connected and fully inside the frame. Two background bystanders remain distinct; their limbs are small but visibly attached. No fused or duplicate bodies.
- **Faces:** Bhattathiri's eyes, nose, mouth, clean-shaven face and forehead markings are coherent. Bystanders' small faces are distinct, without caricature.
- **Hands/feet:** The extended open hand has five visible digits; the hand on his chest has five visible digits. Each exposed foot shows five toes. No extra or missing digits.
- **Clothing and cast:** Cream dhoti, sacred thread and prayer beads; bare torso is ordinary traditional dress. Two understated bystanders stand apart; no extra cast.
- **Text/signature artifacts:** None seen.
- **Scene and reference fidelity:** The complete seated figure, both folded legs and feet with lower margin, shrine symbol, and two dismissive background figures match plan entry 4. Photo 004 is a text/mantra image, while the canonical stanza and plan call for a social contrast; the candidate follows the plan and contains no lettering.
- **Character/deity contract:** Bhattathiri's skin patch at `(630,170,20,20)` has RGB median `(193,102.5,43)`, `R-B=150`. It reads strongly orange-copper and exceeds the amendment's approximate ceiling. No deity is shown.
- **Verdict: needs-fix.** The orange-copper skin is plainly visible on Bhattathiri's face and torso; sample region `(630,170,20,20)`.

### Stanza 5 — landscape v006

- **Candidate SHA-256:** `e5766303c905b3fc7242d9009e2259184d7e3b3b4ee6857bda9758c624edbf4d` (verified `OK`). Native size: 1672 × 941.
- **Inspection finished:** 2026-12-07T04:26:03Z.
- **Anatomy:** One central Vishnu with one face and four attached arms; no duplicate deity or extra limb. The four hands are attached and hold the discus, mace, open palm, and prayer beads. The open palm has five visible digits. Both feet show five toes each.
- **Faces:** One serene, proportionate face with no malformed features.
- **Hands/feet:** Five fingers on the open palm; the other hands are occupied by attributes. Five toes visible on each foot. No digit defect.
- **Clothing and cast:** Cream and maroon garments, restrained crown/ornament, single deity. No human worshipper appears, so human skin sampling is not applicable.
- **Text/signature artifacts:** No text, labels, watermark, signature, or logo. No lettering on the symbolic fields.
- **Scene and reference fidelity:** One central form anchors four distinct matte color fields and their symbols: white ascetic cloth, red ritual ladles, dark-blue discus and mace, and blue name-chanting beads. No extra deity figure. Photo 005 is a collage of colored devotional forms; the candidate renders the planned single-form cycle.
- **Character/deity contract:** Skin reads deep muted indigo-blue. Four arms and one head meet the contract; no peacock feather or Krishna-coded headwear. The golden-orange attributes and ornaments are flat painted ochre, without a visible metallic reflection.
- **Verdict: pass.** No genuine visible defect found.

### Stanza 6 — landscape v004

- **Candidate SHA-256:** `7fda12356a6ac72491788651d0b2e5ff2994175e6b39e9fbd2ff1a33ca540c32` (verified `OK`). Native size: 1671 × 941.
- **Inspection finished:** 2026-12-07T04:26:13Z.
- **Anatomy:** Bhattathiri and three distinct worshippers form a connected group; no duplicated or fused people. Small background details are not all individually resolvable, but none visibly appears wrong.
- **Faces:** Four distinct, coherent faces; Bhattathiri remains clean-shaven with age lines and ash markings. No malformed or duplicated face.
- **Hands/feet:** The prominent open singing hand shows four fingers and a thumb. The second hand is overlapped by the gesture and is not separately countable. One exposed foot shows five toes; the other is obscured by the folded seated pose. Smaller worshippers' digits are too small to resolve at native size, with no visible defect.
- **Clothing and cast:** Bhattathiri wears his cream dhoti, sacred thread and beads. Three other modestly dressed worshippers are present, matching the maximum of three supporting figures. Bare male torsos are ordinary traditional dress. A tulasi plant, lamp and set-aside worldly objects are visible.
- **Text/signature artifacts:** None seen, including around the cloth, ground, bowls, fruit, and corners.
- **Scene and reference fidelity:** Open-air chanting near a lamp and tulasi, with worldly objects set aside, matches plan entry 6. Photo 006 is a general Kali-yuga collage and does not prescribe literal framing.
- **Character/deity contract:** No deity image is present. Bhattathiri's skin patch at `(455,230,20,20)` has RGB median `(200,101,38)`, `R-B=162`; his face and other exposed skin visibly read orange-copper and are above the bound tolerance.
- **Verdict: needs-fix.** Orange-copper skin is conspicuous on the central devotee and other exposed people; sample region `(455,230,20,20)`.

### Stanza 7 — landscape v004

- **Candidate SHA-256:** `4e45317c5448e08d9d66847e6c118babda171d1108f9d7ab73405cb530b150a5` (verified `OK`). Native size: 1670 × 942.
- **Inspection finished:** 2026-12-07T04:26:22Z.
- **Anatomy:** The small but distinct standing Bhattathiri has connected, naturally proportioned limbs; no extra or missing limb is visible.
- **Faces:** One coherent face with the contract's ash stripes and central mark.
- **Hands/feet:** Joined hands show four distinct front fingers; thumb and second hand are hidden in the prayer pose. Both feet are visible; five toes can be seen on each. No digit defect.
- **Clothing and cast:** Cream dhoti, sacred thread and beads; no other human figure. A small shrine is present.
- **Text/signature artifacts:** No labels, words, signature, logo, or watermark anywhere in the landscape.
- **Scene and reference fidelity:** Multiple winding rivers, green/ochre terrain, temple-town cues and a distinct praying Bhattathiri match plan entry 7. The mapped photo 007 is a labeled map that includes Vaigai, as disclosed by the plan's caption mismatch. The candidate contains only unlabeled waterways and does not claim that Vaigai is canonical.
- **Character/deity contract:** The figure's skin patch at `(430,285,12,12)` has RGB median `(182,92,29.5)`, `R-B=152.5`. Though small in the full composition, its exposed skin visibly reads orange-copper and is above the bound tolerance. The small figure's detail size does not create an anatomy defect; no ambiguous limb error is visible.
- **Verdict: needs-fix.** Orange-copper skin is visible on the figure at approximately x=390–500, y=255–520; sample region `(430,285,12,12)`. The disclosed Vaigai reference mismatch is present; it is not an additional defect.

### Stanza 9 — landscape v003

- **Candidate SHA-256:** `a57cb503a261df0ce207f91a3906f67d554e9db1faa2b015c03c7252fc12c56e` (verified `OK`). Native size: 1670 × 941.
- **Inspection finished:** 2026-12-07T04:26:32Z.
- **Anatomy:** Bhattathiri is a connected seated figure with folded legs. No duplicated body or visible limb anomaly.
- **Faces:** One coherent clean-shaven face with horizontal ash and central forehead mark consistent with the shared character contract. No malformed face.
- **Hands/feet:** Joined hands show four distinct front fingers; thumb and other hand are hidden by the pose. One exposed foot shows five toes; the other is tucked under the folded legs. No visible digit defect.
- **Clothing and cast:** Cream dhoti, sacred thread and prayer beads; bare upper torso is ordinary traditional dress. No other human or deity figure.
- **Text/signature artifacts:** No text, manuscript lettering, labels, signature, logo or watermark. The closed scripture is blank.
- **Scene and reference fidelity:** The eight separate symbols are present: water vessel, closed scripture, lamp, tulasi leaves, pale sacred clay, black sacred stone, fasting bowl, and prayer beads. The objects are balanced around the devotee and none bears writing. Photo 009 uses text beside a devotional form; the candidate follows the plan's text-free object interpretation.
- **Character/deity contract:** Bhattathiri's skin patch at `(795,150,20,20)` has RGB median `(208,104,38)`, `R-B=170`. Face and torso read orange-copper, well above the amendment's approximate ceiling. The central forehead mark is the single mark disclosed by his character contract.
- **Verdict: needs-fix.** The orange-copper skin is conspicuous on face and torso; sample region `(795,150,20,20)`.

## Recommendation and status

Request new candidate versions for stanzas 1, 3, 4, 6, 7 and 9 to correct the visibly orange/copper human skin. Stanzas 2 and 5 pass this independent visual review on their exact listed checksums. These findings are not artwork approval; all candidates remain unapproved and no approval manifest was changed.

Captain-call inventory for this review: **empty**. The pending captain art approval is the standing state, not a decision raised by this review. The disclosed reference mismatch and the skin redraw recommendations require no captain choice.

## Evidence and commands

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d092-review-v2/expected.sha256'` — all eight selected candidate lines reported `OK`.
- `sha256sum <the eight frozen contract paths>` — produced the matching contract hashes listed above; `sha256sum` of `reference-map.json` and `photo-captions.txt` produced the recorded source hashes.
- `sha256sum <the eight selected candidate paths>` — produced the exact candidate hashes recorded per section.
- `/usr/bin/magick identify -format '%f %wx%h\n' <the eight selected candidate paths>` — all candidates are native landscape images at approximately 1670 × 941.
- `/usr/bin/magick <candidate> -crop 'WxH+X+Y' +repage -depth 8 RGB:-`, with a small Python standard-library median calculation over the raw RGB pixels, produced the skin patch values listed per image. Enlarged inspection crops and the reference comparison sheet were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/.review-scratch/`.
- No project file, candidate, master, or approval manifest was changed. No artwork was generated or edited.
