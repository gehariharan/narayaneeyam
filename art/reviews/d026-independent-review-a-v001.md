# D026 independent visual review

## Scope and method

I independently reviewed the ten selected landscape candidates, each at full native resolution and in focused crops for faces, limbs, hands, feet, ornaments, and contact between figures. Numbered intake photos were opened individually as references; the same 14 `.jpg` files in the OneDrive intake directory were SHA-256 identical to the worktree copies. Enlargements and crops were written only under the worktree's `.review-scratch/d026/` directory. No source image, candidate, contract, content file, or approval manifest was changed. Existing review records and producer-review contents were not read.

All ten selected candidate checksums, the reference-map and caption files, and all frozen contract files passed the supplied `sha256sum -c` list. The findings below are bound to the exact final plan bytes, SHA-256 `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`, and to each candidate's exact SHA-256. They are independent review findings, not producer observations or artwork approval. All artwork remains unapproved.

### Files and contract hashes actually read

| File | SHA-256 |
|---|---|
| Frozen final plan `data/d026-production/review-contract-a/art/plans/d026.json` | `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6` |
| Frozen series bible `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen Agastya character contract `.../characters/agastya/character.json` | `cddbcf389e760f25358eb8183b8ffbadb1709c8e6095b83b311b0ab15b6eaef7` |
| Frozen elephant-herd contract `.../characters/d026-elephant-herd/character.json` | `58d5e2093a33b0cedac25b420304583db0c559885e5a30af52660f7a19cb2d49` |
| Frozen Huhu contract `.../characters/d026-huhu/character.json` | `49c294f6a79a347f49d2e186cf72b6167f9a37fc42c0e56e6fb2f17440d06245` |
| Frozen Indradyumna contract `.../characters/d026-indradyumna/character.json` | `4a05a8ee2855c1549fe0159bf2b53cefb924c4f3f0ca73a9a947a0f470f600b2` |
| Frozen Garuda contract `.../characters/d027-garuda/character.json` | `af32201021f10c221be88f790e6aade6717902f6933458ce31249f6228ad51bb` |
| Frozen Vishnu contract `.../characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| Worktree `content/sources/d026/reference-map.json` | `a06aeab5f7f60e273da82381b637e4b62f63fdbd6463377704489f039bf71519` |
| Worktree `intake/D026/photo-captions.txt` | `a8ff78ed331691af4f5e595c34881cb7bd25691dee9487698fe7fde2aec5d657` |

The plan's relevant scene requirements are at lines 99, 140, 180, 220, 261, 301, 340, 382–383, 425–429 and 466–469. Reference deviations are disclosed in the plan's continuity/reference audit and stanza guidance (plan lines 36–60, 136–139, 257–260, 337–339 and 463–465). The character checks use the frozen contracts: Agastya lines 14–20; elephant herd lines 16–24; Huhu lines 17–27; Indradyumna lines 17–31; Garuda lines 14–26; Vishnu lines 14–31; and series style/palette/global avoids at series lines 6–61. Canonical stanza identities are in `content/daskams/d026.json` lines 16, 33, 50, 67, 84, 101, 118, 135, 152 and 169. The mapping/caption hashes above bind the reference files; the mapped photos were also visually checked.

### Verification and inspection evidence

Commands run:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-review-a/expected.sha256'` — all 10 candidate, map/caption, and frozen-contract entries reported `OK`.
- `sha256sum <each selected candidate>` and `sha256sum <each frozen contract>, reference-map.json, photo-captions.txt` — actual values recorded above and below.
- `identify -format '%f %wx%h\n' <selected candidates>` — every candidate is landscape-sized at 1672×941, except stanza 2 at 1671×941.
- `view_image` — all ten full candidate images and all 14 numbered intake reference photos were opened; focused crops/enlargements were created with `magick ... -crop ... <absolute .review-scratch/d026 output>` and inspected. The OneDrive copies were compared with per-file SHA-256 and all 14 matched their worktree counterparts.
- Skin measurements used 24×24 skin-only pixel patches and the median of per-pixel `(R − B)` values, obtained by reading ImageMagick `txt:-` output. Coordinates below are from the candidate's top-left pixel.

## Candidate findings

### Stanza 1 — `candidate-v003.png`

