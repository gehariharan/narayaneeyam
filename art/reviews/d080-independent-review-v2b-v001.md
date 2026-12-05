# D080 independent candidate review — v2b

## Scope and method

I independently reviewed these three exact landscape candidate files against the frozen D080 plan, its bound character and series contracts, the source chapter text, the reference map, photo captions, and numbered reference photos: S004 v002, S005 v005, and S006 v004. This is a read-only visual review; I did not change any candidate, source, plan, contract, or approval manifest. All three works remain unapproved. No previous review report, review record, producer note, or review evidence was consulted.

I opened each candidate and its stanza photo at native resolution, then inspected close crops of faces, hands, feet, bodies, the jewel exchange, and image corners. I made the crops and enlargements with `magick -crop` under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/.review-scratch/d080-review-v2b/`, outside `artifacts/` and `intake/`. `identify -format '%f %wx%h\n'` reported 1672×941 for each candidate. Color samples below are medians calculated from manually selected skin-only RGB patches; regions are in native-image coordinates with origin at the upper-left.

The candidate checksum list was verified with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d080-review-v2b/expected.sha256'
```

All three lines returned `OK`. Frozen contract files and the two source metadata files were also hashed with `sha256sum`; all frozen hashes match the values supplied in the task brief. The source mapping in `content/sources/d080/reference-map.json:47-69` and caption headings in `content/sources/d080/photo-captions.txt:22-40` map these stanzas to photos 004.jpg, 005.jpg, and 006.jpg. The chapter's stanza entries are at `content/daskams/d080.json:67-110`.

The numbered OneDrive photos are present. For the three inspected references, their OneDrive copies match the intake photos byte-for-byte by SHA-256. The plan's scene and reference guidance is at `art/plans/d080.json:227-361`; the human-skin amendment is at `art/bible/series-amendment-v001.json:8-13`; Krishna's Dwaraka character contract is at `art/bible/characters/d080-krishna-dwaraka/character-v001.json:7-16`. Additional character references used are D031 Jambavan (`character.json:6-9`), D080 Satyabhama (`character-v001.json:6-9`), and D080 Satrajit (`character-v001.json:6-9`).

## Frozen contract and source hashes

