# D050 redraw follow-up record v001

This record covers the six D050 picture repairs and their retained candidate history.
It records production outcomes, the independent checker results, the coverage of recounters B and C, and the faults that are still open.
The earlier re-inspection in `d050-redraw-round-v001.md` disagreed with the checker PASS on S005 v028, S007 v022, S009 v019 and S010 v019. For those versions its `needs-fix` result in `visual-reviews.json` supersedes the checker PASS shown here.
It does not approve or select any candidate and does not authorize deployment.

The image files remain in the task output outside this repository.
The project paths below identify each candidate by its intended artifact path, and the SHA-256 values bind the record to the preserved bytes.

## Producer record

| Stanza | Version | Artifact path | SHA-256 | Producer record | Review disposition |
|---|---|---|---|---|---|
| S001 | v029 | `artifacts/d050/s001/landscape/candidate-v029.png` | `b7cf37c6a196f858843ed7aa88f3d234fd4a16a26237848bec92eafc7215b622` | Full repaint after v028. | Not individually inspected. |
| S001 | v030 | `artifacts/d050/s001/landscape/candidate-v030.png` | `c205a5682b134ed5eaca817bbe34a733fbb495e2488342abb4778b5418807f71` | Pixel skin-tone revision. | Not individually inspected. |
| S001 | v031 | `artifacts/d050/s001/landscape/candidate-v031.png` | `ab2c1c6aad61327689307581a2627da028c495f3c9c20da2f7f016c2f09c471f` | Pixel skin-tone revision. | Not individually inspected. |
| S001 | v032 | `artifacts/d050/s001/landscape/candidate-v032.png` | `257ebb01bfc44dd5bad77c45f66766baefb6a7148d7208b70617f235e0ec0d8d` | Pixel skin-tone and foot revision. | Not individually inspected. |
| S001 | v033 | `artifacts/d050/s001/landscape/candidate-v033.png` | `de3193d310cfa1fa89acd36fa82775fdd2d319cafd2e2451439428014e22ec9f` | Crop-only Balarama-foot model correction and local blend. | Not individually inspected. |
| S001 | v034 | `artifacts/d050/s001/landscape/candidate-v034.png` | `f51789ce55c3172f249182c34fc45617af015f3a1be33af0e722fb58d2d96432` | Local hand and color retouch. | Not individually inspected. |
| S001 | v035 | `artifacts/d050/s001/landscape/candidate-v035.png` | `663846e59ff1f47d1c1fab21d541b4faa4f2706625c802d8d79239912a5c2fa5` | Local hand and color retouch; submitted candidate. | FAULT: hard-edged skin and ground patches; Balarama not distinguished; recounter C FAULT: toes on the far-right boy's feet. Orange skin areas from this version are still open in v046. |
| S001 | v036 | `artifacts/d050/s001/landscape/candidate-v036.png` | `b5e0d5297c7cfdffecfe8b02d73f7156126facb386837a9656cf78036429b337` | Hand-only attempt. | Failed local attempt; no independent check. |
| S001 | v037 | `artifacts/d050/s001/landscape/candidate-v037.png` | `0dfb6086bb4311ab71e9cccb06134e9e129b45390db2be4bda73f6d283721a16` | Hand-only attempt. | Failed local attempt; no independent check. |
| S001 | v038 | `artifacts/d050/s001/landscape/candidate-v038.png` | `3df00053128f219590494538203623b5d1276783fd451016a7e43cda07373acc` | Hand-only attempt. | Failed local attempt; no independent check. |
| S001 | v039 | `artifacts/d050/s001/landscape/candidate-v039.png` | `af9926e52ec6bba9d41e0194bc3be3d8446da5ccc35b9c4047fed9fc96577f5f` | Hand-only attempt. | Failed local attempt; no independent check. |
| S001 | v040 | `artifacts/d050/s001/landscape/candidate-v040.png` | `691cdc9754174dfab4cd03414907e013a903e71c861f2edf28c936eea389b390` | Retouch-worker version. | No independent check recorded. |
| S001 | v041 | `artifacts/d050/s001/landscape/candidate-v041.png` | `b9627675acd27236b0b4c09c7d29c38cf18fdcba8e5838dbdcd63f0bd1b2a1f4` | Retouch-worker version. | No independent check recorded. |
| S001 | v042 | `artifacts/d050/s001/landscape/candidate-v042.png` | `d49b79881b1c0845284011465da35b4691fb9f4edf40074b874fc414da97889c` | Retouch-worker version. | No independent check recorded. |
| S001 | v043 | `artifacts/d050/s001/landscape/candidate-v043.png` | `901e19fd523b06f998202418bff979280ca379bb77dbc23c1aee14b7abd1d14a` | Retouch-worker version. | No independent check recorded. |
| S001 | v044 | `artifacts/d050/s001/landscape/candidate-v044.png` | `7b5cc29895c80837dbb96f2481234bc348366cfabb979ce96a30cb263aec9724` | Retouch-worker version from v035. | FAULT: orange edge remnants on Balarama, including palm-side fingertip rims. Orange skin areas also still open. |
| S001 | v045 | `artifacts/d050/s001/landscape/candidate-v045.png` | `56181ee1b048cc238d2a19d205664df216c8ddf6df9397da022609534dca8f70` | Retouch-worker cleanup from v044. | Reviewer PASS; recounter C FAULT: palm-side fingertip rims. Orange skin areas also still open. |
| S001 | v046 | `artifacts/d050/s001/landscape/candidate-v046.png` | `1c974beb648ef8b4b50569ad9d235e839a3fe5cb7290333a7736ff59d34ee025` | Retouch-worker cleanup from v045. | Checker PASS on the changed area; recounter C CLEAN. `needs-fix`: orange skin areas and stray gold marks still open. |
| S003 | v011 | `artifacts/d050/s003/landscape/candidate-v011.png` | `3f6179d5cb93d7048dddfa12e23bd7f0d12227c5de99cfd106c1577a588b7e0d` | Intermediate D050-S003 candidate. | Not independently checked; re-inspection record is `uncertain` (duplicate of v010). |
| S003 | v012 | `artifacts/d050/s003/landscape/candidate-v012.png` | `b196d44382814912b1893869e3001f1ec8ed9543e7faf1c983173e299bf55547` | Small front-foot correction from v010. | FAULT: six toes. |
| S003 | v013 | `artifacts/d050/s003/landscape/candidate-v013.png` | `6965ef2526ab48f1351d1bdb306af2ab8e5241434fa9562ebe6787c7785351d7` | Corrected front foot from v012. | PASS; recounter B CLEAN. |
| S005 | v026 | `artifacts/d050/s005/landscape/candidate-v026.png` | `2e5d855c315d69b98f1340c881d35eb4a7a4d7c07f097aee1d83a331d112e81e` | Full repaint. | FAULT: demon calf pose and scene fidelity. |
| S005 | v027 | `artifacts/d050/s005/landscape/candidate-v027.png` | `288c0af7460239d5435121fea7b58912e6838f5786a69513a7ade06902350cd5` | Localized composite attempt. | Not independently checked; `needs-fix` from producer inspection and re-inspection (`D050-S005-v027-DUPLICATE-CALF`). |
| S005 | v028 | `artifacts/d050/s005/landscape/candidate-v028.png` | `6de30c8a8820a0bf042c256a56c54ba4647c91f6288c8e4506f8dc6dc59026a8` | Reworked calf candidate. | Reviewer PASS with minor notes; recounter B found palm-side nails. Superseded by re-inspection `needs-fix`: `D050-S005-v028-OLD-CALF-REMNANT`, `D050-S005-v028-PLAN-DEVIATION`. |
| S005 | v029 | `artifacts/d050/s005/landscape/candidate-v029.png` | `13e358b468b9251362ac93c1873dc57d3b72c3dcdd51e116861bd3dec7bf8392` | Removed fingertip nail marks from v028. | Reviewer PASS; recounter C found thumb-tip nail highlight. `needs-fix`: old-calf remnant also still open. |
| S005 | v030 | `artifacts/d050/s005/landscape/candidate-v030.png` | `f6157c693ea81870bc1208088215ca434d2ad8cdd3b3f2db4838cf91ee456740` | Local thumb-tip pixel correction from v029. | Checker PASS on the thumb; recounter C CLEAN. `needs-fix`: old-calf remnant and red smudge still open. |
| S007 | v022 | `artifacts/d050/s007/landscape/candidate-v022.png` | `30aa27c8828a171bf853c49c0f88a529e9ee67aca0abb73501d48a5bba030533` | Full repaint from v021. | Reviewer PASS with minor notes; recounter B found a four-toe foot. Superseded by re-inspection `needs-fix`: `D050-S007-v022-FOUR-DIGIT-HAND`, `D050-S007-v022-MINOR-SKIN-AT-LIMIT`, `D050-S007-v022-PLAN-DEVIATION`, `D050-S007-v022-DRINKING-BOY-TOES`. |
| S007 | v023 | `artifacts/d050/s007/landscape/candidate-v023.png` | `9c5b585749b36b3f43e6f68cbb5c537f3c81da285d10c26e98d8108e775f08b3` | Toe-line correction from v022. | Reviewer PASS for the changed foot; recounter C found six toes elsewhere. `needs-fix`: boy 2's four-digit hand also still open. |
| S007 | v024 | `artifacts/d050/s007/landscape/candidate-v024.png` | `461d2124441a5e05f5212a9030e0ca63e7f386c00fba56346b1269d57bdb9681` | Removed the extra toe stroke from v023. | Checker PASS on the changed foot; recounter C CLEAN. `needs-fix`: boy 2's four-digit hand still open. |
| S009 | v019 | `artifacts/d050/s009/landscape/candidate-v019.png` | `04948d4a28912a04f117731c033c348538b6bac6deef9f17a1b4f253a2a3187f` | Full repaint from v018. | Reviewer PASS with minor notes. Superseded by re-inspection `needs-fix`: `D050-S009-v019-STRAY-LEG`, `D050-S009-v019-LETTERLIKE-HEMS`, `D050-S009-v019-FOUR-TOE-FEET`, `D050-S009-v019-HANGING-HANDS`, `D050-S009-v019-SKIN-TONE`, `D050-S009-v019-PLAN-DEVIATION`. |
| S009 | v020 | `artifacts/d050/s009/landscape/candidate-v020.png` | `469f8d91a7bdfddc6667a77fef96b9800aed8a2b8ae8c7f4665ed36cb4747145` | Skin and foot retouch from v019. | FAULT: pillar recolored and elder arm seam; recounter B count CLEAN with seam note. Stray leg, letter-like hems, leftover orange skin and recolour spill also still open. |
| S009 | v021 | `artifacts/d050/s009/landscape/candidate-v021.png` | `6c13f381511f7b5bacfbca45bd52245b047a39f5141e6422bfff28e1ed6b0b38` | Local cleanup from v020. | FAULT: blue-grey hair streak and dotted sash; recounter B count CLEAN. Stray leg, letter-like hems, leftover orange skin and recolour spill also still open. |
| S009 | v022 | `artifacts/d050/s009/landscape/candidate-v022.png` | `9e56358da3ba33ff8347223f87560d8fd2de4b46f8981d13630165fef7b5ece9` | Local hair and sash cleanup from v021. | Checker PASS on the hair and sash. `needs-fix`: stray leg with a grey patch, letter-like hems, leftover orange skin and recolour spill still open. |
| S010 | v017 | `artifacts/d050/s010/landscape/candidate-v017.png` | `77dcdc6d5dc10080b72220fcc247f62abf15e80861a89cf31177853d4a2eb60b` | Foot and anklet correction from v016. | FAULT: three visible feet still had fewer than five toes. |
| S010 | v018 | `artifacts/d050/s010/landscape/candidate-v018.png` | `98e340d87abb31a29e4cf94bf3f93ba91dff506ff5fa1452f6ede81c2dda2bfc` | Second foot correction from v017. | FAULT: two visible feet still had four toes. |
| S010 | v019 | `artifacts/d050/s010/landscape/candidate-v019.png` | `9bab4cde31fdfad59909da15f06a40c7e729bb02867453be3cd8ee67ab94ed43` | Hand-retouched feet and anklets from v018. | Reviewer PASS with minor notes. Superseded by re-inspection `needs-fix`: `D050-S010-v019-SIX-DIGIT-HAND`, `D050-S010-v019-FOOT-SKIN-TONE`. |
| S010 | v020 | `artifacts/d050/s010/landscape/candidate-v020.png` | `fedc3c8545ebdeda2448743b8f3d43fcbb4b40873c670e5bc0cccb5d0bb5c8ba` | Removed extra flute-hand finger from v019. | Checker PASS on the hand with a minor note; recounter B CLEAN. `needs-fix`: foot skin tone still open. |