- **Version / candidate SHA-256:** v003 — `93eb665306b1678f58171513381e5c273a5bff856fb992203232e6657acf7fa3`
- **Dimensions / review finished:** 1672×941 — `2026-12-01T01:39:08Z`
- **Plan SHA-256 binding:** `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- **Anatomy:** King and sage are distinct, naturally proportioned people with no fusion or duplicate. The sage's raised hand is attached and has five visible digits; his staff hand is closed around the staff. No malformed face is visible.
- **Faces:** Both faces are clear. Undisclosed forehead marks are visible: the king has a white U-shaped mark at approximately x1035–1075, y230–275; Agastya has horizontal white strokes at approximately x285–320, y185–210. Neither mark is specified by this plan or the character contracts. These are visible face details, not ambiguous texture.
- **Hands / feet:** The king's joined hands are not an open-hand pose and show no obvious malformed digit. Each of his two visible bare feet at approximately x910–1020, y830–890 and x1280–1400, y830–890 has four visible toe ends, not five. The toes are individually large enough to resolve in the focused crop. Agastya's feet show no equally clear count defect at native size.
- **Clothing and cast:** Modest traditional dress, bare male upper torsos, and bead ornaments are observations. Indradyumna's red/cream drape and arm beads depart from the character contract's requested simple ochre ascetic cloth, but are not palace regalia or exposure defects.
- **Text / signature artifacts:** No readable text, signature, logo, watermark, or corner/ground/water artifact found.
- **Scene / reference fidelity:** Correctly shows absorbed worship in a hermitage and Agastya arriving at a respectful distance. The disclosed deviation is present in reference `001.jpg` (title-like royal scene with readable name and no Agastya); `001-2.jpg` is the closer encounter reference. Candidate follows the canonical plan and omits text.
- **Character contract / skin:** Both humans read as warm brown. Pixelwise median R−B was 136 for Indradyumna at x970,y410 (RGB channel medians 184,102,48) and 135 for Agastya at x245,y365 (181,100,46). Both are under the 145 ceiling and visually read warm brown. The forehead marks and missing king toe on each foot are defects.
- **Verdict: needs-fix.** Remove the undisclosed forehead marks and correct the visible four-toe king feet to five digits each.

### Stanza 2 — `candidate-v002.png`

- **Version / candidate SHA-256:** v002 — `cfdee090625588f3de1ddfa7d44c5b80d7b4d40628d83b68a09011343fbb966e`
- **Dimensions / review finished:** 1671×941 — `2026-12-01T01:39:09Z`
- **Plan SHA-256 binding:** `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- **Anatomy:** One complete elephant stands in the foreground; head, trunk, ears, tail and attached legs read coherently. Agastya recedes on the path with two legs; his back is turned and no face is shown. No duplicated human king, fused bodies, or malformed face is visible. The small elephant foot nail marks are animal anatomy and do not show an obvious defect.
- **Faces:** Elephant eye and muzzle are clear; Agastya's face is naturally turned away.
- **Hands / feet:** The sage's staff hand is closed; his visible fingers and feet are too small/turned to support a reliable five-digit count at native size, with no visible wrong digit. No open human hand is shown.
- **Clothing and cast:** One sage and one elephant; restrained ochre robes and no exposed or sexualized body.
- **Text / signature artifacts:** No readable text, signature, logo, watermark, or artifact in corners, ground, water or foliage.
- **Scene / reference fidelity:** Shows the curse's aftermath without magic effects: Agastya departing, Gajendra beside a lotus shrine, with no duplicated king. The mapped primary and extra photographs support the elephant episode; no disclosed mismatch applies to stanza 2.
- **Character contract / skin:** The elephant is muted warm gray and its devotional gaze is legible. Agastya's exposed forearm patch at x1460,y250 has median R−B 125.5 (channel medians 156.5,110.5,65); it reads natural warm brown. His back-facing pose leaves forehead marks unobservable.
- **Verdict: pass.**

### Stanza 3 — `candidate-v001.png`

