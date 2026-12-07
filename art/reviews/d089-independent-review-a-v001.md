# D089 independent landscape candidate review

## Scope and result

I independently inspected the four selected landscape candidates at native resolution and in focused crops, compared each to its frozen stanza plan, character and series contracts, and mapped reference photo. I reviewed the four images separately. This review is bound to the exact candidate checksum and frozen plan/contract checksums below. All images remain **unapproved**; this report does not approve artwork or alter an approval manifest.

**Results:** stanza 1 v003 pass; stanza 2 v005 needs-fix; stanza 3 v004 needs-fix; stanza 4 v008 needs-fix. Stanzas 2 and 4 have warm-brown skin rendered visibly orange/copper and above the bound numeric tolerance. Stanza 3 has an undisclosed forehead mark on Narada.

## Evidence and method

- Ran `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d089-review-a/expected.sha256`. All four candidate lines reported `OK`; any listed mismatch would have stopped the review.
- Ran `sha256sum` on the frozen plan and all 15 frozen series/character contract files listed in the task. Every actual digest matches the expected digest; the actual values are recorded below.
- Verified the reference-map and photo-captions paths in the selected worktree. `reference-map.json` exists and was hashed. The requested `content/sources/d089/photo-captions.txt` does not exist at that path, so no hash can be recorded for it. The plan's mapping and the chapter's source/provenance data were used alongside the actual photos. The OneDrive D089 folder is present and contains the same ten numbered `.jpg` references; no `mural-*.png` was reviewed as a reference.
- Verified candidate dimensions with `file`: 1672×941 for s001–s003 and 1671×941 for s004. Each is approximately 16:9.
- Opened each full candidate and its stanza-mapped photo individually. Made enlarged body/detail crops with ImageMagick into `.review-scratch/d089-review-a/` under the worktree; no input was modified. Skin measurements used raw RGB values from explicitly selected skin-only crop rectangles and the median of per-pixel R−B values. For s003 I measured a second skin-only patch on Narada as well.
- No software tests were run; this was a read-only visual review.

Relevant contract locations: frozen plan stanza entries and reference mappings at `art/plans/d089.json:39-90` (s001), `:95-146` (s002), `:151-204` (s003), and `:209-263` (s004). The plan identifies each scene and its mapped reference. Series rendering and global avoid rules are in `art/bible/series.json:4-61`; the bound skin amendment sets warm-brown appearance and an approximate 140 R−B ceiling at `art/bible/series-amendment-v001.json:8-14`. Devotee appearance/anatomy are at `art/bible/characters/d089-devotee/character-v001.json:12-26`; asura continuity at `art/bible/characters/asuras/character.json:9-25`; Narada at `art/bible/characters/narada/character.json:9-30`; Shiva's skin and two-arm contract at `art/bible/characters/shiva/character.json:9-21`. Chapter stanzas 1–4 are at `content/daskams/d089.json:16-82`. The reference-map stanza 3 mismatch is explicitly described at `content/sources/d089/reference-map.json:207-214`, and stanza 4’s mapped photo at `:215-221`.

## Exact source hashes

### Frozen plan and contracts actually read

| File | SHA-256 |
|---|---|
| `art/plans/d089.json` (frozen final plan) | `0e2628b2e82018489598b633d54b8d1b291f573c316c628287844581e6f45c35` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `art/bible/characters/asuras/character.json` | `00c00f503c33706c54306461c404e467e54ffcc40266f89190e0376a7d4afded` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/d089-devotee/character-v001.json` | `7ad0b8ccc65028a53199c5f6bc3d1d824186bd3a5dd4727585b0d605c1628677` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/lakshmi/character.json` | `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/characters/uma-d029/character.json` | `10a67fe2054d31325697e899df1f9905700e4145fed6acf4a9c8bb7ed10e8d03` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

### Chapter mapping and references

