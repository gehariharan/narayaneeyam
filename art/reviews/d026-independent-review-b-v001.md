# Independent visual review — Narayaneeyam dasakam 26

## Scope and method

I independently inspected five landscape candidates at their native 1672×941 resolution and in enlarged, image-specific crops. Crops and scratch material were written only to `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/.review-scratch/`; no candidate, reference, project file, or approval manifest was changed. Each verdict applies only to the exact candidate SHA-256 below. None of these verdicts approves artwork.

The frozen final plan and all seven frozen bible files were checked against the provided expected SHA-256 list; all entries passed. The exact command was:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-review-b/expected.sha256'
```

All five candidates, the source reference map and photo captions, and the eight frozen contract files returned `OK`. Candidate dimensions were confirmed with `identify`. For close inspection, native crops were made with ImageMagick `magick ... -crop ... +repage -resize ...` and saved under the scratch path above. The skin measurements below were computed from RGB pixels in the stated candidate-only rectangles using `magick <candidate> -crop <WxH+X+Y> +repage -depth 8 RGB:-` and the median of each channel; red-minus-blue is median R minus median B. Coordinates are native-image pixels, origin at top left.

## Exact context hashes

| File read | SHA-256 |
|---|---|
| Frozen final plan `art/plans/d026.json` | `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6` |
| Frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen Agastya character contract | `cddbcf389e760f25358eb8183b8ffbadb1709c8e6095b83b311b0ab15b6eaef7` |
| Frozen d026-elephant-herd character contract | `58d5e2093a33b0cedac25b420304583db0c559885e5a30af52660f7a19cb2d49` |
| Frozen d026-huhu character contract | `49c294f6a79a347f49d2e186cf72b6167f9a37fc42c0e56e6fb2f17440d06245` |
| Frozen d026-indradyumna character contract | `4a05a8ee2855c1549fe0159bf2b53cefb924c4f3f0ca73a9a947a0f470f600b2` |
| Frozen d027-garuda character contract | `af32201021f10c221be88f790e6aade6717902f6933458ce31249f6228ad51bb` |
| Frozen d027-vishnu character contract | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `content/sources/d026/reference-map.json` | `a06aeab5f7f60e273da82381b637e4b62f63fdbd6463377704489f039bf71519` |
| `intake/D026/photo-captions.txt` | `a8ff78ed331691af4f5e595c34881cb7bd25691dee9487698fe7fde2aec5d657` |

Relevant contract and scene evidence: the frozen series contract sets matte mural style, mineral palette and deep indigo-blue deity skin (`series.json` lines 5–6, 34–48, 51–64). Character anatomy and color rules are in `d026-indradyumna/character.json` lines 16–31, `d026-huhu/character.json` lines 16–30, `d027-garuda/character.json` lines 13–27 and `d027-vishnu/character.json` lines 13–31. The exact stanza scene requirements are in the frozen plan: S001 lines 84–107; S005 lines 246–269; S008 lines 366–392; S009 lines 409–435; S010 lines 452–475. Reference mapping is recorded in `reference-map.json` lines 12–32, 78–97 and 122–160; caption context is in `photo-captions.txt` lines 1–12, 41–52, 68–93. The canonical stanza text used for scene meaning is in `content/daskams/d026.json` at stanza entries beginning lines 16, 84, 135, 152 and 169.

## Candidate findings

### S001 — landscape candidate v005

- **Candidate:** `artifacts/d026/s001/landscape/candidate-v005.png`
- **Verified SHA-256:** `9b3386be75c026dd58a9ea0145cbf44e0fa9a5fbf8b7da8eff2a2799fdf3890b`
- **Finished inspection:** 2026-12-01 20:06:35 UTC
- **Anatomy:** The king and Agastya are separate, connected, ordinary human figures; their faces are legible and neither is duplicated. No visible limb is detached or fused.
- **Faces:** The king’s eyes are closed in worship; Agastya has the contracted elder face and white beard. No forehead mark is visible on either face.
- **Hands and feet:** Agastya’s raised open hand shows four fingers and a thumb. The king’s hands are together at his lap; their overlapping fingers are not individually clear and no hand defect is apparent. Both of the king’s bare feet are large and plainly visible: the left foot at approximately x=920–1035, y=835–895 and the right at x=1240–1355, y=815–880 each resolve to only four toe/nail tips. A viewer can see the missing fifth toe on each foot.
- **Clothing and cast:** The king’s bare upper torso is ordinary traditional dress; the ochre and cream/maroon cloth is restrained. Agastya’s ochre robe and staff fit the scene. The two figures occupy one quiet hermitage, with the sage at a respectful distance.
- **Text/signature artifacts:** No generated text, signature, logo, watermark or border is visible, including at the corners and ground.
- **Scene and reference fidelity:** The composition shows the absorbed king and arriving sage as required. The disclosed mismatch in primary reference `001.jpg` is present: that source is title-like, contains readable lettering and omits Agastya; `001-2.jpg` more directly shows their encounter. The candidate follows the stanza and omits text.
- **Character/deity contract and skin:** King skin-only patch x=1060, y=455, 50×45 has median RGB `[193,105,46]`, R−B **147**. Agastya face patch x=278, y=275, 35×35 has median RGB `[187,108,50]`, R−B **137**. Both read orange/copper rather than natural warm brown; the king patch also exceeds the contract’s 145 ceiling. This contradicts the S001 skin requirements and the Indradyumna contract (`character.json` lines 17, 30).
- **Verdict — needs-fix.** Remaining flaws: both king’s feet have only four visible toes, and the human skin reads orange/copper (king patch R−B 147; Agastya patch R−B 137).

### S005 — landscape candidate v002

- **Candidate:** `artifacts/d026/s005/landscape/candidate-v002.png`
- **Verified SHA-256:** `42fefce91a02607c876425899bf7c977ea1708fb685ee1cbae57b0982135c55a`
- **Finished inspection:** 2026-12-01 20:07:42 UTC
- **Anatomy:** One coherent elephant has one head, trunk, two ears and four attached legs. One crocodile has one head, a continuous tail and four low attached legs. In the enlarged contact crop its single jaw encloses the elephant’s foot; the contact reads clearly and is not fused. No gore is visible.
- **Faces:** Elephant and crocodile faces are coherent at native size; no duplicate animal is visible.
- **Hands and feet:** There are no human hands or feet in this scene. The elephant’s four visible feet and the crocodile’s four legs are attached and correctly placed; their small nail/claw details show no visible anomaly.
- **Clothing and cast:** No human Gandharva appears, as required for S005. The scene contains only Gajendra and Huhu in crocodile form.
- **Text/signature artifacts:** No text, signature, logo, watermark or border is visible.
- **Scene and reference fidelity:** The waterline lies above the contact, so Huhu is beneath the lake surface gripping Gajendra’s foot. The disclosed primary-photo mismatch in `005.jpg` is present: it shows a Gandharva-like figure associated with a crocodile rather than the foot-grip. The second source `005-2.jpg` depicts the grip more directly. The candidate follows the plan and canonical stanza.
- **Character/deity contract and skin:** Crocodile coloring is matte river-brown/olive and distinct from the muted gray elephant. No human skin is present to sample; the plan specifically excludes the Gandharva from this stanza. No deity is present.
- **Verdict — pass.** No remaining visible defect. This is an independent visual pass only; the artwork remains unapproved.

### S008 — landscape candidate v003

- **Candidate:** `artifacts/d026/s008/landscape/candidate-v003.png`
- **Verified SHA-256:** `ad274c802815b096cfb665cf58330b57e223775153be86ce5e9d32a99bc0a26e`
- **Finished inspection:** 2026-12-01 20:07:50 UTC
- **Anatomy:** Vishnu has one face and exactly four attached arms. Garuda is one eagle-headed bird with two broad attached wings and two taloned legs; the rider is distinct from the bird. Gajendra is one coherent elephant with four legs and one trunk. Huhu’s crocodile head and tail are partly visible in the lake. No extra or missing limbs, fused bodies or duplicated beings are visible.
- **Faces:** Vishnu’s face is calm and proportionate; the eagle and elephant faces are coherent. No uncontracted forehead mark is visible.
- **Hands and feet:** Vishnu’s open lower hand shows five digits; the other three hands hold the discus, conch and lotus, with no visible digit defect. One hanging blue foot shows five toes. Garuda’s talons are small but visibly attached; their individual claw tips are not resolved at the artwork’s scale and show no visible error.
- **Clothing and cast:** Vishnu wears a simple diadem and one small neck strand; there are no layered necklaces, garland, earrings, armlets or wrist ornaments. The cast and descending arrival match the scene.
- **Text/signature artifacts:** No text, signature, logo, watermark or border is visible.
- **Scene and reference fidelity:** The composition shows Vishnu arriving on Garuda toward Gajendra, with the crocodile still in the lake. It follows the mapped #8 source and the final plan; no source mismatch is disclosed for this stanza.
- **Character/deity contract and skin:** Vishnu’s skin reads muted slate-blue/indigo and remains within the blue deity family; Garuda’s cream/ochre/olive plumage fits its contract. No human skin patch applies.
- **Verdict — pass.** No remaining visible defect. This is an independent visual pass only; the artwork remains unapproved.

### S009 — landscape candidate v005

- **Candidate:** `artifacts/d026/s009/landscape/candidate-v005.png`
- **Verified SHA-256:** `11a6457a7191e01dea9b047803f407695bbf4ba74540ab0e6bf61dbe4e3c265e`
- **Finished inspection:** 2026-12-01 20:10:18 UTC
- **Anatomy:** Vishnu has one face and four attached arms. The elephant has one head, one trunk, two ears and four attached legs; the crocodile has one head, four low legs and one continuous tail. The two human forms are distinct: one Gandharva stands at the left and one Gajendra kneels beside the elephant. They are the two released forms called for in the plan, not accidental duplicates. No malformed face or fused body is visible.
- **Faces:** The main faces are legible. A distinct white U-shaped forehead mark is visible on Vishnu at approximately x=1370, y=150 (around a 35×55-pixel region). The S009 plan and Vishnu contract do not disclose this mark; the allowance for a U-shaped namam on young Krishna does not apply to Vishnu.
- **Hands and feet:** Vishnu’s open lower hand shows five digits; his other hands hold the lotus, conch and discus without a visible digit defect. The Gandharva and human Gajendra each have joined hands; the overlapping fingertips do not show a visible malformed hand. Vishnu’s feet are submerged and toes are not visible; the human figures’ feet are obscured by cloth/water. No visible foot defect can be judged.
- **Clothing and cast:** Vishnu has one small neck strand and restrained head ornament; the two human figures wear ordinary cream/ochre cloth. The elephant, crocodile, Gandharva and human Gajendra are all present.
- **Text/signature artifacts:** No text, signature, logo, watermark or border is visible.
- **Scene and reference fidelity:** The mapped source pair is `009.jpg` and `009-2.jpg`; the latter includes the transformed Gandharva and Gajendra forms. The candidate includes these forms and the lake rescue. However, the final plan specifically requires Vishnu to support the elephant with a lotus hand (`d026.json` lines 425 and 429). In this candidate Vishnu’s lotus hand reaches toward the kneeling human Gajendra around x=1160–1340, y=300–410, while the elephant’s raised forefoot around x=760–850, y=625–690 remains unsupported and the crocodile still grips that foot. The missing support is visible in the full composition.
- **Character/deity contract and skin:** Skin-only patch x=1055, y=475, 45×45 on human Gajendra has median RGB `[187,109,54]`, R−B **133**; patch x=118, y=330, 45×45 on Huhu’s Gandharva has median RGB `[189,110,52]`, R−B **137**. Both read natural warm brown and stay under the captain’s 145 ceiling. Vishnu’s blue is vivid royal blue rather than the required deep muted indigo-blue, visible across the broad face, torso and limbs; this is a clear deity-color mismatch with the Vishnu and series contracts (`d027-vishnu/character.json` lines 15–20; `series.json` lines 34–48).
- **Verdict — needs-fix.** Remaining flaws: Vishnu has an undisclosed white forehead mark; he does not support the elephant at the crocodile-gripped foot; and his skin is vivid royal blue rather than muted indigo-blue.

### S010 — landscape candidate v005

- **Candidate:** `artifacts/d026/s010/landscape/candidate-v005.png`
- **Verified SHA-256:** `38437b15eed73bad8a9faff200338006e31895ba3e47564cf5783a17db40b1f1`
- **Finished inspection:** 2026-12-01 20:10:22 UTC
- **Anatomy:** Vishnu has one face and exactly four attached arms. Gajendra is one complete elephant with four legs, one trunk and two ears. No duplicate being or detached limb is visible.
- **Faces:** The face is coherent. A distinct pale U-shaped vertical mark is visible on Vishnu’s forehead at approximately x=780–820, y=135–190; this is not disclosed for Vishnu in the plan or character contract.
- **Hands and feet:** The forward blessing palm has five fingers, but is peach/pink while the deity’s face and other limbs are blue. The relaxed lower hand is attached and has five visible digits. The nearer visible foot has five toes; the far foot is partly hidden and foreshortened, so its tiny toes are not individually resolvable and show no visible error.
- **Clothing and cast:** Vishnu’s cream/maroon clothing is conventional, but the crown around x=550–845, y=75–220 is a large, tiered floral gold design, not the simple modest crown/diadem required by the plan; it is visibly elaborate. Gajendra wears a decorative caparison, but no elephant anatomy is obscured or malformed.
- **Text/signature artifacts:** No text, signature, logo, watermark or border is visible, including in the gate or corners.
- **Scene and reference fidelity:** The candidate shows Vishnu and Gajendra departing together toward a Vaikuntha gate, as planned. The disclosed mismatch in mapped reference `010.jpg` is present: that source shows Vishnu reclining with Adishesha and attendants, without Gajendra’s departure. The candidate follows the stanza rather than reproducing that scene.
- **Character/deity contract and skin:** No human character skin is present for a warm-brown sample. Vishnu’s face and limbs are muted blue, but the blessing palm is plainly peach/pink rather than the same indigo-blue; this is a conspicuous wrong-color patch on the deity. The undisclosed forehead mark and elaborate crown also conflict with the S010 scene contract and Vishnu contract.
- **Verdict — needs-fix.** Remaining flaws: the blessing palm is peach/pink instead of blue; Vishnu has an undisclosed U-shaped forehead mark and an elaborate tiered crown where only a modest diadem is allowed.

## Recommendation and inventory

Revise S001, S009 and S010 before they can be considered for artwork approval. S005 and S008 pass this independent visual check for the exact checksums above. No artwork is approved by this report; all remain subject to the existing explicit art-approval process.

Captain-call inventory for this review is empty. The pending captain art approval is the standing state; this review raises no captain decision. The review evidence is bound to the frozen final plan SHA-256 listed above. Exact candidate checksums, individual finished-inspection times, observations and verdicts are recorded per image.