- **Version / candidate SHA-256:** v001 — `36e5abfb7fdd3e48c3f3fd3df6e14cba6eaadbe86ae012fbe7d4dcef21b7cd1b`
- **Dimensions / review finished:** 1672×941 — `2026-12-01T01:39:10Z`
- **Plan SHA-256 binding:** `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- **Anatomy:** One large elephant and two smaller distinct companions are visible. Each has one head, one trunk and coherent attached legs; the companions' trunks touch the leader naturally. No duplicate or fused elephant and no malformed face is visible. Toenail marks are small and animal-specific.
- **Faces:** The three elephant faces are distinct and proportionate.
- **Hands / feet:** No human hands or feet occur. Elephant feet remain connected; no visibly wrong limb or trunk.
- **Clothing and cast:** Animal-only cast as planned; no clothing issue.
- **Text / signature artifacts:** No text, signature, logo, watermark or ground/water artifact found.
- **Scene / reference fidelity:** Shows the leader playing among companions on layered Trikuta forms with a pale distant waterline. Reference `003.jpg` is a multi-elephant panorama; the selected scene is a clear stanza-specific view.
- **Character contract:** Gajendra and herd forms are coherent and distinct. The rendering is lighter and more finely textured than the other matte candidates, with weaker dark contours; it remains a matte earth-tone mural and this style difference is an observation, not a listed viewer-visible defect.
- **Verdict: pass.**

### Stanza 4 — `candidate-v001.png`

- **Version / candidate SHA-256:** v001 — `29beaeb1bbea267a450fa46c9404dfaf2717cccfe4fb03eedb54e88ec31b8dda`
- **Dimensions / review finished:** 1672×941 — `2026-12-01T01:39:11Z`
- **Plan SHA-256 binding:** `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- **Anatomy:** Gajendra and the three smaller herd elephants have coherent heads, trunks, ears and attached legs. The drinking trunk is continuous into the central elephant's face; the resting elephant's bent legs remain attached. No malformed faces, fused bodies or duplicate animals.
- **Faces:** All visible elephant faces are recognizable and proportionate.
- **Hands / feet:** No human hands or feet occur. Visible elephant feet have coherent animal nail marks; no limb error is visible.
- **Clothing and cast:** Gajendra plus three distinct herd elephants, within the character contract's two-or-three companion range. No human or clothing issue.
- **Text / signature artifacts:** No text, signature, logo, watermark or artifact in foliage, ground, water or corners.
- **Scene / reference fidelity:** Gajendra stands at the lake with herd members drinking/resting; dry ochre rocks and foliage show heat without rays. This agrees with the mapped lake reference `004.jpg` and canonical scene.
- **Character contract:** Gajendra remains larger and distinct; herd animals remain behind/beside him with muted gray paint. Earth-tone matte style and dark contours are present.
- **Verdict: pass.**

### Stanza 5 — `candidate-v001.png`

- **Version / candidate SHA-256:** v001 — `93b87dc3987c4c91ecbeb0cd9b87fd195e5b3793659a9735b23bc2f09dd3fc03`
- **Dimensions / review finished:** 1672×941 — `2026-12-01T01:39:12Z`
- **Plan SHA-256 binding:** `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- **Anatomy:** Elephant and crocodile anatomy is coherent: four visible elephant legs with one raised near foot, one trunk and two tusks; the crocodile has one head, attached legs and a continuous tail. No duplicate body or malformed face.
- **Faces:** Elephant face is clear; crocodile eye and jaw are coherent.
- **Hands / feet:** No human hands or feet. The key elephant foot is at approximately x660–810, y700–790.
- **Clothing and cast:** Only Gajendra and crocodile Huhu appear; no human Gandharva appears prematurely.
- **Text / signature artifacts:** No text, signature, logo, watermark or water/ground artifacts found.
- **Scene / reference fidelity:** The disclosed primary-reference mismatch is present: `005.jpg` shows a Gandharva-like figure with a crocodile, while `005-2.jpg` shows the foot-grip more directly. The candidate follows the canonical cast, but at the key contact region the foot lies over the crocodile's snout; the jaws do not visibly close around or hold the foot. At full size this reads as overlap or a foot resting on the snout, not the required seizure by the foot.
- **Character contract:** Huhu's crocodile form is distinct and matte; no gore. The missing readable foot-grip is the defect.
- **Verdict: needs-fix.** Recompose the foot/jaw contact so the crocodile visibly grips the foot.

### Stanza 6 — `candidate-v001.png`

- **Version / candidate SHA-256:** v001 — `412653ed0dffbd29e8a6cf3df70b0fb230d5174ce2b2ec20d2d6fb7a7f440ce6`
- **Dimensions / review finished:** 1672×941 — `2026-12-01T01:39:13Z`
- **Plan SHA-256 binding:** `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- **Anatomy:** The crocodile jaw visibly clamps the elephant's raised foot in the water; both animals have coherent attached forms, with no missing or extra limb apparent. No fusion, duplicate or malformed face.
- **Faces:** Elephant and crocodile faces remain distinct and readable.
- **Hands / feet:** No human hands or feet. Elephant foot contact is clear; crocodile legs and tail remain attached.
- **Clothing and cast:** Only Gajendra and Huhu are present; no person or inappropriate exposure.
- **Text / signature artifacts:** No text, signature, logo, watermark or visible artifacts in water, shoreline or corners.
- **Scene / reference fidelity:** Matches the mapped struggle reference `006.jpg`; repeated lotus leaves and shoreline strata suggest long passage of time without lettering or a clock.
- **Character contract:** Muted river-brown/olive crocodile and warm-gray elephant in matte earth tones. No orange human skin is present to measure.
- **Verdict: pass.**

