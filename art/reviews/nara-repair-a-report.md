# Narayaneeyam repair A hand and foot review

INTERIM: independent checker pass pending; not final

The independent checkers have not yet looked at these repaired pictures. Nothing below is a clearance or an approval. Firstmate has accepted this change going in as interim before that pass; the pass follows it and is still required.

## Scope

This report covers 25-6, 25-7, 25-8, 25-9, 27-7 and 30-7. The other ordered pictures, 32-2, 32-8, 32-10, 34-3, 34-4, 34-9, 34-10 and 57-1, are handled by the parallel lane `fm/nara-repair-b` in its own records. Their outcomes are not stated here.

## Comparison sheet

`/home/gehariharan/firstmate-nara/data/nara-fixes/sheets/nara-repair-a-now-repaired.jpg` (SHA-256 `958c5ea19306cad4811fa61a9e9f27e8928e20a63c70df4dc3b44b8e3257bc3a`) shows each base beside the latest try. Each crop contains the whole changed area:

| Picture | Shown | Crop on both sides (x, y) |
|---|---|---|
| 25-6 | v011 / v014 | (850,435)-(1050,590) |
| 25-7 | v006 / v008 | (245,300)-(420,455) |
| 25-8 | v008 / v012 | (1321,324)-(1507,438) |
| 25-9 | v006 / v008 | (433,328)-(626,455) |
| 27-7 | v005 / v007 | (662,258)-(781,380) |
| 30-7 | v014 / v017 | (707,810)-(880,916) |

The sheet labels 25-6 v014, 25-7 v008, 25-9 v008 and 30-7 v017 as rejected, 25-8 v012 as over the four-try limit and not eligible, with faults open, and 27-7 v007 as an interim repair.

## Measured changes

Dimensions are 1672x941, except 25-7 v006, v007 and v008, which are 1671x941. Each try has the same dimensions as its base. The original mask files were not kept. The bounds below are the bounding box of every RGB pixel that differs from the base, with exclusive right and lower edges; pixels outside each box are identical to the base.

| Picture | Base | Try | Changed pixels | Changed area |
|---|---|---|---:|---|
| 25-6 | v011 | v012 | 17,628 | (860,460)-(1040,575) |
| 25-6 | v011 | v013 | 14,503 | (869,452)-(1021,577) |
| 25-6 | v011 | v014 | 15,950 | (862,443)-(1022,580) |
| 25-7 | v006 | v007 | 15,383 | (253,310)-(409,448) |
| 25-7 | v006 | v008 | 11,098 | (266,319)-(398,440) |
| 25-8 | v008 | v009 | 23,756 | (1314,310)-(1520,497) |
| 25-8 | v008 | v010 | 8,450 | (1311,321)-(1513,479) |
| 25-8 | v008 | v011 | 18,907 | (1315,320)-(1511,481) |
| 25-8 | v008 | v012 | 7,465 | (1331,334)-(1497,428) |
| 25-9 | v006 | v007 | 11,587 | (438,341)-(610,438) |
| 25-9 | v006 | v008 | 12,949 | (443,338)-(616,445) |
| 27-7 | v005 | v006 | 78 | (700,328)-(734,341) |
| 27-7 | v005 | v007 | 6,224 | (678,273)-(765,365) |
| 30-7 | v014 | v015 | 24,518 | (711,780)-(914,931) |
| 30-7 | v014 | v016 | 204 | (815,851)-(856,871) |
| 30-7 | v014 | v017 | 9,404 | (717,820)-(870,906) |

## Attempts and outcomes

Firstmate's decision: the limit is per picture, counting all tools together. It is four tries each for 25-6, 25-7, 25-8, 27-7 and 30-7, and two for 25-9.

ImageGen output paths are relative to `/home/gehariharan/.codex/generated_images/`.

| Picture | Tries by tool | Result |
|---|---|---|
| 25-6 | ImageGen 3: v012, v013, v014 | All rejected; v011 stays. v011's right claw hand shows only three clawed digits and no thumb. v014 remains rejected for soft/doubled outlines. Three of four tries are used. |
| 25-7 | ImageGen 2: v007, v008. Plain pixel: 1 reported, no output file kept | All rejected; v006 stays. v007 misplaced hand pieces and v008 left soft doubled outlines at the thumb and wrist. In v006 the two lowest claws are still crowded onto one digit, and a misplaced nub sits beside the bangles. Two tries are confirmed by files; the reported third is not. |
| 25-8 | ImageGen 3: v009, v010, v012. Plain pixel 2: the registration try and v011 | Five tries, which is over the four-try limit. Work on 25-8 has stopped. v008 stays the accepted candidate and 25-8 is not repaired. v012 is outside the limit and not eligible; its faults are listed below for the record. In v008 the lotus fingers are not separate, and the scroll is a shapeless form merged with the hand. |
| 25-9 | ImageGen 2: v007, v008 | v006 shows the original's three fingertips with the little finger hidden; v008 shows four fingertips plus thumb, but has doubled fingertips on the two left fingers and a brown smudge below the third. Keep v006; v008 is not clearly better overall. This is Firstmate's decision, and both allowed tries are used. |
| 27-7 | ImageGen 3: two earlier outputs that were not kept as candidates, then v007. Plain pixel 1: v006, rejected | v007 is the interim repair candidate. All four tries are used. |
| 30-7 | ImageGen 2: v015, rejected, and v017, rejected. Plain pixel 1: v016, rejected | v017 is also rejected: it gives the figure two right feet. v014 stands, and its front toes still cannot all be counted. Three of four tries are used. |

