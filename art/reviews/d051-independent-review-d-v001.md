# D051 independent visual review (review-d): stanza 2 v009 and stanza 6 v010 (landscape)

Reviewer: crewmate task `d051-review-d`. This is an automated, independent visual review. It is not artwork approval. Both images remain **unapproved**. I read no existing review record, producer review notes, visual-reviews file, `artifacts/d051/reviews`, or other review reports. Every judgement below is my own, based on crops and pixel measurements I made myself.

## Summary

| Stanza | Version | SHA-256 | Verdict |
|---|---|---|---|
| 2 | landscape candidate-v009 | `d67681f39b09760d88b850b7cde07c8e192b27c10ded3359aae2cce6098c4a5e` | **needs-fix** |
| 6 | landscape candidate-v010 | `d0f32086ebf4b10908f207a84962c77cdf659167672ab1a6aea45616f7bb8a44` | **needs-fix** |

Both images fail for the same reason. Krishna has a forehead mark, and the Krishna contract forbids one: "no forehead tilak or mark; keep the forehead plain and smooth". This is also a detail the captain chose. In stanza 6 the mark is an outlined vertical tilak and is plainly visible. In stanza 2 it is a faint thin reddish stroke that is still visible at native size. Apart from this, the anatomy, digits, cast, text check and scene fidelity are sound in both images (details below). Each verdict holds only for the exact checksum shown.

## 1. Hash verification (done mechanically)

A Python script pulled the path and hash pairs straight out of the brief file `/home/gehariharan/firstmate-narayaneeyam-mate/state/operational-inbox/1795820608-8ecd046ff728b62c.msg` using regexes, and wrote them to `<worktree>/.review-scratch/hashes-gen.txt` (14 entries). No hash was retyped. Then:

```
sha256sum -c .review-scratch/hashes-gen.txt   -> 14/14 OK
```

I ran the candidate hashes again with `sha256sum` when writing the report (23:08Z), and both still matched.

### Contract and source files I read, with their actual SHA-256

| File | Actual SHA-256 | Matches expected |
|---|---|---|
| `data/d051-production/review-contract-a/art/plans/d051.json` (final plan) | `6f4407e9b26f8a27cf6727bbe5c7172c73838ae86de524481bbaa0c2acae9796` | yes |
| `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` | yes |
| `.../art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` | yes |
| `.../art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` | yes |
| `.../art/bible/characters/d051-aghasura/character.json` | `82803d614431d3ee0abba43124e81f4ed030fc3b0881a55847339a33eb8b9f0f` | yes |
| `.../art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` | yes |
| `.../art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` | yes |
| `.../art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` | yes |
| `content/sources/d051/reference-map.json` (slot 3) | `930f31bc3a4fc017156ee92c63e938a011a26adb27bc516c5ae1660e9f0ad282` | yes |
| `intake/D051/photo-captions.txt` (slot 3) | `24ecea4d23018284ead9c6b22d0c209a8354dda99513d21ca681efba1236ab82` | yes |
| `intake/D051/002.jpg` (slot 3 and OneDrive copy) | `ec98f65692f65621385eec8cef2e25399944dff3f43e77cda9384b61cb11f008` | yes (both copies) |
| `intake/D051/006.jpg` (slot 3 and OneDrive copy) | `00831f67bdb1a61af004d937be630ea09f5364b588f46e6842b3b46d095655f6` | yes (both copies) |

I also hashed and opened the two primary identity references from the Krishna contract, read-only, to check the earring question in §3: `artifacts/d067/references/krishna-vrindavan-youth/d066-s002-candidate-v004.png` `295c2fd8…7068` and `d066-s010-candidate-v004.png` `e39a40b5…db2d`. Both match the hashes recorded in the contract.

I did not open the brahma and devas contracts for judgement because neither character is cast in stanza 2 or 6. I still verified their hashes.

## 2. Method

- Both candidates are 1670×942 PNG, sRGB (`identify`). Scratch crops went only into `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/8/narayaneeyam/.review-scratch/{s002,s006,idref}/`. The crop helper refuses any output path containing `/artifacts/` or `/intake/`. Every crop used `magick <input> -crop … <explicit absolute output>`. There was no mogrify and no in-place edit.
- Each image got a full native view, then Lanczos enlargements at 2–10× of faces, foreheads, hands, feet, groups, animals, creature anatomy, corners, and the bottom grass and ground strip.
- Pixel measurements came from `.review-scratch/px.py`, which pipes `magick … PPM:-` into pure Python and reports medians. The "skin-only" filter excludes dark contours (luma ≤ 60) and requires R > B. I enlarged each sample patch with point filtering and checked by eye that it showed skin only. Patches that turned out to contain beard, grass or a cow leg were thrown away and re-sampled, as noted below.
- Reference mapping: plan `stanzas[n=2].reference_paths = ["intake/D051/002.jpg"]` and `stanzas[n=6] = ["intake/D051/006.jpg"]`. These agree with captions #2 and #6 in `photo-captions.txt`, with `reference-map.json` (lines 26–37 and 78–89), and with `content/daskams/d051.json` stanzas 2 and 6 (`commentary_source` = `photo-captions.txt#2` and `#6`).

