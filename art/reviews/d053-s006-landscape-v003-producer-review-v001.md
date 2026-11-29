# D053 S006 landscape v003 producer review

- Outcome: **needs-fix**
- Candidate: `artifacts/d053/s006/landscape/candidate-v003.png`
- SHA-256: `a2ec516967a2267f71a2ae1f7faff76de870d71a35829abc40275999b0b27f44`
- Native dimensions: 1672x941
- Inspected at: 2026-11-26T21:27:27Z UTC
- Review method: individual native-resolution view plus focused detail crops and side-by-side source comparison (`intake/D053/006.jpg`; SHA-256 `c39de1058a6eef967e60fccba284d238efe499b98fb153cf040f080528c8e06d`).
- Focused views inspected: review-crops-v003-bala-open-hand.png, review-crops-v003-balarama-face.png, review-crops-v003-balarama-hand.png, review-crops-v003-balarama-torso.png, review-crops-v003-jackal-left.png, review-crops-v003-jackal-right.png, review-crops-v003-krishna-face.png, review-crops-v003-krishna-hand.png, review-crops-v003-krishna-open-hand.png.
- Governing contracts: `art/plans/d053.json`, `art/bible/series.json`, and the stanza character sheets listed in `art/reviews/visual-reviews.json`.

## Image-specific observations

Krishna and Balarama stand beneath the palms as two separate jackals arc through the air; both visible open hands resolve as a thumb plus four fingers. Faces and limbs are connected, and no duplicate animal is present. Compared with intake/D053/006.jpg.

## Measured deviation and disposition

Balarama torso skin-only patch medians have R-B values 136, 130 and 130; face R-B is 81. Krishna face B-R is about 88. The brown skin remains brown, but three torso patches exceed the plan target of about 120.

This is the producer's own review, not an independent or managed review. The candidate remains unapproved. Independent exact-checksum review is pending.

## Skin-only 7×7 patch medians

Coordinates refer to the selected native PNG; channel medians are calculated separately from each 7×7 patch.

| Figure/skin patch | Center (x,y) | 7×7 median RGB | Difference |
|---|---:|---:|---:|
| Balarama face | 315,470 | 179,99,51 | R-B 128 |
| Balarama torso | 270,590 | 170,92,44 | R-B 126 |
| Krishna face | 1455,485 | 62,72,151 | B-R 89 |
| Krishna torso | 1400,630 | 59,71,150 | B-R 91 |
