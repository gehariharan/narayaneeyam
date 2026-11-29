# D017 independent landscape candidate review

**Review completed:** 2026-11-29 06:09:19 UTC. Each selected candidate was inspected separately at full image size, followed by focused native-pixel crops for faces, exposed skin, hands, feet, and the S010 forehead. The review is bound to the exact candidate checksum and the frozen plan/contract bytes listed below. No candidate, source, approval manifest, or project file was changed. Crop scratch files are only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/13/narayaneeyam/.review-scratch/d017/`.

## Evidence and method

- Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d017-review-a/expected.sha256'` exactly as supplied. All 11 candidates, the reference map/captions, and all frozen contract files reported `OK`; no mismatch occurred.
- Ran `identify` on all 11 selected candidates. They are landscape PNGs, 1672x941 except S008 at 1670x941 (the 2-pixel width difference is visually imperceptible at the full-frame review scale).
- Inspected each candidate separately with full-frame views and focused crops written with ImageMagick to the scratch directory above. Skin measurements below are channel-wise RGB medians from a 12x12 skin-only patch, except S009 (10x10); R-minus-B is the median red channel minus the median blue channel. I compared the measured patch with the full-frame appearance and the D049 warm-brown reference specified by the plan.
- Mapped photos from each stanza's `reference_paths`, checked against `content/sources/d017/reference-map.json` and the preserved captions. The local and OneDrive numbered photo sets were present and their SHA-256 values matched for 001–011, including 005-2 and 010-2. I viewed the numbered references used by these scenes; generated `mural-*.png` files were excluded.
- I did not inspect any prior review record, producer review, review status, or producing-task evidence.

## Contract and source hashes

