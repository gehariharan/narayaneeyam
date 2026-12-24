# Hand and foot repairs, D032 / D034 / D057: summary (INTERIM)

INTERIM. The independent checker pass is pending for everything below. Nothing here is final visual clearance or art approval. The viewing was limited to focused target crops; native whole-image inspection is also pending. Originals and base candidates are unchanged.

## Unresolved

| Picture | Retained version | Image-model outputs used | Pixel tries made (not counted) | What is still wrong |
|---|---|---|---|---|
| D032 S008 | v006 | 4 of 4 | 0 | The musicians' hands are muddy and merge with the armlet and gold blob. |
| D034 S009 | v004; latest interim v010 | 4 of 4 | 5 (v006–v010) | v004 still has an orange patch and a seam on the running Rama's legs. v010 removes the broad orange patch but needs fixes: orange-red edge fringes, a thin broken outline under the rear calf, and a soft rear-knee edge against orange. Firstmate asked for both legs one even blue; v010 makes them one even warm grey (127,110,78), matching the feet and the rest of this small background figure, as the original drew him. Whether grey is acceptable is firstmate's call; pending. |
| D034 S003 | v005 | 1 of 2 | 0 | Rama's drawing hand shows only four clear digits. His viewer-left foot also shows four toes, not five (open finding in the v005 record; no try has been made on it). |
| D034 S004 | v004 (interim) | 0 | 2 | Five toes are not established on Kaikeyi's left foot. The crop shows four main toe shapes, and the small split shape recorded in original-v001 is expected to remain but was not confirmed. The v002 record of five toes conflicts with the original drawing. Whole-image checks are pending. |
| D032 S010 v015 | v015 | 1 of 2 | 0 | Brahma's book-support hand has merged fingers. |
| D032 S002 | v002 | 1 of 2 | 0 | The far foot has four toes. |
| D057 S001 | v007 | 1 of 2 | 0 | Krishna's raised rear foot shows four toes, as in v006. The earlier v007 pass, which recorded five, is disputed; its verdict text is kept and a clearance blocker is now on that record. |

The original records (D057 S001 v006, D034 S004 v001) predate the 2026-12-24 independent hand check and are left unchanged; that check found Krishna's raised rear foot in 57-1 has four toes in v006 too, and found Kaikeyi's foot in 34-4 v001 drawn with four toe shapes (style, same as the original). No selection changes in this work.

Firstmate's final written rule (`data/nara-fixes/review-13-plan-and-limit.md`, 24 December 2026, external task folder): the limit counts image-model outputs; plain pixel copying from the original or an earlier version does not count, and D034 S009 is explicitly allowed that copy. Where the tables below say "PIL restoration N of 4", N only numbers the pixel try.

Image-model outputs count generations; blending a generated crop into the base is not a separate try. For D034 S009, firstmate's count of 4 is three rejected ImageGen crops plus v005. The v005 report and the producer's final report call v005 a PIL recolour, which would make it 3; the difference is not resolved here.

After this run's PR, D032 S002 and D057 S001 may each have one final try (2 of 2), kept only if clearly better. D034 S004 pixel-only try 2 of 4 was made after the PR; v004 is retained for independent review.

## Interim candidates with open faults

- D032 S010 v017 (base v010): fading wrist outline, and a translucent smudge where the fingertips cross the cloth.
- D034 S004 v004 (base v002): four main toe shapes; the split shape and the conflicting v002 count of five are unsettled, and the rest of the image is unchecked.
- D034 S009 v010 (base v004): needs-fix. Orange-red fringes along both calves and the front knee, a thin broken outline under the rear calf, and a soft rear-knee edge with no ink line. Firstmate asked for both legs one even blue; v010 makes them one even warm grey (127,110,78), matching the feet and the rest of this small background figure, as the original drew him. Whether grey is acceptable is firstmate's call; pending.
- D034 S010 v004 (base v003): the front foot reads as five toes in the crop; the rest of the image is unchecked.

## Every numbered try

