# Independent visual review — D052 landscape candidates

## Scope and method

Independent review of the four exact-checksum candidate files supplied for this task: D052 stanzas 4, 5, 6 and 10. This report does not attest the six other stanza leads referenced in the captain's broader intent; their candidate checksums were not supplied here. The verdict for each image applies only to the candidate SHA-256 recorded below and the frozen plan and character-file bytes in force for this review.

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d052-review-f/expected.sha256'` exactly as supplied. Every listed candidate, contract, reference-map and caption file returned `OK`. I independently re-ran `sha256sum` on the four candidate files and all listed contract files. `identify` reported native dimensions of 1670×942 (S004) and 1672×941 (S005, S006, S010). I opened each full image at native resolution, created enlarged hand, foot, face and ground/corner views under this worktree's `.review-scratch/`, and compared each scene to its mapped numbered photo. The input candidates and reference photos were not modified.

The stanza-to-photo mapping is explicit in `content/sources/d052/reference-map.json`: S004→004.jpg (lines 71–75), S005→005.jpg (86–90), S006→006.jpg (101–105), and S010→010.jpg (161–165); the numbered canonical photo list is repeated at lines 219–249. Plan entries are `art/plans/d052.json` at lines 228–281 (S004), 282–334 (S005), 335 onward (S006), and 549 onward (S010). The chapter Sanskrit/commentary rows inspected are in `content/daskams/d052.json` under stanza numbers 4, 5, 6 and 10.

## Contract and source hashes

All hashes below are the actual SHA-256 values of the bytes read. Each frozen contract hash matched the expected value in the task manifest.

| File | SHA-256 |
|---|---|
| `art/plans/d052.json` (frozen final plan) | `0dc978e70d589b58a5c52e4f82cd5524ce147bd8c280b1370d62b577c66552a0` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/lakshmi/character.json` | `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/vraja-boys/character.json` | `70cedf227d0ad65abc880fa42062a4aa38e8d2f9e08f21d14fee619e5914ee53` |
| `art/bible/characters/vraja-cattle/character.json` | `38422f6861aaca040d43d24a0c89b8413893b80bf4a077c2906c89012f291361` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d052/reference-map.json` | `5960c2a44d4ac2db6dfe8500829309df1a9e0c5c1ef590313bbdce8e7761a8e6` |
| `intake/D052/photo-captions.txt` | `4c8bce6fb21a14901a80009ed95e7054d1d0310c0aa286791a39463740561b91` |

Relevant contract anchors: Krishna V002 allows a bare forehead or a small traditional U-shaped namam at lines 8–13 and 48–54; the series amendment's human skin tolerance is at lines 8–13; Brahma's warm muted rose-ochre skin, four-arm attributes, and palette are at `characters/brahma/character.json` lines 23–31; Balarama's warm light-brown skin and restrained clothing/ornament are at `characters/d072-balarama-vraja-youth/character.json` lines 16–22; ordinary cattle anatomy is at `characters/vraja-cattle/character.json` lines 14–20; and the group skin/clothing contracts are at `characters/gopikas/character.json` lines 19–25 and `characters/vraja-boys/character.json` lines 16–28.

## Candidate findings

Review time for each candidate: **2026-11-29T02:05:42Z**.

### Stanza 4 — `candidate-v011.png` — pass

- **Exact image:** `artifacts/d052/s004/landscape/candidate-v011.png`; SHA-256 `b9dd10269e11e06cd8eb95d939d84b1f15b5d9a67a75a89362c74a4843cdc842`.
- **Anatomy:** Distinct mothers, boys, cows and calves; no visible fused or duplicate people/animals, malformed faces, or unnatural limb attachments. Cow/calf forms remain separate and their visible legs read as ordinary cattle anatomy.
- **Faces:** Krishna and the other visible faces are intact, readable and inside frame; no malformed or duplicated face observed.
- **Hands/feet:** Krishna's two visible open hands each show one thumb and four fingers. Both bare feet show five separate toe forms each in the enlarged lower-body crop. No main-figure extremity is cut off. Smaller figures' digits remain miniature observations only.
- **Clothing and cast:** Modest village saris and ordinary cowherd cloth; bare male torsos are ordinary traditional dress. The welcoming mothers, boys, Krishna, cows and calves match the plan.
- **Text/signature artifacts:** None seen, including in the ground, foliage and corners.
- **Scene/reference fidelity:** The mapped 004 photo depicts women and cows welcoming boys/calf forms. The candidate follows the stanza-4 plan's forest-edge reunion and nuzzling cattle without copying the reference composition.
- **Character/deity contract:** Krishna is a single youthful blue figure with two arms, a low band and one feather; forehead is bare. Skin-only 10×10 px median patches: boy cheek at (558,395) RGB [174,103,45], R−B **129**; mother cheek at (1451,403) RGB [180,106,46], R−B **134**; both read warm brown. Krishna cheek at (920,363) RGB [98,125,174], B−R **76**, reads deep blue. No unallowed mark or elaborate regalia.
- **Verdict:** **pass** for this checksum only. This is independent review evidence, not approval.

