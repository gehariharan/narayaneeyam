# Narayaneeyam repair A hand and foot review

INTERIM: 25-7 v010 and 25-8 v015 each passed one independent check and Firstmate accepted them. Firstmate's final choice for 25-6 is v016, replacing v011 for owner review (`data/nara-fixes/review-19-finals-sent.md`). One checker failed v016 for its faint sliver beside the first claw; Firstmate accepts the sliver as invisible at page size and prefers v016's four clean claws over v011's three claws and no thumb. v017 is rejected. Owner review remains open; this is not art approval.

An independent checker, who painted none of these pictures, reported on 24 Dec 2026 (`data/nara-recheck-book/report.md` in `/home/gehariharan/firstmate-nara/`): 27-7 v007 PASS, 30-7 v019 PASS, 25-8 v013 FAIL. It gave no verdict on the other rejected tries. A second report, of 25 Dec 2026 (`/home/gehariharan/firstmate-nara/data/nara-recheck-book-2/report.md`), covers later versions: 25-7 v010 PASS, 25-8 v015 PASS, 25-6 v016 FAIL, 28-7 v020 PASS, 53-6 v042 FAIL, 52-2 v009 FAIL (gold wrist specks, a gold patch on a finger, flat skin, jagged outlines), and 52-2 v010 and v011 FAIL on the order to keep Krishna and the scenery, with clean figures. For 25-6 the checker also looked at v015, found a faint ghost beside the first claw, and recorded no candidate. Firstmate later chose v016 as the final review candidate (`data/nara-fixes/review-19-finals-sent.md`) and accepts its faint sliver at page size; the checker failure remains disclosed. The checker gave no verdict on 25-6 v017, 25-7 v009 or 25-8 v014. Each passed picture has had one independent check; the order asks for two checkers. A pass is not an owner approval. Firstmate has accepted this change going in as interim.

## Scope

This report covers 25-6, 25-7, 25-8, 25-9, 27-7, 30-7 and 52-2. It also records Firstmate's final choices for 28-7 and 53-6, whose repairs are described in their own reports. The other ordered pictures, 32-2, 32-8, 32-10, 34-3, 34-4, 34-9, 34-10 and 57-1, are handled by the parallel lane `fm/nara-repair-b` in its own records. Their outcomes are not stated here.

## Comparison sheet

`/home/gehariharan/firstmate-nara/data/nara-fixes/sheets/nara-repair-a-now-repaired-v002.jpg` (SHA-256 `62c8e55986f3f405740ca7b3d50000795f7ca85b1535e6935675a521a4ea6b35`) shows each base beside its tries:

| Picture | Now | Tries shown | Crop on every side (x, y) |
|---|---|---|---|
| 25-6 | v011 | v012, v013, v014, v015 | (850,435)-(1050,590) |
| 25-7 | v006 | v007, v008, v009, v010 | (250,300)-(410,450) and (680,300)-(840,450) |
| 25-8 | v008 | v015 | (1321,324)-(1507,442) |
| 25-9 | v006 | v008 | (433,328)-(626,455) |
| 27-7 | v005 | v007 | (662,258)-(781,380) |
| 30-7 | v014 | v019 | (707,810)-(880,916) |

The crops contain the whole changed area, with two small exceptions: 13 faintly changed pixels of 25-6 v015 lie just below its crop (y 590-591), and 35 faintly changed pixels of 25-7 v010 lie just right of its second crop (x 840-843).

The sheet labels every base "NOW". It marks 25-6 v012 to v015, 25-7 v007 to v009 and 25-9 v008 in red as "REJECTED", and 25-7 v010, 25-8 v015, 27-7 v007 and 30-7 v019 as "repaired (interim, awaiting independent check)". That label is behind this report: each of these four has now passed one independent check. The sheet was made before 25-6 v016 and v017 and does not show them, 28-7, 52-2 or 53-6. The rejected 25-8 v014 is left out, and the other rejected tries of 25-8, 25-9, 27-7 and 30-7 are not shown.

The earlier sheet, `nara-repair-a-now-repaired.jpg` in the same folder (SHA-256 `0d9258ae4db46c0e5a39b151bc59d381ef29556545c1d08163504d65c0759f7a`), is kept but superseded. It shows the rejected 25-8 v014 as the repair and must not be used for the owner's review.

## Measured changes

Dimensions are 1672x941, except 25-7 v006 to v010, which are 1671x941. Each try has the same dimensions as its base. 25-8 v015 was made from v014, so it is also measured against v014. In the same way, 25-7 v010 was made from v009 and is also measured against v009, and 25-6 v016 and v017 were each made from v015 and are also measured against v015. The original mask files were not kept. The bounds below are the bounding box of every RGB pixel that differs from the base, with exclusive right and lower edges; pixels outside each box are identical to the base.

