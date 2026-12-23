# D055 S10 landscape v018 Codex review

Reviewer: Codex producer visual inspection
Inspected: 2026-12-23T05:49:05Z
Method: opened the 1672 x 941 source and blended candidate individually at native resolution; inspected lower-left figure-removal area in the full frame. The generated intermediate was also visually inspected before blending.

Source: `artifacts/d055/s010/landscape/candidate-v011.png` (SHA-256 `c243add38038aac9386b578e034462d4699998f6c64b193808d5b9d6918a681c`).
Generated intermediate: `artifacts/d055/s010/landscape/candidate-v018-codex.png` (SHA-256 `2511075df0d5ec28b5dede8bc34410030907cff1f610436e2bd12e4fa76f4c6c`).
Reviewed result: `artifacts/d055/s010/landscape/candidate-v018-codex-blended.png` (SHA-256 `97f6a9b82c4b838cfde40edc1b8b643eaea8e03710a1c6e71ca46b285c7680d2`). Tool: Codex ImageGen, generation 2 for this image (1 previous; maximum 4). The previous attempt, v013, was made from the wrong painting: v012, an unselected later edit, instead of v011. It still counts toward the limit; its file hash is not recorded here.

The revised result removes Bhattathiri, including his lower foot. The edit is confined to the lower-left correction area through a feathered mask. The producer measured the difference bounding box against v011 as x=0..417, y=519..940 and reported the pixels outside that box as byte-identical. The result was viewed at native resolution in the full frame only, where the producer saw no obvious blended seam at display scale; the producer did not inspect the feathered edge at magnification.

## Reported blend edge

The captain's side reported two rounded halos in v018. These are their observations, not findings of the producer inspection above:

- over the leaves above the right-hand rock;
- fainter, on the bank just below the boys' feet at the upper left of the corrected area.

A visible blend edge is a defect under the approved blending method, so this candidate needs a fix.

## Checks not completed

The v011 and v018 image files were not available when this record was corrected on 2026-12-23, so the following remain open and nothing below is claimed as checked:

- 1:1 and enlarged views along the whole feather boundary. No close-up crop is supplied with this record.
- A v011-to-v018 changed-pixel count over the five gopas' feet and the white-blossom stalks. The changed box reaches up to y=519, near the feet, so changes there are possible and are neither confirmed nor ruled out.
- The mask geometry. Only the bounding box above was recorded; the mask's outline and feather radius were not.

`anatomy_basis`: Removing Bhattathiri is a reviewer-directed departure from the plan's `must_show`; no change was made to `art/plans/d055.json`. Remaining Krishna, Kaliya, gopas, sages and devas follow the plan-bound contracts. This inspection does not claim to re-clear previously accepted skin-color residuals or judge every small anatomical detail at magnification.

Outcome: needs-fix, because of the reported halos. v018 is preserved unchanged and no new image version is made with this record; a separate repair task will re-blend the existing Codex output as v019 or later. No art approval or approval-manifest change was made.
