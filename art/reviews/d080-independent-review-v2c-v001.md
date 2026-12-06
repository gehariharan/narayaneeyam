# Independent visual review — D080 selected landscape candidates

## Scope and result

I independently inspected the three selected, unapproved landscape candidates at native resolution and in enlarged detail crops. Each verdict is bound to that candidate's verified SHA-256 and to the exact frozen plan bytes, SHA-256 `f7e4180f4c7d792873cc896c2b05362c6b7a5e3ee58471cf2316ad477344656e`. I used the plan, bound character contracts, series bible and amendment, chapter content, source map, captions, and the mapped primary photos. I did not read producer review records or other D080 review reports. All scratch crops were written under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/.review-scratch/`; no source image, candidate, contract, or approval manifest was changed.

All three candidates measure 1672 × 941 pixels. The actual `sha256sum -c` check below reported `OK` for every candidate. Every contract hash listed below matched the expected value in the brief; no mismatch gate was reached.

## Verification evidence

Command run:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d080-review-v2c/expected.sha256'
```

Output:

```text
.../artifacts/d080/s007/landscape/candidate-v003.png: OK
.../artifacts/d080/s008/landscape/candidate-v005.png: OK
.../artifacts/d080/s009/landscape/candidate-v003.png: OK
```

The exact `file` command was run on all three candidate paths and reported `PNG image data, 1672 x 941` for each:

```sh
file '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/17/narayaneeyam/artifacts/d080/s007/landscape/candidate-v003.png' \
  '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/17/narayaneeyam/artifacts/d080/s008/landscape/candidate-v005.png' \
  '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/17/narayaneeyam/artifacts/d080/s009/landscape/candidate-v003.png'
```

Full images were opened individually with `view_image`. Focus crops were made with `magick <candidate> -crop <WxH+X+Y> +repage <absolute-scratch-path>` and viewed individually. One exact skin-channel measurement command and its output were:

```sh
magick '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/17/narayaneeyam/artifacts/d080/s008/landscape/candidate-v005.png' \
  -crop 50x50+740+350 +repage \
  -format 'median=%[fx:median.r*255],%[fx:median.g*255],%[fx:median.b*255]' info:
# median=219,126,62
```

The RGB medians and R−B/B−R differences below are from the stated skin-only patches; visual color descriptions are direct observations of those crops and the full images.

## Contract and source hashes

Actual SHA-256 values for every frozen contract file read (all matched the brief's expected values):

| Frozen contract file | Actual SHA-256 |
|---|---|
| `art/plans/d080.json` | `f7e4180f4c7d792873cc896c2b05362c6b7a5e3ee58471cf2316ad477344656e` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/d031-jambavan/character.json` | `588f6794a03fc0a6b139c945bfda57bc249a2bd5576a2aad37ff9d3ab9c96586` |
| `art/bible/characters/d072-akrura/character.json` | `87842eebf4afd622f33f2002063e478737b79627ecdf5daab7003ce57f638e16` |
| `art/bible/characters/d080-balarama/character-v001.json` | `b1b7eb94474aa8a5b60276ff605c8c7943af10673649c20c6da3bd3f00b17958` |
| `art/bible/characters/d080-duryodhana/character-v001.json` | `b86a5c59e304106d87d2abf32c649c2a89941b1a4f507397d3ce5f559d571bcd` |
| `art/bible/characters/d080-jambavan-cub/character-v001.json` | `10bd8a86346df90e1cef03bfe9e71bac5cc8436412bd7cd68de7e8c7b9cada7e` |
| `art/bible/characters/d080-krishna-dwaraka/character-v001.json` | `e3639e913e16a98848c9bd44300f9af99582193045f5b00ebdba4ca4560074e5` |
| `art/bible/characters/d080-kritavarma/character-v001.json` | `d3fa93b5a3126298b0ed98ba4df73b3ef7b00410e2d1392d19a75c661736a648` |
| `art/bible/characters/d080-lion/character-v001.json` | `1e5d175b257ae51545936c915e32a1ae1faa2e3ff6fd4beeba2a3c51dc778b84` |
| `art/bible/characters/d080-prasena/character-v001.json` | `993c88e0c4735a65be3ea80f3c2ac4063e8b58a9a0627a5db9ae7dc4ed24ca39` |
| `art/bible/characters/d080-satrajit/character-v001.json` | `ee5cdfdef9a5e9f28dce22b2fb29771020e0b8d2921f75a6cd0ba1771898c39d` |
| `art/bible/characters/d080-satyabhama/character-v001.json` | `b7d8cb969ddfca537c744a950c1bd7f413d63af1801a14c8713f4ecc8798250a` |
| `art/bible/characters/d080-search-party/character-v001.json` | `bcdc0afeb784e25c5c359108268927e67f42d181654f03c35cd8bd0a6fa7d308` |
| `art/bible/characters/d080-shatadhanva/character-v001.json` | `580823c17cf47ef57600128b3093b07373492e5ce125456b3dd0e6bbdd32e1c3` |

