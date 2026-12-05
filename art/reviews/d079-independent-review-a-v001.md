# D079 independent visual review

## Scope and method

I independently inspected the three selected landscape candidates at native resolution and in enlarged detail crops. Each verdict applies only to the candidate SHA-256 recorded below and to the exact frozen plan and contract bytes listed here. The images remain unapproved; this review does not grant artwork approval.

The final plan `/home/gehariharan/firstmate-narayaneeyam-mate/data/d079-production/review-contract-a/art/plans/d079.json` was hash-checked at `560d16da02500d0aad26585195cc41702f5b31f7d02f87434871c8d2819d1b9d`. The selected stanza entries are `d079-s001` (plan lines 55–106), `d079-s002` (109–157), and `d079-s003` (160–208). The scene instructions and disclosed reference assessments are at plan lines 74–86, 125–142, and 178–197. The plan binds the human-skin and adult Krishna rules at lines 29–30. Relevant character constraints include Rukmini's warm-brown skin and restrained bridal ornaments (`rukmini-d079/character-v001.json`, lines 15–18), adult Krishna's indigo skin, two-arm anatomy, low crown and unmarked forehead (`krishna-dwaraka-adult/character-v001.json`, lines 15–22), royal-group skin/anatomy (`d079-royal-groups/character-v001.json`, lines 12–19), and Uma's warm-brown skin and modest ochre jewelry (`uma-d029/character.json`, lines 8–12). Series style requires matte mineral color, no metallic gold, text or watermark (`series.json`, lines 4–6 and 36–45); the skin amendment and plan-specific captain tolerance were also read.

### Contract byte hashes

All 13 actual hashes below matched the expected values in the task contract. The check was `sha256sum -c` against a generated manifest in `.review-scratch/d079-review-a/contracts.expected.sha256`; every entry returned `OK`.

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d079.json` | `560d16da02500d0aad26585195cc41702f5b31f7d02f87434871c8d2819d1b9d` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama-dwaraka-adult/character-v001.json` | `bb1fab29c4bb31b38bd906b9775eed5522cf734f30c47d20e2782625ff99c25a` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d079-chariot-horses/character-v001.json` | `da68c2713d9a450aeb47ebe9e2b318d5e65399acc1f80df3f032bcb28516b982` |
| `art/bible/characters/d079-royal-groups/character-v001.json` | `48604d2123ec4d842a3ad6f3bb912395077ad5dc3d6db93d64a32c8d4db7325e` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/rukmi-d079/character-v001.json` | `87f657939867de440baee11facb02412fb90a42eae50133f1bc24e37884ddf33` |
| `art/bible/characters/rukmini-d079/character-v001.json` | `f86fa85e0c0ebfc27e815ae1c224fe809093caef7709189dba065d06bf355315` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/characters/uma-d029/character.json` | `10a67fe2054d31325697e899df1f9905700e4145fed6acf4a9c8bb7ed10e8d03` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

The actual source reference-map SHA-256 is `f21a9415351aa9cfcd4f06f896820e5d518fbde23f6e66ac32e5768a0b433fd1`. The brief's `content/sources/d079/photo-captions.txt` path does not exist in the supplied worktree. The caption file is present at its plan-bound path `intake/D079/photo-captions.txt`, SHA-256 `5f62b1bb6ee99dd10fa11b6b10022b14dd6df66a35752852d7575110bbcd772a`. It is referenced by the chapter JSON at `content/daskams/d079.json` (stanzas 1–3 at lines 15–62) and the plan at stanza caption anchors. Numbered reference photos 001–003 are present in both local intake and the OneDrive intake directory; local, OneDrive and reference-map SHA-256 values agree for each: `001.jpg` `abae1c983a44766724fc959673182c37e93f1e83aa6283b23bc6b3261251c602`; `002.jpg` `07c31966260bf8a9dabd753846faaf088b6b734cf38bbbd4431cd63b6b5763be`; `003.jpg` `ffc4251dc9092fa771315953564b9791e7f0442079dba92c0a0b7172597c9009`.

### Verification and visual evidence

- Candidate integrity: ran `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d079-review-a/expected.sha256` exactly as supplied. All three candidate lines returned `OK`.
- Contract integrity: ran `sha256sum -c` on the generated expected manifest described above. All 13 contract lines returned `OK`.
- Dimensions: `magick identify` reported 1671×941 for stanza 1, and 1672×941 for stanzas 2 and 3.
- Reference and caption integrity: ran `sha256sum` on the actual reference-map, actual intake caption file, and each selected local and OneDrive numbered photo. Digests are recorded above.
- Crops: `magick <candidate> -crop <WxH+X+Y> +repage -resize <scale> <absolute scratch path>` created detail images only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/13/narayaneeyam/.review-scratch/d079-review-a/`. Inspected candidate-wide native views plus close views of the stanza 1 arrival, Rukmini and Brahmin, stanza 2 grieving residents, distant Krishna and feet, and stanza 3 Rukmini, guards/attendants, hands/feet and shrine. No candidate or reference input was modified.
- Skin samples: for each listed rectangle I extracted 8-bit sRGB pixels with `magick <candidate> -crop <WxH+X+Y> +repage -depth 8 rgb:-` and computed the channel medians using Python `statistics.median`; R-B is median red minus median blue. Rectangles are source-image pixel coordinates and were selected within skin, not clothing or background.