- **25-7 base:** v006 (SHA-256 `f3742b6143e527a6e011fbc0c153fb0a89f3e1c743dc891debd3f84f039ea57b`) is an ImageGen edit of v004, written at 18:04:32Z before this repair round. It is the base, not a rejected try from this round. The earlier report named a "PIL v006 retouch"; no such separate file was found, so that try cannot be checked.
- **25-8 counts:** ImageGen v009, v010 and v012 are three tries; the plain-pixel registration try and v011 are two. That is five for this picture against a limit of four, so the limit was passed. No separate file was kept for the registration try. The cleanup planned earlier is dropped, and no further try will be made.
- **25-6 and 25-7, tries left:** 25-6 has one try left. 25-7 has two left by the files, or one if the reported plain-pixel try, which has no file, was really made. That count must be settled before a second new 25-7 try. The remaining tries come after the Codex window resets at 00:14Z; none is made before then.
- **25-8 raw outputs:** three were found: `01a2a9f5-6b7b-7af3-9ce2-2dd10ade1783/exec-923ed49b-223a-4561-9108-6a1128d632cc.png`, `01a2a9f5-6b7b-7af3-9ce2-2dd10ade1783/exec-4e568247-5ade-4f06-b74b-2a13fc768397.png` and `01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-f33154bd-65f3-4682-ab89-303a19ac06b8.png`. The last is the source of v012.
- **27-7 raw outputs:** `01a2a9ff-3098-76e2-83bf-675501608005/exec-4747cdb4-4d87-4ec0-a65f-53ba7baf1eab.png`, `01a2a9ff-3098-76e2-83bf-675501608005/exec-01eab767-c599-4249-b977-6e40e2c8084b.png` and, for v007, `01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-28287100-b623-442e-8ad0-b2f579adbb0d.png`.
- **30-7 raw outputs:** v015 `01a2a9ff-3098-76e2-83bf-675501608005/exec-7e51d8b0-1f8a-44c1-b594-eb959508cf80.png`; v017 `01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/exec-3bf5a19e-6d5a-477e-a0e1-ee747ec32ee8.png`.
- **Other raw outputs**, all in `01a2aa0b-d73e-77c0-bf8f-49edcf5df68f/`: 25-6 v012 `exec-2c5b8fdb-c128-44c7-b48c-c7c755b343be.png`, v013 `exec-8d146b4d-018a-4e4d-bd39-4b4c2e411b0a.png`, v014 `exec-27d45688-5ef2-4a24-9784-490da27eecf7.png`; 25-7 v007 `exec-8eab3cc1-0fea-4bab-a00d-4bbdbe0e9d1d.png`, v008 `exec-6d2a1cc4-a4b0-44eb-af4e-c7353489960b.png`; 25-9 v007 `exec-de81f9c7-bdf0-406f-923f-bee273df6b26.png`, v008 `exec-84cb2b46-097e-4351-b512-cc3b1d64b370.png`.

## Reinspection of the four recorded files

Reviewer: Claude (no-mistakes review-fix session). This is not the independent checker pass. Each exact file was opened whole at 1672x941, and its edited area was compared with the base at 5x to 9x enlargement. All four files were then enlarged again for this version of the report, at 3x to 7x beside the base and a map of the changed pixels. The enlargements were made together, then viewed one at a time. Each time shown was logged separately, after that picture was viewed and before the next was opened, and all are later than the files. For 30-7 the view covered both feet. The first records used one shared time, 22:14:00Z, which was earlier than two of the files. Judgments cover the whole changed area, including the 25-8 face inside it, the 30-7 rear foot and the inherited faults listed below; other hands and feet, other faces and full-picture anatomy were not checked.

| File | SHA-256 | File written (UTC) | Inspected (UTC) |
|---|---|---|---|
| `artifacts/d025/s008/landscape/candidate-v012.png` | `f4d51fc330ba921c1c812bf478a2a27376373ada5139d5686cb9bcb7f977b2eb` | 2026-12-24T22:11:53Z | 2026-12-24T22:50:35Z |
| `artifacts/d025/s009/landscape/candidate-v008.png` | `3756bedb0a7ec678addd5cf67af2856ca82fcb5718332b1c8ad7c049cc2bc0dd` | 2026-12-24T22:16:17Z | 2026-12-24T22:50:39Z |
| `artifacts/d027/s007/landscape/candidate-v007.png` | `01cdafddd25a1cd2c747c9da588ca4184cfb9645da5fc8bfc61b9e660e360ef9` | 2026-12-24T22:14:49Z | 2026-12-24T22:50:42Z |
| `artifacts/d030/s007/landscape/candidate-v017.png` | `96f3876aada21f1a91f49ff62429e93dc05912ff00c877cfa8f71aeb43fe3b1b` | 2026-12-24T22:10:43Z | 2026-12-24T22:51:04Z |

