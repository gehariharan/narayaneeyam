# D020 independent landscape review

## Scope and method

This is an independent visual review of the ten selected landscape candidates, each judged separately against the byte-exact frozen final plan and the listed character/series contracts. Evidence is bound to the exact candidate SHA-256 and to final plan SHA-256 `52744e444ae4cf1debd0e8f10e85cc0751b12996e382d1445c208b13988bbc41`. The candidate and reference files were only read. I did not update project files, approval manifests, candidates, masters, or references. All crops and enlargements were written under this worktree at `.review-scratch/d020-review-a/` using `magick ... -crop ... +repage <absolute-output>`; no in-place image operation was used.

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d020-review-a/expected.sha256'` twice. Every candidate, frozen contract, reference-map, and caption line returned `OK` both times. I inspected every selected image at its full native pixel dimensions, then inspected focused native crops enlarged 2x–4x for faces, hands, feet, group anatomy, relevant marks, corners, ground, vegetation, and water. Candidate dimensions are 1672×941, except S008 at 1671×941. For warm-brown skin, I sampled 9×9 pixel patches from visually selected skin-only cheek areas and calculated channel medians. The stated pixel locations and values are in each stanza section.

The reference mapping follows `content/sources/d020/reference-map.json` (SHA below) and the plan's per-stanza `caption_anchor` and `reference_guidance` (`art/plans/d020.json:61`, `:79`, `:97`, `:115`, `:133`, `:151`, `:169`, `:187`, `:205`, `:223`). I inspected the mapped numbered JPG references in local `intake/D020/`. `sha256sum` over the numbered JPGs in both the local and OneDrive intake directories confirmed byte-identical copies for the entire set, including mapped extra photos. Disclosed mismatches are noted stanza by stanza. A search under the selected `artifacts/d020/` tree found no file named `candidate_status` or `candidate-status`; therefore no producer note was available there to read. I did not inspect any existing review record/report or the producing task's status/evidence.

This review does not approve artwork. All candidates remain unapproved. The five needs-fix findings below are recommendations for new versions; they do not raise a captain decision. The captain-call inventory for this review is empty; the standing pending art approval remains unchanged.

## Hash evidence

### Frozen plan and contracts actually read

| File | Actual SHA-256 |
|---|---|
| `art/plans/d020.json` (frozen final plan) | `52744e444ae4cf1debd0e8f10e85cc0751b12996e382d1445c208b13988bbc41` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d020-bharata/character.json` | `3fed617b1316ab10cb0d527f7b9ad2ea55e7b4a17aa53ac4e970d4abdd786b89` |
| `art/bible/characters/d020-jayanti/character.json` | `b74589a0aa79ffcb2c94e856064bfc5d19cb5e2e2033a8d3d2836d3d984a5267` |
| `art/bible/characters/d020-merudevi/character.json` | `da3e8efeb0c9108b52a567197035a6d9d22306f9b27542b5b7d3d0e5a77359ab` |
| `art/bible/characters/d020-nabhi/character.json` | `69ef7df0974cb9f103271a7600d82c3d34046c0131e8347983e4f67493f09f5e` |
| `art/bible/characters/d020-rishabha/character.json` | `aaba5abd885044afa45f517802f93b25100f95e07b1a7483fe057dfb51489e4f` |
| `art/bible/characters/d020-rishabha-sons/character.json` | `770ed4f28ff0d5142d27d9d584a2d18dbc67c50a04d92b24b1f4807abce576be` |
| `art/bible/characters/d020-villagers/character.json` | `29c4b100d237617006802b7bed6ceac82d74cf0eb9fcc0d7b2fa2ce7e960a774` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/indra/character.json` | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |

The controlling plan entries are anchored at `art/plans/d020.json:61` (S001), `:79` (S002), `:97` (S003), `:115` (S004), `:133` (S005), `:151` (S006), `:169` (S007), `:187` (S008), `:205` (S009), and `:223` (S010). Series style/palette and global avoid rules are in `series.json:4`, `:34`, and `:51`. Relevant character rules include Rishabha's bare forehead, two-arm anatomy, indigo skin, and restrained dress at `d020-rishabha/character.json:8`, `:12`, and `:16`; warm-brown skin limits and anatomy are in the Nabhi, Merudevi, Jayanti, Bharata, sons, and villagers sheets; Vishnu's indigo skin and four-arm contract are at `d027-vishnu/character.json:15` and `:18`; Brahmin and sage group contracts are in their respective `character.json` files.

### Reference-source files

| File | Actual SHA-256 |
|---|---|
| `content/sources/d020/reference-map.json` | `ff091edf2621057d0d7b810622de6522b2b064a35f5de487ba6a49a83f989e21` |
| `intake/D020/photo-captions.txt` | `b3d9349d52101be9b6a8a2d269aad85aeb959499fa9f7ac3aa48950a18db8603` |

### Selected candidate identity and independent review time

Paths below are relative to `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/6/narayaneeyam/`. Each SHA matched the expected checksum before and after visual inspection.

| Stanza | Candidate | SHA-256 | Native size | Full-image review (UTC) | Verdict |
|---:|---|---|---:|---|---|
| 1 | `artifacts/d020/s001/landscape/candidate-v004.png` | `4932d6be81036d86b36d3e89b4c504f1b1b7f0792bfcc604d33573ecaa0cc6c7` | 1672×941 | 2026-11-29T15:09:16Z | needs-fix |
| 2 | `artifacts/d020/s002/landscape/candidate-v004.png` | `3a8fac8da243cce5ea9127217cb908127c65ef5a0d1e891f6db71b689e265325` | 1672×941 | 2026-11-29T15:09:21Z | needs-fix |
| 3 | `artifacts/d020/s003/landscape/candidate-v004.png` | `114deb361791783b68e1bd0a1ff36c6548c456c8f34b42a29754632b06d1bc0b` | 1672×941 | 2026-11-29T15:09:28Z | pass |
| 4 | `artifacts/d020/s004/landscape/candidate-v004.png` | `646764bb7ef2b2722dc1cbe1a41f24954fe02ed0f4c623d5a4f4b30d17befd86` | 1672×941 | 2026-11-29T15:09:33Z | needs-fix |
| 5 | `artifacts/d020/s005/landscape/candidate-v004.png` | `892588d06a149e5a59dcedb37df51349dbfbc89c6de0cc1d74eb60a3622f44a1` | 1672×941 | 2026-11-29T15:09:39Z | needs-fix |
| 6 | `artifacts/d020/s006/landscape/candidate-v004.png` | `a5256ba9640ba45f99fbb27b0747240d6fae56bbaf40ae9f6613ba42255c5633` | 1672×941 | 2026-11-29T15:09:45Z | pass |
| 7 | `artifacts/d020/s007/landscape/candidate-v004.png` | `f051f4a76f43248a3862a4e969e8a834c50e3dafd47858ee89ef50eab0516e30` | 1672×941 | 2026-11-29T15:09:53Z | needs-fix |
| 8 | `artifacts/d020/s008/landscape/candidate-v003.png` | `1276be3aeb15fd2b6fa82381ff51cd3ce2013cfd3cbae317f611bb856e41f0aa` | 1671×941 | 2026-11-29T15:10:07Z | pass |
| 9 | `artifacts/d020/s009/landscape/candidate-v004.png` | `0707648b89cf0494f4e70466bf5948ae8d66fa4e6466b2207c865edc2aad2d20` | 1672×941 | 2026-11-29T15:10:13Z | pass |
| 10 | `artifacts/d020/s010/landscape/candidate-v001.png` | `f6998162f79c0c8262652035f0219e8ebc908c611f6afab6496d652b64491a2c` | 1672×941 | 2026-11-29T15:10:19Z | pass |

