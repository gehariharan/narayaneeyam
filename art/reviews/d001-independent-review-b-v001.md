# D001 landscape independent visual review

## Scope and method

I independently inspected the four selected landscape candidates at native resolution and in enlarged detail crops, including faces, hands, feet, torsos, elephant anatomy, image edges, and lower corners. The crops were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/.review-scratch/d001-review-b/`. Candidate and reference files were read-only. No candidate, master, source text, or approval manifest was changed. Nothing in this report approves artwork.

The provided list was verified verbatim with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d001-review-b/expected.sha256'
```

Every line returned `OK`, including all four candidates and the five frozen contract files. I used `identify -format '%f %wx%h\n'` for native dimensions and `magick ... -crop ... +repage -resize ... <absolute scratch path>` for focused inspection crops. The full image and each detail view were opened individually. I sampled flat skin-only patches with ImageMagick RGB output piped to Python's `statistics.median`, reporting the median per-pixel R−B difference on 8-bit sRGB values.

The reference map and captions were checked at the specified source checkout paths, but neither file exists there; their hashes therefore cannot be produced. The plan itself names `intake/D001/001.jpg` for all four selected stanzas. That numbered photo exists in the intake directory and OneDrive mirror and has the same SHA-256 in both locations. I used that photo for the D001 idol comparison and did not infer any extra stanza-to-photo mapping from the unavailable map/captions files.

The published D001 rendering anchors named by the series bible (`artifacts/d001/s004/landscape/master.png` and `.../s008/.../master.png`) were also inspected for style comparison. The approved Guruvayurappan character sheet named in the plan was inspected for identity and iconography; the bible explicitly reserves D001 images for rendering style and character sheets for identity.

## Exact contract and source hashes

| File read | SHA-256 |
|---|---|
| Frozen final plan `data/d001-production/review-contract-b/art/plans/d001.json` | `70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9` |
| Frozen series bible `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen Bhattathiri contract `.../characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| Frozen Guruvayurappan contract `.../characters/guruvayurappan/character.json` | `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456` |
| Frozen Lakshmi contract `.../characters/lakshmi/character.json` | `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c` |
| `content/sources/d001/reference-map.json` at the specified `/1/narayaneeyam/` path | **Unavailable — file missing** |
| `content/sources/d001/photo-captions.txt` at the specified `/1/narayaneeyam/` path | **Unavailable — file missing** |
| Intake reference `intake/D001/001.jpg` | `47cafd89d2c1f453ca2b41f058109eab43493be7a34e937fc81c0abef8e29bc6` |
| OneDrive mirror `Pictures/Narayaneeyam Studio/intake/D001/001.jpg` | `47cafd89d2c1f453ca2b41f058109eab43493be7a34e937fc81c0abef8e29bc6` |

