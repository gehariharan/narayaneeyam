# D032 S010 v024 repair review — rejected

- Status: Not repaired: record of failed attempts.
- Reviewer: Codex (Firstmate repair task), the producer
- Source: `artifacts/d032/s010/landscape/candidate-v024.png` (canonical path; the file is still in the external repair task folder at `data/nara-fixes/out/d032/s010/candidate-v024.png`)
- SHA-256: `cc3e8ef4d70c9c030248a7fbd08fdaee2ece4da11b515f131e1c9138fff8faef`
- Base: D032 S010 landscape v015
- Tool: ImageGen crop blend from base v015; soft-mask local blend. Rejected: ghost/doubled dark contour remains under Brahma’s right lower hand and forearm. Pixel comparison found 0 differing pixels outside the soft mask.
- Dimensions: 1670 × 942.
- Inspection: original-size image and a 4× crop of Brahma’s lower arms/hands and the edit area.

## Findings

The 4x crop shows a dark echo line below the new forearm and a colour/texture mismatch. Brahma has four arms visible in the reviewed crop; two lower forearms end in separate hand shapes. Each hand’s complete finger count is not clear at this crop scale. Other figures and other body parts were not recounted.

The blended edit also changes the lower forearm appearance and introduces ghosting; it is not suitable for selection.

The candidate is rejected and not selected.

## Outcome: not repaired

Not repaired: record of failed attempts. Neither v015 nor v010 was repaired. v024 and v025 must not be used. This task created only versions v024 and v025; it did not create v019–v023.

- v015 is retained unchanged and remains the recommended B. The producer's initial concern was that its two lower forearms appear to share one palm under the book. Firstmate's final reading (26 December 2026) is that the far forearm passes behind the near hand and book, so the second hand is occluded rather than joined.
- v010 is retained unchanged with its fault noted: Brahma's lower right arm has no visible hand.
- Decision: the later decision (`data/nara-fixes/review-24-answers-32-10-nails.md`, external task folder) allowed two more tries on v015 only, starting from v024 and aimed at its ghost band, and kept v010 as it is. Both extra tries failed, so work stopped.
- Independent check: not applicable, because no repair passed. This is the producer's own rejection, not an independent check.

## Image-model outputs in this task

v015: 6 outputs (4 initial plus 2 authorized by the later decision). Target: two separate lower hands under the book; tries 5 and 6 targeted only the ghost band in v024.

| Try | Base | Result and reason rejected |
|---|---|---|
| 1 | v015, broad square crop | Repainted beyond the target. |
| 2 | v015, broader square crop | Two hands appeared, but the scene and forearm geometry changed. |
| 3 | v015, tighter square crop | Two hands appeared, but the forearm geometry changed. Blended as v024, which was rejected. |
| 4 | v015, tight crop | Hand geometry changed. |
| 5 (authorized) | v024, ghost-band crop | Surrounding geometry changed. |
| 6 (authorized) | v024, ghost-band crop | Opened a blue gap and changed outlines. |

v010: 4 outputs. Target: a visible hand on the lower right arm.

| Try | Base | Result and reason rejected |
|---|---|---|
| 1 | v010, wide crop | Hand shifted away from the stump. |
| 2 | v010, tighter crop | Hand shifted. |
| 3 | v010, stump-centred crop | Hand shifted; style and scale changed. |
| 4 | v010, endpoint crop | Hand scale, style and surroundings changed, so it could not be registered to the base. |

v025 is a plain pixel clone derived from v024, not an image-model output. The earlier v016–v018 tries have their own records.