- `content/sources/d089/reference-map.json`: `91e7dd61426351699ac01724aeac52a83790a2817d05e5e395f2e581e6018fba`
- `content/sources/d089/photo-captions.txt`: **missing at the requested path; no SHA-256 available**.
- Mapped reference files and hashes, confirmed against the plan and reference map:
  - `intake/D089/001.jpg` (stanza 1): `08a8fcfef337897f839311a4384301c429b76b5a05fb7e1ade6690741a98c79c`
  - `intake/D089/nostanza-01.jpg` (stanza 2): `96e6c30e791b800da3bd7e2e95bc214ecc1f779f51a1b5874e11605919a90f45`
  - `intake/D089/nostanza-02.jpg` (stanza 3): `fd31b3fa4440db4cb810ad8038ebb8d7a984323649c0ec9696a0b6ae6e37d423`
  - `intake/D089/nostanza-03.jpg` (stanza 4): `15010ab06f0e727d6c9f8bc955e86d691d715edfda470cedd6146b003a7b43de`

## Image-specific findings

### Stanza 1 — landscape v003

- Candidate: `artifacts/d089/s001/landscape/candidate-v003.png`
- SHA-256: `8bad3a5f65685aa4172c66620d30d9acd1c71d45c462308c03e6e379b32973ba`
- Finished inspection: **2026-12-06T17:10:33Z**
- Anatomy: One ordinary-proportioned devotee, no extra, missing, detached, or fused limb. Kneeling pose reads coherently. Visible foot has five individually drawn toes; the other is covered by the draped garment. Joined prayer hands are layered but show no malformed digit or attachment.
- Face: Calm, lowered face with distinct features; no malformed face or undisclosed mark.
- Hands/feet: Both arms meet in the joined prayer gesture; visible foot digits count to five. No open hand or foot is malformed.
- Clothing and cast: Single devotee in simple cream and ochre traditional drape, modest and within the character sheet. No uncontracted deity figure appears; Bhagwan is implied by the sanctum.
- Text/signature artifacts: No readable text, caption, signature, logo, or watermark in the image, corners, ground, or water bowl.
- Scene and reference fidelity: Wealth bag and coin pile, temple threshold, lotus, and balanced water bowl are present; the posture reads humble. The mapped `001.jpg` visibly shows a cosmic crowned Bhagwan figure rather than this stanza's humbled devotee/prosperity scene. This is the plan's disclosed picture-to-verse mismatch (plan `:50-57`); the candidate follows the canonical stanza and scene brief rather than copying the photo.
- Character/deity contract: Skin-only patch at candidate pixels `(390,420)`, 50×50, has median R−B **134**. It visibly reads warm brown and is within the captain-bound ~140–145 acceptance when appearance remains warm brown. Matte mural treatment and simple clothing fit the contract.
- Verdict: **pass**.

### Stanza 2 — landscape v005

- Candidate: `artifacts/d089/s002/landscape/candidate-v005.png`
- SHA-256: `dfc58257905d5a6b4e06f007fff3198c739f82360a54698e44b7a5fbe4b5d914`
- Finished inspection: **2026-12-06T17:10:40Z**
- Anatomy: One distinct asura with two attached arms and legs, natural proportions, and no duplication or fusion. No malformed limbs.
- Face: Thoughtful face is legible and intact; no undisclosed facial mark.
- Hands/feet: Hip hand has five digits; chin-supporting hand is correctly attached with its visible digits coherent. Both feet are fully visible with five toes each.
- Clothing and cast: Simple maroon shoulder drape and cream lower garment are modest. Two restrained symbolic shrines are shown, one with a lotus and one with Shiva's trident; no extra people or grotesque monster features.
- Text/signature artifacts: No readable text, signature, logo, or watermark, including at the image corners or along the ground.
- Scene and reference fidelity: The contemplative asura between the Brahma and Shiva symbols conveys short-sighted worship and follows plan stanza 2. The mapped `nostanza-01.jpg` is a demonic/armored asura image; the candidate intentionally follows the plan's ordinary-proportioned, non-grotesque asura contract.
- Character/deity contract: Skin-only chest patch at `(760,260)`, 55×55, has median R−B **158**. The full image reads the asura's skin as orange/copper, and this measured region exceeds the bound limit. This is a visible, full-image defect, not a miniature detail.
- Verdict: **needs-fix**. Correct the asura's skin so it visibly reads warm brown and measures within the bound tolerance; the cited chest patch is the confirming region.

### Stanza 3 — landscape v004