## Candidate reviews

### Stanza 1 — `candidate-v005.png`

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/artifacts/d079/s001/landscape/candidate-v005.png`
- SHA-256: `07d5046bfd0ff6662ed55939d5864e57456e5c1ce133e7540298db425a8174c5`
- Inspection finished: **2026-12-05T03:10:55Z**
- Anatomy: The foreground Rukmini and seated Brahmin, adult Krishna and Balarama, king and retinue have connected bodies and ordinary proportions. No extra, missing, fused or duplicated limbs or people are visible. Krishna has one face and two attached arms; no duplicate Krishna.
- Faces: Main faces are individually legible and not malformed. Krishna's forehead is bare; his face and body are matte indigo-blue. No anomalous face marks are visible.
- Hands and feet: Enlarged views show five digits on Rukmini's joined hands, the Brahmin's open and resting hands, and the king's two open greeting hands. Countable visible feet show five toes each. No fused or extra digits are visible.
- Clothing and cast: Rukmini's sari and blouse provide modest traditional coverage. The Brahmin's bare upper torso is ordinary traditional dress. The retinue and welcoming king read as distinct supporting figures. Rukmini's painted ornaments are restrained. No sexualized framing.
- Text/signature artifacts: No readable text, caption, logo, signature or watermark in the image, including corners and the ground.
- Scene and reference fidelity: The candidate presents the canonical arrival/welcome and Rukmini honoring the seated messenger in one continuous palace approach, with both actions legible. The mapped photo 001 has a crowded palace arrangement; the plan's disclosed assessment says the arrival and honoring broadly fit and that the captioned arrangement is contextual. The candidate follows the plan's canonical staging.
- Character/deity contract: Rukmini's sampled skin-only patch at `(895,495)`, 22×18 px, has median RGB `(239.5,138,46)`, R-B **193.5**. It reads distinctly orange/copper in the full image, above the 145 ceiling. Balarama and the other human skin also visibly trends orange. This is a full-image-visible warm-brown contract failure. Krishna meets the adult identity, indigo, two-arm and bare-forehead rules; his low circlet and single upright feather are proportionate. No other definite contract defect found.
- **Verdict: needs-fix.** The orange Rukmini skin at the face, especially the sampled cheek patch near `(895,495)`, is prominent at full-image scale and violates the bound warm-brown rule.

### Stanza 2 — `candidate-v002.png`

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/artifacts/d079/s002/landscape/candidate-v002.png`
- SHA-256: `3639d2c797ce748656dec372d3c8e086062638f8245ab857698e444801baea67`
- Inspection finished: **2026-12-05T03:11:32Z**
- Anatomy: The foreground residents have distinct, attached limbs and recognizable human proportions. Their overlapping seated poses do not fuse bodies. No extra, missing or duplicated person/limb is visible. The distant Krishna is a single figure.
- Faces: Foreground faces are distinct and readable; tears and grief expressions are intentional. Distant Krishna is small but recognizable, with one head and no visible forehead mark. At that scale individual facial details are not resolvable and none visibly appears malformed.
- Hands and feet: I counted five digits on the two raised open palms of the standing resident and the countable hands in the enlarged foreground figures; overlapping face-covering and crossed hands remain connected with no visible digit error. The visible main foreground bare feet show five toes each. The peripheral man's foot running off the right mural edge is a natural edge crop.
- Clothing and cast: Residents wear modest traditional clothing; the bare male upper torso is ordinary traditional dress. The people are visually distinct citizens at doorways. No sexualized framing.
- Text/signature artifacts: No readable text, caption, logo, signature or watermark, including the ground and corners.
- Scene and reference fidelity: The candidate clearly shows grieving Kundina residents through a moonlit night and keeps Krishna's arrival distant and unobtrusive; no wedding scene or Shishupala appears. The mapped photo 002 is the plan-disclosed bright outdoor procession/wedding-like mismatch. That mismatch is present in the source; the candidate correctly follows the canonical stanza and plan.
- Character/deity contract: Skin-only samples read warm brown: central seated woman's cheek at `(425,500)`, 18×18 px, median RGB `(152.5,77,29)`, R-B **123.5**; right seated woman's cheek at `(1380,500)`, 20×18 px, median RGB `(160,81,29)`, R-B **131**. Neither reads orange/copper. Distant Krishna is matte indigo-blue with a low crown and upright feather; the available miniature view shows no visible contract breach. No character/deity defect found.
- **Verdict: pass.** No full-image-visible defect found. This pass is for this checksum only and does not imply approval.

