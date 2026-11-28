# D056 stanza 2 landscape independent visual review

## Scope and method

I independently reviewed the assigned landscape candidate at native resolution and in focused details. The exact frozen plan bytes and the listed frozen series/character contract bytes were read and hash checked. I checked the source photo mapped to stanza 2 through the final plan and `content/sources/d056/reference-map.json`; the caption file also identifies `002.jpg` as stanza 2. No review records or producer review notes were consulted. The candidate remains unapproved; this report does not confer approval or change an approval manifest.

The input checksum command was `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d056-review-j/expected.sha256'`. Every listed line returned `OK` (candidate, reference map, caption file, plan, series bible, all five character files, versioned Krishna sheet, and series amendment). The candidate's exact checksum was also re-read directly with `sha256sum` after visual inspection.

I used `identify` to confirm candidate dimensions (1672 x 941; 16:9) and the mapped source photo dimensions (736 x 1434). I opened the full candidate at native resolution, then made enlarged, read-only inspection crops with ImageMagick under `.review-scratch/d056-review-j/` in this worktree and viewed them: Krishna's face and hands, both feet and surrounding hoods, a separate enlarged view of each foot, and lower-right water/edge detail. All scratch outputs were outside `artifacts/` and `intake/`; original files were not edited.

## Exact contract and source hashes

| File read | SHA-256 |
|---|---|
| Frozen final plan `art/plans/d056.json` | `a9019066aea9a7a81836772079b0b1c2d040be377485a24e350d88d40fc2c53b` |
| Frozen series bible `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen Kaliya contract `art/bible/characters/d056-kaliya/character.json` | `39c53d882b334b1bfb76b600b8958fe05e374387dde49fdf83d3fb6abc15c7b2` |
| Frozen naga wives contract `art/bible/characters/d056-naga-wives/character.json` | `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666` |
| Frozen devas contract `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Frozen gopas contract `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| Frozen Krishna shared contract `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Frozen Krishna v002 contract `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Frozen series amendment `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d056/reference-map.json` | `ac99f403b5dcdce2c3666aa59dedb12dcde6784dc26185d923464b5796e32daf` |
| `intake/D056/photo-captions.txt` | `002f7a485e56688cbb50e94bcc77e48cbcc7c84f96474b5fafad052cb71e3d36` |

## Candidate review

- **Stanza / concept / orientation:** Dasakam 56, stanza 2, `d056-s002`, landscape.
- **Version / file:** v012, `artifacts/d056/s002/landscape/candidate-v012.png`.
- **Verified SHA-256:** `34e81e135b1dd5ef5aba72ba28e98fa012aaf1962bd77d421280c382997d2037`.
- **Review time:** 2026-11-28 21:13:43 UTC.
- **Exact plan binding:** frozen `art/plans/d056.json`, SHA-256 above. Its stanza 2 scene requirements are at lines 109–138; in particular, lines 126 and 129 require the clapping palms to meet and all ten fingers to be countable. The assigned v012 candidate is not the candidate named by the frozen plan's landscape metadata: lines 144–146 point to v006 and its different hash. This review evaluates v012 as explicitly assigned, against the scene and character requirements in the bound plan bytes.

### Findings by area

- **Anatomy:** Krishna has one youthful body, one face, two attached arms, and two attached legs in ordinary proportions. Both legs connect naturally to the torso. Kaliya is depicted as a group of distinct raised cobra hoods over a layered coiled serpent body; I saw no detached head, duplicate person, or human limbs on the serpent. The anatomy is legible in the full image.
- **Faces:** Krishna's side-profile face is coherent and readable at the face crop; his eye, nose, mouth, and ear are distinct. The cobra faces have readable eyes and mouths. I saw no malformed or duplicated human face.
- **Hands and feet:** Each hand visibly has a thumb and four separate fingers. However, at approximately x=978–1095, y=74–225 in the 1672 x 941 image, the two open hands remain visibly separated by a gap; the palms do not meet. This is a clear, full-image-readable failure of the required rhythmic clap, not a miniature-resolution uncertainty. **This is the needs-fix finding.** Both feet are fully inside the frame and attached. I counted five separate toes on the lowered foot at approximately x=548–676, y=708–795 and five on the raised foot at approximately x=966–1097, y=520–586. One foot presses a lowered hood and the other is placed on a raised hood.
- **Clothing and cast:** Krishna wears a yellow dhoti and red-orange shawl, with a simple low gold band and one upright peacock feather. His upper torso is bare in ordinary traditional dress. Painted ochre-gold earrings, necklace, armlets, wrist bangles, and anklets are visible; they do not read as palace regalia or a tall tiered crown. There are no extra human figures; the stanza 2 cast is Krishna and Kaliya.
- **Text and signature artifacts:** I found no readable text, signature, logo, or watermark in the full image or in the inspected water, grass, and corner details.
- **Scene and reference fidelity:** The candidate clearly shows Krishna dancing across Kaliya's raised/lowered hoods in a matte mural scene and follows the stanza's movement between hoods. The mapped source is `intake/D056/002.jpg` (reference map lines 23–31; caption lines 8–13). The plan itself discloses that this source photo shows many arms and does not show clapping (plan line 18 in the continuity mapping, and lines 121–127 for stanza 2); those disclosed deviations are present in the reference. The candidate appropriately omits the source's many arms, tall crown, cinematic glow, and unrelated prop. Its hands still fail the canonical clapping action because the palms remain apart.
- **Character/deity contract:** Krishna reads as the intended deep matte indigo-blue youthful cowherd, with one face, a bare forehead, a simple low band, and one upright feather. There is no forehead mark to assess as a defect. No warm-brown human character appears in this stanza image, so no warm-brown skin-only R-B sample applies; Krishna's blue skin is the required color. Kaliya's multiple distinct heads and connected-looking coil follow the scene-specific multi-hood serpent contract. The face, clothing colors, and figure are visually coherent with the bound character contracts.

### Verdict and recommendation

**Verdict: needs-fix.** The hands are visibly separated instead of meeting in the required clap (full-image pixel region above). Retain this exact review as checksum-bound evidence for v012; do not mark or treat the candidate as approved. The standing pending captain art approval remains unchanged and is not a new decision raised by this review.

## Completion inventory

I reviewed the completed report and visual review for unresolved choices belonging to the captain. The image has a concrete scene-plan defect and the recommendation is to keep it unapproved; neither requires a new captain choice. The captain-call inventory for this review is empty. I attested that state through the specified `fm-captain-hold.sh complete 'd056-review-j' --none` command.