S001 v029–v035 are the initial full repaint and local correction sequence from v028.
The only model outputs in that sequence were the full repaint and the crop-only Balarama-foot correction; total model output count for S001 remained three including v028.
S001 v036–v039 are failed hand-only attempts and were not independently inspected.
S001 v040–v046 are retouch-worker versions from the v035 candidate; v040–v043 have no independent review or recount result in the supplied reports.

## Independent checker record

The checker report is `/home/gehariharan/firstmate-nara/data/nara-brahma-check/report.md`.
The checker inspected native 1672 × 941 candidates and relevant close views.
Each version below was opened by the checker, except S003 v011 and S005 v027, which were not independently checked; their rows cite the producer and the re-inspection instead.
Most later steps re-checked only the changed area. A PASS on such a step does not clear faults outside that area.
The entries below preserve the checker's separate outcome, including later recounter disagreements.

| Stanza | Version | Checker result | Finding or closure |
|---|---|---|---|
| S001 | v035 | FAULT | Skin and ground patches remained, flute-hand speckles remained, and Balarama was not distinguished. |
| S001 | v044 | FAULT | The remaining issue was orange edge remnants on Balarama's fair skin, including his palm-up fingertips. Orange skin areas the check did not mention remain open; see below. |
| S001 | v045 | PASS | The orange fringe was reported removed; recounter C later found palm-side fingertip rims. Orange skin areas the check did not mention remain open; see below. |
| S001 | v046 | PASS | The fingertip rims were removed and the rest of the image was unchanged from v045. Orange skin areas the check did not mention remain open; see below. |
| S003 | v011 | Not independently checked | The re-inspection record is `uncertain`: the file is a byte-identical copy of v010. |
| S003 | v012 | FAULT | The front foot increased to six toes. |
| S003 | v013 | PASS | The extra toe was removed; both visible feet count five toes. |
| S005 | v026 | FAULT | The demon calf pose and scene did not meet the requested same-scene repair. |
| S005 | v027 | Not independently checked | The producer inspection and the re-inspection found remnants of the old calf under the new one (`D050-S005-v027-DUPLICATE-CALF`). |
| S005 | v028 | PASS, minor | The calf reads as the single four-legged Vatsasura; later recount found palm-side nails. Superseded by re-inspection `needs-fix`: `D050-S005-v028-OLD-CALF-REMNANT`, `D050-S005-v028-PLAN-DEVIATION`. |
| S005 | v029 | PASS | The fingertip marks were removed; recounter C found a remaining thumb-tip nail highlight. Faults outside the changed area remain open; see below. |
| S005 | v030 | PASS | The thumb-tip nail highlight was removed without other meaningful changes. Faults outside the changed area remain open; see below. |
| S007 | v022 | PASS, minor | The full repaint passed the visual review; recounter B found a four-toe Krishna foot. Superseded by re-inspection `needs-fix`: `D050-S007-v022-FOUR-DIGIT-HAND`, `D050-S007-v022-MINOR-SKIN-AT-LIMIT`, `D050-S007-v022-PLAN-DEVIATION`, `D050-S007-v022-DRINKING-BOY-TOES`. |
| S007 | v023 | PASS for the changed foot | The repaired Krishna foot was clean; recounter C found six toes on the drinking boy's tucked foot. Faults outside the changed area remain open; see below. |
| S007 | v024 | PASS | The extra stroke was removed and recounter C counted five toes. Faults outside the changed area remain open; see below. |
| S009 | v019 | PASS, minor | The repaint passed the visual review. Superseded by re-inspection `needs-fix`: `D050-S009-v019-STRAY-LEG`, `D050-S009-v019-LETTERLIKE-HEMS`, `D050-S009-v019-FOUR-TOE-FEET`, `D050-S009-v019-HANGING-HANDS`, `D050-S009-v019-SKIN-TONE`, `D050-S009-v019-PLAN-DEVIATION`. |
| S009 | v020 | FAULT | The retouch recolored part of the pillar and left a seam across the elder's forearm. Faults outside the changed area remain open; see below. |
| S009 | v021 | FAULT, minor | The arm and pillar were corrected, but a hair streak and sash marks remained. Faults outside the changed area remain open; see below. |
| S009 | v022 | PASS | The hair streak and sash marks were removed in localized edits. Faults outside the changed area remain open; see below. |
| S010 | v017 | FAULT | Three visible feet still did not show five toes. |
| S010 | v018 | FAULT | Two visible feet still showed four toes. |
| S010 | v019 | PASS, minor | The corrected visible feet and matching anklets passed the visual review. Superseded by re-inspection `needs-fix`: `D050-S010-v019-SIX-DIGIT-HAND`, `D050-S010-v019-FOOT-SKIN-TONE`. |
| S010 | v020 | PASS, minor | The extra raised flute-hand finger was removed in a localized edit. Faults outside the changed area remain open; see below. |

