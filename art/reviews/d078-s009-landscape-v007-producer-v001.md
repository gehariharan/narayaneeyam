# D078 stanza 009 landscape producer visual review

- Review role: producer review; not independent and not art approval.
- Candidate: `artifacts/d078/s009/landscape/candidate-v007.png`
- Version / SHA-256: v007 / `b284bb340031479e805502bda7e30d077b9da229e83fb54ff922512e8efad00e`
- Dimensions: 1670x941
- Prompt / SHA-256: `artifacts/d078/s009/landscape/prompt-v007.txt` / `bb3c5c3fe9db5266f2c158730c6569e3548a247785601d4b24efb2a2aae026c0`
- Arguments / SHA-256: `artifacts/d078/s009/landscape/arguments-v007.json` / `a4290b7b5a11c4cd1007c017f84f2235cff461e8c42e9b51caecf9fe918652ee`
- Plan SHA-256: `28c6a137dca9114ce7faaf06e660d407e1bf3f660688dd8ae1d34f8034b649ae`
- Contract hashes: `art/bible/series.json` `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`, `art/bible/characters/d078-krishna-dwaraka/character-v001.json` `db39de1c2d18c57dde3965dde271158764ede272c112499ccdd5a3f10466a5a5`, `art/bible/characters/d078-brahmin-messenger/character-v001.json` `984c3ddc03fc083bb3cda1b43de9af44c8b06e28c95bd0857d824a55731efc1f`
- Reference / SHA-256: `intake/D078/009.jpg` / `ea9697c55e83af8748a899811a766737500fd9c1c9ab9e563a79292c90fbf062`
- Inspected at: `2026-12-05T03:47:08Z`
- Outcome: **uncertain**

## Image-specific observations

At native resolution and focused detail, the rug’s lower yellow border has a continuous small geometric ornament; the earlier pseudo-script-like glyph line is no longer visible. The people remain in the same seated conversation arrangement, with the same faces, gestures, clothing, furniture, garden opening, rug shape and overall palette. The image is 1670×941. Compared with v006, a native pixel comparison finds 39,476 differing pixels in the upper 1670×850 region outside the requested border edit; these are small contour and surface redraw differences visible on close comparison, while no material pose, cast, or composition change is apparent at native display size. This is disclosed because the edit renderer redrew some fine detail beyond the target strip.

Krishna’s forehead is bare. His cheek skin-only patch `(424,176,15,15)` has median RGB (85, 99, 170), B−R 85; shoulder patch `(260,338,15,15)` has median RGB (80, 93, 161), B−R 81, both deep indigo-blue. His open hand shows one thumb plus four fingers; his hanging hand also shows five digits. Both exposed feet show five toe ends. The messenger’s face skin-only patch `(1210,330,25,25)` has median RGB (189, 97, 38), R−B 151; torso patch `(1122,480,24,24)` has median RGB (207.0, 109.0, 43.0), R−B 164.0. His skin reads copper/orange and remains above the 145 limit. His face is distinct, with no forehead mark; his visible foot shows five toes and his joined prayer hands have no visible extra or fused digit. No duplicate or fused person, extra limb, readable text, signature, logo, or watermark is visible.

Producer outcome is uncertain because the messenger skin-tone residual remains and fine details changed outside the rug strip. The pseudo-writing removal itself is visually successful. Independent exact-checksum review is pending; this is not art approval.

## Focused-detail evidence

Crops were made from the exact selected candidate and individually inspected: `artifacts/d078/s009/review/crops-v007/rug-border-pseudo-writing-area.png` (SHA-256 `2dec9ae5b0eb9ca712c8ac2115c1f5ce8d7c30aa2f6206ffac2251510803811e`), `artifacts/d078/s009/review/crops-v007/messenger-face-2x.png` (SHA-256 `4f32ff3b3f684f93bfb3ded962f31beb83eccca23627396c61f2394836acc5ed`), `artifacts/d078/s009/review/crops-v007/krishna-open-hand-2x.png` (SHA-256 `f3d0c716e290e9102fefadf62945c53c86a735759a70ea350deb0047b8b92706`), `artifacts/d078/s009/review/crops-v007/krishna-face-forehead-2x.png` (SHA-256 `00bd1247aaeac570bf400fec5a9d709d921063b90c43f7cd072ed1078c2ae42c`), `artifacts/d078/s009/review/crops-v007/visible-feet-2x.png` (SHA-256 `4aeba1a01369bbeff15ea16be1d2bf003763727c5cdd3489b74ef399fa385c84`).

The targeted border edit removed the prior glyph-like marks; the messenger skin residual is measured above. Independent exact-checksum review remains pending.
