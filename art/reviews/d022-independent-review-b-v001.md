# Independent visual review — D022 stanza 4, landscape v005

## Scope and method

I independently reviewed the selected candidate against the exact frozen plan and series/character contract bytes listed below. I inspected the complete image at native resolution (1672 × 941), then made scratch-only crops for both faces, each attendant's hands and feet, Ajāmila's open hand and torso, the boy's face/hands/feet, all four image corners, and the stanza 4 reference photo. No source image was altered; crops and enlargements are under this worktree's `.review-scratch/d022-s004-v005/`.

- **Visual inspection finished:** 2026-11-30T10:23:51Z
- **Report completion:** recorded at the end of this file.
- **Candidate:** `artifacts/d022/s004/landscape/candidate-v005.png` from the read-only production worktree.
- **Candidate SHA-256:** `7e12053b6af48da72801856d32bea4190ee4bb4ffb3cce93bffd3e09489fe0de`
- **Candidate hash verification:** `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d022-review-b/expected.sha256` reported `OK` for every listed input, including this candidate and the source map/captions.
- **Dimensions:** `identify` reported PNG 1672 × 941 RGB.

## Exact contract bytes reviewed

The required `sha256sum -c` verification passed. These are the actual SHA-256 values of the frozen files read for this review:

| Contract file | SHA-256 |
|---|---|
| `art/plans/d022.json` (frozen final plan) | `c5ef6218623c60c8f9e424c40441bb115a5aad86fa2a70f8b5a5b5af2050edbb` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d022-ajamila/character.json` | `774091d137aec2f999ffafebb7436516fefb64b2df4cd0b8225db200ef45ce44` |
| `art/bible/characters/d022-companion/character.json` | `c6dc0359df7201489dae0314ce2fb0cfb468fbf7e15254845d564f4fc060f0fc` |
| `art/bible/characters/d022-devotee/character.json` | `0cb49570e2c3673c30e6f3467c8867876d0d3cf3552b98720abbeeb6ee3d8050` |
| `art/bible/characters/d022-narayana-son/character.json` | `05ff4b0887df72b79b34c04d031613dfa0541256e760562395f2e48453205db2` |
| `art/bible/characters/d022-vishnudutas/character.json` | `048ef9d56e0a23eaad290db0ec85bbe9c715e9298f85f6b716528252a25aed64` |
| `art/bible/characters/d022-yama/character.json` | `006062d7d312fd743f23135c491eeb9d5d148e91c8cc5be9b8893448881be7db` |
| `art/bible/characters/d022-yamadutas/character.json` | `21d3bb4df73e8791112e97fef6e2c30225c09172989d1d8ed4d1cbb19e1e7bab` |

## Source mapping and source hashes

The final plan identifies stanza 4 as concept `d022-s004`, with the stanza 4 entrance of two Bhagavān attendants and Ajāmila in the room (plan lines 175–196). The source map's primary entry maps stanza 4 to `intake/D022/004.jpg`; that reference is 540 × 506 and has SHA-256 `1984c3def6fe6af2bc20c4cbe4b087420d0d7a1a1b9c33581a5524a65063db1d`. The same numbered photo in the OneDrive intake has the identical SHA-256. The map records the caption as matching the Sanskrit's four-armed, yellow-robed attendants; the reference itself has crowns and radiant beams, which the plan explicitly says not to copy.

- `content/sources/d022/reference-map.json`: `5475fa852b77943a892ac6a842b34e808656cb7d1df8282186d4caec2ed4309e`
- `content/sources/d022/photo-captions.txt`: `0cf40855d095745068a449c262f6c58dc09fd273fb47b95f2edbc6103812aaf1`
- Relevant file references: final plan stanza 4 at `art/plans/d022.json:175–196`; source stanza 4 and caption anchor at `content/daskams/d022.json:67–74`; source-map primary stanza 4 entry in `content/sources/d022/reference-map.json` (the `images` entry with `"stanza": 4`); photo caption at `intake/D022/photo-captions.txt:22–27`.

There is no disclosed stanza 4 reference mismatch or no-reference deviation. The candidate follows the Sanskrit and plan rather than copying the reference's crowns or beams.

## Candidate findings — D022 S004 landscape v005 only

**Anatomy.** The full frame contains two clearly separated attendants. Each has one coherent head/face, four visibly attached arms, two legs, and two feet. I see no extra, missing, detached, or fused limbs, duplicated bodies, malformed face, or disproportion that reads as an error. The elderly Ajāmila and the child are distinct, coherent figures. No face or key extremity is cut off.

**Faces.** Both attendant faces are coherent, with no crown, peacock feather, halo, or other Krishna-only adornment. The left attendant's forehead is clear. On the right attendant, a small pink vertical fleck is visible at approximately **x=754–760, y=53–63** in the 1672 × 941 candidate. The enlarged scratch crop `right-attendant-forehead-6x.png` (source crop x=735, y=55, 90 × 90) confirms it is a face mark, not hair or background. The character contract explicitly says “no forehead mark” (`character.json:29`); this is a visible contract defect and is the needs-fix basis.

**Hands and feet.** I counted one thumb and four fingers on each of the eight visible open attendant hands (five digits per hand); none is pale, fused, or visibly malformed. Ajāmila's open gesturing hand also shows one thumb and four fingers. The boy's joined prayer hands overlap; they are not open hands. The attendant feet are intact and not cut off. Three feet show five toes each. For the specifically requested far/right foot of the right attendant, the result is **cannot determine**: at native size the toe tips overlap in the reviewed crop, so I cannot honestly distinguish/count five. This is an observation, not a defect: no wrong digit is visibly established at that pixel size. Crop evidence is `.review-scratch/d022-s004-v005/right-attendant-right-foot-native.png`, made from candidate box **x=600, y=780, 220 × 170**; the enlarged view is `right-attendant-both-feet-4x.png`. The boy's small crossed feet are visible, but their toes are too small to resolve at native size; no wrong digit is visible.

**Clothing and cast.** The attendants wear simple yellow/ochre robes and restrained painted ochre armlets/bangles. There is no reflective/palace-like regalia. Ajāmila's bare upper torso is ordinary traditional male dress and not sexualized. A young boy is also shown beside him; stanza 4's plan names Ajāmila and the two attendants but does not expressly exclude the human son, so I record the added figure as a scene note, not a needs-fix finding.

**Text/signature artifacts.** No readable text, caption, signature, logo, or watermark is visible. I checked the four corners and ground; the ground is painted flooring, with no artifact that reads as a signature or text.

**Scene and reference fidelity.** The image shows two calm, protective attendants appearing in Ajāmila's deathbed room. They are full-length and clearly separated, with Ajāmila visible in the room. The composition is a fresh matte mural scene and does not reproduce the reference's crowns or beams. The extra child is noted above. No required scene element is missing.

**Character/deity contract and skin.** The attendants read as deep muted indigo-blue, with blue palms and matte shading. Both have bare heads and no halo or rays. Their ochre ornaments remain restrained. Human skin samples were taken from skin-only patches in the candidate using ImageMagick crops and channel medians: Ajāmila torso, 20 × 20 at x=1425,y=405, median RGB **188, 103, 53**, red-minus-blue **135**; child's cheek, 16 × 16 at x=1060,y=385, median RGB **177.5, 102, 52**, red-minus-blue **125.5**. Both sampled patches read as warm brown in the full image and are below the 145 ceiling. The Ajamila sample is somewhat above the preferred 110–130 target but passes the stated 140–145 visual gate; I do not see orange/copper skin.

## Verdict

**needs-fix** — exact candidate SHA-256 `7e12053b6af48da72801856d32bea4190ee4bb4ffb3cce93bffd3e09489fe0de` only. Remove the visible right-attendant forehead fleck and submit a new version for fresh exact-checksum review. This independent review does not approve the artwork; all artwork remains unapproved.

## Commands and inspection evidence

- `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d022-review-b/expected.sha256` — all listed lines `OK`.
- `sha256sum` on the nine frozen contract files and the two source files — values recorded above.
- `sha256sum` on candidate and stanza 4 reference photos — candidate and photo values recorded above; local and OneDrive reference photo hashes matched.
- `identify <candidate>` — PNG, 1672 × 941, RGB.
- `magick <candidate> -crop ... +repage ...` — scratch-only face, hand, foot, body, and corner crops under `.review-scratch/d022-s004-v005/`; no input was edited.
- Read the stanza 4 plan (`art/plans/d022.json:175–196`), character contract (`art/bible/characters/d022-vishnudutas/character.json:11–29`), series contract, chapter stanza 4 (`content/daskams/d022.json:67–74`), source map, and caption. I did not inspect existing review records or producer findings.

## Captain-call inventory

Empty. The pending captain art approval remains the standing state and is not a decision raised by this review. This report records a reviewer finding and recommendation only.

Report completed: 2026-11-30T10:24:50Z