### Stanza 7 — `candidate-v001.png`

- **Version / candidate SHA-256:** v001 — `96e8c8a97edaa448d99d8b644e98e438f61df60b75923f040cc5e174e31d085e`
- **Dimensions / review finished:** 1672×941 — `2026-12-01T01:39:14Z`
- **Plan SHA-256 binding:** `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- **Anatomy:** Gajendra has one head, two ears, one continuous trunk and four attached legs. The raised trunk holds one lotus; no fused or extra limb and no malformed face.
- **Faces:** Eye, ear and muzzle are well formed; tear marks read as exhaustion, not facial damage.
- **Hands / feet:** No human hands or feet. Elephant feet are attached; small nail details are not an observable defect.
- **Clothing and cast:** One elephant only; no inappropriate exposure.
- **Text / signature artifacts:** No written verse, readable text, signature, logo or watermark; no suspicious marks in the water/ground/corners.
- **Scene / reference fidelity:** Shows the planned white lotus offering with upward devotional gaze. The disclosed deviation is present in `007.jpg`, a crowded multi-episode mural that does not clearly show this prayer; the candidate follows canonical stanza 7.
- **Character contract:** Devotional pose and warm-gray elephant remain within contract; matte mural treatment, no rays or beams.
- **Verdict: pass.**

### Stanza 8 — `candidate-v002.png`

- **Version / candidate SHA-256:** v002 — `c717a19653166dacf5edd655765f14714a940301381f3743b0f328380bd498ee`
- **Dimensions / review finished:** 1672×941 — `2026-12-01T01:39:15Z`
- **Plan SHA-256 binding:** `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- **Anatomy:** Vishnu has one head and exactly four attached arms; Garuda has one head, two wings and two attached taloned legs. Gajendra is one coherent elephant; Huhu is partly visible in the water. No duplicated deity, fused bodies or malformed face. The hands holding attributes overlap the objects; no extra or missing arm is visible.
- **Faces:** Vishnu's face is proportionate. An undisclosed white/red U-shaped forehead mark is visible at approximately x590–630, y95–145.
- **Hands / feet:** The resting hand and attribute-bearing hands are attached; the visible hand shapes show no definite malformed digit at native size. Garuda's small talons are too fine to count human digits and show no visible defect.
- **Clothing and cast:** The cast and mounted arrival are correct. Vishnu wears a stepped, three-tier crown and visible earrings, armlets and wrist bangles. These exceed the stanza's simple crown/diadem and one small neck strand rule, which explicitly disallows earrings, armlets and wrist jewellery (plan lines 382–383). The ornaments are visible at full size.
- **Text / signature artifacts:** No readable text, signature, logo, watermark or corner/water artifact found.
- **Scene / reference fidelity:** Strong diagonal arrival on Garuda, with Gajendra and the single crocodile present, matching the mapped `008.jpg` episode and canonical text.
- **Character/deity contract:** Skin reads muted indigo-blue, not a different deity color. The forehead mark and excessive crown/jewellery are the defects.
- **Verdict: needs-fix.** Remove the undisclosed forehead mark and bring Vishnu's crown and jewellery within the restrained contract.

### Stanza 9 — `candidate-v003.png`

