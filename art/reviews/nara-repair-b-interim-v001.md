# Hand and foot repairs, D032 / D034 / D057: summary (INTERIM)

INTERIM. Nothing here is final visual clearance or art approval. The producer's viewing was limited to focused target crops. Originals and base candidates are unchanged.

## Independent check

These are the verdicts of one checker on the four kept candidates (checker nara-recheck-book, 24 December 2026, `data/nara-recheck-book/report.md` in the external task folder, SHA-256 `8bf2cfbacf4df1809af7e572c1d5d6c57e01ab4162f0abcabdbd751ef0ef33ac`). The rejected tries were not given verdicts.

| Picture | Version | Verdict | Final version |
|---|---|---|---|
| D034 S010 | v004 | PASS: Rama's front foot has five toes, with no seam at the ankle and no ghost; his two hands on Jatayu and Lakshmana's hands and feet are unchanged from the base. | v004, repaired |
| D034 S009 | v010 | FAIL: the rear knee still shows a seam, a rounded grey patch with a visible edge cut into the yellow dhoti; the outlines of both legs are orange and dotted; a small orange fragment sits at the standing knee. A pixel clean-up follows as a new version. | v004 (base) |
| D034 S004 | v004 | FAIL: a greenish-yellow haze remains under the arch and at the heel, and a faint brown ghost sits outside the toe outline at the left. A pixel clean-up follows as a new version. | v002 (base) |
| D032 S010 | v017 | FAIL: the hand has a thumb and three long fingers (four digits), and the thumb looks detached; ghost streaks sit across the yellow cloth and on the wrist, and a blurred smear sits below the wrist. | v010 (base) |

## Unresolved

| Picture | Retained version | Image-model outputs used | Pixel tries made (not counted) | What is still wrong |
|---|---|---|---|---|
| D032 S008 | v006 | 4 of 4 | 0 | The musicians' hands are muddy and merge with the armlet and gold blob. |
| D034 S009 | v004 | 4 of 4 | 5 (v006–v010) | v004 still has an orange patch and a seam on the running Rama's legs. v010 removes the broad orange patch but failed the independent check: a rear-knee seam and dotted orange outlines. A pixel clean-up follows as a new version. Firstmate asked for both legs one even blue; v010 makes them one even warm grey (127,110,78). Grey matches his feet and the rest of his skin, while the original's lower legs are yellow-orange. Whether grey is acceptable is firstmate's call; pending. |
| D034 S003 | v005 | 1 of 2 | 0 | Rama's drawing hand shows only four clear digits. His viewer-left foot also shows four toes, not five (open finding in the v005 record; no try has been made on it). |
| D034 S004 | v002 | 0 | 2 | v002 has a smear at the toes of Kaikeyi's left foot. v004 removes it but failed the independent check: a greenish-yellow haze under the arch and at the heel, and a faint brown ghost outside the toes. A pixel clean-up follows as a new version. The original draws this foot with four toe shapes; the v002 record of five toes conflicts with that. |
| D032 S010 v010 | v010 | 1 of 2 in this task | 0 | Brahma's book-support hand has merged fingers, as in the original. v017 failed the independent check. Later tries, the current fault reading and the decision to keep this version: `d032-s010-v024-repair-rejected-v001.md`. |
| D032 S010 v015 | v015 | 1 of 2 in this task | 0 | Brahma's book-support hand has merged fingers. Later tries, the current fault reading and the decision to keep this version: `d032-s010-v024-repair-rejected-v001.md`. |
| D032 S002 | v002 | 1 of 2 | 0 | The far foot has four toes. |
| D057 S001 | v007 | 1 of 2 | 0 | Krishna's raised rear foot shows four toes, as in v006. The earlier v007 pass, which recorded five, is disputed; its verdict text is kept and a clearance blocker is now on that record. |

The original records (D057 S001 v006, D034 S004 v001) predate the 2026-12-24 independent hand check and are left unchanged; that check found Krishna's raised rear foot in 57-1 has four toes in v006 too, and found Kaikeyi's foot in 34-4 v001 drawn with four toe shapes (style, same as the original). No selection changes in this work.

Firstmate's final written rule (`data/nara-fixes/review-13-plan-and-limit.md`, 24 December 2026, external task folder): the limit counts image-model outputs; plain pixel copying from the original or an earlier version does not count, and D034 S009 is explicitly allowed that copy. Where the tables below say "PIL restoration N of 4", N only numbers the pixel try.

Image-model outputs count generations; blending a generated crop into the base is not a separate try. For D034 S009, firstmate's count of 4 is three rejected ImageGen crops plus v005. The v005 report and the producer's final report call v005 a PIL recolour, which would make it 3; the difference is not resolved here.

After this run's PR, D032 S002 and D057 S001 may each have one final try (2 of 2), kept only if clearly better. D034 S004 pixel-only try 2 of 4 was made after the PR and failed the independent check; v002 is retained. Pixel clean-ups of D034 S004 and D034 S009 follow as new versions.

## Checked candidates and their open faults