| Picture | Base | Try | Changed pixels | Changed area |
|---|---|---|---:|---|
| 25-6 | v011 | v012 | 17,628 | (860,460)-(1040,575) |
| 25-6 | v011 | v013 | 14,503 | (869,452)-(1021,577) |
| 25-6 | v011 | v014 | 15,950 | (862,443)-(1022,580) |
| 25-6 | v011 | v015 | 12,214 | (888,463)-(1023,592) |
| 25-6 | v011 | v016 | 12,260 | (888,463)-(1023,592) |
| 25-6 | v015 | v016 | 48 | (894,574)-(900,582) |
| 25-6 | v011 | v017 | 12,214 | (888,463)-(1023,592) |
| 25-6 | v015 | v017 | 45 | (891,541)-(894,556) |
| 25-7 | v006 | v007 | 15,383 | (253,310)-(409,448) |
| 25-7 | v006 | v008 | 11,098 | (266,319)-(398,440) |
| 25-7 | v006 | v009 | 6,735 | (286,323)-(394,408) |
| 25-7 | v006 | v010 | 16,396 | two areas: (286,323)-(394,408) and (718,325)-(844,432) |
| 25-7 | v009 | v010 | 9,661 | (718,325)-(844,432) |
| 25-8 | v008 | v009 | 23,756 | (1314,310)-(1520,497) |
| 25-8 | v008 | v010 | 8,450 | (1311,321)-(1513,479) |
| 25-8 | v008 | v011 | 18,907 | (1315,320)-(1511,481) |
| 25-8 | v008 | v012 | 7,465 | (1331,334)-(1497,428) |
| 25-8 | v008 | v013 | 6,961 | (1333,350)-(1500,440) |
| 25-8 | v008 | v014 | 7,514 | (1338,330)-(1481,430) |
| 25-8 | v008 | v015 | 7,356 | (1338,330)-(1481,430) |
| 25-8 | v014 | v015 | 358 | (1426,394)-(1460,410) |
| 25-9 | v006 | v007 | 11,587 | (438,341)-(610,438) |
| 25-9 | v006 | v008 | 12,949 | (443,338)-(616,445) |
| 27-7 | v005 | v006 | 78 | (700,328)-(734,341) |
| 27-7 | v005 | v007 | 6,224 | (678,273)-(765,365) |
| 30-7 | v014 | v015 | 24,518 | (711,780)-(914,931) |
| 30-7 | v014 | v016 | 204 | (815,851)-(856,871) |
| 30-7 | v014 | v017 | 9,404 | (717,820)-(870,906) |
| 30-7 | v014 | v018 | 10,253 | (713,819)-(874,909) |
| 30-7 | v014 | v019 | 9,973 | (714,818)-(874,909) |
| 52-2 | v009 | v010 | 1,571,997 | whole picture |
| 52-2 | v009 | v011 | 1,572,202 | whole picture |

The independent checkers counted only differences above a set threshold, so their pixel counts and boxes are smaller.

## Attempts and outcomes

Firstmate's written rule (`data/nara-fixes/review-13-plan-and-limit.md`, 24 Dec 2026): the limit counts image-model outputs; plain pixel copying from the original or an earlier version does not count. The limit is four image-model outputs each for 25-6, 25-7, 25-8, 27-7 and 30-7, and two for 25-9. The same note allows no more image-model tries on 25-8, whatever its count. "ImageGen" below means Codex native ImageGen, the only image model used.

ImageGen output paths are relative to `/home/gehariharan/.codex/generated_images/`.

