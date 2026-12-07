# Dasakam 92 selected landscape candidate review

Independent visual review of the selected stanza 8, 9 and 10 landscape candidates. I inspected each original at its native size, then inspected focused crops made with ImageMagick into `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/.review-scratch/d092-review-c/`. I compared each image with its mapped numbered intake photo, the frozen plan, and the applicable character and series contracts. The candidates, references, contract files and source files were read only. No approval manifest was changed. A pass here is independent visual review only; all art remains unapproved.

## Integrity and source evidence

Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d092-review-c/expected.sha256'`. All three lines returned `OK`:

- `artifacts/d092/s008/landscape/candidate-v002.png` — `f20f3723fde207ad29d06bf64223fbb3078f70eb226dcafe2685222e8ac2aa0f`
- `artifacts/d092/s009/landscape/candidate-v002.png` — `a01884b6a3bab5fc5686da147298814b6ff908e0761be1788cd9c42abbbee6dd`
- `artifacts/d092/s010/landscape/candidate-v003.png` — `c0d59ef42b92215b69e51bc641b68c953ac8f56b16d66da8363177b49f60c069`

`identify -format '%f %wx%h\n'` reported candidate dimensions of 1672×941, 1671×941 and 1670×942, respectively. The mapped local intake photos were `008.jpg` (200×250), `009.jpg` (556×720) and `010.jpg` (1189×1192). The plan maps numbered photos one-to-one to the matching stanza (frozen plan lines 21, 328–355, 370–397, 411–438; reference map lines 89–122). The same numbered JPEG set was present in the OneDrive intake directory; I used the worktree copies for inspection.

### Contract and source-file SHA-256 values

Each contract hash below matches the expected value in the task brief. The last two rows are the requested source-file hashes.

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

The plan and scene requirements are in frozen `art/plans/d092.json` stanza 8 lines 328–355, stanza 9 lines 370–397, and stanza 10 lines 411–438. Relevant identity and anatomy clauses are in Parikshit character lines 12–19, personified Kali lines 8–20, Bhattathiri lines 12–25, and Vishnu lines 13–27. The bound skin amendment says skin should read warm brown and accepts values up to about 140 when appearance remains warm brown (series amendment lines 8–13); the task's later captain rule permits up to about 140–145 when it visibly reads warm brown and fails above about 145 or when it reads orange/copper.

For skin measurements, I used ImageMagick on skin-only crop interiors, then viewed each crop to ensure it contained skin rather than cloth or background. Command form: `magick <candidate> -crop <WxH+X+Y> +repage -colorspace sRGB -format 'RGB=%[fx:median.r*255],%[fx:median.g*255],%[fx:median.b*255] R-B=%[fx:(median.r-median.b)*255]' info:`. Values below are 8-bit sRGB channel medians, with R-B computed from those medians.

## Stanza 8 — landscape candidate-v002

- **Candidate:** `artifacts/d092/s008/landscape/candidate-v002.png`; SHA-256 verified above; 1672×941.
- **Reference:** `intake/D092/008.jpg`, mapped by plan line 334 and reference-map line 89. The caption at `photo-captions.txt` lines 57–62 attributes discernment about the essence and good qualities to Kali. The frozen plan explicitly corrects that mismatch: stanza 92-8 describes Parikshit as discerning (plan lines 341–348; canonical stanza in `content/daskams/d092.json` lines 135–150). **The disclosed caption deviation is present.** I judged this candidate against the canonical stanza and plan, not the caption's misattribution.
- **Inspection finished:** `2026-12-07T03:25:40Z` (UTC, `date -u`).
- **Anatomy:** Parikshit is one mature human figure with one face, two attached arms, two legs and ordinary proportions. The subdued personification is a separate single human figure; no fused or duplicated people, extra limbs or malformed anatomy are visible. The shrine icon is small; its four-armed blue deity is coherent at the image's native size.
- **Faces:** Parikshit's expression is composed rather than wrathful. The kneeling figure's face is calm and subdued. Neither face is malformed or cut off.
- **Hands and feet:** Parikshit's raised open hand shows five fingers; his other hand closes around the sword hilt. Both of his visible feet show five toes. The kneeling figure's joined hands are coherent; its visible foot shows five toes. No visible digit error.
- **Clothing and cast:** Cream dhoti and red-ochre drape, narrow beaded crown and painted ochre ornaments read as ordinary restrained royal dress. The subdued figure wears simple earth/olive cloth and is unarmed. The king's bare upper torso is ordinary traditional dress. No sexualised framing or extra cast member.
- **Text/signature artifacts:** None visible in the sky, foliage, water, ground, shrine or corners. No signature, logo or watermark.
- **Scene and reference fidelity:** The sword is drawn and lowered toward the ground; the personification kneels separately at a respectful distance; the small shrine motif is present. This follows the plan's restraint scene rather than literalizing the reference graphic. No attack, injury or menace is depicted.
- **Character/deity contract:** Parikshit and the Kali personification read as warm brown, not orange/copper. Skin-only patch medians: Parikshit crop 15×15 at `(350,315)`, RGB `(153,84,37)`, R-B **116**; Kali crop 20×20 at `(1160,510)`, RGB `(153,85,37)`, R-B **116**. Both pass the bound palette rule. The small shrine deity reads deep indigo-blue; its small scale makes its fingers too small to resolve, which is an observation only.
- **Verdict: pass.** The verdict binds only to the candidate checksum above; it is not art approval.

## Stanza 9 — landscape candidate-v002