- **Version / candidate SHA-256:** v003 — `1fe3ffd69e86a5b427ee28ed12b907de154b4a0b7b1d01fa78dfb1172866e79e`
- **Dimensions / review finished:** 1672×941 — `2026-12-01T01:39:16Z`
- **Plan SHA-256 binding:** `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- **Anatomy:** Vishnu has one head and four attached arms. Huhu's crocodile and one standing Gandharva are distinct. The kneeling humanlike Gajendra is present, but his elephant form is not: only a long trunk rises from the water at approximately x760–900, y390–680, with no attached elephant head or body. The plan explicitly requires Gajendra's complete elephant form beside his humanlike form (lines 425 and 429); the missing elephant is obvious in the full composition.
- **Faces:** Vishnu and both human faces are individually recognizable. Vishnu has an undisclosed white forehead streak/mark around x1100–1145, y115–165.
- **Hands / feet:** The two kneeling/standing joined-hand poses show five finger contours per pair; no open human hand is present. The Gandharva's visible feet do not show a definite digit defect at native size. Vishnu's hands and attributes remain attached.
- **Clothing and cast:** One Huhu Gandharva and one humanlike Gajendra are present, but the required elephant body is missing. Vishnu has layered necklaces, earrings, armlets and wrist jewellery, beyond the restraints at plan lines 425–426. No palace-like extra ornament is present on the two human figures.
- **Text / signature artifacts:** No readable text, signature, logo, watermark or suspicious marks in the water/foliage/corners.
- **Scene / reference fidelity:** The mapped `009.jpg` shows the rescue; `009-2.jpg` shows the post-transformation episode. The candidate includes the rescue, freed Gandharva and humanlike Gajendra but omits the adjacent elephant form required by the final plan.
- **Character/deity contract / skin:** Vishnu's skin remains blue. Huhu's Gandharva chest patch at x260,y335 has median R−B 116 (RGB channel medians 161,94.5,45); Gajendra's human chest patch at x640,y410 has median R−B 119 (176,106,55). Both read warm brown and are below the absolute 145 ceiling. The Vishnu forehead mark, excess jewellery and missing elephant form are defects.
- **Verdict: needs-fix.** Add the complete attached elephant form, remove Vishnu's undisclosed forehead mark, and reduce his crown/ornaments to the plan contract.

### Stanza 10 — `candidate-v004.png`

- **Version / candidate SHA-256:** v004 — `cb62f924a5a0ddeadb2c1b9f4b98a8d4a4f588e2214ecf4ed5b9867fbf6acecc`
- **Dimensions / review finished:** 1672×941 — `2026-12-01T01:39:17Z`
- **Plan SHA-256 binding:** `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- **Anatomy:** Vishnu has one face and four attached arms; the elephant is one complete Gajendra with a head, trunk, ears and four legs. No duplicated figure or fused body. Vishnu's open protection hand has five visible digits. His relaxed hand at his side is attached.
- **Faces:** Face is proportionate. An undisclosed white U/vertical forehead mark is visible at approximately x790–830, y105–155.
- **Hands / feet:** On Vishnu's visible humanlike foot around x625–720, y815–860, the focused crop resolves three toe ends; the foot is large enough at native size to see that it is short by two digits. Elephant nail marks are animal anatomy and are not assessed as five human toes.
- **Clothing and cast:** Departure cast and modest traditional clothing are appropriate. Vishnu's crown is conspicuously stacked/tiered rather than the simple modest crown/diadem allowed by plan line 467. The single small neck strand is within the contract; no excess earrings, armlets or wrist jewellery are visible.
- **Text / signature artifacts:** No readable text, signature, logo, watermark or suspicious ground/cloud/corner artifact found.
- **Scene / reference fidelity:** Vishnu and Gajendra move toward the Vaikuntha gate. The disclosed reference deviation is present: mapped `010.jpg` shows Vishnu reclining with Adishesha and attendants, without Gajendra/departure. The candidate follows canonical stanza 10.
- **Character/deity contract:** Vishnu's skin reads muted blue, and the elephant is coherent. The forehead mark, tiered crown and three-toe visible Vishnu foot are defects.
- **Verdict: needs-fix.** Remove the forehead mark, use a modest simple crown and correct the visible foot to five toes.

## Summary and captain-call inventory

- **Pass:** stanzas 2, 3, 4, 6, 7.
- **Needs-fix:** stanzas 1, 5, 8, 9, 10.
- **Uncertain:** none. No image received a pass on the basis of producer observations or an unresolved ambiguous feature.
- **Captain-call inventory:** empty. This review raises no captain decision; the pending art approval remains the standing state. No artwork is approved by this report.
- **Recommended next step:** revise the five needs-fix candidates, then review each new exact version against the then-current plan and contracts before any approval consideration.