| Picture | Tries by tool | Result |
|---|---|---|
| 25-6 | ImageGen 4: v012, v013, v014, v015. Plain pixel 2: v016, v017 | Firstmate's final choice is v016, replacing v011 for owner review (`data/nara-fixes/review-19-finals-sent.md`). One checker failed v016 for the faint sliver beside the first claw; Firstmate accepts it as invisible at page size and prefers its four clean claws to v011's three claws and no thumb. v016 also retains the wound-speck patch, lost necklace strands and extra red mark. v017 is rejected and adds a black stripe. All four image-model tries are used. |
| 25-7 | ImageGen 4: v007, v008, v009, v010. Plain pixel: 1 reported, no output file kept | v010 is the interim repair candidate; it passed one independent check and Firstmate accepted it. v006 stays until the owner decides. v007, v008 and v009 are rejected. v007 misplaced hand pieces and v008 left soft doubled outlines at the thumb and wrist, and v009 repaired only the viewer-left hand. In v006 the two lowest claws are still crowded onto one digit, and a misplaced nub sits beside the bangles. All four image tries are used. |
| 25-8 | ImageGen 3 (best figure, see below): v009, v010, v012. Plain pixel: the registration try, v011, v013, v014 and v015 | v015 is the interim repair candidate; it passed one independent check and Firstmate accepted it. v008 stays until the owner decides. All earlier tries, v009 to v014, are rejected for the reasons given below. No image-model try remains. In v008 the lotus fingers are not separate, and the scroll is a shapeless form merged with the hand. |
| 25-9 | ImageGen 2: v007, v008 | v006 shows the original's three fingertips with the little finger hidden; v008 shows four fingertips plus thumb, but has doubled fingertips on the two left fingers and a brown smudge below the third. Keep v006; v008 is not clearly better overall. This is Firstmate's decision, and both allowed image tries are used. |
| 27-7 | ImageGen 3: two earlier outputs that were not kept as candidates, then v007. Plain pixel 1: v006, rejected | v007 is the repair candidate and passed the independent check. Three of four image tries are used. |
| 30-7 | ImageGen 4: v015, v017 and v018, all rejected, then v019. Plain pixel 1: v016, rejected | v019 is the repair candidate over base v014 and passed the independent check; one finding from this review stays open for the owner. v017 gives the figure two right feet. v018 leaves a dark smear behind the heel, shows only three clear nails and puts the big toe farthest from the viewer. All four image tries are used and no further try is wanted. |
| 52-2 | ImageGen 2 in this round: v010, v011, permitted by `data/nara-fixes/review-16-last-round.md`, item 6 | v011 is Firstmate's final choice, as a recomposed picture; v010 is rejected. Both tries are used. These two bring the recorded Codex ImageGen total for 52-2 to 12, over the four-per-tool limit; Firstmate permitted them in `data/nara-fixes/review-16-last-round.md`, item 6. Earlier versions have their own reports. |

- **25-7 base:** v006 (SHA-256 `f3742b6143e527a6e011fbc0c153fb0a89f3e1c743dc891debd3f84f039ea57b`) is an ImageGen edit of v004, written at 18:04:32Z before this repair round. It is the base, not a rejected try from this round. The earlier report named a "PIL v006 retouch"; no such separate file was found, so that try cannot be checked.
- **25-8 counts:** the best figure is three image-model outputs: v009, v010 and v012. Three raw outputs were found, and the last was saved at 22:11:36Z, just before v012 at 22:11:53Z. No raw output was found for v011, which shows the original's pot and lap arm, as a pixel copy would. The previous worker's notes instead list v009, v010 and v011 as the Codex tries; if v011 was one as well, the count is four. No separate file was kept for the registration try.
- **25-8 image tries:** none remains. Firstmate's note says "No more image-model tries on 25-8" (`review-13-plan-and-limit.md`, item 2). v014 and v015 are plain pixel work and used no image try.
- **25-6 and 25-7, tries left:** none on either picture; 25-6 v015 and 25-7 v010 were the fourth outputs. The reported 25-7 plain-pixel try does not count.
- **25-8 raw outputs:** three were found: `01a2a9f5-6b7b-7af3-9ce2-2dd10ade1783/exec-923ed49b-223a-4561-9108-6a1128d632cc.png`, `01a2a9f5-6b7b-7af3-9ce2-2dd10ade1783/exec-4e568247-5ade-4f06-b74b-2a13fc768397.png` and `01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-f33154bd-65f3-4682-ab89-303a19ac06b8.png`. The last is the source of v012.
- **27-7 raw outputs:** `01a2a9ff-3098-76e2-83bf-675501608005/exec-4747cdb4-4d87-4ec0-a65f-53ba7baf1eab.png`, `01a2a9ff-3098-76e2-83bf-675501608005/exec-01eab767-c599-4249-b977-6e40e2c8084b.png` and, for v007, `01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-28287100-b623-442e-8ad0-b2f579adbb0d.png`.
- **30-7 raw outputs:** v015 `01a2a9ff-3098-76e2-83bf-675501608005/exec-7e51d8b0-1f8a-44c1-b594-eb959508cf80.png`; v017 `01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-3bf5a19e-6d5a-477e-a0e1-ee747ec32ee8.png`; v018 `01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-c5292cfc-b160-41db-913f-3d8a946b66cc.png`; v019 `01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-c75ab446-c2b1-4843-94f8-93b3e371e7bc.png`. v018 and v019 were blended onto v014 with a soft mask.
- **Other raw outputs**, all in `01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/`: 25-6 v012 `exec-2c5b8fdb-c128-44c7-b48c-c7c755b343be.png`, v013 `exec-8d146b4d-018a-4e4d-bd39-4b4c2e411b0a.png`, v014 `exec-27d45688-5ef2-4a24-9784-490da27eecf7.png`; 25-7 v007 `exec-8eab3cc1-0fea-4bab-a00d-4bbdbe0e9d1d.png`, v008 `exec-6d2a1cc4-a4b0-44eb-af4e-c7353489960b.png`; 25-9 v007 `exec-de81f9c7-bdf0-406f-923f-bee273df6b26.png`, v008 `exec-84cb2b46-097e-4351-b512-cc3b1d64b370.png`.
- **Later raw outputs**, all in `01a2aa90-a2ed-7670-9833-9bf2a0621b83/`: 25-6 v015 `exec-69095e46-1284-4fce-9bff-ccc8669a10fd.png`; 25-7 v009 `exec-91bd32fb-60b0-400b-a59c-5a20c55e9df0.png`, v010 `exec-01cb9c8f-e460-4c5b-9eee-7b58933ca9a1.png`.

