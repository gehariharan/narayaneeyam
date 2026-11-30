# Independent visual review — D024 landscape candidates

## Scope and binding

I independently inspected the four exact candidate files listed below at native resolution, then inspected focused crops made from each candidate into the task worktree's `.review-scratch/` directory. These are image-specific visual findings bound to the exact candidate SHA-256 and to the final plan bytes SHA-256 `ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1`. I checked the chapter content, reference map, mapped numbered JPG references, and character/series contracts. The review does not approve any art; all candidates remain unapproved.

## Integrity evidence

Ran the supplied checksum list exactly as directed:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d024-review-b/expected.sha256
```

All four candidate lines, the reference-map line, and all frozen contract lines reported `OK`. No mismatch occurred. I then ran `sha256sum` on the frozen contracts and on the source files in the reference checkout. Actual hashes below are the hashes of the files read.

| File | SHA-256 |
|---|---|
| Final frozen plan `data/d024-production/review-contract-b/art/plans/d024.json` | `ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1` |
| Frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen `art/bible/characters/asuras/character.json` | `00c00f503c33706c54306461c404e467e54ffcc40266f89190e0376a7d4afded` |
| Frozen `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| Frozen `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| Frozen `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Frozen `art/bible/characters/indra/character.json` | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| Frozen `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| Frozen `art/bible/characters/d024-hiranyakashipu/character-v001.json` | `794b880ccdec89969ac97382321346c072fedca7b9c189ae0e0d4be12f479883` |
| Frozen `art/bible/characters/d024-kayadhu/character-v001.json` | `4fa774ec7b558f131886d75de2566df8946c39781c4a45cdd56773f58dd16d58` |
| Frozen `art/bible/characters/d024-prahlada-child/character-v001.json` | `e9ab34e280758cc80b55d29e6875a63ef7e1ac10d246dca88013214d40c40fda` |
| Frozen `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d024/reference-map.json` in source checkout 5 | `fc6bd2523c874eb4c30abcc2fe1a5ff1a90376ca9fb94b76dd695342eed6448f` |
| `intake/D024/photo-captions.txt` in source checkout 5 | `3c94126bf54c425ddb2b2892d732d3320fa012dc8a009b4d9678ffc835e6548c` |

The brief's initial captions path under `content/sources/d024/` does not exist in the source checkout; the actual captions file is under `intake/D024/photo-captions.txt`. I recorded and used that file's hash above. The chapter text read was `content/daskams/d024.json` in source checkout 5. Source checkout 5 also contains the numbered intake JPGs and the four candidate files; this task's own scratch crops are in checkout 8 under `.review-scratch/`.

Useful source locations: final plan stanza entries are at lines 96 (S001), 154 (S002), 272 (S004), and 515 (S008); plan reference mapping is at line 30. Brahmā's visible-face and head/arm contracts are at frozen `characters/brahma/character.json:22,33`. Human skin tolerance from the bound amendment is at `series-amendment-v001.json:8` onward. The chapter reference map's relevant primary/extra entries are at lines 12 (S001), 23 (S002), 45 and 56 (S004), and 144 and 155 (S008). D024 Hiraṇyakaśipu, Kayādhu, and Prahlāda skin/anatomy rules are at their frozen character files' line 7.

The actual full-resolution candidate dimensions reported by `identify` are 1672×941 (S001, S002, S004) and 1670×941 (S008). Focused details were cropped and enlarged with ImageMagick into absolute paths under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/8/narayaneeyam/.review-scratch/`; no crop or edit was written under `artifacts/` or `intake/`.

## Candidate reviews

### Stanza 1 — landscape candidate v005

