# Independent visual review — Dasakam 91 landscapes

Review pass: 2026-12-06. I independently inspected the full native-resolution frame and focused, read-only crops for each selected candidate, then compared it with the frozen plan, bound character/series contracts, mapped reference JPEG, and canonical stanza. This review is tied to the exact candidate checksum and frozen plan checksum below. It does not approve artwork or update any approval manifest; all four remain unapproved.

## Evidence and binding

The required command `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d091-review-a/expected.sha256'` returned `OK` for all four candidates:

| Stanza | Candidate | SHA-256 |
| --- | --- | --- |
| 1 | `artifacts/d091/s001/landscape/candidate-v004.png` | `747180052338c4d4f4402ef3ba882090a25520d6e3d57485caa036d0acf72d1c` |
| 2 | `artifacts/d091/s002/landscape/candidate-v003.png` | `65f52b1e91d30f5042231da9ba00b0dd59ac8abc337c9f3d2d494efc40c96432` |
| 3 | `artifacts/d091/s003/landscape/candidate-v003.png` | `98b3f5a4d1890823903a4a71ea6f4e18d14c83ad3488156c8f3c34225e2f41ea` |
| 4 | `artifacts/d091/s004/landscape/candidate-v003.png` | `fafa46c17c2c8827a958d041783177c48a2cdf38e1abb8093209465807416a09` |

Every frozen contract file matched its expected SHA-256. Hashes of the exact bytes read:

| Contract | SHA-256 |
| --- | --- |
| `data/d091-production/review-contract-a/art/plans/d091.json` (final plan) | `0b88fde72df85fcb24fedab9662b67256605d5c5f520e722ce5b21dea1cce918` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Read-only source hashes: `content/sources/d091/reference-map.json` = `aa618c635e7e630a67ce46ccc6b5f8bb151790ac537bd27f341c8a49545fbe7b`; the requested `content/sources/d091/photo-captions.txt` does not exist in the assigned checkout (the existence check returned 1), so it has no hash to report. The frozen plan itself contains the per-stanza reference assessment and caption anchors. Mappings checked in reference-map.json lines 12–47: stanza 1 → 001.jpg, 2 → 002.jpg, 3 → 003.jpg, 4 → 004.jpg. The numbered JPEGs were present in both the assigned checkout and OneDrive.

Relevant source locations: final plan stanza rows and scene briefs are at lines 41–88 (s1), 90–137 (s2), 139–186 (s3), and 188–235 (s4); their reference assessments are at lines 58, 107, 156, and 205. Canonical stanza rows are in `content/daskams/d091.json` at lines 16, 33, 50, and 67. The series amendment's skin acceptance condition is lines 8–15. Krishna v002 face, skin, costume, forehead, crown, and anatomy rules are lines 7–14; the base series palette and no-text rules are in series.json lines 3–49. Bhattathiri continuity markers are in character.json lines 19–23; the sage grouping contract is sages/character.json lines 6–18.

Commands and inspection method: read the referenced plan, bibles, source content, and map; ran `sha256sum -c` on the provided list and `sha256sum` on the named frozen/source files; used `file` to confirm native PNG dimensions (1672×941, 1670×941, 1672×941, 1670×942); opened each full image and each mapped JPEG with the image viewer; made non-destructive crops and one 4× detail enlargement under `.review-scratch/d091/` in the assigned worktree using ImageMagick `magick -crop ... +repage` with explicit output paths. Scratch files are not under artifacts/ or intake/. The orange/brown measurements below use a 40×40 skin-only patch in each candidate; a short script parsed ImageMagick pixel output and calculated the median of per-pixel R−B differences. No tests or edits to project/approval files were made.

## Candidate reviews

### Stanza 1 — v004

Inspection finished: **2026-12-06T22:03:27Z**  
Candidate checksum: **747180052338c4d4f4402ef3ba882090a25520d6e3d57485caa036d0acf72d1c**

