# D055 S010 v013-codex visual review v001

- Reviewer: Codex (Firstmate-managed production session)
- Inspected: 2026-12-23, exact time not recorded (before commit bd7c499 at 05:21:50Z), individually at native resolution, side by side with source v012
- Source: `artifacts/d055/s010/landscape/candidate-v012.png`, SHA-256 `f21b6db81733586396030458b847bb4eb947254191bf29a3f66a292095f7c208`, 1672 × 941 per the v012 producer record; the original inspection reported opening a local file at 1671 × 941 (conflict unresolved, see limits)
- Candidate: `artifacts/d055/s010/landscape/candidate-v013-codex.png`, SHA-256 `d823bacf3d5a153678ee3f4c00559ebb4ca016dab515e387992700f36dd05315`, 1671 × 941
- Generator: Codex ImageGen
- Outcome: **needs-fix**. Bhattathiri is removed and the lower-left bank is plausibly reconstructed. The full-frame comparison also shows broad changes to water, shoreline, flowers, leaves and textures outside the target area. Other figures remain generally present, with no readable text or watermark observed. This fails the preserve-everything-else requirement. Do not approve.
- Contracts: series `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`; plan `61c0235c3c25944e5dc0d9c3234b9c8b9010ed61b42b8cfbb17f00f57c634176`; Bhattathiri bible `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535`.

## Record correction and limits

Corrected in a text-only review by Claude. The PNGs were not available, so nothing here is a new inspection, hash or measurement.

- Not judged against, and therefore not bound as contracts: `art/bible/series-amendment-v001.json`, `art/bible/characters/krishna-vrindavan-youth/character-v002.json`, and the Kaliya, gopas, sages and devas `character.json` contracts. This record cannot clear the image.
- Attempts: the Codex ImageGen and agy / Nano Banana 3 attempt counts are not recorded. Versions v014, v015 and v016 are unaccounted for: what they were, and which tool made them, is unknown. If all three were Codex attempts, this image used five by v017, over the limit of 4. Compliance with the limit is unverified.
- Plan departure: Bhattathiri's absence is a deliberate, reviewer-directed departure from the D055 S010 plan, which still lists him under must_show and in its alt text; do not mark it as a missing figure.
- Dimensions: the v012 producer record and the v017 report give 1672 × 941 for the v012 original; the v013 inspection reported 1671 × 941 for the same SHA-256. The original must be re-measured and re-hashed to settle this.
- The candidate SHA-256 is the value from the original inspection; it has not been recomputed.