## Inspection of the fifteen recorded files

25-8 v012, 25-9 v008, 27-7 v007 and 30-7 v017 were inspected by Claude (no-mistakes review-fix session). This is not the independent check. Each exact file was opened whole at 1672x941, and its edited area was compared with the base at 5x to 9x enlargement. All four files were then enlarged again, at 3x to 7x beside the base and a map of the changed pixels. The enlargements were made together, then viewed one at a time. Each time shown was logged separately, after that picture was viewed and before the next was opened, and all are later than the files. For 30-7 the view covered both feet. The first records used one shared time, 22:14:00Z, which was earlier than two of the files. Judgments cover the whole changed area, including the 25-8 face inside it, the 30-7 rear foot and the inherited faults listed below; other hands and feet, other faces and full-picture anatomy were not checked.

25-8 v013 and 30-7 v019 were inspected at 3x by Claude (nara-repair-a, relaunched worker), who gave the times below to the minute. The review-fix session later compared both with their bases at 4x to 5x. The faults listed below include what that later look showed.

25-8 v014 was inspected at 4x to 8x and v015 at 4x to 14x by the same worker, who gave the times below to the minute. The review-fix session later viewed v008, v014 and v015 side by side at 4x and 14x, at about 23:53Z. That look confirmed the v014 damage and the v015 repair described below. A second look at 9x to 14x, at about 23:55Z, covered both copied areas and found the changes outside the ordered repair that are listed for v014 and v015.

25-6 v015 and 25-7 v009 and v010 were first inspected at 4x by Codex (nara-repair-a), which made them. Those records used one shared time, 2026-12-25T00:25:15Z. The review-fix session then opened each exact file whole and enlarged its edited areas 6x to 10x; the times below were logged separately, after each picture was viewed and before the next was opened. Each has its own repair report: `d025-s006-landscape-v015-repair-report.md`, `d025-s007-landscape-v009-repair-report.md` and `d025-s007-landscape-v010-repair-report.md`.

25-6 v016 and 52-2 v010 and v011 were first inspected by Codex (nara-repair-a), which made them. Those records used one shared time, 2026-12-25T01:45:07Z. A later review-fix session (Claude) opened each exact file whole and enlarged it 2x to 9x; the times below were logged separately, after each picture was viewed and before the next was opened. Reports: `d025-s006-landscape-v016-repair-report.md` and `d052-s002-landscape-v010-v011-repair-report.md`.

25-6 v017 was opened whole and enlarged 4x to 14x by the review-fix session (Claude), and its time below was logged after viewing. Report: `d025-s006-landscape-v017-repair-report.md`.