### Stanza 5 — `candidate-v004.png` — pass

- **Exact image:** `artifacts/d052/s005/landscape/candidate-v004.png`; SHA-256 `76d1b73c028b906c26f705050f3ae3d5b809528d7768010937f1e27d081b821b`.
- **Anatomy:** One mother embraces one child-form Krishna; one cow nuzzles one calf. Bodies and limbs are distinct and connected. No malformed or duplicated faces or bodies observed.
- **Faces:** Krishna and the mother have intact, expressive faces; neither is clipped.
- **Hands/feet:** Krishna's visible lowered hand shows one thumb and four fingers; his other arm is understandably obscured by the embrace. The mother's visible hand on his shoulder has five fingers. Both Krishna feet and both visible mother feet show five toe forms each in the enlarged crops. The overlap of the embrace does not create a fused limb.
- **Clothing and cast:** Krishna wears modest dhoti and shawl; the mother's sari and blouse are traditional and modest. The nearby cow/calf retain separate natural forms.
- **Text/signature artifacts:** None seen in the full image or close lower-ground/corner views.
- **Scene/reference fidelity:** Disclosed source limitation is present: mapped photo 005 supports the affection theme with mothers/cows and child-like forms but does not depict the verse's metaphysical distinction literally. The candidate follows the plan's intimate mother-child embrace with a cow nuzzling its calf; the limitation does not create a scene defect.
- **Character/deity contract:** Krishna is singular, youthful and deep blue with a low band and single feather; forehead is bare. Mother skin-only patch at (1239,362) RGB [162,90,56], R−B **106**, reads warm brown. Krishna cheek at (1078,244) RGB [98,112,142], B−R **44**, reads blue and clears the bound minimum. No disallowed mark or excessive ornament observed.
- **Verdict:** **pass** for this checksum only. This is independent review evidence, not approval.

### Stanza 6 — `candidate-v008.png` — pass

- **Exact image:** `artifacts/d052/s006/landscape/candidate-v008.png`; SHA-256 `f07ef67ddce3728ca18a72fd96c759e70e158c0bc14c8ab30ba36e6f5934c043`.
- **Anatomy:** Balarama, Krishna, boys, cows and calves have distinct connected bodies and ordinary two-arm/two-leg human anatomy where visible. No malformed or duplicate people or animals observed. The pasture figures' small digits are miniature observations unless resolved; nothing visible at that scale is wrong.
- **Faces:** Balarama and Krishna have distinct, intact youthful faces. Boys' faces are distinct; no duplicate face artifact observed.
- **Hands/feet:** Balarama's two visible feet each show five toes. Krishna's two visible feet each show five toes. Krishna's hands are clasped together; Balarama's hand-to-chin pose and the smaller boys' gestures are not fully open counting views, and show no visible digit defect. The localized toe concern is resolved in this exact candidate.
- **Clothing and cast:** Balarama is warm-brown, blue-clad and clearly distinct from blue-skinned Krishna; the group wears modest village garments. His painted ochre jewelry is visible but does not read as palace regalia or glossy metal. Cattle are separate and naturally proportioned.
- **Text/signature artifacts:** None seen, including at ground and frame corners.
- **Scene/reference fidelity:** Disclosed deviation is present: mapped photo 006 shows a general reunion but does not make Balarama's year-end realization explicit. The candidate adds Balarama pausing thoughtfully beside singular Krishna and the welcoming group, as the stanza-6 plan requires.
- **Character/deity contract:** Balarama cheek at (242,198) RGB [179,110,58], R−B **121**, reads warm light brown; boy cheek at (1420,440) RGB [110,68,50], R−B **60**, also reads warm brown. Krishna cheek at (495,228) RGB [70,119,171], B−R **101**, reads deep blue. Krishna's forehead is bare; no extra limbs, crown or mark observed.
- **Verdict:** **pass** for this checksum only. This is independent review evidence, not approval.