### Stanza 3 — `candidate-v004.png`

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/artifacts/d079/s003/landscape/candidate-v004.png`
- SHA-256: `09cc97a8f702deecf2f8e2d1adfd1df5ffc9b8a1238b01b8d1464cbba5e550ea`
- Inspection finished: **2026-12-05T03:11:36Z**
- Anatomy: Rukmini, guards, attendants and the two small shrine murtis have connected, distinct bodies; no extra or fused limbs, malformed people, or duplicate figures are visible. The shrine murtis are too small for reliable digit counts; at native pixel size I see no wrong limb, and this is an observation only.
- Faces: Rukmini's face and the nearby attendants' faces are intact and distinct. No undisclosed forehead mark is visible on Rukmini. The small Shiva/Uma faces are secondary and show no clearly malformed feature.
- Hands and feet: Rukmini's hands support the offering tray; visible fingers are attached and countable without an extra/fused digit. The visible feet of Rukmini and the guards have five toes each. Hands and feet of the tiny shrine figures are below useful counting resolution and are not treated as defects.
- Clothing and cast: Sari, blouse and veil cover Rukmini modestly; the guards and attendants are separate, traditionally dressed figures. No sexualized framing. Rukmini's conspicuous layered ornaments and tall headpiece exceed the restrained bridal-jewelry contract (details below).
- Text/signature artifacts: No readable text, caption, logo, signature or watermark, including the ground and corners.
- Scene and reference fidelity: The candidate clearly stages bridal Rukmini leaving the palace with guards and offerings toward a nearby temple at dawn, with the shrine secondary. The mapped photo 003 shows a richly dressed Rukmini in a palace/temple passage but leaves guards and departure unclear; that partial match is disclosed in the plan. The candidate makes the departure legible as required.
- Character/deity contract: Rukmini's cheek patch at `(830,250)`, 20×15 px, has median RGB `(226,123,66)`, R-B **160** and visibly reads orange, above 145. This fails the warm-brown rule. A tall, scalloped gold headpiece at approximately `(730,170)`–`(830,255)`, together with dense layered necklaces and large armlet/waist ornaments, reads as crown-like palace regalia rather than restrained painted bridal ornaments; it is prominent in the full image and exceeds the bound Rukmini contract. At the distant shrine around `(1470,330)`–`(1575,440)`, Uma's skin is visibly yellow-gold rather than warm brown as required by the Uma contract. This is a small but legible color mismatch; the murti is intentionally secondary. Shiva is muted blue-grey. No problem is inferred from the murtis' unresolvable digits.
- **Verdict: needs-fix.** Orange Rukmini skin and the conspicuous crown-like regalia are independently visible defects; the yellow-gold Uma murti skin is an additional contract color mismatch.

## Recommendation and completion state

Revise stanza 1 and stanza 3 candidates for their listed skin and ornament/color defects, then independently review each new checksum against these exact plan and contract bytes. Stanza 2 may proceed to the next editorial review gate for this exact candidate checksum. None of these findings approves artwork or updates an approval manifest.

I inventoried the report and visual review for unresolved captain choices: **empty**. The pending captain art approval remains the standing state; this review raises no new captain decision. No approval call is inferred or granted.