Source-map and caption-file hashes:

- `content/sources/d080/reference-map.json`: `ec51e076f929ce91820d94a4362807410c4ed1b9c49ad6ea8205f410593ce84c`
- `content/sources/d080/photo-captions.txt`: `e2a1834f5461bd300e995848776a969391d442056e1b3f0dade99a680be466ec`

The plan maps stanzas 7, 8 and 9 to `intake/D080/007.jpg`, `008.jpg` and `009.jpg` respectively (`art/plans/d080.json:375,422,467`; mapping and photo hashes are also at `content/sources/d080/reference-map.json:78-103`). Each local photo's SHA-256 matches both the map and the same numbered OneDrive photo:

| Stanza | Local and OneDrive photo | SHA-256 |
|---|---|---|
| 7 | `007.jpg` | `136a1abd7e6bd227c93bec3f306ea0ace1082610ee5e0ef5739d57ee6fc7fb1e` |
| 8 | `008.jpg` | `3cd17703a458691a06a67fffd4caa2da03a3050a864139cd189c60e2d445f62a` |
| 9 | `009.jpg` | `e38088bb7682457f3f2b61e8043253655c5d10b84dd8b85c7ca9dc06238c4d07` |

Relevant series rules are in `art/bible/series.json:4-24,34-64`; the bound skin appearance/measurement amendment is `art/bible/series-amendment-v001.json:8-14`. Relevant source wording appears in `content/sources/d080/photo-captions.txt:43-62`; canonical stanza 7–9 text is in `content/daskams/d080.json:118-161`. Final plan scene requirements and disclosed reference deviations are at `art/plans/d080.json:382-402`, `429-450`, and `474-494`.

## Image-specific reviews

### Stanza 7 — landscape candidate v003

- **Candidate:** `artifacts/d080/s007/landscape/candidate-v003.png`
- **Verified SHA-256:** `ea14d39347a6082c36d591d796a50861d66a28ee1f80dd725c5c89b92fc55564`
- **Exact plan bound:** `art/plans/d080.json` SHA-256 `f7e4180f4c7d792873cc896c2b05362c6b7a5e3ee58471cf2316ad477344656e`
- **Finished inspecting:** `2026-12-05T15:56:32Z` (`date -u`)
- **Anatomy:** One Krishna appears in the departure vignette. Satyabhama, Shatadhanva and Satrajit remain distinct; no fused or duplicated body, extra arm, or malformed face is visible. Shatadhanva’s exposed foot at approximately `(x=986–1060, y=680–710)` resolves four toe ends in the enlarged crop. That is a visible missing-digit defect on a non-miniature foreground figure.
- **Faces:** Krishna reads as an adult Dwaraka-period figure; the narrow forehead mark is seen in profile and reads as the small allowed namam, not a separate streak. The other faces are distinct and not malformed.
- **Hands/feet:** Krishna’s two visible hands each show five digits; Satyabhama’s relaxed hand shows five. Their visible feet each show five toes. Shatadhanva’s hand supporting the jewel shows five visible digits; his other hand curls around the necklace. Satrajit’s resting hand is partly overlapped by clothing and bed trim; no visible digit defect there. The four-toe Shatadhanva foot is the anatomy defect cited above.
- **Clothing and cast:** Traditional, modest clothing; the bare male torso is ordinary dress. Satrajit is fallen but uninjured-looking, with no gore. No uncontracted instigator is shown. Krishna has a low ochre headband without a peacock feather or tiered crown; gold-colored ornaments are painted ochre and restrained.
- **Text/signature artifacts:** None found in the full frame, ground, foliage, corners, or crops; no watermark or border.
- **Scene and reference fidelity:** The disclosed reference deviation is present: mapped photo `007.jpg` shows only Krishna and Satyabhama, omitting the departure and theft beats. The candidate follows the final plan by showing Krishna and Satyabhama departing at left and Shatadhanva taking the jewel beside fallen Satrajit at right. The canonical theft beat is present without gore; no second Krishna is introduced. See plan lines 382–395.
- **Character/deity contract:** Krishna’s skin-only face patch `(x=440–464, y=330–354)` has median RGB `(87,106,148)`, B−R `61`, above the contract minimum 40; it reads indigo-blue. Satyabhama’s cheek patch `(x=150–174, y=275–299)` is `(241,184,97)`, R−B `144`; it reads orange/copper rather than warm brown. Satrajit’s face patch `(x=1520–1544, y=580–604)` is `(204,106,43)`, R−B `161`, above the approximately 145 ceiling and visibly copper. These are conspicuous across the full scene. The adult Krishna, hairpiece, clothing and ornaments otherwise track `art/bible/characters/d080-krishna-dwaraka/character-v001.json:7-16`; Satyabhama and Satrajit appearance rules are `art/bible/characters/d080-satyabhama/character-v001.json:6-9` and `art/bible/characters/d080-satrajit/character-v001.json:32-35`.
- **Verdict: needs-fix.** The orange/copper human skin and the four-toe Shatadhanva foot are genuine visible defects.

