# Independent D056 landscape candidate review

Review completed: **2026-11-28T20:24:32Z**. This is an independent, read-only visual review of four exact candidate files. It does not approve artwork or update `art/approved/`.

## Integrity and method

Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d056-review-g/expected.sha256'` before opening images. All 15 listed files returned `OK`: the four candidates, reference map, captions, frozen plan, and eight frozen contract files. Contract and source-file hashes actually read:

| File | SHA-256 |
|---|---|
| Frozen `art/plans/d056.json` | `a9019066aea9a7a81836772079b0b1c2d040be377485a24e350d88d40fc2c53b` |
| Frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen `art/bible/characters/d056-kaliya/character.json` | `39c53d882b334b1bfb76b600b8958fe05e374387dde49fdf83d3fb6abc15c7b2` |
| Frozen `art/bible/characters/d056-naga-wives/character.json` | `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666` |
| Frozen `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Frozen `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| Frozen `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Frozen `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Frozen `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d056/reference-map.json` | `ac99f403b5dcdce2c3666aa59dedb12dcde6784dc26185d923464b5796e32daf` |
| `intake/D056/photo-captions.txt` | `002f7a485e56688cbb50e94bcc77e48cbcc7c84f96474b5fafad052cb71e3d36` |

Each candidate was opened individually at native resolution, then inspected in scratch crops saved only under `.review-scratch/d056/` in this worktree. `identify -format '%f %wx%h'` reported dimensions below. I inspected faces, all visible main-figure hands and feet, clothing, serpent/wife anatomy, edges/corners, ground and water for artifacts. Reference mappings were cross-checked against the frozen plan, chapter content, reference map and captions. The numbered reference photos are `intake/D056/001.jpg`, `002.jpg`, `005.jpg`, and `009.jpg` (plan stanza entries at lines 56–70, 109–123, 267–281, and 477–490; source map lines 12–14, 23–25, 56–58, and 100–102; captions lines 1–5, 8–12, 30–34, and 61–65). The same four photos exist in the OneDrive intake folder, and each local/OneDrive pair has identical SHA-256.

Skin medians below are from skin-only RGB patches in the original candidates; R−B is the median of per-pixel red minus blue. The amendment says warm brown is the visual condition and gives an approximate R−B ceiling of 140 (frozen `series-amendment-v001.json:8–13`); the captain clarification allows up to about 145 only when it still looks warm brown. Krishna's measured blue-minus-red values are also stated as a check against the plan's deep indigo-blue requirement. These measurements support, but do not replace, visual judgment.

## Candidate findings

### Stanza 1 — v012 — `d056-s001`

- Candidate: `artifacts/d056/s001/landscape/candidate-v012.png`; **1671×941**; SHA-256 `5b85481bb75c0f22fff2b86770ef0467fc888a3c163fe6620f5c29885f0ec964`.
- **Anatomy:** Krishna has one face, two connected arms and two legs. Kaliya reads as one continuous coiled serpent with several distinct raised hoods, not detached animals. The four distant devas remain separate figures. No fused or duplicate person is visible.
- **Faces:** Krishna's face and the four small deva faces are coherent at native size; no malformed or duplicate faces are apparent. The devas' facial details are miniature observations only.
- **Hands/feet:** Krishna's two open hands each show five digits. Both feet are visible, with five toes on each. No visible malformed or fused digits.
- **Clothing and cast:** Krishna wears the yellow dhoti, muted red-orange shawl, low band and one upright feather; the large moving earrings are legible. No exposed or sexualized framing. The compact four-deva group has modest dress and drums.
- **Text/signature artifacts:** No readable text, signature, logo or watermark found, including at the water, ground, or corners.
- **Scene/reference fidelity:** The plan asks for a dancing step on separated raised hoods, moving earrings, and distant devas beating drums (`art/plans/d056.json:73–77`). Those elements are present. The disclosed reference deviation is present in photo 001: it adds a halo, forehead mark, heavy jewelry and cinematic light and omits the devas/drums. This candidate omits those disclosed additions and includes the devas/drums called for by the canonical scene.
- **Character/deity contract:** Krishna's forehead is bare (allowed by the bound v002 sheet, `character-v002.json:11–13, 48`); his skin is deep matte indigo-blue. Blue-minus-red median in a 20×20 px arm patch at `(655,100)` is **85**. A 18×18 px deva skin patch at `(1205,116)` has median RGB `(181,103,51)` and median **R−B 125**; it reads warm brown, not orange. The style is painted, though high-contrast and richly saturated relative to the series' matte mineral palette.
- **Verdict: PASS.**

### Stanza 2 — v009 — `d056-s002`