| File | SHA-256 | File written (UTC) | Inspected (UTC) |
|---|---|---|---|
| `artifacts/d025/s008/landscape/candidate-v012.png` | `f4d51fc330ba921c1c812bf478a2a27376373ada5139d5686cb9bcb7f977b2eb` | 2026-12-24T22:11:53Z | 2026-12-24T22:50:35Z |
| `artifacts/d025/s009/landscape/candidate-v008.png` | `3756bedb0a7ec678addd5cf67af2856ca82fcb5718332b1c8ad7c049cc2bc0dd` | 2026-12-24T22:16:17Z | 2026-12-24T22:50:39Z |
| `artifacts/d027/s007/landscape/candidate-v007.png` | `01cdafddd25a1cd2c747c9da588ca4184cfb9645da5fc8bfc61b9e660e360ef9` | 2026-12-24T22:14:49Z | 2026-12-24T22:50:42Z |
| `artifacts/d030/s007/landscape/candidate-v017.png` | `96f3876aada21f1a91f49ff62429e93dc05912ff00c877cfa8f71aeb43fe3b1b` | 2026-12-24T22:10:43Z | 2026-12-24T22:51:04Z |
| `artifacts/d025/s008/landscape/candidate-v013.png` | `6ae832a290039fff6e2a2642d21206cadc14076d4b9ab239cc99af03d6aed169` | 2026-12-24T23:00:46Z | 2026-12-24T23:21:00Z |
| `artifacts/d025/s008/landscape/candidate-v014.png` | `f758df077c8ffd6931a50508e3949bf1409105229659292adf278843ac795662` | 2026-12-24T23:47:41Z | 2026-12-24T23:48:00Z |
| `artifacts/d025/s008/landscape/candidate-v015.png` | `60eadcd8ac895c6a8dd8e943998909ed6e39992035a67ba2e47a82b8ebf7e422` | 2026-12-24T23:51:53Z | 2026-12-24T23:52:00Z |
| `artifacts/d030/s007/landscape/candidate-v019.png` | `bb310f8a1a4c982cdd4a5aa55dabec4d90763f884ed806dc1951e37922428933` | 2026-12-24T23:03:38Z | 2026-12-24T23:24:00Z |
| `artifacts/d025/s006/landscape/candidate-v015.png` | `548c235392d75e1d39454a565a6d87d423a70ca5aa26efbc49179aec9bdd3d4f` | 2026-12-25T00:21:17Z | 2026-12-25T00:44:47Z |
| `artifacts/d025/s007/landscape/candidate-v009.png` | `4096cf05d23af279768e58d7fa4b96d413af24ce925e3d405cea20820fcfd9de` | 2026-12-25T00:22:21Z | 2026-12-25T00:44:57Z |
| `artifacts/d025/s007/landscape/candidate-v010.png` | `8e032098a3f33a90f6ddd58d17fa17e16f50c2fe03cd13ae0c110e03818846d5` | 2026-12-25T00:23:14Z | 2026-12-25T00:45:08Z |
| `artifacts/d025/s006/landscape/candidate-v016.png` | `7dd80258088c6e7739a62b6b1b15c07ed8fe312d5dfba4b637a766794fe614aa` | 2026-12-25T01:35:08Z | 2026-12-25T02:06:15Z |
| `artifacts/d052/s002/landscape/candidate-v010.png` | `6b70ddfe4196453d06cf7d50ad3d6b19b4526e2a6ad668b06fca55c44c9e4058` | 2026-12-25T01:36:54Z | 2026-12-25T02:06:44Z |
| `artifacts/d052/s002/landscape/candidate-v011.png` | `048b9641b9b352edb28ad05fc9ddd7eb23fac8d048ba0b64966e011db979e77e` | 2026-12-25T01:38:53Z | 2026-12-25T02:07:09Z |
| `artifacts/d025/s006/landscape/candidate-v017.png` | `8306c265b912167e37c3cb9e4d02b14623f283f2d603be785bac4986c9aa2519` | 2026-12-25T02:06:04Z | 2026-12-25T02:12:20Z |