---

## 3. Stanza 2: `artifacts/d051/s002/landscape/candidate-v009.png`

- **Verified SHA-256:** `d67681f39b09760d88b850b7cde07c8e192b27c10ded3359aae2cce6098c4a5e`
- **Review time (UTC):** 2026-11-27T23:03:44Z – 23:06:00Z (detail inspection 23:04–23:06Z)
- **Plan entry:** sages gather the dust raised by Krishna's lotus feet and apply it to themselves. Cast is krishna-vrindavan-youth, d046-cowherd-boys and sages. Composition: Krishna and the walking herd behind, mature sages kneeling at the path edge receiving a trace of dust from his footprints.
- **Cast seen:** Krishna (centre, walking towards the viewer); three sages; four adult cattle and two calves. No cowherd boys appear.

**Anatomy.** All four people have ordinary proportions and two arms and two legs each. There are no fused or extra limbs and no duplicated person. Each sage has a distinct face: a white-haired elder bending at left, a dark-grey topknot sage with hands raised in the centre-left, and a grey-black topknot sage touching his forehead at right. They share a beard-and-bun type, but they are not clones. Cattle: every animal has one head and coherent legs. The right-hand group (x≈1080–1340, y≈170–470) overlaps but each head connects to a body.

**Faces.** All are well formed. Krishna's face is serene and youthful, not infantile, with almond eyes. The sages look reverent or joyful, which fits "rejoicing at seeing him".

**Hands and feet (digit counts from enlarged crops).**
- Krishna's feet (x≈930–1070, y≈480–590): five toes on each foot.
- Krishna's hands (x≈870–940 and 1080–1150, y≈330–410): relaxed and hanging down. I see a thumb and fingers that partly overlap. Nothing is extra or malformed.
- Left sage: foot (x≈0–140, y≈760–920) has five toes. His cupped hands (x≈380–580, y≈640–840) show a thumb on each, with the fingers nested as cupping hands would be. Nothing is extra.
- Centre sage: foot (x≈400–520, y≈550–670) has five toes. His two open hands (x≈570–700, y≈340–420) show thumbs and foreshortened, overlapping fingers. The left hand has a thumb plus three to four visible fingers, the right a thumb plus overlapping fingers. This is plausible and nothing is extra.
- Right sage: foot (x≈1490–1670, y≈790–940) has five toes and lies inside the frame. His open hand has a thumb plus fingers. The hand on his brow shows four fingers lying across the forehead.

**Clothing and cast.** All dress is modest. The sages wear ascetic cloth (cream at left, yellow at centre and right) with rudraksha-style beads, and have bare upper torsos. This is ordinary traditional dress and only an observation. Krishna wears a yellow dhoti and an orange shawl, with his chest bare under the shawl. The plan lists `d046-cowherd-boys` among the characters, but `must_show` and the composition do not ask for boys, so their absence is an observation and not a missing required element.

**Text, signature and watermark artifacts.** None. I checked the bottom grass and path strip at 100–200% (y 742–942), both top corners at 200%, and the foliage. The falling dust below the left sage's hands (x≈450–520, y≈820–900) is drawn as fine vertical streaks. It reads as falling dust, not glyphs.

**Scene and reference fidelity.** Reference `002.jpg` shows Krishna walking through a herd with dust in the air and no sages. The plan and `reference-map.json` disclose this: "Mismatch by omission … no sages collecting or applying the dust appear". That disclosed deviation is present, and the candidate correctly takes its focal event from the canonical stanza. The Krishna-walking-among-cattle context carries over from the photo. The required action is there: the left sage scoops earth from the footprint path with dust trickling through his fingers, the right sage applies it to his brow, and the centre sage receives it with joy. Observation for the producer only: the footprint trail (x≈560–1000, y≈600–900) points with the toes up the path towards Krishna, so it is the opposite of his direction of travel. All five prints are also the same (left) foot. This is a narrative-plausibility nitpick that a careful viewer might catch. It is not one of the fail categories, and I did not use it for the verdict.