- **Reviewed at (UTC):** 2026-11-30T12:01:03Z
- **Candidate:** `artifacts/d024/s001/landscape/candidate-v005.png`
- **Verified SHA-256:** `654aef23f482325426fcb43b2ca46282d209f4af6c71667ac284ea9231027083`
- **Plan binding:** `ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1`
- **Anatomy:** Hiraṇyakaśipu has one face, two connected arms and two connected legs; the two witnesses are distinct and proportioned normally. No fused or duplicated figure is visible.
- **Faces:** Main and witness faces are legible and not malformed. Hiraṇyakaśipu's expression reads stern and solemn.
- **Hands/feet:** Main raised open hand at about x=1060–1180, y=15–180 has five digits (four fingers and thumb). His other hand is closed. Both main feet are visible and each shows five toes. No visible attachment error.
- **Clothing and cast:** Traditional court clothing is modest; the bare male torso is ordinary traditional dress. Two witnesses remain secondary. No gore or exposed skin beyond ordinary dress.
- **Text/signature artifacts:** None found, including the floor, lower corners, wall and patterned areas.
- **Scene and reference fidelity:** The planned court vow is now clearly staged: Hiraṇyakaśipu stands forward in a raised-hand vow gesture, with two distinct witnesses behind him. The mapped `001.jpg` is a portrait of Hiraṇyakaśipu and does not depict the vow, as the plan says; this disclosed reference limitation is present. The image follows the canonical scene rather than copying the portrait.
- **Character/deity contract:** The plan and Hiraṇyakaśipu contract require warm-brown skin. At a skin-only cheek patch centered at (800,150), the 11×11 pixel median is RGB (193,84,27), R−B **166**; an upper-arm patch centered at (730,365) is RGB (156,63,17), R−B **139**. The face and broad exposed skin visibly read orange/copper, and the cheek is above the captain's stated limit. This is a genuine full-image-visible color defect.
- **Verdict: needs-fix.** The composition repair is present; orange/copper skin remains and fails the bound character contract.

### Stanza 2 — landscape candidate v006

- **Reviewed at (UTC):** 2026-11-30T12:01:10Z
- **Candidate:** `artifacts/d024/s002/landscape/candidate-v006.png`
- **Verified SHA-256:** `c035ff130f606d2b576dbe624c825dd543355b6a4a53526517d82f2f01459668`
- **Plan binding:** `ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1`
- **Anatomy:** Hiraṇyakaśipu's two arms connect to his torso and meet in a namaste pose. Brahmā's four arms are distinct and attached, with a separate lotus, beads, pot and scripture. No fused or duplicated person is visible. The small inset figures are too small for individual digit inspection and show no visible defect at their rendered scale.
- **Faces:** Brahmā shows three distinct front-visible faces, as required by the contract; the fourth head is rear-facing and hidden. No five-face error remains. The main faces are coherent and not malformed.
- **Hands/feet:** Brahmā has four distinct hands; the fingers are partly obscured by the four held attributes, with no visible extra or malformed digits. Hiraṇyakaśipu's pressed palms overlap; no hand anomaly is visible. His visible foot shows five toes; the other is occluded by the kneeling pose.
- **Clothing and cast:** Clothing is traditional and modest. A secondary sky-court vignette shows Indra displaced and a deva departing. No exposed skin beyond ordinary traditional dress.
- **Text/signature artifacts:** None found in the ground, river, sky, foliage, or corners. The palm-leaf book has no readable writing.
- **Scene and reference fidelity:** The image stages Hiraṇyakaśipu's austerity and boon before Brahmā, with a quieter displaced-heaven vignette. This matches the plan and the mapped `002.jpg`'s austerity/Brahmā context while also showing Indra's loss of heaven from the stanza.
- **Character/deity contract:** Hiraṇyakaśipu's skin-only cheek patch centered at (1270,390) has median RGB (199,107,39), R−B **160** and reads orange/copper, violating the warm-brown requirement. Brahmā's cheek patch centered at (520,285) has median RGB (234,129,78), R−B **156**; this is his distinct warm salmon/rose-ochre deity pigment, not a human warm-brown reading. The three visible Brahmā faces and four arms match the contract.
- **Verdict: needs-fix.** Brahmā's head count is corrected; Hiraṇyakaśipu's skin remains visibly orange/copper and above the allowed measurement.

### Stanza 4 — landscape candidate v005

- **Reviewed at (UTC):** 2026-11-30T12:01:17Z
- **Candidate:** `artifacts/d024/s004/landscape/candidate-v005.png`
- **Verified SHA-256:** `3e789ad909a61092472b13146515a840f6a686bc9875949663da5601c3647687`
- **Plan binding:** `ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1`
- **Anatomy:** Kayādhu and Nārada each have one face, two connected arms and two legs. Their faces and limbs are coherent; there is no duplicate or fused person. A subtle unborn-child silhouette is visibly present within Kayādhu's belly, without anatomical detail.
- **Faces:** Both adult faces are intact and calm. No stray forehead mark is visible on either character.
- **Hands/feet:** Nārada's raised open hand has five digits; the veena hand is wrapped around the neck of the instrument without visible defect. Kayādhu's two belly-supporting hands are connected, with some fingers overlapping the curved pose; no malformed digit is visible. Both feet of Kayādhu and both feet of Nārada are visible, each with five toes. No foot is clipped by the frame.
- **Clothing and cast:** Kayādhu is fully and modestly clothed; pregnancy is represented respectfully by silhouette only. Nārada wears simple ascetic clothing and holds a veena. No other people appear.
- **Text/signature artifacts:** None found in the tapestry, floor, cushions, plants, or corners.
- **Scene and reference fidelity:** The palace conversation now shows the planned pregnant Kayādhu, veena-bearing Nārada teaching beside her, and the subtle unborn child. The disclosed reference mismatch is present: `004.jpg` has a #4 label but no descriptive prose and is only partial context; `004-2.jpg` supplies the birth/devotion caption but depicts a baby alone. The candidate follows the Sanskrit and plan rather than either partial photo.
- **Character/deity contract:** Kayādhu's skin-only cheek patch centered at (350,250) has median RGB (120,61,27), R−B **93**, and reads brown. Nārada's skin-only cheek patch centered at (1220,190) has median RGB (174,82,21), R−B **153**, and visibly reads copper-orange; it exceeds the captain's allowed maximum and fails the warm-brown requirement. The previous missing-child issue is fixed; the prior clipped-foot concern is not present in this version.
- **Verdict: needs-fix.** The unborn child is visible and feet are inside the frame; Nārada's exposed skin is still orange/copper and over the threshold.

