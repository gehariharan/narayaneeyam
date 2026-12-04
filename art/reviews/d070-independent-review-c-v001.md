# Independent D070 landscape review

## Scope and method

I independently reviewed the five selected landscape candidates, one at a time, against the frozen D070 plan, its bound character and scene contracts, and the mapped numbered reference photos. I inspected each PNG at its native 1670–1672 × 941 resolution and enlarged focused crops for faces, limbs, hands, feet, torsos, the serpent, the stanza 4 rescue group, the stanza 5 cowherds/cattle and the image edges. Crops and enlargements were written only below `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/.review-scratch/d070-review-c/`; candidate, reference, contract, and approval files were not changed. I also reviewed numbered photos `001.jpg`–`005.jpg` under `intake/D070/` and used the plan's stanza caption anchors/reference guidance. Stanzas 1–5 each have their corresponding numbered reference; I found no disclosed mismatch or no-reference stanza among these five.

Integrity checks run:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d070-review-c/expected.sha256'` — all five candidate entries returned `OK`.
- `sha256sum` on every frozen plan/contract listed below — every actual value matched its expected value.
- `sha256sum` on `content/sources/d070/reference-map.json` and `photo-captions.txt` — hashes recorded below.
- `identify -format '%f %wx%h\\n'` on each selected candidate — dimensions recorded above.
- Focused crops were made with ImageMagick `convert INPUT -crop ... +repage -resize ... ABSOLUTE_OUTPUT`; outputs are in the scratch directory above, never in `artifacts/` or `intake/`.
- Skin samples were selected manually from skin-only areas, then measured mechanically from the crop pixels as the median per-pixel channel difference. R-B is reported for human skin; B-R for Krishna's blue skin. The visible human samples read as natural warm brown, not orange/copper. Values of 141 are within the captain's stated approximate 140–145 tolerance when the sample still reads brown.

## Exact contract and source hashes

All paths below are the exact frozen or read-only inputs reviewed. The SHA-256 values are the actual values observed during this review.

| File | SHA-256 |
|---|---|
| `data/d070-production/review-contract-c/art/plans/d070.json` | `fd3d215d85f0eac1862d49a5d62ba3106baa297a4195bcd94197f0f68fb0af55` |
| `art/bible/series.json` (frozen contract copy) | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d070-arishta-vrishabha/character.json` | `8ad3ccd5c18175be5db5cb25069ef4b80c3fd2041bfaaad2febb9e168343c0ab` |
| `art/bible/characters/d070-shankhachuda/character.json` | `3f2f4fc8663a10a1fe0eb881bb2579d0697d05c3a4b09b44fab8b96b441f1eb2` |
| `art/bible/characters/d070-sudarshana-vidyadhara/character.json` | `3b8149344d78cce0a6a6317e3adf17746b3dc9ad68e14dba766932daa8f3a48e` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/nandagopan/character.json` | `56c05bed530c956487d19773766dee57e2e1365511e99f084143491cb1241c36` |
| `art/bible/characters/vraja-cattle/character.json` | `38422f6861aaca040d43d24a0c89b8413893b80bf4a077c2906c89012f291361` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `content/sources/d070/reference-map.json` (read-only source) | `b82dd725dafb795b73709b7fed262c71c98dd6f4cb0d7ac0c9ab64b12fc6271b` |
| `content/sources/d070/photo-captions.txt` (read-only source) | `bf72702ef99a4328901df7fc24a590734f810927018aa3a527cd27a3d81b7df2` |

Contract references used for checks include plan stanza entries at `d070.json:48–94`, `97–143`, `146–190`, `194–239`, and `243–287`; Krishna skin/forehead/crown/anatomy at `character-v002.json:8–13`; human-skin tolerance at `series-amendment-v001.json:8–13`; and Sudarshana's one-serpent/one-man quiet-transition contract at `d070-sudarshana-vidyadhara/character.json:7–10`. In particular, the plan forbids undisclosed Krishna marks in stanza avoid clauses (`d070.json:74`, `123`, `172`, `223`, `272`), and the general captain rule in the task brief also treats undisclosed forehead strokes/flecks on other human or deity faces as defects. The Gopika contract describes distinct ordinary women but does not disclose forehead marks (`gopikas/character.json:14–28`).