### Stanza 8 — landscape candidate v005

- **Candidate:** `artifacts/d080/s008/landscape/candidate-v005.png`
- **Verified SHA-256:** `fd9332ec3fa41efc7e321d1b874b4b3c0bfd292e16a9eeeb4e104db3db8c4809`
- **Exact plan bound:** `art/plans/d080.json` SHA-256 `f7e4180f4c7d792873cc896c2b05362c6b7a5e3ee58471cf2316ad477344656e`
- **Finished inspecting:** `2026-12-05T15:55:01Z` (`date -u`)
- **Anatomy:** The two vignettes have distinct figures and connected ordinary limbs. Balarama and Duryodhana each have one face, two arms, and two legs; no fused or duplicate person, missing limb, or malformed face is visible. Duryodhana’s feet are fully inside the frame; I rechecked the right foot at the image edge and it retains a visible margin.
- **Faces:** The adult Krishna, grieving Satyabhama, Balarama and Duryodhana have distinct, readable faces. Krishna’s small U-shaped forehead mark is permitted. No accidental duplication or distortion is visible.
- **Hands/feet:** Balarama’s two open teaching hands each show five digits. Duryodhana’s two hands remain attached and grip one mace; no extra digit is visible. The visible full feet of Balarama and Duryodhana each resolve five toes; the far-right Duryodhana foot has five and is not clipped.
- **Clothing and cast:** All clothing is modest traditional dress; bare male torsos are ordinary traditional dress. Duryodhana wears no crown, in keeping with his contract (`art/bible/characters/d080-duryodhana/character-v001.json:6-8`). The image shows no injury or strike. Ochre ornaments are restrained.
- **Text/signature artifacts:** None found in the candidate, including the ground and corners. No watermark, signature, lettering, or border.
- **Scene and reference fidelity:** The disclosed reference mismatch is present: mapped photo `008.jpg` is a composite with modern gradients and visible watermarks, and its two canonical episodes are combined. Candidate follows the two-episode plan, making Mithila mace instruction the larger foreground action and showing Krishna comforting Satyabhama in the inset; it does not reproduce the reference watermark or gradient treatment. See plan lines 429–442.
- **Character/deity contract:** Balarama’s chest patch `(x=740–789, y=350–399)` has median RGB `(219,126,62)`, R−B `157`; Duryodhana’s chest patch `(x=1280–1329, y=350–399)` is `(211,121,59)`, R−B `152`; Satyabhama’s face patch `(x=315–339, y=260–284)` is `(213,120,52)`, R−B `161`. Each exceeds the plan’s approximately 145 ceiling and reads orange/copper, not warm brown. Krishna’s face patch `(x=185–209, y=225–249)` is `(74,102,150)`, B−R `76`, and reads indigo-blue. Krishna has no Vraja peacock-feather crown; the adult Dwaraka form is otherwise consistent with `art/bible/characters/d080-krishna-dwaraka/character-v001.json:7-16`; Balarama’s contract is `art/bible/characters/d080-balarama/character-v001.json:17-24` and Duryodhana’s is `art/bible/characters/d080-duryodhana/character-v001.json:6-8`.
- **Verdict: needs-fix.** The warm-brown human skin requirement fails in all three sampled humans: their skin visibly reads orange/copper and measures above the plan limit.