Contract line references below are to the frozen copies under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d001-production/review-contract-b/`. The plan's selected stanza entries are at lines 17–58 (S1), 62–114 (S2), 194–238 (S5), and 241–290 (S6). The style contract is at series bible lines 5–6, 15–19, 21–24, 26–32, 44–48, and 51–61. Guruvayurappan's identity rules are at character contract lines 18–37; Lakshmi's are at lines 17–33. The source chapter content has the corresponding stanza records at `content/daskams/d001.json` lines 14 (S1), 76 (S2), 126 (S5), and 142 (S6).

## Candidate findings

### Stanza 1 — landscape candidate v004

- **Checksum / dimensions:** `f00f5f2cb923ea42d58cdfd51e8eab111e650e25c1e5b788e5ff8221542edf63`; 1672 × 941 px.
- **Reviewed:** 2026-12-01T20:07:57Z.
- **Anatomy:** The central murti is full-length with the reference's frontal two-arm stance. The elephant sculptures have four visibly connected legs, coherent trunks, ears, and heads. The small devotees show no obvious fused or duplicated bodies.
- **Faces:** The central face is clear, calm, and close to the pale Guruvayur murti in photo 001. Elephant eyes and brows read alert rather than blank.
- **Hands / feet:** The murti's raised open hand shows five fingers; its other hand holds the short attribute naturally. Both murti feet are complete and show five toes apiece. The small devotees' hands are joined or too small for digit resolution; no visible error.
- **Clothing and cast:** Traditional, modest dress. The scene includes the central murti and small worshippers only. A 25 × 25 px skin-only patch on the foreground male devotee at candidate pixels (287,720) measured median R−B **122**; it reads warm brown. The deity's pale ivory-white complexion is correct for this stanza's explicit photo reference, not a warm-brown contract violation.
- **Text / signature artifacts:** No readable text, signature, logo, or watermark is visible. Enlarged lower corners and ground show decorative mural texture only.
- **Scene and reference fidelity:** The pale frontal idol, pointed jeweled headpiece, garlands, pale clothing, arch, and sanctum closely follow intake photo 001 and plan lines 23–40. The left stone elephant lifts its trunk toward the shrine; the right curls its trunk inward/down and turns its head toward the worshipper. Their differing, alert poses read as intentional devotional guardians, satisfying the specific S1 rework note. The full-bleed frame has no outer border.
- **Character / deity contract:** No extra arm, malformed face, exposed or sexualized skin, or undisclosed forehead mark is apparent. The murti's pale tone is plan-required. **Needs-fix:** The overall rendering departs conspicuously from the required matte D001 mural treatment: at approximately x=370–1300, y=0–900, the arch, lamps, gold ornament, and altar have bright specular-looking highlights, glossy gradients, and reflective-gold effects unlike the broad matte fields and painted ochre of D001 S004/S008. These are large central surfaces visible at full-image scale, not a subtle crop-only variation. This contradicts series bible lines 5–6, 19, and 48–60.
- **Verdict: needs-fix.** The guardian poses and idol fidelity pass; the visible series-style mismatch does not.

### Stanza 2 — landscape candidate v006

- **Checksum / dimensions:** `2877f65b1e47dd6b82ec0ff61788c8e0a980a1299c6b20ff006c5639864f47b1`; 1671 × 941 px.
- **Reviewed:** 2026-12-01T20:08:05Z.
- **Anatomy:** The left foreground devotee has an adult, balanced torso and naturally attached legs. Both feet are fully in frame and planted. The three focal devotees are visually separate. The central deity has two arms; no duplicated or fused people are visible.
- **Faces:** The foreground devotee's face, ears, nose, and hair are coherent. The central deity and two right-side devotees have readable, unmalformed faces. Background worshippers are individually separated at their small scale.
- **Hands / feet:** The foreground devotee's two hands hold the pouch with five visible digits on each hand; both bare feet show five distinct toes. The deity's raised open palm shows five fingers; the lowered hand is coherent, and both feet show five toes. Joined or distant hands are too small or occluded for individual digit resolution and show no visible wrong digit. This satisfies the explicit S2 left-devotee correction in plan lines 73–85.
- **Clothing and cast:** Clothing is modest and traditional. The left devotee's 25 × 30 px skin-only torso sample at (235,380) measured median R−B **131** and reads natural warm brown. No exposed skin beyond ordinary dress. The image has the three focal roles (pouch-seeker, kneeling devotee, seated book devotee) plus separated distant worshippers.
- **Text / signature artifacts:** No legible words, logos, signature, or watermark at the corners or on the ground. Surface marks in the lower corners are patterned stonework.
- **Scene and reference fidelity:** The full two-armed deity anchors a devotional scene; the pouch-seeker is separated to the left and the kneeling and seated devotees to the right. Photo 001 is used for the sanctum idol identity; the young deity is deep blue as directed. The composition suggests a contrast between worldly distraction and devotion, though the two symbolic paths are less explicit than the plan's description.
- **Character / deity contract:** Face and blue skin read consistently; the small forehead mark is a traditional U-shaped namam. Hands/feet are not cut off. **Needs-fix:** The rendering has conspicuous glossy, reflective gold and silk-like highlights, especially on the central arch, lamps, deity jewelry and shawl (approximately x=560–1110, y=0–740), unlike the matte S004/S008 D001 anchors. The crown at approximately x=770–900, y=8–175 is a large, visibly tiered tower above the peacock feather; it reads as an oversized tiered crown against the character contract's “tasteful, not oversized” crown rule (lines 20–24). Both are easy to see at full-image scale and violate the series/style and character rules.
- **Verdict: needs-fix.** The left devotee's body and five-toe feet pass; the style and oversized tiered crown fail.

### Stanza 5 — landscape candidate v006

- **Checksum / dimensions:** `71d2a449628a0ff9aab7df37aa050d802f71d106e643357ff6286553179d481e`; 1672 × 941 px.
- **Reviewed:** 2026-12-01T20:08:13Z.
- **Anatomy:** The single deity is full-length and has two coherent arms and legs. No second person, human silhouette, duplicate deity, or creature is visible anywhere in the composition. This satisfies the no-human requirement at plan lines 204–220.
- **Faces:** The single deity's face is clear and serene, with no malformed features.
- **Hands / feet:** Both open hands show five fingers. Both feet show five toes; no limb or digit is visibly fused or missing.
- **Clothing and cast:** Traditional yellow dhoti and red-orange shawl, with no sexualized framing. The only human-like figure is the intended divine form. Deep blue skin reads as blue, not gray or black; no warm-brown measurement applies to this deity.
- **Text / signature artifacts:** No readable text, signature, logo, or watermark; lower corners show only the patterned nature field.
- **Scene and reference fidelity:** The left-to-right latent seed/pattern, awakening lotus/nature forms, and single complete Guruvayurappan form convey the planned symbolic Prakriti initiation. There are no devotees, sages, worshippers, or silhouettes. Photo 001 is listed as a plan reference for the D001 murti identity; the deep-blue youthful form follows the character direction for symbolic scenes.
- **Character / deity contract:** The U-shaped forehead namam is small and traditional. **Needs-fix:** At approximately x=745–900, y=40–210 the deity wears an unmistakably tall, tiered crown that rises above the peacock feather, visibly oversized against the character rule at lines 20–24. The central arch, jewelry, dhoti folds, and lamps (approximately x=535–1120, y=0–900) also use glossy, reflective highlights and high-relief gradients, while series bible lines 5–6, 19, and 48–60 require matte mineral fields and painted ochre instead. These are large focal areas and conspicuous at native/full-image scale.
- **Verdict: needs-fix.** The no-human scene correction passes; the crown and series-style deviations fail.

### Stanza 6 — landscape candidate v004

- **Checksum / dimensions:** `a7f388a0076c4a6754c120b7a22d214bab78ff06512db72303fe792e4ef0d279`; 1672 × 941 px.
- **Reviewed:** 2026-12-01T20:08:21Z.
- **Anatomy:** The full deity has two connected arms and legs and a coherent face and body. The seated devotee has a natural seated torso and limbs. No duplicated figure or fused body is visible.
- **Faces:** The deity's face is clear and calm; the devotee's profile is coherent. Lakshmi is a small but recognizable female form.
- **Hands / feet:** The deity's raised open hand shows five fingers; its lower hand shows five. Both deity feet show five toes apiece. The devotee's visible bare foot shows five toes; his hands rest together in meditation and are not open palms. No limb is cut off.
- **Clothing and cast:** The devotee is modestly dressed in a traditional drape; his bare upper torso is ordinary traditional dress. A 25 × 30 px skin-only torso patch at (280,610) measured median R−B **146**. This exceeds the stated 145 ceiling and, in the full image and enlarged crop, the skin visibly reads orange/copper rather than natural warm brown. This is a genuine visible contract defect. Lakshmi's small face is not large enough for a reliable separate skin-patch measurement; at native size it does not visibly read as a different or malformed complexion.
- **Text / signature artifacts:** No readable text, signature, logo, or watermark; enlarged lower corners show only mat and lotus foliage patterns.
- **Scene and reference fidelity:** Lakshmi is present as a small goddess form integrated in the Lord's central chest ornament at the Srivatsa position, not as a side idol or independent figure. No flanking elephant sculptures appear, distinguishing it from S1. Rain-cloud and blue-lotus comparisons frame the shrine, and the seated meditator remains visible. This meets the specific S6 scene corrections in plan lines 252–265.
- **Character / deity contract:** The deity is deep blue with a calm face and traditional small U-shaped namam; the Lakshmi presence is chest-integrated. **Needs-fix:** The devotee's orange/copper skin at approximately x=280–305, y=610–640 fails the warm-brown limit. Separately, the crown at approximately x=765–900, y=25–195 is a conspicuously tall tiered crown; it appears oversized relative to the character contract's tasteful crown direction. The arch, jewelry, dhoti and lamps (approximately x=300–1220, y=0–850) have pronounced reflective gold and silk-like gloss that conflicts with the matte rendering contract and D001 S004/S008 anchors (series bible lines 5–6, 19, 48–60).
- **Verdict: needs-fix.** Lakshmi placement and elephant omission pass; the visible orange-brown skin, tall crown, and glossy style fail.

## Recommendation and approval state

All four exact candidate versions need revision before they can pass this independent visual gate. Preserve these files and create new versions for any revisions. The scene-specific rework notes are satisfied in the inspected areas: S1's elephants look intentional and devotional; S2's left devotee has correct adult proportions and five toes per foot; S5 contains no human figure except the single divine form; S6 places Lakshmi at the chest and omits the elephants. These positives do not override the per-image defects above.

No artwork approval is inferred or granted. Captain-call inventory for this review is empty: the standing pending captain art approval remains the existing state, and these clear review findings raise no new human choice.