**Character and deity contract.**
- Krishna: two arms, youthful, long dark curly hair, one low gold band, one upright peacock feather, yellow dhoti. A small gold ear stud is present, which matches the identity references (see §4). Skin is deep matte indigo, skin-only B−R median 70 on the chest (60×40+960+190), 69 on the face (40×30+985+120) and 67 on the arm (20×60+890+250). That passes the ≥40 requirement.
- **Defect: forehead mark.** There is a thin warm vertical stroke on Krishna's forehead, centred above the nose between the brows, at about x 1005–1009, y 100–108. Per-pixel R−B there peaks at +18 to +27, against −70 on the surrounding blue skin (grid from `px.py grid 18x22+998+92`). It is about 3×8 px on a face about 90 px wide. A viewer can see it at native size (`.review-scratch/s002/k-face-native.png`) as a small orange-red tick between the brows, and it is obvious at 300% (`k-head.png`, `k-forehead.png`). The contract says "Plain, smooth forehead with no mark" and lists "no forehead tilak or mark" first under `never`. Because the contract specifically excludes this mark, I count it as an undisclosed mark on a main character.
- Shawl colour is a saturated orange, mean about (227,102,5) at 20×40+1040+200, where the contract says "muted red-orange". This is palette drift, recorded as an observation and not used for the verdict.
- Sages: warm brown skin. Skin-only R−B medians: left sage back 121, cheek 117, forearm 121; centre sage chest 119, forehead 118, forearm 116; right sage chest 115, lower arm 116, brow and fingers 109. I re-sampled two right-sage patches after the first ones caught beard and grass and discarded them. Typical RGB is about (184,117,65). Measured values sit at or just under the ~120 guide, and a viewer sees natural warm brown, not orange. Grey and white beards and topknots, cream or yellow cloth, and two arms each all match the sages contract.

**Verdict, stanza 2 v009: needs-fix.** The one reason is the undisclosed forehead mark on Krishna at about (1005–1009, 100–108), which the Krishna contract forbids. Everything else checked above passes.

---

## 4. Stanza 6: `artifacts/d051/s006/landscape/candidate-v010.png`

- **Verified SHA-256:** `d0f32086ebf4b10908f207a84962c77cdf659167672ab1a6aea45616f7bb8a44`
- **Review time (UTC):** 2026-11-27T23:06:20Z – 23:08:03Z
- **Plan entry:** Krishna expands in the serpent's throat, choking its breath and breaking the neck, then emerges with the boys and calves safe. Cast is krishna-vrindavan-youth, d046-cowherd-boys and d051-aghasura. Composition: one coherent snake head and neck under strain, Krishna's expanded blue form filling the throat, boys and calves coming out of the mouth unharmed.
- **Cast seen:** Krishna inside the gaping jaws, pushing them apart; Aghasura as one python; two calves at the lip of the jaw; four cowherd boys walking away to the right.

**Anatomy.**
- Krishna has one face, two attached arms and two legs, and youthful proportions. At about 550 px tall against the boys' 400 px, he reads as "expanded".
- The four boys have child proportions and two arms and two legs each, with no fusion or extras.
- Calves (x≈460–790, y≈590–830): I counted eight hooves and two tails. Each tail attaches to its own calf, and each calf has one head and four legs. The two calves are very alike in face and pose. That is an observation; the duplicate rule covers people.
- Aghasura: one head with one visible eye (x≈190–300, y≈130–190) and one open mouth with upper and lower fangs. The neck runs right and shows stacked strain rings and a crack (x≈700–860, y≈300–420), which shows the neck breaking without gore. One continuous body runs to a tapered tail tip inside the frame (x≈1600–1640, y≈240–260). There is no second head and no detached coil.
- The outer left side of the head and jaw runs off the left edge (x=0, y≈220–620). The eye, fangs, mouth and snout curve are all inside the frame. This is a creature running naturally off the mural edge, an observation and not a cut-off key feature.

**Faces.** All are well formed. Krishna is calm and youthful, looking upward. The boys have four distinct faces: curly-haired and looking back, shaved-headed and laughing, curly with flowers and gazing up, small curly and smiling. None is cloned.

**Hands and feet (digit counts).**
- Krishna's hands, pressed flat on the jaws (x≈150–230, y≈310–400 and x≈620–700, y≈310–400): each has a thumb and four fingers.
- Krishna's feet: the left foot (x≈125–205, y≈700–750) has five toes. The right foot (x≈390–470, y≈690–740) is seen from the side with its toes visible, which is ordinary.
- Boy 1: raised open hand (≈975–1035, 515–575) and lowered hand (≈765–825, 655–725), each a thumb plus four fingers. His feet (≈750–1010, 800–920) are side views with the toes in order.
- Boy 2: both hands are closed running fists with nothing malformed. His feet (≈985–1235, 760–870) are side views and normal.
- Boy 3: right hand holds the flowers. His left hand (≈1345–1405, 680–750) is a thumb plus four fingers. His feet are side views and normal.
- Boy 4: both open outstretched hands (≈1385–1455, 645–695 and ≈1585–1655, 640–700) are a thumb plus four fingers each. His feet are normal and inside the frame.