### Stanza 8 — landscape candidate v003

- **Reviewed at (UTC):** 2026-11-30T12:01:23Z
- **Candidate:** `artifacts/d024/s008/landscape/candidate-v003.png`
- **Verified SHA-256:** `f2ce9e0734866bd88125a967f85c80d4c8cc738610c2013caf3c26dfc304db1e`
- **Plan binding:** `ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1`
- **Anatomy:** Prahlāda and four listeners are distinct; the visible arms connect normally and no fused or duplicated child is visible. The previous forehead strokes are absent from Prahlāda and the visible listener faces. Seated poses hide the listeners' feet; Prahlāda's feet are mostly under his folded legs, with digits too small/occluded to resolve at native size and no visible error.
- **Faces:** The faces are individually recognizable and unmalformed. No forehead mark or stray stroke appears on the central speaker or the other visible children.
- **Hands/feet:** Prahlāda's central speaking hand at approximately x=770–890, y=360–430 has **three distinct fingers plus a thumb (four visible digits total)**; the missing fourth finger is visible on enlargement and the hand is large enough to notice in the full image. His other hand rests on his lap with fingers overlapping naturally. No other visible limb/digit defect is present.
- **Clothing and cast:** The children wear ordinary traditional garments; Prahlāda's bare upper torso is ordinary dress. Four Asura children listen; no adult tutor is present. Loose rope coils lie beside/in front of Prahlāda as planned. No injury or sexualized framing.
- **Text/signature artifacts:** None found on the floor, walls, pottery, foliage, roof, or corners.
- **Scene and reference fidelity:** Prahlāda teaches the gathered children beside the loosened ropes, matching the plan. Mapped `008-2.jpg` shows children listening; `008.jpg` instead depicts an adult threatening a child. The reference difference is apparent, while this candidate follows the canonical teaching scene and the explicit plan.
- **Character/deity contract:** Prahlāda's cheek patch centered at (1070,255) has median RGB (114,64,43), R−B **71**; his arm patch centered at (1120,420) has median RGB (162,78,37), R−B **125**. These sampled skin-only patches read warm brown, not orange/copper; no color defect found. His simple clothing and lack of crown/adult ornaments match the child character contract.
- **Verdict: needs-fix.** The forehead-mark repair is present and skin reads warm brown, but the enlarged speaking hand visibly has only four digits including the thumb.

## Recommendation and captain-call inventory

Regenerate S001, S002, and S004 to correct orange/copper human skin; regenerate S008 to restore a fifth digit on the speaking hand. The reviewed set raises no new captain decision. The pending captain art approval remains the standing state and is not a decision raised by this review. **Captain-call inventory for this review: empty.** All reviewed images remain unapproved; no approval manifest or candidate was changed.

## Inspection and verification commands

Commands used included:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d024-review-b/expected.sha256
sha256sum <each frozen plan/contract file> <reference-map.json> <photo-captions.txt>
identify <four candidate PNG paths>
magick <candidate PNG> -crop <native geometry> +repage -resize 200% <absolute .review-scratch output>
magick <candidate PNG> -crop 11x11+<x>+<y> +repage -depth 8 RGB:<absolute .review-scratch raw patch>
```

For skin medians I read the 11×11 RGB bytes of each raw patch and computed independent per-channel medians; R−B is median red minus median blue. I inspected each full PNG at native resolution and the focused face, hand, foot, womb, and rope crops noted above. No existing review records, reports, or producer review files were opened. No images were generated or edited; only derived scratch crops were written inside this worktree.