Actual SHA-256 values of the frozen files read for this review (all match the task's expected values):

| File | SHA-256 |
|---|---|
| `data/d017-production/review-contract-a/art/plans/d017.json` | `923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807` |
| `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `.../art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `.../art/bible/characters/garuda/character.json` | `574f6ce4c4488129b475bf6967dd8e0219e16bb213a27212f4fd35d446755035` |
| `.../art/bible/characters/guruvayurappan/character.json` | `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456` |
| `.../art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `.../art/bible/characters/d017/scene-contracts.json` | `2a1d08e83cb97b2ab3c890a99ea075888ddeb8caa282db62b8bb273c76bbd878` |

Source hashes: `content/sources/d017/reference-map.json` = `1203bac865fa7e08721c4b7f5f717d6283b486941d609364425d0205966d3a21`; `content/sources/d017/photo-captions.txt` = `6623651a0700bc1f0f07e8692715a602b612e96da1dd8b5a2f3b1bccf1c888af`; `intake/D017/photo-captions.txt` = `4f2fef0173b8a9cde6a7aa2a9b467e0aca59da5564b1666724f53110ec538ca5`.

Key contract references: frozen plan palette/skin rule at `art/plans/d017.json:26`; stanza entries at lines 38, 80, 120, 158, 196, 234, 276, 316, 355, 394, and 434; Dhruva continuity and no-orange rule at `scene-contracts.json:6-11`; named D017 character rules at `scene-contracts.json:13-47`; series palette/rendering and global no-text rules at `series.json:7-48`; Krishna/Narayana identity and deep-blue skin at `guruvayurappan/character.json:13-38`; Garuda's two attached wings at `garuda/character.json:7-8`; Narada's two-arm anatomy at `narada/character.json:14-23`. Reference map/caption evidence is in `reference-map.json:12-163` and `photo-captions.txt:1-108`.

## Image findings

Every verdict below applies only to the listed candidate SHA-256. “No text” findings include the image corners and visible grass, ground, foliage, and water. No readable text, signature, logo, or watermark was visible in any candidate.

### S001 — v005 — reviewed 2026-11-29 06:09:19 UTC

- **Candidate SHA-256:** `c0ad062e72b80378765222afa5efc477c5a29cc6b9e08a863fab3d0ea21ac1cd`
- **Anatomy / face / hands and feet:** The king, two queens, and two children have distinct faces and attached limbs; no fused or duplicated person is visible. The king's open hand resolves as five digits; joined prayer hands are naturally posed. Discernible main feet show five toes each.
- **Clothing and cast:** Traditional, modest court dress; the king's bare upper torso is ordinary traditional dress. The two queens and sons are separately staged as planned.
- **Text/signature:** None visible.
- **Scene/reference fidelity:** Favors Suruchi and Uttama while Suniti and Dhruva remain apart in a prayerful posture, matching plan S001 and the contextual palace relationships in 001.jpg (`d017.json:38-77`; reference map `:12-21`, captions `:1-10`).
- **Character contract:** A 12x12 patch on the king's exposed chest at x865,y300 has median RGB (219,118,57), R-B **162**. The exposed skin reads orange/copper across the king, queens, and children, outside the warm-brown contract. A distinct red forehead dot is visible on Suruchi at about x1334–1343,y201–212, not disclosed by her scene/character contract.
- **Verdict: needs-fix.** Both the visibly orange/copper skin and the undisclosed forehead dot are noticeable at full size.

### S002 — v005 — reviewed 2026-11-29 06:09:19 UTC

- **Candidate SHA-256:** `e43b60518a2d2e518370295b4889cae2bea5f0981113926955846586a484603c`
- **Anatomy / face / hands and feet:** Suruchi, Dhruva, Uttanapada, and Uttama are distinct and connected, with no visible malformed face or fused/duplicated body. Suruchi's rejecting open palm and Dhruva's reaching hands each show five digits; the visible main feet show five toes where resolved.
- **Clothing and cast:** Traditional modest dress; the children's bare torsos are ordinary traditional attire. The lap child and approaching child are distinct, as required.
- **Text/signature:** None visible.
- **Scene/reference fidelity:** Uttama sits on Uttanapada's lap while Suruchi rejects the approaching Dhruva; matches S002 and reference 002.jpg (`d017.json:80-117`; map `:23-32`, captions `:11-17`).
- **Character contract:** A 12x12 patch on Dhruva's exposed skin at x830,y435 has median RGB (218,117,50), R-B **168**; the children's and adults' exposed skin reads strongly orange/copper. A small gold forehead fleck/jewel on Suruchi is visible at about x498–508,y221–233; the plan and contract do not disclose a forehead ornament.
- **Verdict: needs-fix.** Orange/copper skin and the visible, undisclosed forehead fleck are defects.

### S003 — v003 — reviewed 2026-11-29 06:09:19 UTC

- **Candidate SHA-256:** `ca514df021226a3bf7b5267da0d204e8a83940307afa2007072067f3e5b96bc1`
- **Anatomy / face / hands and feet:** Mother and child are distinct, naturally connected, and unmalformed. Suniti's open guiding hand and Dhruva's splayed hand each resolve as five digits. The discernible feet show five toes; the child's other extremity is partly covered by cloth.
- **Clothing and cast:** Suniti is modestly dressed; the child's bare upper torso is ordinary traditional dress. Only the planned mother and son are present.
- **Text/signature:** None visible.
- **Scene/reference fidelity:** The intimate consoling scene follows S003 and the mother-and-child context of 003.jpg; no physical deity is introduced (`d017.json:120-155`; map `:34-43`, captions `:18-24`).
- **Character contract:** A 12x12 patch on Dhruva's exposed upper arm at x520,y430 has median RGB (218,109,46), R-B **172**. Both figures' exposed skin reads orange/copper rather than warm brown.
- **Verdict: needs-fix.** The orange/copper skin is plainly visible across the foreground figures.

### S004 — v003 — reviewed 2026-11-29 06:09:19 UTC

- **Candidate SHA-256:** `17b899ee054a7622206bf442d08b14ba7bbb64c8187f6df3671d5f57b3a00160`
- **Anatomy / face / hands and feet:** Dhruva and Narada have distinct faces and two attached arms each. Narada's open teaching hand has five digits; Dhruva's joined hands are intact. The enlarged lower crop shows five toes on each clearly resolved foot; no detached or visibly malformed digits.
- **Clothing and cast:** Dhruva wears a simple child dhoti; Narada's cream/ochre ascetic clothing is appropriate. Bare male upper torsos are ordinary traditional dress. No extra sage is present.
- **Text/signature:** No readable mantra or other text; no signature artifact.
- **Scene/reference fidelity:** The forest-path instruction scene fits S004 and reference 004.jpg (`d017.json:158-193`; map `:45-54`, captions `:25-34`).
- **Character contract:** A 12x12 patch on Dhruva's exposed arm at x540,y400 has median RGB (196,112,47), R-B **149**. The skin reads orange/copper and exceeds the captain's 145 upper limit for warm-brown skin.
- **Verdict: needs-fix.** The prominent child's exposed skin has the wrong orange/copper appearance.

### S005 — v005 — reviewed 2026-11-29 06:09:19 UTC

- **Candidate SHA-256:** `8c92196ac93a5d1565c079f8cc7a030f738ee199637cbbd0033c8fd9a3fe76d5`
- **Anatomy / face / hands and feet:** One child holds a stable one-legged meditation pose; no duplicate child or malformed limb is visible. The planted foot shows five toes; the raised foot shows five separated toe tips in the focused crop. Prayer hands are joined, not malformed.
- **Clothing and cast:** The child's dhoti is modest; the bare upper torso is ordinary traditional attire. No Narada or Uttanapada appears.
- **Text/signature:** None visible.
- **Scene/reference fidelity:** The penance scene follows the canonical plan. The disclosed mismatch is present: 005.jpg is captioned with the father/Narada consolation story but depicts Suniti with Dhruva; 005-2.jpg depicts one-legged penance and fits S005 (`d017.json:196-231`; map `:56-80`, captions `:35-47`).
- **Character contract:** A 12x12 patch on Dhruva's torso at x795,y330 has median RGB (212,116,47), R-B **165**; his skin reads orange/copper. A white U-shaped forehead mark is visible around x810–825,y65–105. The D017 Dhruva plan/contract does not disclose it; the narrow U-mark allowance is for young Krishna, not Dhruva.
- **Verdict: needs-fix.** The orange/copper skin and the conspicuous undisclosed forehead mark both require correction.

### S006 — v003 — reviewed 2026-11-29 06:09:19 UTC

- **Candidate SHA-256:** `4e7c74d0d24591cb83800be4866389a91d4031035ed7336e6b27342f0bc9c2fd`
- **Anatomy / face / hands and feet:** Narayana has one head and the planned four arms; Garuda is one coherent eagle-faced bird with two attached wings. Dhruva remains a distinct seated devotee. The divine open blessing palm resolves as five digits. Dhruva's feet are small in the full composition; enlarged view shows the foreground foot with five toes and no visible defect on the partly overlapped farther foot. The three far-sky devas are miniature figures whose digits are too small to resolve at native size, with no visible wrong limb.
- **Clothing and cast:** Dhruva's simple dhoti and the divine figure's yellow/red-orange clothing and ochre ornaments fit the contracts. Only the planned cast is present.
- **Text/signature:** None visible; no rays or beams.
- **Scene/reference fidelity:** The candidate shows the divine arrival with Dhruva meditating, as planned. The disclosed S006 mismatch is present: 005-2.jpg shows penance only; 006.jpg is the arrival-on-Garuda reference (`d017.json:234-273`; map `:82-105`, captions `:54-61`).
- **Character contract:** A 12x12 patch on Dhruva's exposed arm at x260,y620 has median RGB (198,110,40), R-B **158**. His skin is orange/copper. Narayana's skin is deep indigo-blue as required.
- **Verdict: needs-fix.** Dhruva's plainly visible orange/copper skin violates the contract.

### S007 — v003 — reviewed 2026-11-29 06:09:19 UTC

- **Candidate SHA-256:** `bfd47bd5f3435feee99f301c3fa607b21057d45aa4d66394ee103bf0b81c7d82`
- **Anatomy / face / hands and feet:** The child is distinct, with no malformed face or extra/missing arm. Narayana has exactly four arms. The conch tip meets Dhruva's cheek gently; fingers on the visible open divine hand resolve as five. Dhruva's joined hands are intact; feet are partly hidden by his kneeling pose and show no visible error.
- **Clothing and cast:** The two shown figures are fully connected and modestly clothed; Narayana's peacock-feather crown and painted ochre ornaments match the approved identity reference. The plan lists Garuda in S007's cast, but no Garuda appears anywhere in the full frame (x0–1671,y0–940).
- **Text/signature:** None visible; no stray mark on Dhruva's forehead. Narayana's small U-shaped namam is consistent with the Narayana/Krishna identity.
- **Scene/reference fidelity:** Correct conch-to-cheek action and intimate darshan, consistent with S007 and photo 007.jpg (`d017.json:276-313`; map `:108-117`, captions `:62-68`).
- **Character contract:** Dhruva cheek patch 12x12 at x390,y350 has median RGB (194,107,50), R-B **144**. It reads warm brown in the full image and close view, not orange/copper; Narayana reads deep indigo-blue.
- **Verdict: needs-fix.** Garuda is a listed S007 cast member and is absent from the entire composition; the full scene instead reads as a seated two-figure darshan.

### S008 — v005 — reviewed 2026-11-29 06:09:19 UTC

- **Candidate SHA-256:** `231ae188ee83e0c686e9189830765d7238aa4028b3c1f2fd59098b3a9fcdd16c`
- **Anatomy / face / hands and feet:** Dhruva and Narayana are distinct and unmalformed; the blessing uses two clearly attached arms. Both open hands show five digits each. Discernible main feet show five toes; no cut-off face or key extremity.
- **Clothing and cast:** Modest child dhoti and canonical yellow/red-orange deity clothing with painted ochre ornaments; no extra person.
- **Text/signature:** No lettering, captions, labels, or marks; the constellation lines are symbolic and not readable text.
- **Scene/reference fidelity:** Narayana blesses the standing child; the ordered stars and bright pole-star symbol supply the promised Dhruvapada without implying the child has already left earthly rule. Photo 008.jpg is context only and does not show the pole-star promise, as disclosed in the plan (`d017.json:316-352`; map `:119-128`, captions `:69-79`).
- **Character contract:** Dhruva cheek patch 12x12 at x990,y320 has median RGB (174,95,34), R-B **140**. In the image it reads warm brown, not orange/copper. Narayana's skin is deep indigo-blue.
- **Verdict: pass.**

### S009 — v005 — reviewed 2026-11-29 06:09:19 UTC

- **Candidate SHA-256:** `7806d954a22d06dad1f06a213481856a3a148d4fa17ed75685bcd13e5616829e`
- **Anatomy / face / hands and feet:** Dhruva and the distinct welcoming adults have natural connected anatomy and faces; no duplicate or fused figure is visible. The main open greeting hands show five digits; Dhruva's joined hands are intact. His two visible feet show five toes each. Distant crowd digits are too small to resolve at native size, with no visible mistake.
- **Clothing and cast:** Traditional, modest clothing; no warrior, horse, battle, or unplanned deity. A distant staff-bearing figure moves toward the forest as the planned secondary departure.
- **Text/signature:** None visible.
- **Scene/reference fidelity:** The peaceful city welcome follows canonical S009. The disclosed reference mismatch is present: 009.jpg is a mounted warrior image rather than the captioned return-and-rule scene; the candidate follows the planned canonical scene (`d017.json:355-391`; map `:130-139`, captions `:80-87`).
- **Character contract:** Dhruva cheek patch 10x10 at x690,y340 has median RGB (182,103,50), R-B **133**. It reads warm brown, not orange/copper; other human skin is likewise brown.
- **Verdict: pass.**

### S010 — v003 — reviewed 2026-11-29 06:09:19 UTC

- **Candidate SHA-256:** `844c1342200f35fabddbbaeac1d6c07ff44399702f4b331637b7dc79ed39399a`
- **Anatomy / face / hands and feet:** Dhruva, Kubera, and the three separated Yakshas have distinct faces and connected limbs; no active fighting, gore, or fused bodies. The four open dialogue hands on the two main figures show five digits each. Visible main feet resolve with five toes; peripheral feet are not cut off by the mural frame.
- **Clothing and cast:** Dhruva is simply dressed; Kubera has restrained painted ochre regalia; warriors are at a distance with lowered/set-aside weapons.
- **Text/signature:** None visible.
- **Scene/reference fidelity:** The calm boon conversation follows S010. The disclosed mismatch is present: 010.jpg shows an elephant battle; 010-2.jpg gives Kubera context but not Dhruva's request for devotion. This candidate shows restraint and the request, not the source battle (`d017.json:394-431`; map `:141-160`, captions `:88-101`).
- **Character contract:** Dhruva cheek patch 12x12 at x485,y280 has median RGB (211,117,45), R-B **166**; his exposed skin reads orange/copper. Dhruva's forehead from the hairband to brow is clean: the localized pale vertical streak is absent. However, Kubera has a distinct small red forehead dot at about x1042–1054,y134–146, not disclosed by the Kubera contract or plan.
- **Verdict: needs-fix.** Dhruva's skin is orange/copper, and Kubera's visible red forehead mark is an undisclosed face mark.

### S011 — v005 — reviewed 2026-11-29 06:09:19 UTC

- **Candidate SHA-256:** `9c6bacc24d7b2a82d4b0d10b01078e6cd57fcac3258739a89eb2d5c00dd2cf89`
- **Anatomy / face / hands and feet:** Dhruva, Suniti, and two attendants are separate, with no malformed faces or fused bodies. Seated passenger feet are hidden by the vimana interior at native size, so there is no unresolved visible foot defect. The distant deity is a distinct one-head figure; its hand details are miniature and do not show a visible defect.
- **Clothing and cast:** Suniti and Dhruva travel together; attendants wear ordinary clothing. The painted ochre vimana is distinct from Garuda and its ornaments have no metallic reflections.
- **Text/signature:** None visible; no stray forehead mark.
- **Scene/reference fidelity:** Matches the plan's vimana ascent with mother and son together, attendants, and a calm star realm. Photo 011.jpg supplies ascent context only; the candidate follows canonical S011 rather than substituting Garuda (`d017.json:434-469`; map `:163-172`, captions `:102-108`).
- **Character contract:** Suniti's 12x12 exposed-arm patch at x440,y500 has median RGB (251,199,140), R-B **111**. The full image reads natural warm brown; the Lord's skin reads deep blue.
- **Verdict: pass.**

## Recommendation and approval state

Eight candidates need correction: S001–S007 and S010. The clearly visible warm-brown skin violations affect S001–S006 and S010; the missing planned Garuda affects S007; undisclosed forehead marks are additionally visible on S001, S002, S005, and S010. S008–S009 and S011 pass this exact-checksum review. These are independent visual findings only; **all artwork remains unapproved** and no approval manifest was created or changed. Re-review any changed candidate as a new version/checksum against the same frozen contract bytes.

After reviewing the complete report and review surface, the captain-call inventory is empty: no unresolved question in this report requires a captain decision. No artwork approval is inferred or conferred.
