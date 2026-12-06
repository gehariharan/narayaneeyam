# D082 S005 landscape v005 producer review

- Reviewer: producer
- Inspected at: 2026-12-05T23:43:12Z
- Candidate: `artifacts/d082/s005/landscape/candidate-v005.png`
- Candidate SHA-256: `3150c07ef9351607a9df8563edc5c08407c8dd3a125bbfbcc994fa882cb9dd7e`
- Native dimensions: 1672×941 (landscape, approximately 16:9)
- Plan: `art/plans/d082.json`, SHA-256 `6c48d53d6cf55e6273557c4687db1ed531a2a634f075e2033d714414f3ba72ef`
- Series contract SHA-256: `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`; bound skin amendment SHA-256: `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476`.
- Character contracts: adult Krishna v001 `db39de1c2d18c57dde3965dde271158764ede272c112499ccdd5a3f10466a5a5`; Bāṇa v001 `f35cf932fde01cc37928278431a0f7070067340e4fc4cf170446ed2b0c0e05a4`; Sātyaki v001 `c7b3ec169afa74b635ff325232886644bd29b8042eaf60f8c04ff92002a61c2f`; Skanda v001 `91e13d4e885197a00bcd855a10df6a42e38a6bad7d890a620e065ea371a5dfb8`; Pradyumna v001 `812b1d162263c5230fa936f4589aea60fb3872d729aa5f66a4ab15fc0c97e2bb`; Shiva shared contract `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f`.
- Mapped source photo: `intake/D082/005.jpg`, SHA-256 `7d0f209f90b8a3855ddf03be70d4e185b977c333433b7ace61045c69d07ac4a9`.
- Ordered visual references: D049 warm-brown anchor `0085b476c49f53a1285b58c3ac2aa40cc5f592a32e94c75c3b9d13d403fe1474`; D001 S004 `9fe353cac5bb27947bc469e904d9f1e1303abde3275869a78f8a8bb553aad46d`; D001 S008 `9ec5a6aee85086fbb4ea45c555b1a8c33fbb1624306cc6e77a2b48969043e995`.
- Method: opened the exact v005 PNG at native resolution, compared it with the mapped battle image and ordered style/skin references, inspected Bāṇa’s arm layout in an enlarged detail crop and the foreground feet in an enlarged crop.

## Findings

**Outcome: needs-fix (producer review).** The image presents the three planned duels across one battlefield. Krishna has one face, deep indigo-blue skin and two attached arms; Shiva has one face, two arms and muted blue-grey skin. Skanda and Pradyumna are distinct, each with ordinary two-arm anatomy. Bāṇa has one face and exactly eight visibly attached arms: four spread to each side, all separately countable in the enlarged crop `s005-v005-bana-arms.png` (SHA-256 `dd8cc0d7d99a0df13736db9ed66b9e3ba4322dda352f03c44a988e60db649dd2`). The pictured soldier line is a distant army, not a duplicated principal figure. No readable text, signature, logo, watermark, outer border, beam, ray, shaft or gore is visible.

The final localized toe touch-up retained the composition and eight-arm count. In the enlarged feet crop `s005-v005-feet-final.png` (SHA-256 `c3395629af246b667629c4bcf78b380724d66dfa394f455fd40348b67003a05e`), Bāṇa’s fully visible foreground foot shows five toe forms. Sātyaki’s side-on ground foot shows several separated toe contours, but I cannot confirm a fifth distinct toe at this scale; this remains an uncertain anatomy residual after the final touch-up. Weapon grips are attached to the counted arms; individual digits are small and not all are independently countable in this broad scene.

Skin-only 9×9-pixel patch medians: Bāṇa chest (211,120,35), R−B 176; Sātyaki cheek (237,150,74), R−B 163; Skanda cheek (160,62,35), R−B 125; Pradyumna cheek (160,93,23), R−B 137. Krishna chest (91,119,166) has B−R 75, above the required 40. Shiva cheek is muted grey (163,154,146). Bāṇa and Sātyaki read orange/copper and remain above the skin ceiling after the two skin edits, fresh generation and final toe touch-up; the remaining flaw is skin-only. The captain’s standing skin rule is required for publication.

The mapped source photo is a dense multi-episode battle illustration. This candidate independently recomposes the stanza’s three canonical duels without reproducing its layout or effects.