## Candidate reviews

### Stanza 1 — `candidate-v002.png`

- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/artifacts/d070/s001/landscape/candidate-v002.png`
- **Version / dimensions:** v002; 1672 × 941.
- **Verified SHA-256:** `dd009b59ad250810fd13f6604f1f2474c2f4aab1713ed9d1648d321ca0bd9fe9`.
- **Reference:** `intake/D070/001.jpg`, mapped by `d070.json:56,64`; plan scene at `d070.json:68,72`.
- **Inspection finished:** `2026-12-03T13:31:03Z` (`date -u`).
- **Anatomy:** Krishna has one face, two connected arms and two legs. Sudarshana is one coherent single-headed serpent with natural coils; Nanda is visibly enclosed by its mouth/coil without gore. No fused or duplicated person is visible.
- **Faces:** Krishna, Nanda, and the larger cowherd faces resolve as distinct and proportionate. The three Gopikas at the right are individually distinguishable. Three small dark forehead flecks are visible on those Gopikas (approximately image regions x=1260–1272,y=220–233; x=1386–1398,y=183–196; x=1572–1585,y=190–204). The Gopika contract and stanza plan do not disclose these marks; they are visible in the enlarged face crop.
- **Hands/feet:** Krishna's extended open hand shows five digits; both visible feet show five toes each. Nanda's two raised hands show five digits each in the enlargement. His feet are concealed by the serpent coil, not cut off by the frame. No visible digit defect.
- **Clothing and cast:** Cowherds and women wear modest traditional clothing; bare male upper torsos are ordinary dress. The three Gopikas are additional to the stanza's listed cast, but are distinct and clothed; this is a scene-fidelity observation, not an anatomy/clothing defect.
- **Text/signature artifacts:** None seen on foliage, ground, serpent, water, or corners.
- **Scene/reference fidelity:** Night forest, distant temple, Krishna approaching, and Nanda in the great serpent match the required story. The image omits the ritual fire and portrait framing in photo 001 as directed by plan stanza 1.
- **Character/deity contract:** Krishna wears the yellow dhoti, red-orange shawl, simple low band and one peacock feather; forehead is bare. Krishna blue-skin sample `30x30+390+390` has median B-R **102**. Cowherd skin-only sample `70x55+260+275` has median R-B **134** and reads warm brown. No tall crown, elaborate regalia, or glossy/metallic finish.
- **Verdict: needs-fix.** The undisclosed forehead flecks on the three Gopikas are the specific defect; each is visible at native image size and enlarged crop.

### Stanza 2 — `candidate-v005.png`

- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/artifacts/d070/s002/landscape/candidate-v005.png`
- **Version / dimensions:** v005; 1671 × 941.
- **Verified SHA-256:** `298b328720db9be5bdea8235b3cf5d5ebb2aa9a966ed0ca7ce4cd16f093c115a`.
- **Reference:** `intake/D070/002.jpg`, mapped by `d070.json:105,113`; plan scene at `d070.json:117,121`.
- **Inspection finished:** `2026-12-03T13:31:06Z` (`date -u`).
- **Anatomy:** Krishna's two arms and two legs are attached and proportionate. The serpent has one head and a coherent body. Nanda is released and safe. One mature celestial man rises from the pale transition curling off the serpent; no duplicate Sudarshana is visible.
- **Faces:** Krishna and the emerging man have distinct, well-formed faces. Krishna's forehead carries a small white U-shaped namam, which is permitted. On the emerging Sudarshana, a separate white curved forehead stroke is visible (approximately x=766–791,y=216–232); the plan and Sudarshana contract do not disclose a mark for him.
- **Hands/feet:** Krishna's open hand shows five digits; his two feet show five toes each. The emergent man's joined hands are anatomically plausible, and his two feet show five toes each. Small background cowherd digits are too small to resolve and show no visible fault.
- **Clothing and cast:** Krishna wears the contracted yellow dhoti and muted red-orange shawl with the low band and feather. Nanda, cowherds, and the single celestial man wear modest traditional clothing. No excessive ornament or exposed skin beyond ordinary dress.
- **Text/signature artifacts:** None seen on plants, water, ground, or corners.
- **Scene/reference fidelity:** Krishna's foot contacts the serpent; Nanda is free; a quiet pale transition visually connects the serpent to one emerging man, with praying cowherds nearby. Photo 002's crowned courtly figure is not copied, as directed by plan stanza 2.
- **Character/deity contract:** Krishna blue-skin sample `55x45+1260+295` has median B-R **117**. Human skin-only sample `65x55+720+410` has median R-B **136** and reads warm brown. The white forehead U on Krishna is allowed; the separate mark on Sudarshana is not.
- **Verdict: needs-fix.** The visible undisclosed forehead stroke on the emerging Sudarshana at the stated pixel region is the defect.

