# D034 S009 v010 hand and foot repair inspection (INTERIM)

- Status: INTERIM, needs-fix. Failed the independent check; not cleared. v004 stays the retained base. A pixel clean-up follows as a new version.
- Independent check: FAIL: the rear knee still shows a seam, a rounded grey patch with a visible edge cut into the yellow dhoti; the outlines of both legs are orange and dotted; a small orange fragment sits at the standing knee. It confirms that the orange streak is gone, both lower legs are one even grey, and the feet and toes are unchanged and fine. Source: checker nara-recheck-book, 24 December 2026, `data/nara-recheck-book/report.md` in the external task folder, SHA-256 `8bf2cfbacf4df1809af7e572c1d5d6c57e01ab4162f0abcabdbd751ef0ef33ac`.
- Reviewer: Claude Code, Firstmate repair task (producer). This is not an independent check.
- Exact source: `artifacts/d034/s009/landscape/candidate-v010.png` (canonical path; the file is in the external repair task folder, not in the repository)
- SHA-256: `fda8ba9ea7397becfb539840429f7cfba09051612209783d13cb253ee42ec96c`
- Base: `v004`
- Dimensions: 1672×941
- Tool: PIL pixel copy from original-v002 inside a feathered polygon mask, recoloured to the grey skin colour of the feet (127,110,78). No image model. Firstmate's final written rule (`data/nara-fixes/review-13-plan-and-limit.md`, 24 December 2026, external task folder): the limit counts image-model outputs; plain pixel copying from the original or an earlier version does not count, and D034 S009 is explicitly allowed that copy.
- Try number: Image-model outputs: 4, at the limit; no more are allowed. Pixel tries, listed but not counted: PIL recolours v006, v007 and v008; pixel copies v009 and v010. Firstmate's count of 4 is three rejected ImageGen crops plus v005. The v005 report and the producer's final report call v005 a PIL recolour, which would make it 3; the difference is not resolved here.
- Viewing: Enlarged 6× crop of both lower legs and 10× crop of the rear knee, original / v009 / v010 side by side, by the producer; 8× crop beside v004 in the review fix round. Native whole-image inspection is pending.
- Inspection time: not logged separately. The recorded 2026-12-24T23:28:00Z is set between the file's write time (23:27:49Z) and the commit (23:29:06Z).
- Changed area against the base: x 145–299, y 469–522, only inside two polygons (rear calf from the anklet to the knee, standing leg from the hem to the anklet). Measured: 0 pixels differ from v004 outside that box.

## Colour departs from the request

Firstmate asked for both legs one even blue; v010 makes them one even warm grey (127,110,78). Grey matches his feet and the rest of his skin, while the original's lower legs are yellow-orange. Whether grey is acceptable is firstmate's call; pending.

## Provisional checks

- Hands and feet: uncertain. Neither foot nor any hand was edited, and none was recounted in this check.
- Attachments and proportions: needs-fix. The dark outline under the rear calf is thinner and broken compared with v004. At the rear knee the grey ends in a soft rounded edge with no ink line, directly against orange. Whole-image attachments were not checked.
- Faces: uncertain. Faces were not reviewed in this focused crop.
- Duplication and fusion: needs-fix. Thin orange-red fringes run along both sides of the standing calf, along the hem and top of the front knee, and along the upper and lower edges of the rear calf. The broad orange streak v004 had on the standing shin is no longer there.
- Text artifacts: uncertain. Text and artifacts were not checked across the whole image.
- Scene and style continuity: needs-fix. Firstmate asked for both legs one even blue; v010 makes them one even warm grey (127,110,78). Grey matches his feet and the rest of his skin, while the original's lower legs are yellow-orange. Whether grey is acceptable is firstmate's call; pending. The fringes and the rear-knee edge also break the line style. The full scene was not checked.

## Unresolved observations

- Thin orange-red fringes run along both sides of the standing calf, along the hem and top of the front knee, and along the upper and lower edges of the rear calf.
- The dark outline under the rear calf is thinner and broken compared with v004.
- At the rear knee the grey ends in a soft rounded edge with no ink line, directly against orange.
- v009 (first pixel copy) is superseded; see `d034-s009-landscape-v009-repair-interim-v001.md`.
- Next step: Keep v004. A pixel clean-up of the outlines and the rear-knee edge follows as a new version; firstmate's answer on grey is pending.
