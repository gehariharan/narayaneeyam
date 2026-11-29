# D056 final repair round: producer inspection

Inspection time: 2026-11-28T07:43:00Z. Producer review only; this is not an independent review and does not approve artwork. The reviewed plan SHA-256 is `6e1f6f5a2dc31be5c2c1d75e4235b90143f616523758686eda872ccbce1ef33b`. Character contract files and SHA-256 values: `art/bible/characters/krishna-vrindavan-youth/character.json` `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d`; `art/bible/characters/gopas/character.json` `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0`; `art/bible/characters/devas/character.json` `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138`; `art/bible/characters/d056-kaliya/character.json` `39c53d882b334b1bfb76b600b8958fe05e374387dde49fdf83d3fb6abc15c7b2`; `art/bible/characters/d056-naga-wives/character.json` `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666`.

## S001 landscape v010

Exact candidate SHA-256: `06654c0fe8d275275e93742b3da72b09510c9910707ba545603885af13f45cc7` (1672x941). Prompt SHA-256: `fe99c9cc9259725e588413fbb8c735d95e9c39f8ce4b85fc618c97ba27282c`.

Inspected the exact native PNG and focused crops. The scene has Krishna dancing on one connected Kaliya body with five raised hoods, a bare forehead, and four distinct devas. The left and right foot crops each show five distinct toe tips. Both visible open hands show a thumb and four fingers. No malformed face, detached limb, duplicate person, text, or beam was visible. Deva skin reads warm brown to the eye. Four skin-only 10x10 patches at (1190,95), (1325,95), (1450,95), and (1590,95) have median red-minus-blue values 115, 56.5, 121, and 126 respectively. Two are above the approximately 120 guide, with the maximum six points above it. Because the numeric skin guide is not fully met, outcome is **uncertain** despite the visually brown reading. Earlier v009 independent needs-fix remains bound to v009; v010 has no independent review.

Focused crop SHA-256 values: left foot `449096d2da061a6b6ab3ae1256dcbaa7251bac134947cd99e394f7a02395d75d`; right foot `06f941f3fa0b5ee877537fea49d0f36c60b186cf621d11f072bca983c64a97aa`; devas `ee61c529da25e02f5b863989b1223faa98afed6da5911c6442323ba6a9decce0`; enlarged face crop `fd604d1d85e23f1188efb2bc547bc9dfcc4fb41b68f96a16f4bb3b4648367011`; hands `bd31bb1b9a038bb787273fb56300785123b11371b9984fc686d16eb820fbc9b7`.

## S002 landscape v007

Exact candidate SHA-256: `796c15bbe5d487d7f19dc9463a3f135ca644e4ebcf432e7209d71fed3c40ce0c` (1672x941). Prompt SHA-256: `45785f1c572dd722cf609215fbb8c735d95e9c39f8ce4b85fc618c97ba27282c`.

Inspected the exact native PNG and focused crops. Krishna's palms meet upright in a prayer-like pose; the three pale marks beside them do not make the action read as a rhythmic clap and resemble rays, contrary to the scene's action and avoid rules. Finger separation on the rear hand is not clear enough to verify all ten digits. Both feet are inside the frame and contact the two hoods. The lowered foot crop shows five distinct toe tips; the raised foot crop shows a toe cluster partly merged against the hood and does not establish five separate tips. The forehead is bare. Outcome is **needs-fix**. This is the one authorized fresh generation for S002; no further generation was made. Earlier independent needs-fix remains bound to v006; v007 has no independent review.

Focused crop SHA-256 values: hands `113ffced1a1c6a43827b6e85ccdc7be7a0246d5553183eff92500ed9ff2c9496`; lowered foot `1d1ec48ea4006db34174f17ee2a1b80ac1b89f69abe8836cc9aee4538d27db46`; raised foot `c2a049cd43db12c5d077887d6a7740e68a4d420215a3d4d6f60ce0083fa8536b`.

## Current stanza verdicts

These are the latest applicable exact-image outcomes; older independent records remain preserved against their own checksums.

| Stanza | Selected version | Latest verdict | Evidence |
| --- | --- | --- | --- |
| S001 | v010 | Producer uncertain; independent review needed for this version | This report; skin patch values 115, 56.5, 121, 126; toes corrected |
| S002 | v007 | Producer needs-fix | This report; prayer-like hands, action marks, raised-foot toe count uncertain |
| S003 | v011 | Independent pass | Review B |
| S004 | v005 | Independent pass | Review C |
| S005 | v004 | Independent pass | Review C |
| S006 | v006 | Independent needs-fix, forehead mark only | Review C; frozen pending Captain call |
| S007 | v003 | Independent pass | Review B |
| S008 | v003 | Independent pass | Review C |
| S009 | v007 | Independent pass | Review C |
| S010 | v002 | Independent pass | Review C |

All candidates remain unapproved. No approval manifest was changed.