### Stanza 3 — `candidate-v003.png`

- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/artifacts/d070/s003/landscape/candidate-v003.png`
- **Version / dimensions:** v003; 1670 × 941.
- **Verified SHA-256:** `d0a63495e20ac21c63069128891a59b55a08741487625a09e25947ef4955c2f3`.
- **Reference:** `intake/D070/003.jpg`, mapped by `d070.json:153,161`; plan scene at `d070.json:165`.
- **Inspection finished:** `2026-12-03T13:31:09Z` (`date -u`).
- **Anatomy:** Krishna and Sudarshana each have one face, two attached arms, and two legs with ordinary proportions. The cowherd witnesses remain distinct. No malformed, fused, or duplicate bodies.
- **Faces:** Krishna's forehead is bare. Sudarshana's face is distinct and well formed, but a small orange forehead stroke appears at approximately x=1048–1067,y=147–165. No Sudarshana contract or plan element discloses this mark.
- **Hands/feet:** Krishna's relaxed hands show no visible malformed digits; both feet show five toes each. Sudarshana's joined hands are plausible; both feet show five toes each. The small cowherd group's digits are too small to resolve and no visible fault appears.
- **Clothing and cast:** Krishna's yellow dhoti and red-orange shawl, simple low headband and feather follow the contract. Sudarshana wears simple cream/ochre clothing. All clothing is modest and ornament restrained.
- **Text/signature artifacts:** None seen in canopy, ground, foliage, cloud motifs, or corners.
- **Scene/reference fidelity:** One Krishna faces the freed Vidyadhara in a forest clearing; cowherds witness the praise. Lotus motifs lead toward the distant abode without beams. The unrelated Kaliya half of photo 003 is absent, as plan stanza 3 directs.
- **Character/deity contract:** Krishna blue-skin sample `65x55+560+360` has median B-R **96**. Sudarshana skin-only sample `70x55+1110+350` has median R-B **141** and visibly reads warm brown, within the captain's approximate tolerance. Krishna's forehead is bare.
- **Verdict: needs-fix.** The orange forehead stroke on Sudarshana at the stated pixel region is undisclosed and visible in the enlarged crop.

### Stanza 4 — `candidate-v003.png`

- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/artifacts/d070/s004/landscape/candidate-v003.png`
- **Version / dimensions:** v003; 1670 × 941.
- **Verified SHA-256:** `9961c7b6c6160bd8d6f95aa4bf8e1ea4339dd5716e640c07866752261779a2f1`.
- **Reference:** `intake/D070/004.jpg`, mapped by `d070.json:202,210`; plan scene at `d070.json:214,218`.
- **Inspection finished:** `2026-12-03T13:31:14Z` (`date -u`).
- **Anatomy:** Krishna has one face, two attached arms, and two legs. Balarama is a distinct two-armed youth. Shankhachuda is one adult man, shown subdued at the right; his lower body continues naturally off the mural edge and is not a key extremity cut by framing. Gopikas are distinct, without fused bodies.
- **Faces:** Krishna's face is well formed, but an orange single-stroke forehead mark is visible at approximately x=727–742,y=157–174. It is not a U-shaped namam and is not disclosed by plan stanza 4. Balarama, Gopikas, and Shankhachuda show no other visible forehead stroke/fleck.
- **Hands/feet:** Krishna's open palm under the jewel shows five digits; his relaxed hand and both feet show no malformed digits, and each foot shows five toes. Balarama's reaching open hand shows five digits; both visible feet show five toes each. Shankhachuda's visible hand is plausible; his feet are peripheral at the frame edge.
- **Clothing and cast:** Krishna has the contracted yellow dhoti, red-orange shawl, low band and single feather; no elaborate ornament. Balarama has warm light-brown skin and a simple cool-blue dhoti. Gopikas are modestly dressed. The pale crest jewel is small and clearly handed to Balarama.
- **Text/signature artifacts:** None seen in ground, water, foliage, clothing, or corners.
- **Scene/reference fidelity:** The freed Gopikas are grouped safely at left; Krishna presents the jewel; Balarama receives it; the subdued Shankhachuda lies at right. This completes the jewel handoff required by the plan beyond photo 004's close pursuit crop.
- **Character/deity contract:** Krishna blue-skin sample `55x45+640+350` has median B-R **122**. Balarama skin-only sample `65x55+1150+300` has median R-B **113** and reads warm light-brown. Krishna's simple headband and one feather are allowed; the forehead stroke is not.
- **Verdict: needs-fix.** The orange non-U mark on Krishna's forehead at the stated pixel region is visible in both full image and crop.

