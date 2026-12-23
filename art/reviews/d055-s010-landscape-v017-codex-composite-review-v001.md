# D055 S010 v017-codex-composite visual review v001

- Reviewer: Claude (no-mistakes review fix round, claude-opus-5-6)
- Inspected: 2026-12-23T05:44:21Z, opened individually at native resolution, beside its source
- Source: `artifacts/d055/s010/landscape/candidate-v012.png`, SHA-256 `f21b6db81733586396030458b847bb4eb947254191bf29a3f66a292095f7c208`, 1672 × 941 (unselected; see Base image)
- Candidate: `artifacts/d055/s010/landscape/candidate-v017-codex-composite.png`, SHA-256 `434879e3ed038bea10d9b42dfd04e9c64c4a46b02862a190dca3f8ad4030c828`, 1672 × 941
- Made with: Codex ImageGen (v013) + local masked composite into v012
- Outcome: **needs-fix**. Bhattathiri's body is removed, but part of his near foot with visible toes remains near x=190, y=915; a pale strip of his dhoti hem remains beside it at about x=205-245, y=900-912; a faint sole line and toe of his other foot remain near x=300-322, y=903-909; and a faint pale trace of his dhoti's corner remains near x=60, y=850. A full-size comparison with the exact v012 file found 128,619 changed pixels and **0 outside** the expanded bounds (x=55,y=560,w=320,h=350, expanded by 40 pixels). That check is against v012, not the accepted v011. Do not approve.

This replaces an earlier Codex review of the same file, which had no recorded inspection time and did not judge every required contract. Hashes, dimensions and pixel counts here were measured again from the files.

## Base image

The selected and captain-accepted painting is v011 (`artifacts/d055/s010/landscape/candidate-v011.png`, SHA-256 `c243add38038aac9386b578e034462d4699998f6c64b193808d5b9d6918a681c`, selected in `art/batches/d055-comparison-v016.json`). This edit was made from the unselected v012 instead, so it is not usable. Independent Review J marked v012 needs-fix: four distinct toe ends on Krishna's planted foot, and orange/copper sage and deva skin. v012 also recoloured the gopas relative to v011. A separate follow-up will redo the edit from v011.

v011 was not available to open in this review, so nothing here is a comparison with v011.

## Versions and attempts

Codex ImageGen attempts used: **1 of 4** (v013), confirmed by the producer. Codex generated no other numbered version. v014, v015 and v016 are superseded local masked-composite variants made from the v013 image, not generator attempts, and have no review record. v017 is the final local composite.

- v013: Codex ImageGen edit of v012.
- v014: superseded local composite variant (SHA-256 `1a8dacc3e419f1c9279a94b68a59ee3a20a4bab8740be4430ef966c94164fb5d`). It differs from v012 across the whole frame, so the mask did not confine the edit.
- v015: superseded local composite variant, per the producer. No file was present to inspect.
- v016: superseded local composite variant (SHA-256 `a479c7c481a668d216a9de5852343e4f7c80a1a59f66f6f8d976879d9192c56b`). It is v013 pixel for pixel, plus the last pixel column of v012.
- v017: final local masked composite of v013 into v012.

This directory holds no agy / Nano Banana 3 version, and its attempt count is not recorded here.

## Contracts judged

- Krishna: one youthful figure, deep blue skin, curls, low band, one feather, yellow dhoti, red-orange shawl. A small pale stroke shows on the forehead. `character.json` asks for a plain forehead; `character-v002.json`, which the plan binds, allows a small U-shaped mark. In profile I cannot confirm a U shape.
- Kaliya: seven hoods on one connected dark body, serpent faces, no detached heads.
- Gopas: five distinct cowherds in simple dhotis, warm brown skin.
- Sages: four distinct bearded sages with two arms each. Devas: five crowned witnesses with two arms each, lower bodies hidden by cloud.
- Bhattathiri: Bhattathiri's absence is a deliberate, reviewer-directed departure from the plan, which still lists him under must_show and in its alt text; do not mark it as a missing figure.
- Series amendment (skin R-B up to about 140), 11×11 medians at the v012 producer report's coordinates: gopas 119-129; sages 112, 146, 156; devas 148, 149.

- `art/bible/series.json`: `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- `art/bible/series-amendment-v001.json`: `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476`
- `art/plans/d055.json`: `61c0235c3c25944e5dc0d9c3234b9c8b9010ed61b42b8cfbb17f00f57c634176`
- `art/bible/characters/krishna-vrindavan-youth/character.json`: `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d`
- `art/bible/characters/krishna-vrindavan-youth/character-v002.json`: `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`
- `art/bible/characters/kaliya/character.json`: `53e4ef84c76bb42484ce7ee3d8df72acfead8d81ca6773a8fc0085be1b4dfd71`
- `art/bible/characters/gopas/character.json`: `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0`
- `art/bible/characters/sages/character.json`: `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c`
- `art/bible/characters/devas/character.json`: `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138`
- `art/bible/characters/bhattathiri/character.json`: `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535`

## Checks

- limbs_hands_feet (needs-fix): Part of Bhattathiri's near foot, with visible toes, remains near x=190, y=915, and a faint sole line and toe of his other foot remain near x=300-322, y=903-909. Krishna's lifted foot shows five toes. On the planted foot I count five toe-end highlights at 12x, but Review J recorded four on v012; that conflict is unresolved.
- attachment_proportions (needs-fix): The leftover foot parts are attached to no figure. Remaining figures have attached limbs, and Kaliya reads as one connected serpent.
- faces (pass): Remaining faces are intact. They lie outside the correction area, where the pixel comparison found no change from v012.
- duplication_fusion (pass): One Krishna, one Kaliya, five gopas, four sages and five devas; no fusion between figures.
- text_artifacts (pass): No readable text, signature, logo or watermark observed.
- scene_style_continuity (needs-fix): Made from the unselected v012, not the accepted v011. 0 pixels changed outside the expanded correction bounds relative to v012, so its sage and deva skin remains (sampled R-B up to 156, above the limit of about 140). A pale strip of dhoti hem remains at about x=205-245, y=900-912, and a faint trace of its corner near x=60, y=850.

## Limits

The intake photos, D001 style anchors and character reference images were not available, so the contracts were judged from their text. Close views were temporary enlargements of these exact files and were not kept.