- **25-8 v012:** the scroll and the hand around it read clearly. Semi-transparent second finger outlines remain left of the lotus hand, and there is a smear to its right. The lotus stem does not match: it is pale cream above the fist and bright green below it. The scroll forearm's lower outline fades out in mid-air near (1450,405) and does not reach the body, so the arm is open there. That line is the arm's own edge, not a stray mark. A separate short, faint stray stroke lies beside it near (1447,402). The edit also adds a gold bangle to each of these two wrists.
- **25-8 v012, changes outside the ordered repair:** Brahma's right-hand face was altered, and the pale spot at its lips is gone and the lip line is softer. The stepped ledge on the pillar behind the scroll is erased, as is the small ledge beside the lotus wrist. The lower petals of the green flower are faded. Low-level changes also reach the praying attendant's arm.
- **25-8 v012, standing:** these faults stay open on the record, but v012 is over the try limit and will not be cleaned up. v008 stays accepted, with its face, pillar, flower and attendant unchanged.
- **25-9 v008, rejected:** four fingertips and a thumb can be counted; v006 shows three fingertips and a thumb, with the little finger hidden as in the original. The two left fingertips are doubled, and there is a brown smudge below the third.
- **27-7 v007:** the faded pink-to-blue wrist seam is gone, with no ghost or detached stroke seen. A firm dark line now closes the base of the palm. The palm creases were redrawn slightly, and low-level changes reach the bangles and the nearby background.
- **30-7 v017, rejected:** five toes with five nails can be counted, and no ghost or seam was seen at the edge of the area. However, both feet point right, and both now have the little toe nearest the viewer and the big toe farthest, so the figure has two right feet. The rear foot is unchanged from v014. In v014 the front foot had its big toe nearest, which is correct for the left foot. The nails also do not match: all five on the new foot are cream, while the rear foot's four smaller nails are bluish.

Faults inherited from the base pictures, still open for the owner because the edits did not touch them:

- **25-8 v012**, from `D025-S008-v008-ARM-COUNT`: Narasimha has eight arms; his contract and the plan allow two.
- **25-9 v008**, from `D025-S009-v006-ARM-COUNT`: the same eight-arm departure.
- **27-7 v007**, from `D027-S007-v005-VISHNU-PRESENCE`: a four-armed Vishnu appears, but the plan and scene contract name only Kurma.

The limits recorded for these three bases also carry over to the new versions.

The `artifacts/` paths are the project's canonical candidate paths and are ignored by git. Byte-identical copies were placed there in the review worktree. The working originals are under `/home/gehariharan/firstmate-nara/data/nara-fixes/out/dNNN/sNNN/`, and must be copied to the same `artifacts/` paths in any other checkout that needs them.

## Interim standing

INTERIM: independent checker pass pending; not final

- Interim repair candidate: 27-7 v007.
- Over the try limit and stopped: 25-8. The accepted candidate remains v008, unrepaired; v012 is not eligible.
- Also unrepaired and kept as they are, with the faults listed above: 25-6 v011, 25-7 v006, 25-9 v006 (little finger hidden, as in the original) and 30-7 v014 (front toes not all countable).
- Later follow-up for 30-7: v014 stays the standing picture and one try, the last of four, remains. It is made only after this change's pull request. Use a pixel copy if the original or an earlier version has a clean front foot in the same place, with a soft edge and matched skin colour; otherwise use one Codex crop edit. The result must be a left foot with the big toe nearest the viewer, five toes, and bluish nails like the rear foot.
- Later follow-up for 25-6 and 25-7: their remaining tries, counted above, after the Codex window resets at 00:14Z.

All tries remain beside their bases under their own version numbers. No art approval manifest, master, source content, published preview or book image was replaced.

## Interim follow-up (24 Dec 2026, after the Codex allowance stopped)

Image-model outputs only count towards a picture's try limit; pixel copies do not.

| Picture | New version | Base | Tool | Result |
|---|---|---|---|---|
| 25-8 | v013 | v008 | PIL pixel copy from original v006, no image model | Rejected on my 3x check: ghost outline ring left of the lap hand and haze round the attendant's arm. Changed pixels lie in x 1333-1499, y 350-439 only. v008 stands. Image-model count 3 or 4 (uncertain, see the v013 record); no more image-model tries per firstmate. |
| 30-7 | v019 | v014 | Codex ImageGen crop edit with soft-mask blend (output exec-c75ab446, saved 23:03) | Five toes, big toe nearest the viewer, no seam or ghost at 3x; changed pixels in x 714-873, y 818-908 only. Candidate for owner review, independent check pending. Image-model count 4 (v015 attribution uncertain, v017, v018, v019); limit reached. |

25-6 and 25-7 still have image-model tries left (25-6 used 3 of 4, 25-7 used 2 of 4 image-model outputs plus one PIL try). They will be made after the Codex allowance returns, and are not part of this change. Every candidate listed here is a review candidate beside its original; nothing in the book was replaced.