- D032 S010 v017 (base v010): failed. Four digits with a detached-looking thumb, ghost streaks over the cloth and wrist, and a smear below the wrist.
- D034 S004 v004 (base v002): failed. Greenish-yellow haze under the arch and at the heel, and a faint brown ghost outside the toes.
- D034 S009 v010 (base v004): failed. A rear-knee seam and dotted orange outlines. In the producer's crops: orange-red fringes along both calves and the front knee, a thin broken outline under the rear calf, and a soft rear-knee edge with no ink line. Firstmate asked for both legs one even blue; v010 makes them one even warm grey (127,110,78). Grey matches his feet and the rest of his skin, while the original's lower legs are yellow-orange. Whether grey is acceptable is firstmate's call; pending.
- D034 S010 v004 (base v003): passed. No open hand or foot fault. The independent check covered hands, feet, arms and the repair edges; it did not report on faces, text or the wider scene, so the full rubric is not complete.

## Every numbered try

| Picture | Version | Base | Tool | Try number | Result |
|---|---|---|---|---|---|
| D032 S002 | v003 | v002 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 1 | Rejected: One foot has eight toe shapes, with a ghosted toe and a sole edge that fades out mid-foot; it is worse than v002. |
| D032 S008 | v007 | v006 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 4 for this picture (limit 4); blend 1 of 3 | Rejected: Muddy hand merged with the gold blob, a translucent neighbouring arm, and a visible change of composition. |
| D032 S008 | v008 | v006 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 2 of 4 for this picture (limit 4); blend 2 of 3 | Rejected: The armlet and gold blob still merge with the hand, and the instrument is lost. |
| D032 S008 | v009 | v006 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 4 of 4 for this picture (limit 4); blend 3 of 3. Generation 3 was rejected as a source crop and never became a candidate | Rejected: The gold blob is still merged and smeared, the neighbouring hand is unclear, and the instrument is lost. |
| D032 S010 | v016 | v010 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 1 of 2 | Rejected: The blend mask cut off part of the new hand, leaving a thumb, two clear fingers and a smudge. |
| D032 S010 | v017 | v010 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 2 of 2 (same generated crop as v016) | Failed the independent check; v010 retained: The original merged-finger hand is gone, but the new hand has four digits with a detached-looking thumb, and ghost streaks and a smear remain around it. |
| D032 S010 | v018 | v015 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 1 | Rejected: Rejected by the producer because five clear digits were not established; the later crop reading differs, so the count needs an independent look. |
| D034 S003 | v006 | v005 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 1 | Rejected: Old and new fingers overlap as translucent ghosts, and a fifth digit is not clearly established. |
| D034 S004 | v003 | v002 | PIL restoration from original-v001 inside a soft mask | PIL restoration 1 of 4 | Rejected: The original foot is restored cleanly, but the ankle join has a visible seam with dark blotches at the top and bottom, and the restored texture is coarser and yellower than the leg. The foot has four toe shapes, as in the original v001 drawing; the v002 record of five toes conflicts with that. |
| D034 S004 | v004 | v002 | PIL restoration from original-v001 inside a feathered polygon mask | PIL restoration 2 of 4 | Failed the independent check; v002 retained: The old toe smear is gone, but a greenish-yellow haze remains under the arch and at the heel, and a faint brown ghost sits outside the toe outline at the left. The foot has the original's four-toe shape; the v002 record of five toes conflicts with that. A pixel clean-up follows as a new version. |
| D034 S009 | v005 | v004 | PIL recolour inside a soft mask | PIL recolour 1 of 4 made; the limit counts image-model outputs only. Three separate ImageGen crops for this picture were also rejected and never became candidates. Firstmate's image-model count of 4 includes this version | Rejected: The blue mask spills beyond both legs, an orange strip remains, and the feet stay grey. |
| D034 S009 | v006 | v004 | PIL recolour inside a soft mask | PIL recolour 2 of 4 made; the limit counts image-model outputs only. Three separate ImageGen crops for this picture were also rejected and never became candidates | Rejected: Blue spills onto the hem and anklet, the outline is speckled, and the legs do not match the grey feet. |
| D034 S009 | v007 | v004 | PIL recolour inside a soft mask | PIL recolour 3 of 4 made; the limit counts image-model outputs only. Three separate ImageGen crops for this picture were also rejected and never became candidates | Rejected: Only patches of each leg turn blue; the grey areas and the orange patch remain. |
| D034 S009 | v008 | v004 | PIL recolour inside a soft mask | PIL recolour 4 of 4 made; the limit counts image-model outputs only. Three separate ImageGen crops for this picture were also rejected and never became candidates | Rejected: Blue spills onto the hem, an orange strip remains on the shin, and the legs do not match the grey feet. |
| D034 S009 | v009 | v004 | PIL pixel copy from original-v002, recoloured to grey | Pixel try, not counted | Rejected: Its knee edge is a straight vertical cut; superseded by v010. |
| D034 S009 | v010 | v004 | PIL pixel copy from original-v002 inside a feathered polygon mask, recoloured to the feet's grey | Pixel try, not counted | Failed the independent check; v004 retained: The broad orange patch is gone, but the rear knee shows a seam and the outlines are orange and dotted, and the legs are warm grey, not blue. A pixel clean-up follows as a new version. |
| D034 S010 | v004 | v003 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 1 | Passed the independent check; repaired and final for this repair: The front foot has five toes, with no seam and no ghost. |
| D057 S001 | v008 | v007 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 1 | Rejected: The foot turned dark navy with a gradient band above the anklet, and five toes are still not established; it is worse than v007. |