| File | SHA-256 |
|---|---|
| `art/plans/d080.json` (frozen final plan) | `f7e4180f4c7d792873cc896c2b05362c6b7a5e3ee58471cf2316ad477344656e` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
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
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d080/reference-map.json` | `ec51e076f929ce91820d94a4362807410c4ed1b9c49ad6ea8205f410593ce84c` |
| `content/sources/d080/photo-captions.txt` | `e2a1834f5461bd300e995848776a969391d442056e1b3f0dade99a680be466ec` |

Inspected reference photo hashes (intake and corresponding OneDrive copy):

- `004.jpg`: `c7382b920f374df0d2bd36861032a3f083e2f56c1d12a45d4e51b586a4c318fb`
- `005.jpg`: `33210482560f2b007800f8f96f9dd9b3db6dbb5fc3aad6107ad7d401a229a81a`
- `006.jpg`: `fe8cc8e931b0b58c2d3859938d4298bc02e0c4b59f4bb37205c052146dd11d77`

## S004 — candidate v002

- **Candidate:** `artifacts/d080/s004/landscape/candidate-v002.png`
- **Verified SHA-256:** `9e3975228b6ad298fbfaf3c240e2107591e5e9359a42536c2c403eef2c40be4e`
- **Finished inspection:** `2026-12-05T15:42:54Z`
- **Anatomy:** One adult Krishna and one bear-like Jambavan, with two attached arms and two legs each. No extra, missing, fused, duplicated, or malformed body parts are visible. On the enlarged hand and foot views, Krishna's visible open hand has five digits; both visible Krishna feet have five toes, and Jambavan's two visible paws each show five toes. The overlapping grip hides some hand digits; no visible digit error is present.
- **Faces:** Krishna has one mature-looking face and the allowed small U-shaped namam. Jambavan has one bear-like face and muzzle; both expressions and eye contact read as friendly recognition. No malformed or duplicated face.
- **Hands and feet:** The clasped/overlapping forearm grip is distinct and connected. Countable open hand and foot digits are as above; no visible malformed extremity.
- **Clothing and cast:** Krishna's modest yellow dhoti and draped cloth, restrained painted-ochre crown/headpiece and ornaments fit the adult Dwaraka contract. Jambavan's floral garland and bear-like body are legible. No exposed skin beyond ordinary dress or sexualized framing.
- **Text and signature artifacts:** None found. I checked the ground and all four corners at enlarged resolution; no lettering, signature, logo, or watermark is visible.
- **Scene and reference fidelity:** The image shows the planned non-graphic wrestling moment in a cave-like setting, with clasped forearms and expressions conveying recognition. Reference 004's glossy rendering and light beams are the disclosed deviations; they are present in the source photo, and this candidate follows the plan by omitting them (`art/plans/d080.json:242-268`). No scene element required by the plan is missing.
- **Character/deity contract:** Krishna reads deep indigo-blue; a skin-only face patch at `(655,145)`, size `24×30`, measured median B−R `66`, above the required 40 (`character-v001.json:8`). His low ochre crown is an allowed Dwaraka headpiece and the forehead mark is the allowed U-shaped namam (`character-v001.json:11-12`). Jambavan is bear-like and has ordinary two-arm/two-leg anatomy (`d031-jambavan/character.json:6-7`).
- **Verdict: PASS** for this exact checksum.

## S005 — candidate v005

- **Candidate:** `artifacts/d080/s005/landscape/candidate-v005.png`
- **Verified SHA-256:** `655940075a44fa857379eeb8b6a1f1b119dac35b44563fd05524346bba01640e`
- **Finished inspection:** `2026-12-05T15:47:44Z`
- **Anatomy:** Krishna, Satrajit, and Satyabhama each have distinct bodies and ordinary two-arm/two-leg anatomy; Jambavan is a separate bear-like figure. No extra, missing, fused, duplicated, or malformed limbs are visible. The jewel-exchange hand details are connected and no malformed digit is visible. Jambavan's two visible paws each show five toes; Krishna's visible foot and Satyabhama's visible foot each show five toes. Other feet are obscured by the poses or garments.
- **Faces:** All four faces are distinct and legible. Krishna's forehead has the allowed small U-shaped namam. **A red forehead dot is visible on Satyabhama at approximately `(1433,134)` (native pixels); it is not disclosed by the S005 plan or her character contract and is a needs-fix defect.**
- **Hands and feet:** The open hands supporting and receiving the jewel are visibly separate, with five digits discernible on each countable open hand; no extra or fused hand is visible. The visible feet and bear paws have the counts above. Satyabhama's other hand is overlapped in a composed pose, with no visible digit error.
- **Clothing and cast:** Satyabhama is an adult, modestly dressed in a muted sari. Krishna wears restrained ochre ornaments and a low headpiece. Satrajit's bare upper torso is ordinary traditional dress and not a defect. Jambavan remains visibly bear-like. The disclosed return scene is not a wedding ritual.
- **Text and signature artifacts:** None found in the ground, floor, or four enlarged corners; no readable text, signature, logo, or watermark.
- **Scene and reference fidelity:** The plan says reference 005 omits Satrajit's receipt and directs the candidate to show the full canonical return (`art/plans/d080.json:289-316`). That disclosed deviation is present: the source photo shows Krishna, Jambavan, and his daughter with the jewel but not Satrajit receiving it. The candidate follows the final plan, showing the jewel return to Satrajit with Jambavan and Satyabhama present. No required scene element is missing.
- **Character/deity contract:** Krishna reads indigo-blue; the face patch `(400,270)`, size `20×20`, measured B−R `70`, above 40. Skin-only cheek patches read orange/copper rather than warm brown: Satrajit `(850,320)`, `15×12`, median R−B `147`; Satyabhama `(1435,158)`, `22×18`, median R−B `149`. Both exceed the plan's approximate 145 ceiling and visibly read orange/copper. Satyabhama's contract requires warm-brown skin and modest traditional ornaments (`d080-satyabhama/character-v001.json:6`); the plan binds the skin amendment and requires brown rather than orange/copper (`art/plans/d080.json:26`, `art/bible/series-amendment-v001.json:8-13`).
- **Verdict: NEEDS-FIX** for this exact checksum: the unplanned forehead dot at `(1433,134)` and orange/copper skin at the measured cheek regions are visible defects.

## S006 — candidate v004

- **Candidate:** `artifacts/d080/s006/landscape/candidate-v004.png`
- **Verified SHA-256:** `0a216e90163ef29e1a63ffc3db2d05fa9d390753cbe4880f03eb7749418fd96b`
- **Finished inspection:** `2026-12-05T15:48:07Z`
- **Anatomy:** Krishna, Satyabhama, and Satrajit are distinct figures with ordinary two-arm/two-leg anatomy; no duplicated, fused, missing, or malformed body parts are visible. Krishna's raised open hand shows five digits; his jewel hand and Satrajit's receiving hands are connected and show no visible digit error. Satyabhama's joined hands are overlapped in namaste; no malformed digit is visible. All six visible human feet show five toes each at the enlarged resolution.
- **Faces:** Three distinct adult faces, with no malformed or duplicated face. Krishna has the allowed small U-shaped namam. Satyabhama and Satrajit have no visible unplanned forehead mark.
- **Hands and feet:** Digit counts are as above. At native resolution, toes are individually discernible on all six feet; none is missing or fused.
- **Clothing and cast:** The three figures wear modest traditional clothing; Satyabhama's presentation is dignified and non-erotic. Krishna's ochre crown and restrained ornaments are within his Dwaraka contract. No exposure or sexualized framing.
- **Text and signature artifacts:** None found in the ground or any of the four enlarged corners; no readable text, signature, logo, or watermark.
- **Scene and reference fidelity:** The candidate follows the three-person palace exchange in the final plan: Satrajit presents Satyabhama and the jewel, and Krishna returns the jewel to Satrajit (`art/plans/d080.json:340-367`). Reference 006 follows the stanza; the candidate does not turn the exchange into a wedding ritual. No disclosed scene deviation or missing required element.
- **Character/deity contract:** Krishna reads deep indigo-blue; a skin-only arm patch `(570,240)`, size `52×35`, measured B−R `46`, above 40. Human skin reads orange/copper: Satrajit's upper-arm patch `(1320,375)`, `32×26`, median R−B `140`, visibly copper-orange despite being below the approximate numeric ceiling; Satyabhama's cheek patch `(922,180)`, `18×14`, median R−B `158`, exceeds the ceiling and visibly reads orange/copper. The plan and series amendment require warm brown and disallow orange/copper (`art/plans/d080.json:26`, `art/bible/series-amendment-v001.json:8-13`); Satyabhama's contract also specifies warm-brown skin (`d080-satyabhama/character-v001.json:6`).
- **Verdict: NEEDS-FIX** for this exact checksum: orange/copper skin is visible on Satrajit and Satyabhama, including a measured Satyabhama cheek patch above the contract ceiling.

## Recommendation and captain-call inventory

Retain S004 v002 as a passing independent review for its exact checksum. Revise S005 v005 to remove Satyabhama's undisclosed forehead dot and correct the human skin palette; revise S006 v004 to correct the orange/copper skin palette. Re-review any replacement against its exact checksum and the same frozen plan and contract bytes. This review does not approve artwork or change `art/approved/`.

My captain-call inventory for this review is empty. The standing pending artwork approval remains unapproved and is not a new decision raised by this review.