### Stanza 10 — `candidate-v010.png` — needs-fix

- **Exact image:** `artifacts/d052/s010/landscape/candidate-v010.png`; SHA-256 `b53dc52052dbfcfa22819ec236c2198a844ecb4cc33e3131ab5a5cdcaed6fc40`.
- **Anatomy:** Krishna, boys, cattle and Brahma's seated form are distinct and connected; no malformed or accidental duplicate person or creature observed. Brahma has four heads total with three frontal faces visible and four attached arms/hands. His four hands carry distinct lotus, water pot, beads and scripture attributes; no extra hand is visible.
- **Faces:** Krishna and the boys' faces are intact and within frame. Brahma's four heads/faces are individually discernible; no merged or malformed face observed.
- **Hands/feet:** Krishna's visible gesturing hand has one thumb and four fingers; the flute-holding hand is occupied and no digit error is apparent. Krishna's two visible feet show five toe forms each. Brahma's hands are holding their attributes rather than open, and his seated feet are covered; no visible extremity is malformed or cut off.
- **Clothing and cast:** Modest traditional cowherd garments and ordinary bare male torsos. Brahma's cream/saffron clothing and restrained iconographic items fit the contract. Boys and cattle turn home with Krishna; no exposed skin beyond ordinary dress.
- **Text/signature artifacts:** None seen in the full image, grass/ground details or corners.
- **Scene/reference fidelity:** Disclosed deviation is present: mapped photo 010 shows Brahma bowing to Krishna but omits the restored boys, calves and joyful homecoming. The candidate includes that return as the foreground action and keeps Brahma as a subdued witness at the far edge. Brahma is seated with his head inclined rather than fully prostrate; the required devotional witness remains legible.
- **Character/deity contract:** Krishna is singular, youthful, blue, with low band and one feather. The forehead has a small orange fleck at approximately native pixels **(x=732–741, y=174–184)**, just under the headband at the viewer-right temple. The enlarged detail shows it as an isolated non-U mark, not skin shading continuous with the face and not a traditional U-shaped namam. The bound v002 forehead rule permits only bare skin or a small U-shaped mark (frozen character-v002.json lines 8–13, 48–54); this fleck is a visible contract defect.

  A second, independent color defect is present on Brahma's face. A skin-only 10×10 px patch centered at (1450,228) measures median RGB **[226,136,69]**, R−B **157**. Across the full image and enlarged face crop Brahma's complexion reads saturated orange, not the warm muted rose-ochre required by his contract (`characters/brahma/character.json` lines 23–31). This is above the bound human-skin ceiling as well as visibly unlike the specified rose-ochre. Gopa skin-only patches: (170,320) RGB [187,110,52], R−B **135**; (380,318) RGB [181,109,52], R−B **129**; (948,279) RGB [177,107,52], R−B **125**; each reads warm brown. Krishna cheek (713,211) RGB [87,119,181], B−R **94**, reads deep blue.
- **Verdict:** **needs-fix** for this checksum. Redraw both the stray forehead fleck and Brahma's orange-leaning complexion; no approval is implied.

## Evidence, recommendation and approval state

Commands/evidence used: supplied-list checksum verification (`sha256sum -c` on the exact ready-made `expected.sha256`); direct `sha256sum` of the candidate and contract inputs; `identify` for native dimensions; `jq` selection of plan rows 4, 5, 6 and 10; `rg -n` for plan/reference/contract line locations; full native-resolution viewing plus separately generated enlarged crops under `.review-scratch/`; and 10×10 skin-only channel medians measured from native pixels. Reference photos 004, 005, 006 and 010 were opened individually. No project content, candidate/master, source image, approval manifest, or existing review artifact was changed or read.

Recommendation: keep S004, S005 and S006 as independently passed review candidates for their exact checksums; revise S010 to remove the forehead fleck and correct Brahma's skin to muted rose-ochre, then obtain a new checksum-bound independent review. All four candidates remain **unapproved**. No artwork approval was inferred or granted.

Captain-call inventory: **empty**. The standing pending art approval was not counted as a new decision raised by this review; the findings above prescribe routine correction and fresh review, with no unresolved choice for the captain. No other captain decision surfaced.