Four ImageGen crops were rejected before blending and have no candidate number: generation 3 for D032 S008, and three for D034 S009.

## Comparison sheet labels

These labels replace the ones on the first external sheet, `nara-repair-b-now-repaired.jpg`, wherever they differ:

- D032 S002: retained, unresolved v002. The sheet's "repaired v003" is a rejected try.
- D057 S001: retained, unresolved v007. v008 is a rejected try.
- D034 S004: retained, unresolved v002. v003 is a rejected try and v004 failed the independent check.
- D032 S008 v006, D032 S010 v015 and D034 S003 v005: retained, unresolved.
- D034 S009: retained, unresolved v004. v010 failed the independent check; v009 is a rejected try.
- D032 S010 (fish picture): retained, unresolved v010. v017 failed the independent check.
- D034 S010: repaired v004, passed the independent check.

## Last round (25 December 2026, firstmate's `review-16-last-round.md`)

This section updates the D034 S004 and D034 S009 rows, try counts and labels above, and the counts in `nara-repair-b-pixel-pass-v002.md`, which covers D034 S004 v005 and D034 S009 v011. Pixel tries made, not counted against the limit: D034 S004 now 5 (v003–v007, where v006 is an abandoned draft with no record of its own); D034 S009 now 7 (v006–v012).

Second re-check of the earlier clean-ups. Source: checker nara-recheck-book-2, 25 December 2026, `data/nara-recheck-book-2/report.md` in the external task folder, SHA-256 `a5579f85ff9b7084cdb075e7a76a20e5fee1ee651cfacbe36d1491d50a6075c1`. It was finished before the two new versions below were made, and it does not cover them. It keeps v002 and v004 as the book versions.

- D034 S004 `v005`: FAIL: the foot's lower outline dissolves from the arch to the heel into a soft shadow, with a faint dark smudge under the arch, and the ankle area is a different tone from the foot. It confirms that the haze under the arch and heel and the brown ghost by the toes are gone. It counts four toes on this foot in v005, v002 and original-v001. That is the checker's reading. For v002 it conflicts with review-16 item 3 ("has five toes and a natural foot") and with the enlarged `candidate-v002.png`, which shows five toes with nails; the four-toe shape applies to original-v001, v004 and v005.
- D034 S009 `v011`: FAIL: the rear knee still shows the seam, a rounded grey patch with a visible edge cut into the yellow dhoti; both repainted legs have a coarse cross-hatch texture unlike the smooth skin of the feet and arms; the standing leg's outline is thin and almost missing on its left side. It confirms that the orange streak on the standing leg and the orange blur at the rear knee are gone and that the outlines are dark brown.

New versions: plain pixel work, no image model, one round each. Both are INTERIM and needs-fix, with no independent verdict.

- D034 S004 `v007` (from `v002`): needs-fix. The front of the big toe was cut off: its tip moved from about x 41 to x 47, and carpet and outline now cover toe skin (for example (46,898): (199,98,36) became (66,25,9)). Most of the big toe's nail is gone. The sole outline is missing from about x 90 to x 99, where a carpet-coloured patch breaks the edge (for example (94,912): (38,9,3) became (118,46,26)). Outside the foot, the dark lower outline of the cushion above it was erased and replaced by carpet (for example (58,882): (80,24,7) became (127,45,26)). The new outline is visibly jagged, and a dark shadow remnant remains below the toes. Review-16 item 3 says "If not clean, keep v002." v007 is not clean, so the book stays on v002. Record: `d034-s004-landscape-v007-repair-interim-v001.md`.
- D034 S009 `v012` (from `v011`): needs-fix. The rear leg still ends in a rounded grey lobe over the yellow dhoti, not under it at one dark fold line as ordered, and a new dark notch sits below the lobe near x 181, y 502. The orange band at the top of the front knee is unchanged from v011 (for example (288,470) is (231,134,12) and (292,470) is (217,133,27) in both). A new dark bar was drawn across the standing leg just above the anklet (for example (275,520): (133,101,57) became (55,32,12)). The redrawn outlines are visibly jagged and thicker than v011's, 3 px at the heaviest under the rear calf. The leg skin is now smooth; the rear calf measures about (123,106,72) and the standing calf about (130,113,79), against the target (127,110,76). Both legs are still grey, not the blue firstmate first asked for; whether grey is acceptable is firstmate's call. Review-16 item 4 says "If not clean, use v011, which is still better than v004." v012 is not clean, so v011 is the fallback. v011 failed the independent check (second re-check, `data/nara-recheck-book-2/report.md`), but firstmate still names it as the fallback over v004. The book base stays v004; nothing is replaced in the book until the owner has seen before and after. Record: `d034-s009-landscape-v012-repair-interim-v001.md`.
- D052 S002 was taken off this task's list and goes to an image-model worker.