## Independent recounters

Recounter B's report is `/home/gehariharan/firstmate-nara/data/nara-vol4-recount-b/report.md`.
Recounter C's report is `/home/gehariharan/firstmate-nara/data/nara-vol4-recount-c/report.md`.
“Not listed” means that report did not independently recount that exact version; no result is inferred from a different version.

| Stanza/version | Recounter B | Recounter C |
|---|---|---|
| S001 v028 | FAULT: four toes on the green-sash boy's and tall blue-dhoti boy's back feet. | Not listed. |
| S001 v035 | Not listed. | FAULT: far-right boy's two feet did not clearly show five toes; pale ground patches and two-tone hand lines. |
| S001 v044 | Not listed. | Not counted; it was replaced before the recount. |
| S001 v045 | Not listed. | FAULT: four toes repaired, but orange fingertip rims on Balarama read as palm-side nails. |
| S001 v046 | Not listed. | CLEAN: palm-up hand is thumb plus four fingers with no palm-side nails. |
| S003 v013 | CLEAN. | Not listed. |
| S005 v028 | FAULT: nails on Krishna's upturned palm fingertips. | Not listed. |
| S005 v029 | Not listed. | FAULT: thumb-tip nail highlight remained. |
| S005 v030 | Not listed. | CLEAN: the palm-side hand has no nails. |
| S007 v022 | FAULT: Krishna's far foot had four toes. | Not listed. |
| S007 v023 | Not listed. | FAULT: the drinking boy's tucked foot had six toes. |
| S007 v024 | Not listed. | CLEAN: the tucked foot has five toes. |
| S009 v020 | CLEAN for counts; forearm seam noted. | Not listed. |
| S009 v021 | CLEAN for counts; later local color marks were outside the count report. | Not listed. |
| S009 v022 | Not listed. | Not listed. |
| S010 v020 | CLEAN. | Not listed. |