### Stanza 9 — landscape candidate v003

- **Candidate:** `artifacts/d080/s009/landscape/candidate-v003.png`
- **Verified SHA-256:** `bc435b47de393ac3e9eeb21776a7b4fc0a1458ae42fcc2a94779fd410855410d`
- **Exact plan bound:** `art/plans/d080.json` SHA-256 `f7e4180f4c7d792873cc896c2b05362c6b7a5e3ee58471cf2316ad477344656e`
- **Finished inspecting:** `2026-12-05T15:55:02Z` (`date -u`)
- **Anatomy:** Krishna and Akrura each have one distinct face, two attached arms/hands, and two legs/feet. No duplicate, fused body, malformed face, or extra limb is visible.
- **Faces:** Krishna is adult and composed; Akrura reads as a mature adult man with a distinct devotional expression. Neither face is malformed. Krishna’s forehead mark is a small U-shaped namam. Akrura has no stray forehead mark.
- **Hands/feet:** Krishna’s raised blessing hand shows five digits and his lap hand shows five. Akrura’s two separate hands cradle the cloth and jewel; the cloth partly occludes curled digits, with no visible extra or malformed digit. Krishna’s two visible feet each show five toes; Akrura’s foreground foot shows five and his overlapping rear foot is partly obscured by the garment, with no visible toe defect.
- **Clothing and cast:** Krishna wears modest traditional cloth and restrained painted ochre ornaments; Akrura’s cream wrap and bare upper torso are ordinary traditional dress. There is no palace-like regalia. Akrura’s conspicuous high rounded bun at approximately `(x=1180–1320, y=160–285)` conflicts with the bound Akrura rule for short or simply tied hair, “no ... high hair bun,” and avoiding a high feminine-looking bun (`art/bible/characters/d072-akrura/character.json:14-20`).
- **Text/signature artifacts:** None found in the full image, ground, corners, or enlarged crops. No logo, signature, watermark, lettering, or border.
- **Scene and reference fidelity:** The disclosed reference mismatch is present: mapped photo `009.jpg` isolates a giant hand and jewel rather than clearly showing the exchange. Candidate correctly shows a quiet two-figure exchange with the jewel remaining with Akrura, and Krishna blessing rather than accusing him. See plan lines 474–487.
- **Character/deity contract:** Akrura’s shoulder/upper-arm skin-only patch `(x=1270–1319, y=445–494)` has median RGB `(180,94,36)`, R−B `144`. Although near the numeric allowance in the task’s captain rule, it visibly reads copper-orange rather than warm brown and fails the appearance condition (`art/bible/series-amendment-v001.json:8-14`; `art/plans/d080.json:481`). Krishna’s face patch `(x=480–504, y=215–239)` is `(78,94,126)`, B−R `48`, meeting the bound adult Krishna minimum 40 and reading indigo-blue. Krishna has no peacock-feather crown; his headpiece and painted ochre ornaments are otherwise restrained (`art/bible/characters/d080-krishna-dwaraka/character-v001.json:7-16`).
- **Verdict: needs-fix.** Akrura’s copper-orange skin and conspicuous high bun conflict with the bound character/scene contract.

## Recommendation and approval state

Do not select any of these three candidates as cleared for approval in their current versions. Regenerate or revise as new versions to correct the image-specific findings above, then conduct a fresh exact-checksum review against the then-current plan and contract bytes. This independent review does not approve artwork and does not change `art/approved/`.

Captain-call inventory raised by this review: **empty**. The pending human art approval remains the standing state; this report makes no art-approval decision.