- **25-6 v015, rejected:** only three full fingers and a thumb are clearly drawn. Between the first and second fingers there is a cut-off, half-transparent grey claw with a sliver of finger behind it, about x 890-905, y 520-560. The upper gold necklace strands at Hiranyakashipu's neck, about x 957-1010, y 525-550, are gone, and an extra red mark appears on the chest near (908,565). The soft bracelet boundary that the producer noted is minor beside these.
- **25-6 v016, Firstmate's final choice for owner review (`data/nara-fixes/review-19-finals-sent.md`); one independent checker failed it:** the ghost claw of v015 is still there, about x 890-897, y 533-561. The copy removed a small red-and-white speck by the wound, which is also in v011, and left a flat patch with a thin red line near x 893-894, y 576-580. The lost necklace strands and the extra red mark of v015 also remain.
- **25-6 v017, rejected; no independent check made:** a second pixel copy from v015. The ghost claw is still there, and the copy added a hard black vertical stripe at about x 891-893, y 541-555. The lost necklace strands and the extra red mark of v015 also remain.
- **25-7 v009, rejected:** the doubled lower claw and the nub on the viewer-left hand are gone, but the viewer-right lower hand is still thin. v010 supersedes it.
- **25-7 v010, interim candidate:** made from v009 by redrawing the viewer-right lower claw hand. The claws on both lower hands are separate and both wrists connect. One independent check passed it. Open for the owner: each lower claw hand has four digits in total, with no fifth digit or thumb shown or visibly hidden, while the plan forbids missing digits; the third claw of the viewer-left hand has a soft, smeared tip near (294,385), also in v009; and only about four toes can be made out on the viewer-right foot, about x 730-770, y 525-540, which the edit did not touch.
- **25-8 v009, v010 and v011, all rejected:** these have no record of their own. The previous worker's notes give seams as the reason for v009 and v010, and say that two of the three tries regenerated the scene, without naming which two. No separate reason was recorded for v011. The review-fix session's look at 5x found the following:
  - **v009:** the lotus, scroll and pot hands are all clean, and the independent checker remarked that it looks better than v013. But Brahma has five hands: two joined, lotus, scroll and pot. That is one arm too many. v008 has the correct four: two joined, lotus and scroll, with the pot resting at the hip and no hand on it.
  - **v010:** the new scroll and hand sit over the old scroll, which still shows at the left, with a pale smear at the wrist. The lotus hand looks the same as in v008.
  - **v011:** the original's lap arm and a faded pot hand show beside the joined hands, and the edges around them are ghosted.
- **25-8 v012:** the scroll and the hand around it read clearly. Semi-transparent second finger outlines remain left of the lotus hand, and there is a smear to its right. The lotus stem does not match: it is pale cream above the fist and bright green below it. The scroll forearm's lower outline fades out in mid-air near (1450,405) and does not reach the body, so the arm is open there. That line is the arm's own edge, not a stray mark. A separate short, faint stray stroke lies beside it near (1447,402). The edit also adds a gold bangle to each of these two wrists.
- **25-8 v012, changes outside the ordered repair:** Brahma's right-hand face was altered, and the pale spot at its lips is gone and the lip line is softer. The stepped ledge on the pillar behind the scroll is erased, as is the small ledge beside the lotus wrist. The lower petals of the green flower are faded. Low-level changes also reach the praying attendant's arm.
- **25-8 v012, standing:** rejected for these faults, not for its try count. v008 stays accepted, with its face, pillar, flower and attendant unchanged.
- **25-8 v014, rejected (plain pixel work, no image model):** made from v008 by copying only Brahma's lotus hand with its lotus and the scroll hand with its scroll from v009, through a soft mask over two boxes, (1343,338)-(1392,424) with the part above y 372 cut at x 1376 to keep Brahma's left face out, and (1425,335)-(1476,404), limited to pixels that differ between v008 and v009. The pot hand was not copied, and Brahma has the correct four arms. But the copy damaged the place where the scroll arm meets the praying arm. The praying arm's dark outline is broken at about x 1441-1444, y 401-404. A stray crease from v009's pot arm crosses the elbow near x 1431-1437, y 402-403. The gold cloth outline is damaged at about x 1435-1449, y 399-409, where a stray stroke and a speck had been painted out. The copy also changed things outside the ordered repair: the dark upper outline of the orange cloth corner at Brahma's knee, about x 1351-1362, y 422-428, is thinned and fades out; the wall stones at about x 1345-1363, y 409-424 are redrawn; a small stone piece behind the scroll arm near (1441,385) is gone; and both repaired wrists have a gold bangle where v008 shows no clear one.
- **25-8 v015, interim candidate (plain pixel work, no image model):** made from v014 by restoring v008's pixels through a soft mask in two boxes: x 1428-1458, y 403-422 for the praying arm and the gold cloth outline, and x 1435-1444, y 397-410 for the praying arm's outline above it. The praying arm's outline now runs unbroken from the elbow to the hip, the stray crease is gone and the gold cloth outline on that side is back. Brahma has four arms: the two joined praying arms, the lotus arm and the scroll arm; the pot rests at the hip with no hand. The lotus hand grips the stem and the scroll hand holds the scroll, but fingers cannot be counted with certainty at this size. A small notch remains near (1446,399), where the scroll forearm's outer outline breaks for a pixel or two before it meets the praying arm (minor, for the owner to judge). As in v014, the soft edge changed 131 pixels (largest difference 58 over three channels) in (1376,337)-(1382,370), which touches Brahma's left face, so that face is not strictly pixel-identical to v008. Changes outside the ordered repair remain open, carried over from v014: the dark upper outline of the orange cloth corner at Brahma's knee, about x 1351-1362, y 422-428, is thinned and fades out; the wall stones at about x 1345-1363, y 409-424 are redrawn; a small stone piece behind the scroll arm near (1441,385) is gone; and both repaired wrists have a gold bangle where v008 shows no clear one. A small grey smudge also remains at the scroll forearm tip near (1444,401). One independent check passed the picture without mentioning these changes; the owner should judge them.
- **25-8 v013, rejected; the independent checker failed it:** the scroll and lotus hand came across from original v006, but so did the original's lap arm with its open hand and a ghost forearm over the praying arms. Brahma now reads as having five arms. The elbow of the praying arm is cut away, a seam crosses the thigh, and a patch fades out at the devotee's arm. The green flower is cut off at the patch edge, Brahma's right-hand face is altered, and the pillar ledge on the scroll side is changed.
- **25-9 v008, rejected:** four fingertips and a thumb can be counted; v006 shows three fingertips and a thumb, with the little finger hidden as in the original. The two left fingertips are doubled, and there is a brown smudge below the third.
- **27-7 v007:** the faded pink-to-blue wrist seam is gone, with no ghost or detached stroke seen. A firm dark line now closes the base of the palm. The palm creases were redrawn slightly, and low-level changes reach the bangles and the nearby background.
- **30-7 v017, rejected:** five toes with five nails can be counted, and no ghost or seam was seen at the edge of the area. However, both feet point right, and both now have the little toe nearest the viewer and the big toe farthest, so the figure has two right feet. The rear foot is unchanged from v014. In v014 the front foot had its big toe nearest, which is correct for the left foot. The nails also do not match: all five on the new foot are cream, while the rear foot's four smaller nails are bluish.
- **30-7 v019, candidate; the independent checker passed it:** five toes with five bluish nails, big toe nearest the viewer, as a left foot should be. The heel outline is slightly heavier than in v014. One finding stays open for the owner: the ground above and right of the toes, about x 825-875, y 830-875, has lost its line texture and reads as a flat orange patch, and the foot's blue is flatter and more saturated than in v014.