- **Candidate:** `artifacts/d092/s009/landscape/candidate-v002.png`; SHA-256 verified above; 1671×941.
- **Reference:** `intake/D092/009.jpg`, mapped by plan line 375 and reference-map line 100. Caption #9 broadly aligns with eight accessible aids to liberation (`photo-captions.txt` lines 64–69). The reference includes labels and a deity image; the plan says to show eight devotional objects without text or a deity (plan lines 382–390). The candidate follows that scene contract.
- **Inspection finished:** `2026-12-07T03:20:36Z` (UTC, `date -u`).
- **Anatomy:** Bhattathiri is one older human figure with one face and two attached arms. His legs are folded naturally; no fused or duplicated person or other malformed anatomy is visible.
- **Faces:** The face is clean-shaven and composed, with the plan's sacred-ash stripes and central mark. It is not malformed or cut off.
- **Hands and feet:** Joined hands are coherent. The single unobstructed foot visible at original-image pixels approximately `x=940–980, y=640–700` has **four distinct toe ends** in the enlarged crop; no fifth toe is drawn. This is a visible missing-digit defect on the main figure, not a miniature detail. The other foot is obscured by the crossed-leg pose and cannot be separately counted.
- **Clothing and cast:** Cream dhoti, sacred thread and prayer beads; bare male upper torso is ordinary traditional dress. No other person or deity is present, as required. No exposed skin beyond ordinary dress or sexualised framing.
- **Text/signature artifacts:** The scripture is closed and bears no lettering. No readable text, signature, logo or watermark is visible on the objects, ground, foliage, river or corners.
- **Scene and reference fidelity:** The eight distinct symbols are visible: river vessel, closed scripture, lamp, tulasi leaves, pale sacred clay, black sacred stone, fasting bowl and prayer beads. Bhattathiri is centered with the symbols arranged in a clear foreground arc. The layout uses the reference's devotional-object context without copying its labels or deity image.
- **Character/deity contract:** Skin-only patch crop 25×25 at `(685,270)` has RGB median `(182,94,39)`, R-B **143**. It reads warm brown in the full image, not orange/copper, and is within the task's up-to-about-145 appearance-qualified range. The clean-shaven older identity, shaved scalp with rear tuft, ash marks and modest clothing are consistent with Bhattathiri's contract.
- **Verdict: needs-fix.** The four-toe foot is at the coordinates above; a viewer can see the missing fifth toe on the main figure at full image size. The verdict binds only to the candidate checksum above; it is not art approval.

## Stanza 10 — landscape candidate-v003

- **Candidate:** `artifacts/d092/s010/landscape/candidate-v003.png`; SHA-256 verified above; 1670×942.
- **Reference:** `intake/D092/010.jpg`, mapped by plan line 417 and reference-map line 111. Caption #10 aligns with surrender and release from obligations (`photo-captions.txt` lines 71–76). The reference is used as devotional context; the frozen plan controls the particular scene (plan lines 424–435).
- **Inspection finished:** `2026-12-07T03:25:51Z` (UTC, `date -u`).
- **Anatomy:** Bhattathiri is one older human figure with one face, two attached arms and two legs. Vishnu has one face and exactly four attached arms, with no extra or missing limb. The deity's four attributes (discus, conch, mace and lotus) remain distinct. No duplicated or fused figure.
- **Faces:** Bhattathiri is clean-shaven with the expected shaved scalp, rear tuft and horizontal ash marks with a central mark. Vishnu has a serene face and a small U-shaped namam. Neither face is malformed or cut off.
- **Hands and feet:** Bhattathiri's joined hands are coherent. Vishnu's hands hold the four attributes; fingers partly obscured by the held objects are too occluded to count individually, with no visible malformed hand. The visible discus-support hand is coherent. Vishnu's two feet each show five toes. Bhattathiri's foreground foot shows five; the other is overlapped and its digits are not fully resolvable.
- **Clothing and cast:** Bhattathiri wears a cream dhoti, sacred thread and modest beads; the bare upper torso is ordinary traditional dress. Vishnu's cream, ochre and maroon garments and painted ochre sacred ornaments remain matte, with no metallic reflection. No other person appears.
- **Text/signature artifacts:** No text, signature, logo or watermark is visible in the niche, foliage, floor, corners or other areas.
- **Scene and reference fidelity:** Bhattathiri kneels in surrender before one Vishnu. The large heart-shaped shrine niche is present, and the scene reads as a quiet devotional refuge. It re-composes the reference rather than copying its close-up.
- **Character/deity contract:** Bhattathiri skin-only patch crop 15×15 at `(390,650)` has RGB median `(179,86,36)`, R-B **143**. It reads warm brown, not orange/copper, and falls within the task's appearance-qualified range. Vishnu reads deep muted indigo-blue. The four-arm iconography matches the D027 scene contract. His crown and painted ornaments read as conventional sacred iconography in this mural, with no metallic shine or distinct excess beyond the restrained-ornament clause.
- **Verdict: pass.** The verdict binds only to the candidate checksum above; it is not art approval.

## Recommendation and captain-call inventory

Hold stanza 9 candidate-v002 from advancement until a new candidate corrects the visible four-toe foot; preserve this version and checksum as reviewed evidence. Stanza 8 candidate-v002 and stanza 10 candidate-v003 pass this independent visual gate and may be presented for human art review. None of these findings approves artwork or changes `art/approved/`.

I inventoried this report and its review surface for unresolved questions belonging to the captain. **The captain-call inventory is empty.** The pending human art approval remains the existing standing state and is not a decision raised by this review.
