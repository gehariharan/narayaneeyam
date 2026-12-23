# D029 S004 v008-codex-composite visual review v001

- Reviewer: Claude (no-mistakes review fix round, claude-opus-5-6)
- Inspected: 2026-12-23T05:44:21Z, opened individually at native resolution, beside its source
- Source: `artifacts/d029/s004/landscape/candidate-v003.png`, SHA-256 `48b91dbf592515b4e9c98ec72304337c7cb7f9240f1d949cea674731acb0dbf1`, 1671 × 941 (the selected image in `art/batches/d029-comparison-v003.json`)
- Candidate: `artifacts/d029/s004/landscape/candidate-v008-codex-composite.png`, SHA-256 `60fa72496dd7a20ebe9a0bb8030e3280e3a64b7ae2d7e28422eb78fbdb2afff4`, 1671 × 941
- Made with: Codex ImageGen (v004) + local masked composite into v003
- Outcome: **needs-fix**. Both new feet are correctly drawn and attached. A full-size comparison with v003 found 43,148 changed pixels and **0 outside** the expanded bounds (x=210,y=720,w=125,h=110 and x=1200,y=720,w=160,h=110, each expanded by 40 pixels). However, the blended edge shows in three places: the white-haired deva's knee outline breaks and shifts about 5 pixels near x=295, y=715; the dark contour under the asura's new foot is mostly faded into the ground and its lower toes are weakened, about x=1255-1300, y=825-835; and the contour under the deva's new toes has a milder fade, about x=250-285, y=822-828. Do not approve.

This replaces an earlier Codex review of the same file, which had no recorded inspection time and did not judge every required contract. Hashes, dimensions and pixel counts here were measured again from the files.

## Versions and attempts

Codex ImageGen attempts used: **1 of 4** (v004), confirmed by the producer. Codex generated no other numbered version. v005, v006 and v007 are superseded local masked-composite variants made from the v004 image, not generator attempts, and have no review record. v008 is the final local composite.

- v004: Codex ImageGen edit of v003.
- v005, v006, v007: superseded local composite variants. The three files are byte-identical (SHA-256 `1a00a5cf2600bd7a3d4a4d6ecf68fdf49941ee1a5de5d30d366c324938b054d8`) and pixel-identical to v004, so the mask had no effect.
- v008: final local masked composite of v004 into v003.

This directory holds no agy / Nano Banana 3 version, and its attempt count is not recorded here.

## Contracts judged

- Mohini: modest opaque maroon and cream sari, dark hair, ochre jewellery, two arms, two feet; one figure only.
- Devas and asuras: distinct human faces, natural bodies, no horns. Shawls are maroon or brown rather than the muted blue the deva sheet also allows, unchanged from v003.
- Plan and series: two separate rows, one bowl, one vessel, calm watching asuras, matte palette, no border.

- `art/bible/series.json`: `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- `art/plans/d029.json`: `744487e77c0c2d8a76b2e6a0ae34704a8b0a049aea95a6ef0a09c8c45c5f666a`
- `art/bible/characters/mohini/character.json`: `bdadc3517a760c20f6c1445446484c75c9cde074c59ac7e571a6fdaa35a3591c`
- `art/bible/characters/deva-asura-groups-d029/character.json`: `8190b96b1a2c419028926eaacd26c782fe53ed54a7874e242268864f0a1f6db1`

## Checks

- limbs_hands_feet (pass): The white-haired deva and the bearded asura each gain one bare foot with five toes, though blending weakens the asura's lower toes. Mohini has two arms and two feet; no extra limbs.
- attachment_proportions (pass): Both new feet emerge from the folded legs at plausible size; hands trace to their owners.
- faces (pass): All nine faces are intact and distinct. They lie outside the correction areas, where the pixel comparison found no change from v003.
- duplication_fusion (pass): One Mohini, four devas, four asuras, one bowl and one vessel; no fusion.
- text_artifacts (pass): No readable text, signature, logo or watermark observed.
- scene_style_continuity (needs-fix): 0 pixels changed outside the expanded correction bounds, but the blended edge shows: the white-haired deva's knee outline breaks and shifts about 5 pixels near x=295, y=715; the dark contour under the asura's new foot is mostly faded into the ground and its lower toes are weakened, about x=1255-1300, y=825-835; and the contour under the deva's new toes has a milder fade, about x=250-285, y=822-828.

## Limits

The intake photos, D001 style anchors and character reference images were not available, so the contracts were judged from their text. Close views were temporary enlargements of these exact files and were not kept.