## Image-specific findings

### Stanza 1 — S001 v004 — needs-fix

- **Anatomy:** Nabhi, the sages, and the four-armed Vishnu have connected forms. Vishnu has four attached arms, not an accidental extra limb. No duplicated or fused people are visible. Main human feet are seated/covered; no foot defect is visible at the available size.
- **Faces:** Faces are legible and proportionate. Vishnu has a visible white U-shaped forehead mark at approximately x=1100–1145, y=100–140. The plan/character contract does not disclose a Vishnu forehead mark; under the review's forehead-mark rule this is a defect.
- **Hands/feet:** The open and ritual hands show no obvious extra or fused digits; the small seated sages' digits are too small to resolve and are an observation only. Vishnu's four icon-bearing hands are attached.
- **Clothing and cast:** Nabhi and the sages wear modest traditional clothing. Vishnu's deep-indigo skin is distinct. A peacock feather is plainly visible at approximately x=1000–1085, y=35–145, a Krishna marker expressly excluded by the S001 plan entry (`d020.json:70`).
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found in the corners, ground, or water.
- **Scene/reference fidelity:** The altar, Nabhi's offering, attending sages, and quiet divine presence fit stanza 1 and mapped `001.jpg`; the reference's crowded framing was not copied.
- **Character/deity contract and skin:** One 9×9 skin-only patch on Nabhi's cheek at (400,350) has median RGB (186,108,60), R−B 126. It reads warm-brown. Vishnu's indigo and four-arm form are appropriate. The feather and undisclosed U-mark are genuine visible defects. **Needs-fix regions:** x=1000–1085,y=35–145 (feather); x=1100–1145,y=100–140 (forehead mark).

### Stanza 2 — S002 v004 — needs-fix

- **Anatomy:** Nabhi, Merudevi, and the sages appear as separate two-armed figures. Vishnu has the expected four attached arms. The blessing palm visibly has five digits; no malformed face or fused limb is apparent.
- **Faces:** Faces are clear. Vishnu has an uncontracted U-shaped forehead stroke around x=920–955,y=75–120. It is visible at full-image scale and is not disclosed by the stanza plan or Vishnu contract.
- **Hands/feet:** The main blessing hand has five visible digits. Vishnu's one exposed foot has five visible toes; the couple's and sages' feet are covered or occluded. The couple's joined hands are ordinary, with no extra or fused digits.
- **Clothing and cast:** Traditional, modest clothing and a distinct couple/sage group. No sexualized framing.
- **Text/signature artifacts:** No text, signature, logo, or watermark found, including the lower ground and corners.
- **Scene/reference fidelity:** The calm altar scene with the couple and two sages follows the plan's canonical promise and mapped `002.jpg` fire-apparition context. The plan's disclosed omission of Garuda, rays, and crowding is present; the image has no Garuda or rays. The deity is a single presence at the altar.
- **Character/deity contract and skin:** Merudevi's skin-only 9×9 cheek patch at (260,390) has median RGB (198,110,51), R−B 147. The patch and full figure read orange/copper, and the value exceeds the captain limit of about 145. This is a visible contract defect. Vishnu's blue and four-arm depiction are otherwise consistent. **Needs-fix regions:** Merudevi cheek x=256–264,y=386–394 (skin); Vishnu forehead x=920–955,y=75–120 (mark).

### Stanza 3 — S003 v004 — pass

