# D030 S006 landscape v022 producer repair report

Superseded by v023; see `art/reviews/d030-s006-landscape-v023-repair-report-v001.md`. v022 is needs-fix.

- Reviewer: Codex producer
- Candidate: `artifacts/d030/s006/landscape/candidate-v022.png`
- Required delivery copy: `/home/gehariharan/firstmate-nara/data/nara-fixes/out/d030/s006/candidate-v022.png`
- Candidate SHA-256: `ecaa1b30692ee4aa7cf33fa6933e5e1ca5e24a4627e64a6fae261caa237c0d04`
- Base: final v021, `/home/gehariharan/firstmate-nara/data/nara-fixes/out/d030/s006/candidate-v021.png`, SHA-256 `b7a806d56588586007bd0619b20d1afdcd49f6c729fcaa0666d90d0e1b0d1103`
- Dimensions: 1672 x 941, same as v021
- Method: Codex ImageGen on a square 440 x 440 crop enlarged 3x for reference; two model outputs. Output 2 is the selected crop, scaled to original crop size and blended into v021 with a soft elliptical mask. No paid key or image API.
- Pixel check: 77,592 pixels differ from v021, inside x 483-839, y 365-663. The soft mask was much wider than the removed arm and cord, so the edit also changed Brahma's shawl, torso, water pot, pot hand, dhoti and the parasol edge. The shawl became a brighter orange (sample mean RGB 217,124,21 to 233,125,9).
- Inspection time: recorded as 2026-12-26T05:19:10Z, the save time of the v021/v022 comparison sheet. The earlier recorded time was later than the commit and was wrong.
- Review views: whole image and the Brahma close crop at 3x; crop includes the arms, cord and nearby shawl/cloth/ground boundaries.

## Observations

Brahma: the removed lower hand and forearm are no longer visible. The book, water pot, lotus and upper thread-holding arm remain visible. The cord is wrong: its left end stops behind the forearm near the elbow, away from the grip, with nothing holding it. A grey ghost of the old outer cord remains at about x 815-835, y 450-520, and there is a smudge inside the cord. Producer count: four arms. Finger counts are uncertain at this producer pass.

Vamana (blue figure): two arms are visible, one holding the staff and one holding beads; no repair-area changes. The small hand details were not recounted independently; finger count is uncertain.

Left sage: two arms are visible, including the hands at the rope ring; no repair-area changes. Finger count is uncertain at this pass.

Right sage: two arms are visible around the deerskin; no repair-area changes. Finger count is uncertain at this pass.

The faces and other scene details are unchanged outside the changed area above. The palette stays warm, but the shawl colour shifted. No new text or watermark was seen in the edited area. The painted nail marks on both sages' toes also remain; v024 removes them. Three v021 findings lie outside the edit and remain unresolved: the glyph-like marks on the rug border, the white forehead marks on Brahma and Vamana, and the near-mirrored elders.

## Remaining review

independent check: done separately by firstmate's checker; result reported to firstmate

The separate checker owns Brahma counts for other final book pictures. This report makes no claim about those pictures.
