# D078 independent landscape candidate review

## Scope and method

I independently reviewed the two selected landscape candidates at native resolution and in enlarged crops. This review is bound to the exact candidate checksums below and the byte-exact frozen plan and character/series contracts whose SHA-256 values are recorded below. I used read-only candidate and reference inputs. All crops and enlargements were written under this worktree's `.review-scratch/d078/`; no candidate, master, approval manifest, or project source was changed. This is a review only and does not approve either image.

Candidate digests were checked with the supplied list, exactly as instructed:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d078-review-d/expected.sha256
.../artifacts/d078/s009/landscape/candidate-v002.png: OK
.../artifacts/d078/s010/landscape/candidate-v004.png: OK
```

I read the plan's stanza 9 and 10 entries (`art/plans/d078.json:467-512` and `:515-560`), their source stanzas (`content/daskams/d078.json:152-183`), and the direct photo mappings (`content/sources/d078/reference-map.json:100-118`). I opened both full candidates at native resolution, both mapped numbered references, and detail crops of faces, hands, feet, riders, horse bodies and legs, wheels, and frame edges. `identify` reported landscape dimensions of 1671×941 and 1672×941. Skin medians below were calculated from RGB pixels in skin-only 24×24 crops using ImageMagick raw RGB output and Python's median; crop coordinates are in source-image pixels as `WxH+X+Y`.

## Input integrity

Every frozen contract hash matched the expected hash in the task brief. These are the actual hashes of the files read:

| Contract file | SHA-256 |
|---|---|
| `data/d078-production/review-contract-d/art/plans/d078.json` | `28c6a137dca9114ce7faaf06e660d407e1bf3f660688dd8ae1d34f8034b649ae` |
| `data/d078-production/review-contract-d/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `data/d078-production/review-contract-d/art/bible/characters/balarama/character-v002.json` | `9ff529ae4fd200b03436145c117d20b7ee748feb6b9f76f4332a6830b14ebc3e` |
| `data/d078-production/review-contract-d/art/bible/characters/d078-brahmin-messenger/character-v001.json` | `984c3ddc03fc083bb3cda1b43de9af44c8b06e28c95bd0857d824a55731efc1f` |
| `data/d078-production/review-contract-d/art/bible/characters/d078-krishna-dwaraka/character-v001.json` | `db39de1c2d18c57dde3965dde271158764ede272c112499ccdd5a3f10466a5a5` |
| `data/d078-production/review-contract-d/art/bible/characters/revati/character-v001.json` | `6c2bd88b3a7d6ab32b805612ba3d33d62c7739f1267e2b977c115abe915d0f1a` |
| `data/d078-production/review-contract-d/art/bible/characters/rukmi/character-v001.json` | `5a7167f0cc0525d493bb90a443566fc695aa9762d3232442ce87f62414e0c65e` |
| `data/d078-production/review-contract-d/art/bible/characters/rukmini/character-v001.json` | `eb54e518a1bfe9becd38ee6d4ed53c011960f52efd8b8c5d6d1d355c3ecb1315` |
| `data/d078-production/review-contract-d/art/bible/characters/shishupala/character-v001.json` | `9aca8df53a203e8dc732d9b788323c1ed51812780fbc94b695d9cc89704b8c24` |
| `data/d078-production/review-contract-d/art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |

Reference-source hashes:

- `content/sources/d078/reference-map.json`: `e66265376b397026f8643ac83e72717401095ce90bb6151b9cea3fff48bf87da`
- The requested `content/sources/d078/photo-captions.txt` does not exist in the source checkout. The plan and source metadata point instead to `intake/D078/photo-captions.txt`; that actual file's SHA-256 is `63604a9bf78e2a29551d6b8b30314ff9346d39d6fefc5d94359cb59e229be71f` (`:61` caption #9, `:68` caption #10).
- The mapped references `intake/D078/009.jpg` and `010.jpg` have SHA-256 `ea9697c55e83af8748a899811a766737500fd9c1c9ab9e563a79292c90fbf062` and `3c51f6d550c8d1c0f2d5f9db6bc85dfb64ce5644bc210cb25bc97bdef3ac2aaf`, respectively. The corresponding OneDrive numbered photos have the same hashes.

## Candidate: stanza 9, landscape v002

- **Candidate:** `artifacts/d078/s009/landscape/candidate-v002.png` (1671×941)
- **SHA-256:** `a8131c071cd68660458ac635c2701029b4032c8050b7cc9e19457d5b6f954ce4` (verified above)
- **Finished inspecting:** `2026-12-05T02:31:29Z` (UTC, from `date -u`)
- **Anatomy:** Krishna has one face, two attached arms and two legs; the messenger has ordinary proportions, two arms and two legs. No duplicated or fused person is visible. Krishna's hand extended toward the messenger and his resting hand each show five digits. His forward foot clearly shows five toes. The side-on foot near source pixels x=650–700, y=840–890 shows only three distinct toe shapes and is large enough to resolve; this is a second visible digit error. The messenger's hands meet in prayer; his one exposed foot is large and clear enough to inspect.
- **Faces:** Both faces are distinct and legible, with no malformed features or accidental duplicate. No undisclosed forehead mark is visible.
- **Hands and feet:** The messenger's exposed foot at approximately source pixels x=1380–1450, y=820–855 has **four visible toes**, with three toe-separation lines at the enlarged detail. Krishna's side-on foot at approximately x=650–700, y=840–890 shows only **three distinct toe shapes**. Both feet are prominent enough to resolve at native size; these are digit errors, not miniature-resolution observations. The extended and resting Krishna hands each show five digits, and his forward foot has five toes. The messenger's prayer hands do not present an open palm for a separate digit count.
- **Clothing and cast:** The planned two figures are present. Krishna wears a cream dhoti and orange/ochre drape with painted ochre ornaments and a low crown with a peacock feather; there is no tall tiered crown or metallic shine. The messenger wears a cream dhoti and upper cloth with sacred thread. His bare upper torso is ordinary traditional dress, not exposed-skin or sexualized framing.
- **Text and signature artifacts:** No readable text, caption, signature, logo, or watermark is visible, including the ground and image edges.
- **Scene and reference fidelity:** The candidate shows the planned calm conversation: Krishna gestures with resolve toward the messenger, with a distant court-like structure in the architectural opening. The mapped photo `intake/D078/009.jpg` is a Krishna–Rukmini portrait with a peacock, not the messenger exchange or assembled court. The plan itself discloses this mismatch (`art/plans/d078.json:511-512`); that deviation is present. The candidate follows the canonical stanza and plan rather than copying the mismatched reference.
- **Character/deity contract:** Krishna reads as matte blue, with one face and two arms; his crown is low and single-band, and the ornaments are painted ochre. The messenger reads visibly warm brown rather than orange/copper. Skin-only medians: face crop `24x24+1148+344`, RGB `(191,110,49)`, **R−B 142**; torso crop `24x24+1122+480`, RGB `(181,102,45)`, **R−B 136**. Both are within the stated approximate 140–145 guide at the face threshold and read brown in the full image and crops.
- **Verdict: needs-fix.** Correct the messenger's four-toe foot and Krishna's three-toe side-on foot. All other inspected areas pass this review.

## Candidate: stanza 10, landscape v004

- **Candidate:** `artifacts/d078/s010/landscape/candidate-v004.png` (1672×941)
- **SHA-256:** `9ac99c60b941091a134e907ad3a198156522c40201160e4e1626f1bae706f677` (verified above)
- **Finished inspecting:** `2026-12-05T02:27:05Z` (UTC, from `date -u`; distinct from stanza 9)
- **Anatomy:** Krishna and the messenger each have one face and two arms; no duplicated or fused rider is visible. The reins-gripping hands on Krishna each resolve as five digits, and the messenger's two resting hands each show five. Human feet are covered or hidden by their garments and seat, so no human toe claim is made. The two horses are distinct, each with a readable head and four attached legs; no fused or extra horse limb is visible. The chariot is coherent, with a large wheel and a partly visible far wheel; spokes and rims are intact.
- **Faces:** Krishna's and the messenger's faces are legible and distinct, without malformed features or duplication. No undisclosed forehead stroke is visible.
- **Hands and feet:** The hands described above show no extra, missing, or fused digits. Human feet are not visible. Horse hooves are intact at the inspected scale.
- **Clothing and cast:** The cast matches the plan: Krishna and the delighted Brahmin messenger ride together. Krishna has a warm cream dhoti and ochre drape, painted ochre ornaments, a low peacock-feather crown, and no tall tiered crown. The messenger has a cream dhoti, upper cloth and sacred thread. His bare upper torso is ordinary traditional dress.
- **Text and signature artifacts:** No readable text, caption, signature, logo, or watermark is visible in the sky, road, foliage, water, or corners.
- **Scene and reference fidelity:** The candidate shows Krishna promptly departing by chariot with the messenger, a broad road, and distant inland hills, as required by `art/plans/d078.json:523-540`. The mapped `intake/D078/010.jpg` also depicts Krishna's chariot departure; no visual reference mismatch is disclosed. Caption #10 adds Bhattathiri's closing prayer, but the plan explicitly limits the image to the canonical chariot departure (`:559-560`); omission of that added prayer is the disclosed deviation and is present.
- **Character/deity contract:** Krishna reads as matte blue with one face and two arms, and his painted ochre ornaments do not exceed the low-crown/simple-ornament depiction. The messenger's skin visibly reads copper-orange, not warm brown. Skin-only medians: face crop `24x24+1300+277`, RGB `(207,114,43)`, **R−B 164**; torso crop `24x24+1275+415`, RGB `(206,115,45)`, **R−B 161**. Both exceed the stated 145 ceiling; the orange/copper cast is obvious in the full image and enlarged face/torso crops. This fails the messenger's warm-brown character contract (`character-v001.json`, line 1).
- **Verdict: needs-fix.** Repaint the messenger's skin so it visibly reads warm brown and measures within the stated limit. The other inspected areas pass this review.

## Recommendation and captain-call inventory

Revise both candidates for their image-specific defects, then obtain a fresh independent review bound to each revised checksum and the same exact plan/contract bytes. Do not treat this report as artwork approval; both images remain unapproved.

My captain-call inventory is empty. The pending captain art approval is the standing state and this review raises no new captain decision. The two needs-fix findings are concrete corrections, not open product choices.