- **Anatomy:** Nabhi, Merudevi, and the single swaddled infant are distinct, connected figures. The parents' visible hands have five digits each where exposed; the infant's hands and feet are wrapped and cannot be counted, which is an observation, not a defect. No duplicate infant or hidden parent attachment is visible.
- **Faces:** The parents' faces are clear and infant Rishabha's face is visible. No forehead stroke or malformed face is visible.
- **Hands/feet:** Nabhi's hand rests on the wrap; Merudevi's hands support the infant. No extra, fused, or missing visible digits. Infant digits are not exposed.
- **Clothing and cast:** Both adults are modestly dressed; the newborn is fully wrapped. The cast matches the birth scene.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found.
- **Scene/reference fidelity:** The royal birth chamber and one indigo newborn match the canonical stanza. The mapped `003.jpg` is broad royal-family context; mapped `003-2.jpg` is the Jain Rishabhanatha statue from a later stage, disclosed by the plan as intentionally excluded. The candidate contains no statue or Jain iconography.
- **Character/deity contract and skin:** Merudevi's cheek patch at (870,245), 9×9, has median RGB (182,109,65), R−B 117; it reads warm-brown. Baby Rishabha is deep indigo with no jewelry or forehead mark. No visible contract defect.

### Stanza 4 — S004 v004 — needs-fix

- **Anatomy:** The king/queen and two-armed Rishabha are separate, connected figures. The staff handover is legible; no extra arms or fused hands are visible.
- **Faces:** Faces are distinct and well formed. Rishabha's forehead is bare; no uncontracted streak is visible.
- **Hands/feet:** In the enlarged native crop `.review-scratch/d020-review-a/s004_feet_4x.png`, Rishabha's left/in-frame foot at about x=640–675,y=835–870 shows only **three** separated toe ends; the other foot at about x=735–840,y=845–885 shows five. The three-toe foot is a visible main-figure anatomy defect at full-image size. Outside Rishabha's feet, all four exposed parent feet beneath their hems each show five toes in the focused crop. Handover hands are connected and not malformed.
- **Clothing and cast:** Nabhi and Merudevi are modestly dressed; Rishabha's simple royal cloth and restrained ornaments fit the contract.
- **Text/signature artifacts:** No text, signature, logo, or watermark found.
- **Scene/reference fidelity:** The continuous court-to-hermitage composition shows Rishabha receiving the kingdom and the parents at the court with the forest path and hermitage beyond. The mapped `004.jpg` stone/Jain statue mismatch is disclosed in the plan; the candidate does not copy statue treatment.
- **Character/deity contract and skin:** Merudevi cheek patch at (180,220), 9×9, has median RGB (197,111,61), R−B 136; it reads warm-brown. Rishabha is two-armed, deep indigo, and mark-free. **Needs-fix region:** x=640–675,y=835–870, the three-toe foot.

### Stanza 5 — S005 v004 — needs-fix

- **Anatomy:** Rishabha is a connected two-armed figure. Indra and the elephant are distinct; the elephant's trunk and legs are connected. The gathered villagers are separate. No duplicated person or fused body is visible.
- **Faces:** Rishabha and Indra's faces are legible; Rishabha has no forehead stroke. No malformed face is apparent.
- **Hands/feet:** Rishabha's open hand has five visible digits. In `.review-scratch/d020-review-a/s005_feet_4x.png`, his left/in-frame foot at about x=1240–1325,y=850–885 shows **three** separated toe ends; the right foot has five. The three-toe main foot is visible at full scale and is a defect. The gathered figures' smaller digits are observations only.
- **Clothing and cast:** Rishabha's clothing is modest, and Indra is shown as a distinct crowned deva. No exposed skin beyond traditional dress.
- **Text/signature artifacts:** No text, signature, logo, or watermark found in the ground or corners.
- **Scene/reference fidelity:** Drought transitions to renewed rain over crops; Rishabha restores rain and Indra watches from the storm edge. Mapped `005.jpg` supplies storm context; the disclosed canonical correction is present: no lightning or rays, and the storm is deep blue rather than purple.
- **Character/deity contract and skin:** Indra cheek patch at (320,65), 9×9, has median RGB (181,113,63), R−B 118; it reads warm-brown. Rishabha is deep indigo. **Needs-fix region:** x=1240–1325,y=850–885, the three-toe foot.