**Clothing and cast.** All dress is modest. The boys wear one-shoulder wraps over knee-length dhotis in cream, olive, maroon-red and cream, which fits "simple muted dhotis with short wraps … in cream, olive or maroon". One shoulder and part of each chest are bare. That is ordinary traditional dress and an observation only. Krishna wears a yellow dhoti tied at the waist and a red-orange shawl. Nobody is sexualised.

**Text, signature and watermark artifacts.** None. I checked the bottom strip (y 792–942) at 100%, both top corners at 200%, the grass between the figures, and the foliage.

**Scene and reference fidelity.** Reference `006.jpg` shows Krishna standing in a giant open snake mouth and struggling with it. The plan and reference map disclose a partial alignment: "the throat constriction and the safe emergence of gopas and cattle are not clear". That disclosed deviation is present, and the candidate supplies the canonical elements. The core of the reference carries over: Krishna braced inside the jaws. The candidate adds what the stanza requires: strain and a break at the neck, calves leaving the mouth, and the boys unharmed. Strictly, Krishna is shown bracing in the mouth rather than "in the throat". With his enlarged scale and the broken neck, the image still reads as the stanza's event. Observation only. The mouth interior is painted as striated red tissue, and there is no blood or gore.

**Character and deity contract.**
- Krishna: two arms, youthful, long dark curly hair, one low gold band, one upright peacock feather, yellow dhoti, round gold earring. Both primary identity references (D066 S002 v004 and S010 v004, which the contract designates for "full youthful identity") show gold earrings, so I treat the earring as part of the referenced identity and not as an undisclosed ornament. Skin is deep matte blue, skin-only B−R median 90 on the chest (40×40+400+380), 86 on the face and 88 on the thigh. That passes ≥40, though the blue is a little lighter (about #4B61A5) than in stanza 2.
- **Defect: forehead mark.** Krishna has a clearly drawn vertical tilak with a dark outline and a pink-orange fill, in the centre of his forehead at about x 459–471, y 235–250. Per-pixel R−B there reaches +27 to +50, against −85 on the surrounding blue skin (grid from `px.py grid 18x24+456+230`). It is easily visible at native size (`.review-scratch/s006/k-face-native.png`) and obvious when enlarged (`k-head.png`, `k-forehead.png`). This directly breaks the contract's "Plain, smooth forehead with no mark" and its `never` rule "no forehead tilak or mark". A viewer of the full image would notice it.
- Shawl mean is about (188,60,3), a saturated red-orange where the contract asks for "muted". This is palette drift, an observation only.
- Cowherd boys' skin, skin-only R−B medians: Boy 1 chest 133, arm 133; Boy 2 chest 131, arm 130, face 130; Boy 3 chest 124, arm 131; Boy 4 chest 133, arm 128. I discarded two thigh and shin patches that caught grass. Typical RGB is about (182,105,50), roughly #B66932. These values are about 8–13 above the ~120 guide, and noticeably warmer and more saturated than the stanza 2 sages. A viewer of the full image sees warm copper-brown that leans towards orange but is still brown-dominant. In my view it does not read as outright orange in this olive and ochre setting, so I record it as a measured concern and not a separate needs-fix ground. Because these figures exceed the guide, the repair should bring the boys' skin down to below about 120.
- Aghasura: palette is earth ochre (body mean about (167,86,23), close to the series "earth ochre #b46c0c") with dark-brown blotches and cream belly scales. It is matte, with the only small highlight in the eye. There is no human face, no limbs, no literal cave, no lettering and no gore. This matches the d051-aghasura contract.

**Verdict, stanza 6 v010: needs-fix.** The main reason is the plainly visible outlined tilak on Krishna's forehead at about (459–471, 235–250), which the Krishna contract forbids. A secondary measured concern is the boys' skin at R−B about 124–133, above the ~120 guide. Everything else checked above passes.

---

## 5. Recommendations

1. Regenerate or repair both candidates as new versions, keeping the earlier files. Prompt for an explicitly plain, unmarked forehead on Krishna. Re-review each new checksum.
2. For stanza 6, also aim the cowherd boys' skin at a less saturated medium brown, with skin-only R−B below about 120. The stanza 2 sages, at about 116–121, are a good target.
3. Optional and not used for any verdict: in stanza 2, make the footprint trail follow Krishna's direction of travel and alternate left and right. In both stanzas, mute the shawl towards the contract's "muted red-orange".

## 6. Scope statements

- This is a read-only review. I changed no project file, touched no approval manifest, and generated or edited no image. The only files outside the worktree that I wrote are this report and status lines.
- My verdicts bind only to the two SHA-256 values above, judged against the plan bytes `6f4407e9…9796` and the character-file bytes listed in §1.
- All artwork stays unapproved. This review confers no artwork approval.
- Captain-call inventory: **empty**. This review raises no decision for the captain. The pending captain art approval is the standing state.