## Faults still open in the later versions

Re-check on 27 December 2026 by the Claude Opus 5.6 review-phase agent, which did not paint the pictures.
The preserved candidate PNGs were compared pixel by pixel with the version named in each earlier finding, and the affected areas were viewed in enlarged crops.
This was not a full six-check inspection.

| Stanza/versions | Open fault | Evidence |
|---|---|---|
| S001 v035, v044, v045, v046 | Orange skin next to corrected brown skin: the left boy's far upper arm (about x219-229, y415-440) and far leg (about x105-150, y745-825), the green-sash boy's arm between armlet and bracelet (about x1228-1288, y458-562), and the yellow-shawl boy's side above the waist (about x1562-1590, y475-525). | R-B about 159-173 against a limit of about 140, with the same medians in all four versions. Corrected skin measures about 122. Checker step 56 did not mention these areas. |
| S001 v035, v044, v045, v046 | Small marks: stray gold dots below Krishna's necklace (about x792-812, y328-342), a gold smear on the left boy's maroon cloth (about x140-155, y402-425), and a pale ground patch between his front leg and the calf (about x55-75, y771-811). | Visible in enlarged crops of v035 and v046. |
| S005 v029, v030 | Leftover old-calf muzzle outline (about x712-742, y828-850) and red smudge near (1305,745), from `D050-S005-v028-OLD-CALF-REMNANT`. | 0 changed pixels from v028 in both areas. |
| S007 v023, v024 | Boy 2's open hand behind Krishna has four digits, from `D050-S007-v022-FOUR-DIGIT-HAND`. | 0 changed pixels from v022. Recounter B read four fingers with the thumb hidden and recounter C read a thumb and four fingers; four digits are visible, so the finding stays open. |
| S007 v023, v024 | Boys' skin is at the limit (R-B about 137-141), from `D050-S007-v022-MINOR-SKIN-AT-LIMIT`. | Only small foot areas changed from v022. |
| S009 v020, v021, v022 | Stray cream animal leg behind boy 5's shawl (about x695-745, y635-740), from `D050-S009-v019-STRAY-LEG`. | Still drawn. Since v020 it also carries a hard-edged grey patch. |
| S009 v020, v021, v022 | Letter-like marks on the hems, from `D050-S009-v019-LETTERLIKE-HEMS`. | 0 changed pixels from v019 on Krishna's shawl hem, boy 1's shawl hem and boy 3's shawl hem; the marks on boy 5's dhoti hem are still visible. |
| S009 v020, v021, v022 | The hanging hands of boys 1 and 3 show a thumb and three fingers, from `D050-S009-v019-HANGING-HANDS` (uncertain). | Recoloured only. Recounter B reads the fourth finger as hidden by the side view. |
| S009 v020, v021, v022 | Leftover orange skin: boy 1's rear heel (about x92-107, y762-795), boy 3's index finger (about x654-662, y578-604), boy 4's flank under the arm (about x625-633, y385-420), the thighs of boy 2 (about x350-420, y625-653) and boy 4 (about x620-680, y630-655) below the dhoti hems, and the woman's hand under the plate (about x1554-1565, y345-355) and foot (about x1562-1580, y520-528). | R-B up to about 197 against a limit of about 140. Edges against the recoloured skin are hard. |
| S009 v020, v021, v022 | Recolour spill onto things that are not boys' skin or no longer match it: a grey band along the white cow's jaw (about x106-163, y390-420), boy 4's side behind the staff (about x672-698, y405-455), a grey patch on boy 2's dhoti (about x364-384, y665-692), the tree trunk between boys 3 and 4 (about x575-587, y262-300), a grey patch on the right-hand pillar (about x1655-1672, y315-333), a falling petal (about x474-497, y194-215) and a ground petal (about x677-695, y848-858). | Clean in v019; changed in v020 and still changed in v022. |
| S010 v020 | Redrawn Gopika feet are over the skin limit, from `D050-S010-v019-FOOT-SKIN-TONE`. | 0 changed pixels from v019; R-B about 150-161 in new spot samples. |

These disclosed plan deviations still wait for the owner to judge before and after:

- S001 v035, v044, v045 and v046: Krishna carries a horn at his waist. Sloka 50-1 names the horn and the sloka wins; `art/plans/d050.json` excludes it.
- S005 v029 and v030: the calf is airborne, not fallen on the grove floor.
- S007 v023 and v024: the crane's beak is open, not closed.
- S009 v020, v021 and v022: companions, cattle and other people were added, and the defeated crane is not shown.

The four-toe feet of S009 v019 were corrected in v020, and the six-digit hand of S010 v019 was corrected in v020; recounter B counted both clean.

## Final recorded versions

| Stanza | Version | Recorded outcome |
|---|---|---|
| S001 | v046 | `needs-fix` |
| S003 | v013 | `pass`, in the existing record. |
| S005 | v030 | `needs-fix` |
| S007 | v024 | `needs-fix` |
| S009 | v022 | `needs-fix` |
| S010 | v020 | `needs-fix` |

Each final version has a checker PASS in the supplied check report, but for S001, S005, S007, S009 and S010 that PASS covers only the last localized edit.
The recounter results above are preserved by exact version and are not generalized across later bytes unless the reports explicitly did so.
No candidate was selected, no approval manifest was changed, and nothing was deployed.
