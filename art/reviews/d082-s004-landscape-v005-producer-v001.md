# D082 S004 landscape v005 producer review

- Reviewer: producer
- Inspected at: 2026-12-06T01:11:51Z
- Candidate: `artifacts/d082/s004/landscape/candidate-v005.png`
- Candidate SHA-256: `4eb95d72c1d95fa2d6de6147fc586554d623ccb42bd43cfab338f1f73981c44d`
- Native dimensions: 1672×941 (landscape, approximately 16:9)
- Mapped source: `intake/D082/004.jpg`, SHA-256 `ef025af654662106ed0b34e364fbeed1f649e4e5b0116e81b1ff0f6a346c229c`
- Plan: `art/plans/d082.json`, SHA-256 `6c48d53d6cf55e6273557c4687db1ed531a2a634f075e2033d714414f3ba72ef`
- Series contract: `art/bible/series.json`, SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`; bound skin amendment: `art/bible/series-amendment-v001.json`, SHA-256 `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476`.
- Character contract hashes: adult Krishna `db39de1c2d18c57dde3965dde271158764ede272c112499ccdd5a3f10466a5a5`; Aniruddha `ef2ccf152b749b0ac37be7314c76f779d0ebfe69fc03b930df434a8500750505`; Uṣā `5ac2c0dd8dba6d1b1d6c07d74c08761186e97fc7a6000c43911f43a83ba134fe`; Bāṇa `f35cf932fde01cc37928278431a0f7070067340e4fc4cf170446ed2b0c0e05a4`; Yādavas `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada`.
- Ordered visual references: D049 warm-brown anchor `0085b476c49f53a1285b58c3ac2aa40cc5f592a32e94c75c3b9d13d403fe1474`; D082 photo 004 above; D001 S004 `9fe353cac5bb27947bc469e904d9f1e1303abde3274269a78f8a8bb553aad46d`; D001 S008 `9ec5a6aee85086fbb4ea45c555b1a8c33fbb1624306cc6e77a2b48969043e995`.
- Method: inspected the exact candidate at native size against the caption-mapped image and matte references; enlarged Krishna’s open hand, the bound couple, and the standard-bearers.

## Findings

**Outcome: needs-fix (producer review; skin-only residual).** The scene follows stanza 4: Krishna leads two separate Yādava standard-bearers toward Śoṇitapura; Bāṇa watches from the wall; Uṣā stands beside Aniruddha, who is tied with plain rope. Photo 004 itself depicts an embracing couple, so the deliberate mismatch with its #4 caption and the verse is recorded in the plan; the candidate follows the canonical siege scene rather than the photo’s pose. The candidate has distinct faces and connected bodies, no duplicated physical figure, and no visible text, watermark, signature, logo, beam, ray, shaft or outer border. Krishna has one face, two arms, deep indigo skin (sampled chest B−R 101) and a bare forehead. His enlarged open hand shows a thumb and four fingers. The standard-bearers’ visible feet and the bound couple’s visible feet remain within frame; the tied man’s hands are obscured by his pose and rope, not detached.

Skin-only 9×9-pixel patch medians on the selected image: Uṣā cheek (185,101,41), R−B 144; Aniruddha cheek (187,102,42), R−B 145; Yādava standard-bearer cheeks (158,86,35), R−B 123 and (178,100,43), R−B 135. The couple’s skin reads orange/copper in the enlarged view at the upper edge of the captain’s tolerance. This is the remaining skin-only flaw after the candidate’s repair sequence and final touch-up; it needs independent exact-checksum review and captain disposition under the standing skin rule. The image is not art-approved.

- Focused hand crop: `/home/gehariharan/firstmate-narayaneeyam-mate/data/d082-production/inspections/resumed/s004-v005-krishna-open-hand.png`, SHA-256 `530e2600bb3eac44f0bc52a212ce2e08d18e1c1ff5ee803b6a2b02ba6fbdd2ef`.