Faults inherited from the base pictures, still open for the owner because the edits did not touch them:

- **25-6 v015, v016 and v017**, from `D025-S006-v011-VISUAL-REVIEW`: Narasimha has eight arms; his contract and the plan allow two outside stanza 4. This also applies to v011 and Firstmate's final choice v016; owner review of the plan and contract departure remains open.
- **25-7 v009 and v010**, from the v004 record, because v006 was edited from v004 and has no record of its own: the dense crowd's anatomy needs a human look (`D025-S007-v004-VISUAL-REVIEW`), and the plan wants small, distant asuras and leaves Hiranyakashipu out of the cast (`D025-S007-v004-SCENE-CONTRACT`). The same eight-arm departure applies here too, though the v004 record did not raise it.
- **25-8 v012, v013, v014 and v015**, from `D025-S008-v008-ARM-COUNT`: Narasimha has eight arms; his contract and the plan allow two.
- **25-9 v008**, from `D025-S009-v006-ARM-COUNT`: the same eight-arm departure.
- **27-7 v007**, from `D027-S007-v005-VISHNU-PRESENCE`: a four-armed Vishnu appears, but the plan and scene contract name only Kurma.

The limits recorded for these bases also carry over to the new versions.

The `artifacts/` paths are the project's canonical candidate paths and are ignored by git. Byte-identical copies of the earlier files were placed there in the review worktree; this was not done for 25-6 v015, v016 and v017, 25-7 v009 and v010, 25-8 v015, or 52-2 v010 and v011. The working originals are under `/home/gehariharan/firstmate-nara/data/nara-fixes/out/dNNN/sNNN/`, and must be copied to the same `artifacts/` paths in any other checkout that needs them.

## Interim standing

INTERIM: 25-7 v010 and 25-8 v015 each passed one independent check and Firstmate accepted them. Firstmate's final choice for 25-6 is v016, replacing v011 for owner review (`data/nara-fixes/review-19-finals-sent.md`). One checker failed v016 for its faint sliver beside the first claw; Firstmate accepts the sliver as invisible at page size and prefers v016's four clean claws over v011's three claws and no thumb. v017 is rejected. Owner review remains open; this is not art approval.