- Candidate: `artifacts/d056/s002/landscape/candidate-v009.png`; **1672×941**; SHA-256 `5678bce9a51b7c10b6ab50423c54988c0dd2289c6bdaf3a4e5dbb97ecc30ff3a`.
- **Anatomy:** Krishna has one face and two attached arms and legs. Kaliya's separate hoods join one continuous serpent body; no detached serpent or duplicated figure is visible.
- **Faces:** Krishna's face and the serpent heads are coherent; no malformed or duplicated faces found.
- **Hands/feet:** The front clapping hand has five digits, but the rear hand at approximately **x=904–990, y=168–260 px** has only four visible digits total: one thumb and three fingers. It is a clear missing-finger defect in the large, central hand pose. The feet are both inside frame with five visible toes each. The lower foot at approximately **x=600–710, y=710–800 px** presses a body coil rather than a lowered hood; the plan specifically requires one foot on a lowered hood and the other on the raised hood (`art/plans/d056.json:125–129`).
- **Clothing and cast:** Traditional full dress; yellow dhoti, red-orange shawl, simple band and feather. Neck, wrist and other small painted ornaments remain restrained. No nudity or sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo or watermark found, including on water, ground and corners.
- **Scene/reference fidelity:** The disclosed photo 002 conflict is present: that image has many arms and does not show clapping. The candidate gives the planned clap, raised/lowered-hood action, and full figure, but the missing rear-hand digit and body-coil foot contact fail the explicit plan details.
- **Character/deity contract:** Krishna's forehead is bare; the two-arm youth form, low band, single feather, yellow dhoti and shawl conform. Blue-minus-red median in a 20×20 px arm patch at `(755,280)` is **88**. No warm-brown human cast is present in this scene.
- **Verdict: NEEDS-FIX.** Repair the visibly four-digit rear hand and show the lower foot pressing a lowered hood. These findings bind only to this candidate checksum.

### Stanza 5 — v006 — `d056-s005`

- Candidate: `artifacts/d056/s005/landscape/candidate-v006.png`; **1670×942**; SHA-256 `1ef70de7792c686fb28c805570bd35070a083c154aed884361ce542685f6e426`.
- **Anatomy:** Krishna has one face, two connected arms and legs. Kaliya is one continuous serpent structure with several separate hoods. Three naga wives each have a distinct human upper body attached to a separate serpent tail; no fused torsos, detached tails, repeated faces or extra limbs are visible.
- **Faces:** Krishna and the three wives have distinct, coherent faces. No malformed face or duplicate woman found.
- **Hands/feet:** Krishna's two gesture hands each show five digits; both feet are visible with five toes each and clear space from every hood. The wives' joined hands are visibly attached and prayerful; no visible digit error.
- **Clothing and cast:** Krishna wears the expected youth costume and restrained painted jewelry. The three wives wear modest cream/maroon wraps and ochre ornaments. No exposed skin beyond ordinary traditional dress or sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo or watermark found, including at river, bank and corners.
- **Scene/reference fidelity:** The plan discloses a direct mismatch in photo 005: it keeps Krishna standing on Kaliya, while the canonical stanza requires release and surrender (`art/plans/d056.json:281–288`). The candidate shows Krishna on the bank with both feet clear, compassionate attention, bowed/subdued Kaliya and the wives in prayer. It follows the planned release scene rather than the mismatched source pose.
- **Character/deity contract:** Krishna's forehead is bare and his skin is deep matte indigo-blue; blue-minus-red median in a 20×20 px arm patch at `(170,300)` is **71**. A 18×18 px naga-wife skin patch at `(1100,480)` has median RGB `(175,106,65)` and median **R−B 107**; it reads as natural warm brown. The wives' distinct attached tails and modest wraps match `d056-naga-wives/character.json:11–15`; the connected multiple-hood serpent follows `d056-kaliya/character.json:11–15`.
- **Verdict: PASS.**

### Stanza 9 — v008 — `d056-s009`

- Candidate: `artifacts/d056/s009/landscape/candidate-v008.png`; **1672×941**; SHA-256 `ed049f4d77fb5d9a111eee3f10cddd60a6cbb4431989cb226e033e6e92fee524`.
- **Anatomy:** Krishna has one face, two attached arms and ordinary seated legs. Three distinct gopas call toward him; no cloned or fused people or malformed limbs are visible. Their bare male upper torsos are ordinary traditional dress, not a defect. One Krishna foot is fully visible; five toes are visible. The other foot is tucked/obscured by the seated pose. His hands rest on his knees rather than forming open palms; no malformed fingers are visible. The gopas' open hands and visible feet show no apparent extra or fused digits at native size.
- **Faces:** Krishna and all three gopas have coherent, distinct faces; no malformed or duplicated faces found.
- **Hands/feet:** As above, no digit defect is visible in Krishna's resting hands or the gopas' calling gestures. Krishna's visible foot has five toes; his other foot is occluded by his folded legs.
- **Clothing and cast:** Krishna's yellow dhoti and muted shawl, low band and single feather conform. Gopas wear muted traditional dhotis/shawls; no sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo or watermark found, including in the dark ground, vegetation, water and corners.
- **Scene/reference fidelity:** The disclosed mismatch is present in source photo 009: it shows Krishna standing amid fire, and does not make the drinking action clear. This candidate shows awakened gopas calling, with one continuous curling fire stream visibly meeting Krishna's open mouth; he remains composed in indigo night. It follows the planned canonical protection scene (`art/plans/d056.json:493–497`).
- **Character/deity contract:** Krishna is bare-foreheaded, one-faced and two-armed, with deep matte indigo-blue skin; blue-minus-red median in a 20×20 px arm patch at `(300,455)` is **63**. A 20×20 px gopa skin patch at `(780,490)` has median RGB `(156,88,43)` and median **R−B 113**; it reads warm brown, not orange. The gopas are distinct, varied, and in muted traditional dress (`gopas/character.json:10–20`).
- **Verdict: PASS.**

## Recommendation and status

The exact-checksum independent outcomes are **pass** for stanza 1 v012, **needs-fix** for stanza 2 v009, **pass** for stanza 5 v006, and **pass** for stanza 9 v008. The stanza 2 finding should be addressed in a new candidate version and independently reviewed before any publication selection. No artwork is approved here; pending captain art approval remains the standing state. This review raises no captain decision. The empty captain-call inventory was attested with the required `fm-captain-hold.sh complete 'd056-review-g' --none` command.