### Stanza 6 — S006 v004 — pass

- **Anatomy:** The adult couple, Indra, newborn Bharata, and small group of sons are distinct. Rishabha's exposed blue foot has five visible toes in `.review-scratch/d020-review-a/s006_rishabha_foot_4x.png`; the baby remains partly wrapped and its smallest digits are too small to resolve, an observation only. No duplicate Jayanti or fused bodies are visible.
- **Faces:** Adult faces are proportionate and distinct; no uncontracted forehead stroke is visible.
- **Hands/feet:** The visible open palms of Nabhi each show five digits; other couple/Indra hands are connected, with no extra or fused digits visible. The infant's wrapped extremities and the seated sons' smallest digits are not resolvable at this scale and show no visible error.
- **Clothing and cast:** The wedding/family cast is present; clothing is modest. The crown, flower garlands, and painted-ochre jewelry read as traditional wedding adornment, not clear palace-like regalia.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found.
- **Scene/reference fidelity:** The calm pavilion, marriage, infant, and sons follow the S006 plan. The disclosed reference mismatch is present: mapped `006.jpg` shows Indra on Airavata and `006-2.jpg` temple images, neither depicting the wedding/family. The candidate does not copy the procession or Airavata portrait.
- **Character/deity contract and skin:** Jayanti's cheek patch at (950,250), 9×9, has median RGB (210,125,68), R−B 142. Although above the target 110–130, it is below the captain maximum of about 145 and reads warm-brown in the full image. Rishabha remains indigo, two-armed, and without a forehead mark. No visible contract defect.

### Stanza 7 — S007 v004 — needs-fix

- **Anatomy:** Bharata and the three compact son groups are visibly separate; faces, poses, and clothing vary. No repeated cloned row, fused body, or extra limb is apparent. Peripheral seated feet/digits are too small to resolve and show no visible error.
- **Faces:** Faces are distinct enough at native size. Several human sages/Brahmins have three white horizontal strokes on their foreheads, visible in the enlarged ascetic and Brahmin group crops (for example around x=350–430,y=365–405 and x=1290–1580,y=350–405). These are not specified by the S007 plan or the Brahmin/sons character contracts. The explicit forehead-mark rule makes these uncontracted strokes a needs-fix finding.
- **Hands/feet:** Bharata's open hand has five visible digits and his one exposed foot shows five toes. The elder's raised index gesture and other foreground hands are connected with no obvious malformed fingers. Other seated toes are too small to resolve individually.
- **Clothing and cast:** Bharata has restrained royal dress; the ascetics, rulers, and Brahmins are modestly and distinctly clothed. The forehead strokes are the sole clothing/cast-contract issue.
- **Text/signature artifacts:** No labels, readable text, signature, or watermark appears on the image. The map reference's lettering is absent from the candidate.
- **Scene/reference fidelity:** Bharata is shown as king with separate ascetic, ruler, and larger Brahmin groups. The plan's disclosed deviations are present: mapped `007-2.jpg` is a text-bearing map intentionally omitted, and `007-3.jpg` is only a loose group cue. Neither is copied; no numbers or labels were added.
- **Character/deity contract and skin:** Bharata cheek patch at (150,365), 9×9, has median RGB (208,125,70), R−B 138; it reads warm-brown. **Needs-fix regions:** forehead strokes at x=350–430,y=365–405 and x=1290–1580,y=350–405.

### Stanza 8 — S008 v003 — pass