| Picture | Interim final name | Standing |
|---|---|---|
| 25-6 | v016 | Firstmate's final choice for owner review (`data/nara-fixes/review-19-finals-sent.md`); one checker failed the faint claw sliver, which Firstmate accepts at page size because v016 has four clean claws versus v011's three claws and no thumb. v017 is rejected. The wound-speck patch and collateral changes remain for owner review; no book or site replacement before owner decision. |
| 25-7 | v010 | One independent check passed and Firstmate accepted it; owner review open; four-digit claw hands, claw smear and far-foot toes open for the owner |
| 25-8 | v015 | One independent check passed and Firstmate accepted it; owner review open; changes outside the ordered repair open for the owner |
| 25-9 | v006 | Kept as in the original; no tries left |
| 27-7 | v007 | Repair candidate; independent check passed |
| 30-7 | v019 | Repair candidate; independent check passed, ground patch open for the owner |
| 52-2 | v011 | Firstmate's final choice, a recomposed picture; v011 replaces nothing until the owner decides; owner review open |
| 53-6 | v041 | Firstmate's final choice, work stops; the far-right jackal shows no tail; owner review open |
| 28-7 | v020 | Independent check passed; Firstmate's final choice; owner review open |

- 25-8: Firstmate accepted v015 after one independent check. The cloth-corner outline, wall stones, missing stone piece, grey smudge, notch and repaired-wrist bangles are open for the owner; v008 stays until the owner decides.
- 25-6: Firstmate's decision of 2026-12-25 02:40Z (`data/nara-fixes/review-19-finals-sent.md`) makes v016 the final choice for owner review, replacing v011. The checker failed v016 for the faint sliver beside the first claw; Firstmate accepts it as invisible at page size because v016 shows four clean claws while v011 has three claws and no thumb. v017 is rejected because the sliver remains and a black stripe was added. The wound-speck patch, lost necklace strands, extra red mark, eight-arm departure and limits remain disclosed for the owner's before-and-after review. Nothing is replaced before the owner decides.
- 25-7: Firstmate accepted v010 after one independent check. The four-digit claw hands, the smear and the far foot are open for the owner; v006 stays until the owner decides. No image try remains.
- No further try is wanted for 27-7 or 30-7.

All tries remain beside their bases under their own version numbers. These are local candidates only. No art approval manifest, master, review-site selection, source content, published preview or book image was replaced.

## Later decisions

Firstmate's decisions of 2026-12-25 02:02Z on 52-2, 53-6 and 28-7 are in `data/nara-fixes/review-18-last-decisions.md`. The later 25-6 decision, of 02:40Z, is in `data/nara-fixes/review-19-finals-sent.md`. The owner has not decided on any of these pictures, and nothing is replaced until then. The review site still selects the older pictures: 25-6 v007, 25-7 v003, 25-8 v006, 52-2 v002, 53-6 v005 and the original 28-7 picture (`artifacts/d028/s007/landscape/v002/candidate.png`). Where this report says that a version stays, it means Firstmate's accepted candidate, not the site's selection.

- **25-6: v016 is final** for owner review, replacing v011. Sources: `data/nara-fixes/review-19-finals-sent.md` (2026-12-25 02:40Z) and `data/nara-fixes/final-book-pictures.md`, line 4. They supersede the 02:02Z note, which left 25-6 as then written, with v011 kept. Those files do not give the reason; it came in a direct message from Firstmate (inbox message 046, 2026-12-25T02:40:17Z): the faint sliver is invisible at page size, and v016's four clean claws are better than v011's three claws and no thumb. One independent checker failed v016 for that sliver, and owner review stays open. Details: `d025-s006-landscape-v016-repair-report.md`.
- **52-2: v011 is final**, recorded as a recomposed picture. v011 replaces nothing until the owner decides. Firstmate compared it with v009: the scene, Krishna's pose and the cave are the same in meaning, and the small redraw of trees, cave and face is accepted. The independent check (section C) found the figures clean, but failed v010 and v011 on the order to keep Krishna and the scenery the same. v010 is rejected. The gold on the foreground boy's wrist was already in v009; v010 reshaped it into a thin, broken band and v011 kept a smaller, fainter remnant. It stays open with the toe and overlapping-digit counts. Both tries were Codex native ImageGen whole-image edits, and none remains; they bring the recorded total to 12, over the four-per-tool limit. Details: `d052-s002-landscape-v010-v011-repair-report.md`.
- **53-6: v041 is final and work stops.** The far-right jackal shows no tail. v042 is rejected: the checker found its new jackal a twin of the running one, its muzzle touching a palm frond, and a pale cut rim around it. The checker did not check v041 on its own and recommended v008; Firstmate chose v041. v008 was Firstmate's earlier accepted candidate. Details: `d053-s006-v041-pixel-repair-review-v001.md` and `d053-s006-v042-pixel-repair-review-v001.md`.
- **28-7: v020 is final** and passed the independent check. v007 was Firstmate's earlier accepted candidate. Details: `d028-s007-v020-pixel-repair-review-v001.md`.