- **Anatomy:** Krishna has one face, two connected arms, two legs, and ordinary proportions; no duplicate or fused person. Bhattathiri's visible limbs connect naturally. No accidental cut-off at the frame.
- **Faces:** Both faces read cleanly; Bhattathiri's closed eyes fit the devotional pose. Krishna's face is calm and the small U-shaped forehead namam is allowed.
- **Hands/feet:** Bhattathiri's joined hands show five fingertip ends on each overlapping hand without a visible digit defect. Krishna's raised palm has five digits; his resting hand is partly over the dhoti with no visible malformed digit. Both Krishna feet show five toes each. Bhattathiri's rear kneeling foot is small and partly overlapped; no wrong toe shape is visible.
- **Clothing and cast:** Krishna's yellow dhoti, muted red-orange shawl, low band with single upright feather, and restrained painted ornaments fit the bound youth contract. Bhattathiri's cream dhoti, sacred thread, beads, ash marks, and bare upper torso are ordinary traditional dress. No unexpected cast member.
- **Text/signature artifacts:** None seen in the ground, water/foliage, or corners; no caption, signature, logo, or watermark.
- **Scene and reference fidelity:** The map/photo shows a woman worshipping Krishna's feet. The plan explicitly limits that photo to the worship relationship and says it does not show fear or the steady path. The candidate preserves the worship theme and includes a winding path, but Bhattathiri is kneeling at the shrine with joined hands; he is not walking steadily with eyes closed and holding prayer beads as the plan requires. The beads are worn at his neck, not held. This is visible in the main figure region around x=170–690, y=230–910. The required steady-walk action and held beads are absent, so the stanza's specific fearlessness/path idea is not expressed.
- **Character/deity contract:** Krishna is deep matte indigo-blue with allowed namam and youthful features. Bhattathiri's skin patch at x=430–469, y=500–539 has median R−B **154** and reads orange/copper rather than warm brown; this exceeds the captain's bound tolerance and is visible across face, torso, and arm.
- **Verdict: needs-fix.** Orange/copper skin is a clear contract defect; the missing walking action and held beads are a separate plan defect.

### Stanza 2 — v003

Inspection finished: **2026-12-06T22:03:30Z**  
Candidate checksum: **65f52b1e91d30f5042231da9ba00b0dd59ac8abc337c9f3d2d494efc40c96432**

- **Anatomy:** Bhattathiri and Krishna each have ordinary attached human anatomy; no malformed or duplicated person is visible. The two distant path figures are too small to resolve digits, with no visible wrong limb shape. Neither main figure is cut off.
- **Faces:** Main faces are legible and unmalformed. Krishna's forehead mark is a modest U-shaped namam.
- **Hands/feet:** Bhattathiri's joined hands show five fingertip ends on each hand; Krishna's open palm shows five digits and his resting hand has no visible defect. Krishna's forward foot shows five toes. His side-on rear foot has only a few toe separations resolvable in the close crop; the remaining toes overlap at this view, with no clearly wrong contour at native size.
- **Clothing and cast:** The yellow dhoti, muted red-orange shawl, single low feather band, and simple painted ornaments fit Krishna's contract. Bhattathiri's cream dhoti, thread, beads, and bare torso are ordinary traditional dress. Two anonymous people remain distant and carry no caste/status markers.
- **Text/signature artifacts:** None seen, including on the courtyard ground or in the corners.
- **Scene and reference fidelity:** Photo 002 shows a person immersed in water before radiant Krishna. The plan discloses the mismatch and asks for a quiet daily-life offering. The candidate depicts Bhattathiri praying in a courtyard, a work basket, offerings, Krishna receiving with an open palm, and two distant people; it follows the planned re-composition and the canonical offering theme.
- **Character/deity contract:** Krishna is blue, youthful, two-armed, and in contract costume. Bhattathiri's 40×40 shoulder patch at x=390–429, y=480–519 measures median R−B **123**, within the numeric bound, but the skin visibly reads orange/copper across face and shoulder rather than natural warm brown; appearance condition fails.
- **Verdict: needs-fix.** The measured value is below the numeric ceiling, but the visible orange/copper skin fails the appearance condition.

### Stanza 3 — v003

Inspection finished: **2026-12-06T22:03:33Z**  
Candidate checksum: **98b3f5a4d1890823903a4a71ea6f4e18d14c83ad3488156c8f3c34225e2f41ea**

