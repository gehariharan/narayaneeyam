# Independent visual review — Narayaneeyam dasakam 78

## Scope and method

I independently inspected the two selected landscape candidates against the byte-frozen plan, the listed series and character contracts, the mapped source photos, and the chapter stanza/caption context. Each candidate was inspected separately at its native 1671 × 941 px resolution, then in the face, hand, foot, crowd, edge, and scene detail crops listed below. Crops were written only under this worktree's `.review-scratch/d078-review-c/`; source candidates, references, contracts, and approval data were left untouched. Skin measurements use skin-only 15 × 15 px patches converted to RGB; values below are per-channel medians and R−B is calculated from those medians.

I verified both candidate hashes with `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d078-review-c/expected.sha256` (both `OK`), then independently re-read them with `sha256sum`. The frozen plan and contract hashes below match the expected values in the task brief. Candidate/reference dimensions were read using `file`. Visual inspection used `view_image` on the full native files and crops made with ImageMagick `magick -crop ... +repage <absolute scratch path>`; the scratch paths are recorded per image.

The mapped primary references are `intake/D078/007.jpg` and `intake/D078/008.jpg` per `reference-map.json`. Both references have the SHA-256 recorded in that map and match the corresponding OneDrive copies. The plan's stanza 8 entry explicitly discloses that photo 008 depicts Rukmini praying before a Krishna image without the messenger; that deviation is present. The content-sources path `content/sources/d078/photo-captions.txt` named for hash recording in the task is absent in this checkout. I used the preserved caption file at `intake/D078/photo-captions.txt` (actual SHA-256 below); its stanza 7 and 8 captions are lines 47–55.

## Contract and source hashes

All listed contract files were read. Actual SHA-256 values:

| File | SHA-256 |
|---|---|
| Frozen final `art/plans/d078.json` | `28c6a137dca9114ce7faaf06e660d407e1bf3f660688dd8ae1d34f8034b649ae` |
| Frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen `art/bible/characters/balarama/character-v002.json` | `9ff529ae4fd200b03436145c117d20b7ee748feb6b9f76f4332a6830b14ebc3e` |
| Frozen `art/bible/characters/d078-brahmin-messenger/character-v001.json` | `984c3ddc03fc083bb3cda1b43de9af44c8b06e28c95bd0857d824a55731efc1f` |
| Frozen `art/bible/characters/d078-krishna-dwaraka/character-v001.json` | `db39de1c2d18c57dde3965dde271158764ede272c112499ccdd5a3f10466a5a5` |
| Frozen `art/bible/characters/revati/character-v001.json` | `6c2bd88b3a7d6ab32b805612ba3d33d62c7739f1267e2b977c115abe915d0f1a` |
| Frozen `art/bible/characters/rukmi/character-v001.json` | `5a7167f0cc0525d493bb90a443566fc695aa9762d3232442ce87f62414e0c65e` |
| Frozen `art/bible/characters/rukmini/character-v001.json` | `eb54e518a1bfe9becd38ee6d4ed53c011960f52efd8b8c5d6d1d355c3ecb1315` |
| Frozen `art/bible/characters/shishupala/character-v001.json` | `9aca8df53a203e8dc732d9b788323c1ed51812780fbc94b695d9cc89704b8c24` |
| Frozen `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |
| `content/sources/d078/reference-map.json` | `e66265376b397026f8643ac83e72717401095ce90bb6151b9cea3fff48bf87da` |
| `content/sources/d078/photo-captions.txt` | Missing at this path; no hash available |
| Preserved `intake/D078/photo-captions.txt` | `63604a9bf78e2a29551d6b8b30314ff9346d39d6fefc5d94359cb59e229be71f` |

Reference hashes, also matching the task's map and OneDrive copies:

- `intake/D078/007.jpg`: `3533ccce653388e95d80647340f8a8d0290dc3165def65561ce66d5fc264b36c`
- `intake/D078/008.jpg`: `eed5e5fa96d477172c75f720c4bcf81b7a8fb2138528bbe8abba3d90ab2a1688`

## Candidate: stanza 7, landscape, v003

- Candidate: `artifacts/d078/s007/landscape/candidate-v003.png`
- Verified SHA-256: `5dd05c682d04a88289ea6439e8a3b8e3354c64a1643b2f2019b226adb94ee6c4`
- Native size: 1671 × 941 px.
- Finished inspecting this image at **2026-12-05T02:25:02Z** (`date -u`).
- Plan context: frozen plan `art/plans/d078.json` lines 372–416 requires foreground Rukmini in prayerful appeal in a palace shrine alcove and a distant court silhouette through an arch; it says Krishna need not appear. Character refs are Rukmini v001 and Shishupala v001. Mapped reference is `007.jpg`; caption #7 says Rukmini asks Krishna for protection (`intake/D078/photo-captions.txt`, lines 45–48; stanza source in `content/daskams/d078.json`, stanza 7 at lines 123–126).
- Full image/detail crops inspected: `.review-scratch/d078-review-c/s007-face.png`, `s007-hands.png`, `s007-hands-2x.png`, and `s007-distant-court-2x.png`.

**Findings by area**

- **Anatomy:** Rukmini has one face, a connected torso, and two arms in ordinary adult proportions. No extra, fused, or missing limb is visible. The seated lower body is draped; feet are not visible to count and are not visibly cut off. The distant procession is miniature; its small digits are not resolvable at this image scale and nothing visible at that scale is wrong. Peripheral figures naturally meet the mural edge.
- **Faces:** Rukmini's face is coherent and legible. A red vertical forehead streak/tilak is visible at approximately native pixels **x=575–594, y=91–121**. Neither the stanza plan nor her character contract discloses a forehead mark. Under the stated mark rule this is a visible character-contract defect.
- **Hands/feet:** Rukmini's raised open hand shows five digits. Her prayer gesture shows four distinct fingertips and the thumb is partly overlapped by the joined pose; the gesture is coherent, with no extra or malformed digit. No foot is visible to count.
- **Clothing and cast:** Her cream-and-maroon sari covers her modestly; there is no erotic framing. The visible cast is Rukmini foregrounded and a distant court group, consistent with the plan. Jewelry is dense, but I do not count it as a separate defect under the threshold for clearly palace-like regalia beyond contract.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible. I checked the corners and the plant/ground areas; no stray mark reads as text or signature.
- **Scene and reference fidelity:** The candidate shows Rukmini praying in a palace alcove and a small court procession beyond an arch, matching the plan and the protection plea in the mapped reference/caption. No plan-disclosed reference mismatch applies to stanza 7.
- **Character/deity contract:** No deity is physically shown. Rukmini’s 15 × 15 px cheek patch at `(588,253)` has median RGB **187, 99, 43**, so **R−B = 144**. It reads as warm brown with a pronounced orange cast, but still brown rather than distinctly orange/copper to my eye; the measurement is at the upper end of the stated allowed range and is not an additional failure. The forehead mark is the defect cited above.

**Verdict: needs-fix.** Remove the undisclosed forehead streak at the cited pixel region in a new candidate; this review does not approve the image.

## Candidate: stanza 8, landscape, v003

- Candidate: `artifacts/d078/s008/landscape/candidate-v003.png`
- Verified SHA-256: `4436e79a19bfd5314febb028a74434482d69fe428900e2abe6a7debf982a0381`
- Native size: 1671 × 941 px.
- Finished inspecting this image at **2026-12-05T02:25:54Z** (`date -u`).
- Plan context: frozen plan `art/plans/d078.json` lines 419–464 calls for a spacious two-person scene with adult Krishna moved by the Brahmin messenger's report, a restrained compassionate expression and one open hand, with no literal heart. Character refs are D078 Krishna v001 and Brahmin messenger v001. The plan explicitly discloses the photo mismatch at lines 463–464. The stanza source is `content/daskams/d078.json`, stanza 8 at lines 140–143; caption #8 is `intake/D078/photo-captions.txt`, lines 52–55.
- Full image/detail crops inspected: `.review-scratch/d078-review-c/s008-krishna-face.png`, `s008-messenger-face.png`, `s008-hands.png`, `s008-hands-2x.png`, `s008-feet.png`, `s008-feet-1_5x.png`, `s008-messenger-foot-edge.png`, `s008-right-edge-2x.png`, and `s008-floor-edge.png`.

**Findings by area**

- **Anatomy:** Both figures have coherent adult proportions and attached limbs. Krishna has one face, two arms and two legs; the messenger has one face, two arms and two legs. No malformed or duplicated person is visible. The messenger's full visible foot is not cut by the right frame edge; the inspected edge crop shows it fully.
- **Faces:** Krishna and the messenger have coherent faces with no malformed features. Krishna has no visible forehead stroke or fleck. Expressions are restrained and compassionate.
- **Hands/feet:** Krishna's open hand shows five digits; the relaxed hand on his knee shows four extended digits, with the thumb tucked/occluded by the pose. The messenger's open hand shows five digits; on his chest hand four fingers are visible and the thumb is occluded by the pose. No visible hand shows an extra or malformed digit. Krishna's visible foot has five toes; his other foot is concealed by the drape. The messenger's visible foot has five toes; his other foot is concealed by his seated pose. The small/occluded digits are observations, not defects.
- **Clothing and cast:** Krishna wears a cream dhoti with a muted ochre drape and flat painted ochre ornaments; his low crown and peacock feather do not read as a tall tiered crown. The messenger wears a simple cream dhoti and upper cloth with a bare upper torso in ordinary traditional dress, which is not a defect. No exposed skin beyond that ordinary dress or sexualized framing is visible. Exactly the planned two-person cast appears.
- **Text/signature artifacts:** No readable text, written message, signature, logo, or watermark is visible. I inspected water, floor, and frame edges; no stray mark reads as a signature.
- **Scene and reference fidelity:** The candidate follows the canonical stanza and plan: the messenger addresses Krishna, who responds with a softened expression and open hand. The disclosed deviation is present: mapped photo `008.jpg` depicts Rukmini praying before a Krishna image without the messenger, while this candidate shows the planned messenger-led exchange. Per the plan, the candidate is judged against the canonical scene on the remaining areas.
- **Character/deity contract:** Krishna's matte blue skin reads as the contracted indigo-blue family; he has one face and two arms, without beams or halo rays. The messenger's 15 × 15 px skin-only face patch at `(1170,260)` has median RGB **192, 105, 50**, so **R−B = 142**. It reads as warm brown rather than orange/copper and is within the stated threshold. The ochre ornaments are painted rather than metallic; I did not find clearly palace-like regalia beyond the contract.

**Verdict: pass.** No visible defect meets the stated fail threshold. The disclosed reference deviation is present and the candidate follows the canonical plan; artwork remains unapproved.

## Recommendation and approval state

Request a new version for stanza 7 to correct the undisclosed forehead mark, then independently review that exact new checksum. Stanza 8 passes this independent visual review at the checksum above. This report is not artwork approval and changes no approval manifest; both selected candidates remain unapproved. I found no unresolved captain choice raised by this review, so the captain-call inventory for this review is empty; the standing art-approval state is unchanged.
