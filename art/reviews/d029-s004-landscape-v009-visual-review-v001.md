# D029 S004 landscape candidate v009 — visual review v001

- Reviewer: Claude (Opus 5.6), automated test-step visual inspection; not the producer, not a human review and not art approval
- Inspected at: 2026-12-23T05:58:28Z
- Candidate: `artifacts/d029/s004/landscape/candidate-v009.png`, SHA-256 `e91d341172407ba5dd54432ee0ca75b9102ac4eb4b3e3e72a0eef06f5f353bbf`, 1671×941
- Provenance: byte-identical copy (`cmp` and SHA-256) of `artifacts/d029/s004/landscape/candidate-agy-v001.png`, made by Antigravity (`agy` 1.6.3) with Nano Banana 3. The copy exists only to give it the standard `candidate-vVVV.png` name; the agy file is preserved.
- Original: `artifacts/d029/s004/landscape/candidate-v003.png`, SHA-256 `48b91dbf592515b4e9c98ec72304337c7cb7f9240f1d949cea674731acb0dbf1`, 1671×941
- Earlier producer report: `d029-s004-landscape-agy-v001-producer-review-v001.md`
- Outcome: **uncertain** until the correction target below is confirmed (amended 2026-12-23 in the review fix round; originally needs-human-review for the toe marks, which still need a decision)

## Correction target (unresolved)

The reviewer's note does not identify which Deva and which Asura were meant. This version redrew the front receiving Deva (about x 561-643, y 731-801) and the far-right Asura (about x 1391-1479, y 762-833), chosen by counting toes. The Codex versions on main (v004 and its blends v008 and v010; v010 is the current one and supersedes v008) instead added feet to the white-haired Deva (about x 210-335, y 720-830) and the bearded Asura (about x 1200-1360, y 720-830), so the two tools' versions are not the same correction. Which pair the reviewer meant is with the captain. If v009 has the wrong pair, a new version is needed.

## Views opened

Original and candidate full frames at native size; a native crop of all exposed feet (`1020×240+480+640`); 7× before/after crops of the two edited feet (`140×100+530+715` and `140×100+1360+745`); nearest-neighbour toe crops (`70×60+570+735` and `70×60+1398+770`); a 10× amplified difference image.

## Observations

- **Edited feet (not confirmed as the requested pair):** each edited foot had four countable toes in v003. Both the front receiving deva's foot and the far-right asura's foot now have five separate toes and join the leg and garment naturally.
- **Toe marks:** the deva's first two toes each carry a small dark red dot, near (622,754) and (621,765). The asura's big toe has a short dark line across it, near (1418,790), and a slightly notched tip. None of these marks is in v003. They are small, but the dots can be seen at native size.
- **Toe tips:** the edited toes have a paler edge than the untouched feet, clear only when enlarged. No blend boundary was seen in the surrounding ground or cloth.
- **Rest of the painting:** no other difference seen; see the measurement.

## Measured difference from v003

- 8,749 of 1,572,411 pixels differ (0.556%); 1,563,662 are identical in all three 8-bit channels. Largest channel difference: 201.
- All differences lie in two areas: x 561–643, y 731–801 (deva foot) and x 1391–1479, y 762–833 (asura foot), apart from a few isolated feather pixels touching those areas (overall x 559–1479, y 731–833).
- Every pixel outside those areas is identical. The producer's 11,408 figure is the mask footprint, not the count of changed pixels.

## Findings

1. `D029-S004-V009-CORRECTION-TARGET` (high severity, high confidence, uncertain): the captain must confirm which Deva and which Asura the reviewer meant. If v009 has the wrong pair, make a new version.
2. `D029-S004-V009-TOE-MARKS` (low severity, high confidence, needs-human-review): decide whether the toe marks are acceptable, or remove them in a new version.

## Limitations

The unchanged figures were viewed in the full frame but not re-inspected hand by hand; their earlier v003 review still applies to those identical pixels. The Codex images were not available for comparison; their edited areas are taken from the Codex reviews on main.