| Picture | Version | Base | Tool | Try number | Result |
|---|---|---|---|---|---|
| D032 S002 | v003 | v002 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 1 | Rejected: One foot has eight toe shapes, with a ghosted toe and a sole edge that fades out mid-foot; it is worse than v002. |
| D032 S008 | v007 | v006 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 4 for this picture (limit 4); blend 1 of 3 | Rejected: Muddy hand merged with the gold blob, a translucent neighbouring arm, and a visible change of composition. |
| D032 S008 | v008 | v006 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 2 of 4 for this picture (limit 4); blend 2 of 3 | Rejected: The armlet and gold blob still merge with the hand, and the instrument is lost. |
| D032 S008 | v009 | v006 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 4 of 4 for this picture (limit 4); blend 3 of 3. Generation 3 was rejected as a source crop and never became a candidate | Rejected: The gold blob is still merged and smeared, the neighbouring hand is unclear, and the instrument is lost. |
| D032 S010 | v016 | v010 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 1 of 2 | Rejected: The blend mask cut off part of the new hand, leaving a thumb, two clear fingers and a smudge. |
| D032 S010 | v017 | v010 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 2 of 2 (same generated crop as v016) | Kept as an interim candidate: The finger contours are clearer than in v010, but the wrist outline fades and a translucent smudge remains where the fingertips cross the cloth. |
| D032 S010 | v018 | v015 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 1 | Rejected: Rejected by the producer because five clear digits were not established; the later crop reading differs, so the count needs an independent look. |
| D034 S003 | v006 | v005 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 1 | Rejected: Old and new fingers overlap as translucent ghosts, and a fifth digit is not clearly established. |
| D034 S004 | v003 | v002 | PIL restoration from original-v001 inside a soft mask | PIL restoration 1 of 4 | Rejected: The original foot is restored cleanly, but the ankle join has a visible seam with dark blotches at the top and bottom, and the restored texture is coarser and yellower than the leg. The foot has four toe shapes, as in the original v001 drawing; the v002 record of five toes conflicts with that. |
| D034 S004 | v004 | v002 | PIL restoration from original-v001 inside a feathered polygon mask | PIL restoration 2 of 4 | Kept as an interim candidate: The crop shows four main toe shapes and no visible smear, ghost, seam or colour patch. The small split shape recorded in original-v001 is expected to remain because the same foot was copied, but it was not confirmed in this check. The v002 record of five toes conflicts with the original drawing. Whole-image checks are pending. |
| D034 S009 | v005 | v004 | PIL recolour inside a soft mask | PIL recolour 1 of 4 made; the limit counts image-model outputs only. Three separate ImageGen crops for this picture were also rejected and never became candidates. Firstmate's image-model count of 4 includes this version | Rejected: The blue mask spills beyond both legs, an orange strip remains, and the feet stay grey. |
| D034 S009 | v006 | v004 | PIL recolour inside a soft mask | PIL recolour 2 of 4 made; the limit counts image-model outputs only. Three separate ImageGen crops for this picture were also rejected and never became candidates | Rejected: Blue spills onto the hem and anklet, the outline is speckled, and the legs do not match the grey feet. |
| D034 S009 | v007 | v004 | PIL recolour inside a soft mask | PIL recolour 3 of 4 made; the limit counts image-model outputs only. Three separate ImageGen crops for this picture were also rejected and never became candidates | Rejected: Only patches of each leg turn blue; the grey areas and the orange patch remain. |
| D034 S009 | v008 | v004 | PIL recolour inside a soft mask | PIL recolour 4 of 4 made; the limit counts image-model outputs only. Three separate ImageGen crops for this picture were also rejected and never became candidates | Rejected: Blue spills onto the hem, an orange strip remains on the shin, and the legs do not match the grey feet. |
| D034 S009 | v009 | v004 | PIL pixel copy from original-v002, recoloured to grey | Pixel try, not counted | Rejected: Its knee edge is a straight vertical cut; superseded by v010. |
| D034 S009 | v010 | v004 | PIL pixel copy from original-v002 inside a feathered polygon mask, recoloured to the feet's grey | Pixel try, not counted | Kept as an interim candidate, needs-fix: The broad orange patch is gone, but orange-red fringes, a thin broken outline under the rear calf and a soft rear-knee edge remain, and the legs are warm grey, not blue. |
| D034 S010 | v004 | v003 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 1 | Kept as an interim candidate: The front foot reads as five toes in the crop; the rest of the image is unchecked. |
| D057 S001 | v008 | v007 | Built-in ImageGen, then local soft-mask blend | ImageGen generation 1 of 2, blend 1 | Rejected: The foot turned dark navy with a gradient band above the anklet, and five toes are still not established; it is worse than v007. |

Four ImageGen crops were rejected before blending and have no candidate number: generation 3 for D032 S008, and three for D034 S009.

## Comparison sheet labels

These labels replace the ones on the first external sheet, `nara-repair-b-now-repaired.jpg`, wherever they differ:

- D032 S002: retained, unresolved v002. The sheet's "repaired v003" is a rejected try.
- D057 S001: retained, unresolved v007. v008 is a rejected try.
- D034 S004: interim v004, restored from original-v001; v003 was rejected. v004 shows four main toe shapes and no visible mask-edge seam in the target crop. The split shape and the conflicting v002 count of five are unsettled; not cleared.
- D032 S008 v006, D032 S010 v015 and D034 S003 v005: retained, unresolved.
- D034 S009: retained, unresolved v004. v010 is a later interim try that needs fixes and is not cleared; v009 is a rejected try.
- D032 S010 v017 and D034 S010 v004: interim repairs, not cleared.