### Stanza 5 — `candidate-v002.png`

- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/artifacts/d070/s005/landscape/candidate-v002.png`
- **Version / dimensions:** v002; 1672 × 941.
- **Verified SHA-256:** `19464d03f0a53755cd8a68674bde886d1f2b2b357ca523f3605bbf0e7889f77c`.
- **Reference:** `intake/D070/005.jpg`, mapped by `d070.json:251,259`; plan scene at `d070.json:263,267`.
- **Inspection finished:** `2026-12-03T13:31:20Z` (`date -u`).
- **Anatomy:** One Krishna sits playing flute with two attached arms and two legs. The two cowherds are distinct; the visible cattle have coherent heads and bodies. The three distant Gopikas are distinct. No extra Krishna or malformed anatomy is visible.
- **Faces:** Krishna's forehead is bare. The distant Gopikas each show a small dark forehead fleck (approximate image regions x=1210–1222,y=137–150; x=1333–1345,y=110–123; x=1485–1497,y=75–88). These marks are visible in the enlarged face crop but are not disclosed in plan stanza 5 or the Gopika contract.
- **Hands/feet:** Krishna's two flute hands have plausible visible digits around the flute; both feet show five toes each. The other figures are small; their digits are too small to resolve, with no visible fault at that scale.
- **Clothing and cast:** Krishna wears the contracted yellow dhoti and red-orange shawl with low band and one feather. Cowherds and Gopikas are modestly clothed; cattle are calm. Only one Krishna appears; there is no ritual offering.
- **Text/signature artifacts:** None seen on foliage, riverbank, water, ground, or corners.
- **Scene/reference fidelity:** Krishna plays flute among cowherds and cattle; the separated Gopikas watch from farther back. Photo 005's multiple Krishna-like figures and ceremony are omitted in accordance with plan stanza 5.
- **Character/deity contract:** Krishna blue-skin sample `55x45+520+440` has median B-R **94**. Cowherd skin-only sample `55x45+1050+410` has median R-B **122** and reads warm brown. Krishna's forehead is bare; no excessive regalia.
- **Verdict: needs-fix.** The three undisclosed Gopika forehead flecks at the stated pixel regions are visible at native size and in the crop.

## Recommendation and approval state

All five independent reviews are bound to the exact candidate checksums above and the exact frozen plan/contract hashes recorded here. Each selected image needs a new version that removes its image-specific forehead mark(s), followed by a fresh exact-checksum review against these same plan and contract bytes (or updated bytes if the plan/contract changes). This report is an independent review only: it does not approve any artwork. All artwork remains unapproved, and no approval manifest was read or changed. My captain-call inventory is empty; these producer-facing needs-fix findings are not a new captain decision.