- **Anatomy:** Rishabha is a connected two-armed renunciant, with both feet visible and five toes on each in the enlarged crop. The seated sons and sages remain distinct; no duplicated Rishabha or fused listener is visible.
- **Faces:** Rishabha's face is calm and clear. His forehead has no mark or streak. Listener faces are distinct at the scale shown.
- **Hands/feet:** Rishabha's visible open hand has five digits; his other hand grips the staff. No malformed hand is apparent. The group's smallest fingers and toes are below clear resolution and are observations only.
- **Clothing and cast:** Rishabha is fully clothed in a modest ascetic wrap without jewelry; listeners wear modest traditional garments.
- **Text/signature artifacts:** No text, signature, logo, watermark, or border found.
- **Scene/reference fidelity:** Rishabha teaches a small group and departs on a forest path. This fits the canonical stanza and mapped `008.jpg` teaching/departure context. The disclosed mismatch in `008-2.jpg` (Jain ascetic, nudity, swan) is present and omitted.
- **Character/deity contract and skin:** Listener skin patch at (390,315), 9×9, has median RGB (153,74,29), R−B 124; the sampled listener reads warm-brown in context. Rishabha is matte indigo, two-armed, and mark-free. No visible contract defect.

### Stanza 9 — S009 v004 — pass

- **Anatomy:** Rishabha walks with two connected arms and legs; four villagers are distinct, with no duplicate or fused person. Both of Rishabha's visible feet have five visible toes in the focused crop. No limb is cut off by the frame.
- **Faces:** Main and supporting faces are clear at native size. Rishabha's forehead, from headband to brow, has no stroke or fleck.
- **Hands/feet:** His open outward gesture and lowered hand each show five visible digits. Feet are connected and complete. Smaller villagers' digits are not individually resolvable and show no visible error.
- **Clothing and cast:** Rishabha is fully clothed in a simple cream/ochre renunciant wrap with no jewelry. Villagers wear modest clothing and turn away or close doors without violence or ridicule.
- **Text/signature artifacts:** No text, signature, logo, or watermark found.
- **Scene/reference fidelity:** The walking Rishabha and indifferent village match the plan. The disclosed deviation is present: mapped `009.jpg` shows a Jain Tirthankara seated in meditation; the candidate instead shows the canonical wandering figure and no Jain iconography.
- **Character/deity contract and skin:** Villager cheek patch at (170,350), 9×9, has median RGB (180,107,61), R−B 119; it reads warm-brown. Rishabha is deep indigo and bare-foreheaded. No visible defect.

### Stanza 10 — S010 v001 — pass

- **Anatomy:** Rishabha has two connected arms, two legs, and five digits on each open hand. Both visible feet show five toes in the enlarged crop. The cow and deer each have four connected legs, the crow has two legs, and the python has no limbs. The animals are separate, not fused or duplicated.
- **Faces:** Rishabha is calm and clearly depicted. I checked the entire forehead from hairline/headband area to brow in the enlarged face crop: it is clear, with no pale vertical streak, fleck, namam, or other mark.
- **Hands/feet:** Both open hands show five digits; no malformed fingers or feet are visible.
- **Clothing and cast:** Rishabha is fully clothed in a simple ochre/cream renunciant wrap, with no jewelry. The animal witnesses are all included and distinct.
- **Text/signature artifacts:** No text, signature, logo, or watermark appears in the grass, ground, water, smoke, or corners.
- **Scene/reference fidelity:** The forest slope, mountain, contained natural fire, and python/cow/deer/crow match the closing stanza and mapped `010.jpg` context. The source's non-graphic character context is retained; no injury, burning body, or rays are shown.
- **Character/deity contract and skin:** Rishabha is deep indigo, two-armed, and bare-foreheaded. No warm-brown named human cast is required in this scene. The requested S010 forehead correction is present.

## Recommendation

Keep all ten candidates unapproved. Request new versions for S001 (remove the peacock feather and undisclosed Vishnu forehead mark), S002 (correct orange/copper skin and remove the undisclosed Vishnu forehead mark), S004 and S005 (correct the main Rishabha foot that visibly has only three toes), and S007 (remove the uncontracted forehead stripes). The exact-checksum outcomes above apply only to the listed candidate hashes and the frozen plan hash. The other five candidates pass this independent review but remain unapproved pending the standing captain art decision.