- **Anatomy:** Bhattathiri and Krishna have connected, ordinary anatomy with no duplicated or fused bodies. No person is cut by the frame.
- **Faces:** The main faces are legible and unmalformed. Krishna has a small U-shaped namam, not an extra forehead stroke.
- **Hands/feet:** Bhattathiri's joined hands show five fingertip ends on each hand. Krishna's open hand shows five digits; his lap hand shows four fingers and an attached thumb edge, without a visible defect. Krishna's two feet each show five toes; Bhattathiri's visible foot has five toe ends.
- **Clothing and cast:** Both main figures are clothed in ordinary traditional dress. Krishna's low band and single feather, yellow dhoti, muted shawl, and restrained painted jewelry meet the character rules. No extra cast member or duplicate Krishna appears.
- **Text/signature artifacts:** None seen on the water, ground, or frame corners.
- **Scene and reference fidelity:** Photo 003 depicts radiant flute-playing Krishna over a meditating figure in a cosmic cloudscape. The plan explicitly says it only suggests meditation and rejects the rays/cloud style as guidance. The candidate follows the planned quiet prayer scene: one Krishna, Bhattathiri, paired lotus/pot forms with reflections in a pool, a dark separating edge, and a shared calm horizon. No literal second Krishna or photographic/cosmic treatment is copied.
- **Character/deity contract:** Krishna is deep blue and within the one-face/two-arm youth contract. Bhattathiri's torso patch at x=170–209, y=490–529 measures median R−B **140**; despite being within the approximate numeric allowance, face and body visibly read orange/copper, so the warm-brown appearance condition fails.
- **Verdict: needs-fix.** The human skin appearance is a visible contract defect; no other clear defect was found.

### Stanza 4 — v003

Inspection finished: **2026-12-06T22:03:35Z**  
Candidate checksum: **fafa46c17c2c8827a958d041783177c48a2cdf38e1abb8093209465807416a09**

- **Anatomy:** Four distinct seated devotees are present; their limbs attach naturally. No duplicate or fused person is evident. The central Bhattathiri's visible foot has five toe ends. The elder speaker's gesturing hand has five digits. Small shrine Krishna details are miniature and do not resolve all digits, with no wrong shape visible at that scale.
- **Faces:** The four human faces are distinct and readable. The speaker is bearded and elder; Bhattathiri is the older clean-shaven central listener. The miniature shrine Krishna's face is too small for detail inspection but shows no clear malformed feature.
- **Hands/feet:** The speaking elder's open palm has five digits; the seated Bhattathiri's resting hand has five visible fingers. Joined hands on the left and right devotees have five fingertip ends on the front hand each, with the second hand partly overlapped. Bhattathiri's visible foot has five toes; other seated feet are partly covered by dhotis and overlap naturally, with no visible wrong digit.
- **Clothing and cast:** The few devotees sit under the broad tree, with one elder speaking and Bhattathiri listening. Bare male upper torsos are ordinary traditional dress. The central beads and cream dhoti, saffron/cream clothing on the others, and shrine image fit the gathering. No royal crowd or palace presentation.
- **Text/signature artifacts:** None seen in foliage, ground, or corners.
- **Scene and reference fidelity:** Photo 004 shows Krishna among a large crowd of devotees in a temple-town setting. The plan acknowledges the broad devotional-company match and calls for a smaller listening exchange. This candidate has four distinct people, the speaking/listening relationship, broad tree, and small Krishna shrine image; it follows the planned recomposition.
- **Character/deity contract:** The shrine Krishna is a small blue two-armed figure with a single feather and yellow dhoti, consistent at its scale. Bhattathiri's chest patch x=520–559, y=500–539 measures median R−B **145**; the elder speaker's arm patch x=930–969, y=550–589 measures **145**. Human skin across all four people visibly reads orange/copper, not warm brown; the appearance rule fails.
- **Verdict: needs-fix.** The copper-orange human skin is a visible contract defect.

## Recommendation and captain-call inventory

Regenerate all four selected landscapes with human skin that reads warm brown under the bound amendment. For stanza 1, also recompose Bhattathiri as walking steadily while holding the prayer beads, preserving the worship and winding-path scene. Do not copy the source photos' mismatched content. Keep every candidate unapproved until the user explicitly approves.

No unresolved captain choice was raised by this independent review. The already-pending captain art approval is the standing workflow state and is not a call created by this report. Captain-call inventory for this review: **empty**.

## Completion evidence

The candidate checksum verification, contract hashes, source-map hash, native dimensions, source photo checks, and review observations above are the evidence for this report. No prior D091 review reports or producer review records were read.
