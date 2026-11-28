# D056 S006 v007 producer review under rebound contracts

Inspected at 2026-11-28T11:13:03Z. Producer review, not an independent review or approval. Exact selected-candidate SHA-256: `5d09e0415deb59a31ea7d0cca71b426d8021086768496cbeb6aeca96f5dd358e`; native dimensions 1672x941. Final plan SHA-256: `a9019066aea9a7a81836772079b0b1c2d040be377485a24e350d88d40fc2c53b`.

## Generation and contract binding

- Native ImageGen return: `/home/gehariharan/.codex-b/generated_images/01a220b3-011a-7c21-9922-744af57a7e34/exec-5b6b848b-66d0-4711-b325-e9d1728de61d.png`
- Saved candidate: `artifacts/d056/s006/landscape/candidate-v007.png`, SHA-256 above.
- Submitted prompt: `artifacts/d056/s006/landscape/prompt-submitted-v007.txt`, SHA-256 `a55d2df615247b78b76e5069a2e2bd4c955f87c6204a9580824862ebb87268d4`.
- Reference arguments: `artifacts/d056/s006/landscape/reference-arguments-v007.json`, SHA-256 `42cfbf4129c77a809792d0200c3322f36dccc44c592b55dedd49c745d548c830`.
- Provenance: `artifacts/d056/s006/landscape/provenance-v007.json`, SHA-256 `aed2d5ad9f1d5d3921d4f2524d6185f7764eec5bc68b3cd27a83b1774980a2ca`.
- Ordered ImageGen references: warm-brown D049 S009 v009 `0085b476c49f53a1285b58c3ac2aa40cc5f592a32e94c75c3b9d13d403fe1474`; mapped D056 photo `intake/D056/006.jpg` `37dcc3df645770976cfb1bbd4bdb6e0dcf3cb8526bdaa2b61ec7676c896b103f`; S006 v006 composition guide `0a14f512ded3e1ebfea65f651572482f42f9bec63ed107fe6485ed0bcf587bf0`; primary Krishna identity D067 S002 v004 `295c2fd87aabb9dfd655b69cdb2811d5b26da2483ea914cebeff11bc2a837068`.
- Base series `art/bible/series.json` SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`; bound amendment `art/bible/series-amendment-v001.json` `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476`; bound Krishna v2 `art/bible/characters/krishna-vrindavan-youth/character-v002.json` `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`; naga wives `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666`; Kaliya `39c53d882b334b1bfb76b600b8958fe05e374387dde49fdf83d3fb6abc15c7b2`.

## Native and focused visual inspection

I inspected the exact native candidate, the source photo, the whole-wife crop, separate enlarged crops for Krishna's face, pointing hand, both feet, the wives' prayerful hands, and the wives' torso-to-tail joins. The candidate preserves the planned left-to-right departure scene: Krishna gestures from the shore toward the island; three distinct naga wives depart with Kaliya. The source photo shows a more active Kaliya scene with a halo and different arrangement; the candidate follows the canonical departure concept and omits the photo's halo. Kaliya's three raised heads belong to one connected serpent body. Each wife has a distinct face, upper body and attached separate serpent tail. I saw no duplicate/fused person, detached limb, malformed face, text, watermark, beam, ray or shaft.

The visible Krishna gesture hand shows a thumb and four fingers. The frame-left foot crop shows five distinct toe tips. The frame-right foot is in profile and shows four separately distinct toe tips; a fifth tip is not separated in the crop. This is a remaining anatomy uncertainty/needs-fix observation, not a pass. The three wives' folded hands read as normal prayer gestures, though individual digits on the overlapping palms cannot all be counted separately at this scale. Krishna's forehead carries a small U-shaped white namam, consistent with the bound versioned contract; it is not a diagonal stray stroke.

## Skin samples

Skin-only 10x10 patches used median R minus median B for each channel. The three wives' face patches are visually warm brown and measure: wife 1 at (622,475), R-B 126; wife 2 at (780,455), R-B 124; wife 3 at (928,470), R-B 127. A second-wife arm patch at (800,505) measures R-B 128. These are within the Captain's tolerance of about 145 when the skin reads warm brown. Krishna's arm patch at (440,280) has median RGB (18,50,103), blue-minus-red 85, consistent with deep indigo-blue.

## Crop hashes

All crops are stored under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d056-production/crops/s006-v007/`.

- Wives, 2x: `1de02e9c7e89526293eb2de422fcf546ecec9d8ab5b319368345c7148ff28d26`
- Krishna face, 2x: `21295e703a8ee0e530e90b335ad3dd4359e09ecb389ac5fd4d3fc5bd5ac03894`
- Krishna pointing hand, 5x: `a42afad82c41e524e044a8b7264991e271e0d4ba1c382fe8b9d5d2ba3563d266`
- Krishna frame-left foot, 5x: `786da1e29e180efb1d0e424fb7dcdbb17c6e2ec6dfca33451383057438ea0eac`
- Krishna frame-right foot, 5x: `7364f3beb005a34df067cb45d29d4465a7f0f03b94b212108ad24e65703918dc`
- Wives prayer hands, 3x: `166af48408fd71278d08ae5714cf2d279d4673337cd9b7dbe32952a461d94a06`
- Wives tail joins, 2x: `36104496c292de737e21068ac761e02449d5cdb1a8977ff82f826ca2f2bffbbf`
- Wife face sample crops: wife 1 `9e58e81025a58de83e96ed0f76e5928b08b4e9ddcd156fda959b5613f712e416`; wife 2 `a59c07713dc40efb20cad4e2eaf65e1ff6e2fabc06eb9d699f525a90a3914821`; wife 3 `70d4759fa360a39fb93cdc25b1502a53133fde591c00c7651cdc7378bc2b9890`.

## Verdict

Skin correction succeeds: sampled wife patches are 124–128 R-B and visibly warm brown, and Krishna's blue patch is B-R 85. The full frame follows the planned departure scene. Producer verdict is **uncertain on the frame-right foot**, where only four distinct toe tips are visible and the fifth is not separated. After the two localized edits in v005 and v006, this was the one fresh v007 generation authorized by Firstmate. Keep v007 as the better selected comparison version because it resolves the orange-skin defect; disclose the foot observation in the full independent review request for all ten selected stanzas. All artwork remains unapproved.