- Candidate: `artifacts/d089/s003/landscape/candidate-v004.png`
- SHA-256: `e6be9567366d2f4322c616008dfbf2ae7dec577b33c7a76b846beed811dab6c1`
- Finished inspection: **2026-12-06T17:13:47Z**
- Anatomy: Two distinct adults, each with one head and two attached arms and legs. Narada's veena grip is partly obscured by the instrument, but nothing visible is malformed. No duplicate or fused person.
- Face: Both faces are distinct and proportionate. Narada has a clearly visible white U-shaped forehead mark at approximately candidate pixels x=820–840, y=90–115. The Narada contract and stanza 3 scene brief do not disclose a forehead mark; under the supplied captain rule this visible stroke is a defect, even though the shape is traditional.
- Hands/feet: Vrikasura's extended open hand and Narada's answering open hand each show five digits; Vrikasura's hip hand also shows five. All four feet are visible with five toes each.
- Clothing and cast: Vrikasura wears a modest cream-and-maroon drape. Narada wears restrained ascetic dress and beads, with a veena as a quiet identifying attribute. No other person is duplicated or present.
- Text/signature artifacts: No readable text, caption, signature, logo, or watermark in corners, terrain, or foliage.
- Scene and reference fidelity: The cave-side conversation, Vrikasura's question, Narada's measured gesture, distant mountain, and Shiva-trident silhouette match plan stanza 3; Krishna is absent as required. The mapped `nostanza-02.jpg` visibly depicts Shiva with a bowing devotee rather than Narada and the conversation. The candidate follows the canonical stanza and scene plan; the photo-to-verse discrepancy is present in the actual mapped image and is not a candidate defect.
- Character/deity contract: Asura chest patch `(245,280)`, 45×45, median R−B **133**; Narada arm patch `(830,260)`, 55×50, median R−B **120**. Both visibly read warm brown and fall within the bound tolerance. Narada has two arms and uses the open hand to direct attention toward the mountain.
- Verdict: **needs-fix**. Remove the undisclosed forehead mark on Narada (approximately x=820–840, y=90–115); at native size it is a prominent white facial mark.

### Stanza 4 — landscape v008

- Candidate: `artifacts/d089/s004/landscape/candidate-v008.png`
- SHA-256: `732ee9ac4ffcd6709e01ae40a53db6ae860e09aa8325c112505a8010341075f6`
- Finished inspection: **2026-12-06T17:11:16Z**
- Anatomy: Vrikasura kneels with two attached arms; Shiva has one head, two attached arms, and two legs as contracted. No duplicated or fused bodies, malformed limb, or cut-off face/key extremity.
- Face: Both faces are clear and proportionate. Shiva has his crescent and horizontal ash marks; no accidental stroke or fleck is visible.
- Hands/feet: Vrikasura's hand on his head and his other open asking hand each show five digits. His visible foot shows five toes; the second foot is obscured by the kneeling pose. Shiva's open hand shows five digits, and both feet show five toes each. His other hand is wrapped around the trident shaft without visible defect.
- Clothing and cast: Vrikasura wears a modest maroon waist wrap. Shiva wears simple ochre/cream ascetic cloth with restrained beads; bare upper torso is ordinary traditional dress. The ritual blade resting on the rock is non-graphic; no exposed or sexualized framing.
- Text/signature artifacts: No readable text, caption, signature, logo, or watermark in the corners, ground, or foliage.
- Scene and reference fidelity: Kailasa mountains, austerity, the asura's hand at his head, and Shiva's appearance match plan stanza 4. The mapped `nostanza-03.jpg` shows the same central penance/appearance moment, with a fire that the plan does not require. The candidate adds no graphic injury or blood.
- Character/deity contract: Shiva is visibly cool ash-blue-grey with matted locks and crescent, one head, and two arms, as required. Asura upper-chest skin patch `(445,490)`, 38×38, has median R−B **158**; a second skin-only ribs patch `(475,540)`, 38×38, measures **157**. Both visually read orange/copper in the full image and exceed the bound tolerance.
- Verdict: **needs-fix**. Rework Vrikasura's skin to visibly warm brown and bring skin-only medians within the bound tolerance. The upper chest and ribs regions are the clear, viewer-visible defect.

## Recommendation and inventory attestation

Revise the skin color for stanza 2 v005 and stanza 4 v008 and remove the undisclosed Narada forehead mark from stanza 3 v004; require fresh exact-checksum reviews of those new candidates. Stanza 1 v003 passes this independent review only for the checksum listed above. All four candidates remain unapproved pending the standing captain art approval; that standing approval is not a new captain decision raised by this review. **Captain-call inventory for this review: empty.**
