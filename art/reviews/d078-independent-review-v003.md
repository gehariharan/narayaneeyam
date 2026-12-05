# Independent visual review — D078 stanza 9 landscape candidate v007

## Scope and binding

I independently inspected the single selected candidate at native size and in focused enlargements. This is an independent checksum-bound review, not producer observation or artwork approval. The image remains unapproved. The candidate is stanza 9, concept `d078-s009`, landscape 16:9, version `v007`.

Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/artifacts/d078/s009/landscape/candidate-v007.png`

- SHA-256: `b284bb340031479e805502bda7e30d077b9da229e83fb54ff922512e8efad00e`
- Verification: `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d078-review-v003/expected.sha256` reported this candidate `OK`.
- Native dimensions: 1670 × 941 pixels (`identify -format '%wx%h\\n' ...`).
- Finished visual inspection: **2026-12-05T03:58:06Z**, from `date -u` immediately after the final image and detail-crop inspection.

The final plan’s frozen copy and the active plan file in the candidate worktree have the same SHA-256, binding this review to the exact plan bytes: `28c6a137dca9114ce7faaf06e660d407e1bf3f660688dd8ae1d34f8034b649ae`.

## Contract and source hashes

All listed frozen contract hashes matched the expected values in the task brief. The applicable scene/series and character contracts were read; the other listed chapter character contracts were hash-checked for the frozen bundle.

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d078.json` | `28c6a137dca9114ce7faaf06e660d407e1bf3f660688dd8ae1d34f8034b649ae` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama/character-v002.json` | `9ff529ae4fd200b03436145c117d20b7ee748feb6b9f76f4332a6830b14ebc3e` |
| `art/bible/characters/d078-brahmin-messenger/character-v001.json` | `984c3ddc03fc083bb3cda1b43de9af44c8b06e28c95bd0857d824a55731efc1f` |
| `art/bible/characters/d078-krishna-dwaraka/character-v001.json` | `db39de1c2d18c57dde3965dde271158764ede272c112499ccdd5a3f10466a5a5` |
| `art/bible/characters/revati/character-v001.json` | `6c2bd88b3a7d6ab32b805612ba3d33d62c7739f1267e2b977c115abe915d0f1a` |
| `art/bible/characters/rukmi/character-v001.json` | `5a7167f0cc0525d493bb90a443566fc695aa9762d3232442ce87f62414e0c65e` |
| `art/bible/characters/rukmini/character-v001.json` | `eb54e518a1bfe9becd38ee6d4ed53c011960f52efd8b8c5d6d1d355c3ecb1315` |
| `art/bible/characters/shishupala/character-v001.json` | `9aca8df53a203e8dc732d9b788323c1ed51812780fbc94b695d9cc89704b8c24` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |

Reference/source verification:

- `content/sources/d078/reference-map.json`: `e66265376b397026f8643ac83e72717401095ce90bb6151b9cea3fff48bf87da`.
- Requested `content/sources/d078/photo-captions.txt` does not exist in the source tree. The actual caption file at `intake/D078/photo-captions.txt` was read and has SHA-256 `63604a9bf78e2a29551d6b8b30314ff9346d39d6fefc5d94359cb59e229be71f`.
- The stanza 9 reference photo `intake/D078/009.jpg` has SHA-256 `ea9697c55e83af8748a899811a766737500fd9c1c9ab9e563a79292c90fbf062`. The same file in the OneDrive intake copy has the same hash.

## Findings for this image only

- **Anatomy:** Two distinct, correctly connected human figures are visible. Krishna has one face, two arms, two hands, two legs and two feet; the messenger has one face and ordinary adult proportions. I see no fused bodies, duplicate people, malformed faces, or extra limbs.
- **Faces:** Both faces are legible and proportionate at native size and in the enlarged crops. Krishna’s forehead has no visible undisclosed stroke or fleck. The messenger is bald with a small rear tuft, consistent with the contract. No facial mark defect is visible.
- **Hands and feet:** Krishna’s open, presenting hand has five digits; his relaxed hand on the knee has four fingers and a thumb (five). The messenger’s joined prayer hands show the expected five fingers per hand where visible. Each of Krishna’s two visible feet has five toes; each of the messenger’s two visible feet has five toes. I see no malformed digits. The enlarged crops used for these counts are in `.review-scratch/krishna-open-hand-nearest.png`, `.review-scratch/krishna-resting-hand-nearest.png`, `.review-scratch/krishna-feet-nearest.png`, `.review-scratch/messenger-face-hands.png`, and `.review-scratch/messenger-feet-nearest.png` inside this review worktree.
- **Clothing and cast:** The cast matches the plan: adult Krishna and one Brahmin messenger, with no Rukmini physically present. Krishna’s cream/ochre garments and painted ochre ornaments, and the messenger’s cream dhoti, upper cloth and sacred thread, read as traditional and modest. The messenger’s bare upper torso is ordinary traditional male dress and is not a defect. The low crown/headband and peacock feather are not a tall tiered crown.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark is visible. I checked the patterned floor, lower corners, window view, and other ground/background areas; no text-like artifact is visible.
- **Scene and reference fidelity:** The candidate shows Krishna speaking with a composed forward gesture to the seated messenger, with a distant court/city view through the architecture. It depicts the vow rather than a battle or forced carrying, and follows the scene brief. The plan itself discloses that the reference photo is a Krishna–Rukmini portrait without the messenger or assembled court. That disclosed mismatch is present in `intake/D078/009.jpg`; the candidate follows the canonical messenger exchange and the plan, so this reference deviation is not an additional candidate defect. The caption’s future-abduction wording is retained as context; the plan correctly prioritizes the canonical vow.
- **Character/deity contract:** Krishna reads as deep matte indigo-blue, with one calm adult face and simple low crown; no extra face, limb, halo, or glossy skin is visible. The messenger’s skin fails the warm-brown contract: it reads conspicuously orange/copper in the full image. Skin-only cheek patch at candidate pixels `x=1187–1216, y=320–343` (671 masked pixels, excluding non-skin colors) measures median `R−B = 168` with median RGB `(213,112,44)`. A second skin-only forehead patch at `x=1197–1231, y=280–297` measures median `R−B = 158` with median RGB `(207,112,49)`. Both exceed the captain rule’s approximately 145 ceiling, and the visual orange/copper cast independently fails the requirement that warm-brown skin visibly read brown. The face and exposed upper arm are visible at ordinary viewing size, so a viewer would notice this defect. **Needs-fix region:** measured face patches `x=1187–1216, y=320–343` and `x=1197–1231, y=280–297`; the same orange cast is also visible across the exposed upper arm.

## Verdict and recommendation

**needs-fix** for this exact SHA-256 only. Correct the messenger’s skin to visibly warm brown, then submit a new version and review it independently. All other areas listed above pass this visual review. This review does not approve the art or update `art/approved/`.

## Evidence and method

Commands and inspection evidence:

1. Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d078-review-v003/expected.sha256'`; candidate line returned `OK`.
2. Ran `sha256sum` on the frozen contract bundle, active `art/plans/d078.json`, source reference map, and intake caption file; all frozen contracts matched the task’s expected digests. The active and frozen plan digests both equal `28c6a137dca9114ce7faaf06e660d407e1bf3f660688dd8ae1d34f8034b649ae`.
3. Read frozen plan stanza 9 at `art/plans/d078.json:466–513`; character refs and scene direction are at `:473–512`. It names `d078-krishna-dwaraka` and `d078-brahmin-messenger`, says no battle/forced carrying/text, and discloses the Krishna–Rukmini reference mismatch.
4. Read the mapped source at `content/sources/d078/reference-map.json:99–109`; stanza 9 maps to `intake/D078/009.jpg`. Read chapter stanza 9 at `content/daskams/d078.json` and caption #9 at `intake/D078/photo-captions.txt:61–62`. The reference photo’s local and OneDrive copies hash identically.
5. Read `art/bible/series.json` and the applicable character contracts. The series contract requires matte mineral mural colors and no text/watermark/signature; the messenger contract requires visibly warm-brown, not orange/copper, skin and ordinary two-arm/two-leg anatomy. Relevant character-file JSON is single-line; Krishna’s contract SHA is `db39de…66a5a5`, messenger’s is `984c3d…efc1f` as fully recorded above.
6. Viewed the complete candidate at native resolution; made focused crops only under this worktree’s `.review-scratch/` using ImageMagick `magick ... -crop ... -resize ...` with absolute output paths. No input was edited. Measured skin pixels from the two stated skin-only rectangles by exporting pixel values with ImageMagick and taking medians over pixels where `R > G > B` and the channels exceeded the skin-color floor (`R > 70`, `G > 35`, `B > 15`).

The requested source-tree caption path is absent, so the report uses and hashes the actual intake caption file. No project file or approval manifest was changed. Scratch crops are review-only files under `.review-scratch/` in this disposable worktree.

Captain-call inventory for this review: **empty**. The standing pending art approval remains unchanged and is not a new decision raised by this review.
