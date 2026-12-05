# D078 landscape candidate review — independent visual pass

## Scope and method

I independently reviewed the three selected landscape candidate files at native resolution (each is 1672 × 941 px) and in focused crops of faces, hands, feet, and ground details. The candidates and mapped reference photos were read-only. Crops and pixel patches were written only to `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/.review-scratch/`; no source image was changed. I inspected the source photos individually and matched each stanza through the frozen plan and `reference-map.json`.

The plan defines stanza 1 as Krishna central in a calm sea-city scene (plan lines 83–126), stanza 2 as the canonical Revati–Balarama wedding with a small Yadava gathering (lines 129–178), and stanza 3 as a three-person court scene with Rukmini apart and Rukmi negotiating with Shishupala (lines 180–228). The corresponding direct numbered photo mappings are 001, 002, and 003 (reference map lines 12–42). The canonical stanzas are in `content/daskams/d078.json` lines 14–64. Relevant series rules include matte mural treatment and no text/watermarks/signatures (`series.json` lines 4–6, 20–24, 51–64); each character contract read is on line 1 of its file.

## Checksum and source evidence

The required candidate list was checked exactly as supplied:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d078-review-a/expected.sha256
.../s001/landscape/candidate-v004.png: OK
.../s002/landscape/candidate-v004.png: OK
.../s003/landscape/candidate-v002.png: OK
```

The frozen contract files read and their actual SHA-256 values are:

| Contract | SHA-256 |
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

All ten actual contract hashes match the expected values in the task brief. The actual hash of the selected reference map is `e66265376b397026f8643ac83e72717401095ce90bb6151b9cea3fff48bf87da`. The specifically requested `content/sources/d078/photo-captions.txt` does not exist in the read-only lane-10 checkout (`sha256sum` returned “No such file or directory”). The caption file present at the plan’s referenced source path, `intake/D078/photo-captions.txt`, hashes to `63604a9bf78e2a29551d6b8b30314ff9346d39d6fefc5d94359cb59e229be71f` (caption anchors #1–#3 are its lines 5–20).

The mapped reference-photo SHA-256 values also match the reference map: `001.jpg` `d8d6427593643b5c81da27b7135e0f47c120a1e9ee2e99c1398bb5ae50b2384f`; `002.jpg` `950b643db5d7aff0a2cfb24fd85d5ffdfb9acddf51628a2a3c23a1744c895b04`; `003.jpg` `2995b9fa1c5540c86d234df658627e1d7b0a23cb658371ea3a9542920dd05d0f`.

## Candidate findings

### Stanza 1 — `candidate-v004.png`

- **Verified candidate SHA-256:** `3334098ce6dd5f29fb80fb11684994263e257d82e51aebfb2e3d7bfa6797a5c1`
- **Inspection finished:** 2026-12-05 02:28:07 UTC (`date -u`)
- **Anatomy:** Krishna has one face, two attached arms, and two legs with adult proportions. No duplicate people or fused bodies. His feet are fully visible; the screen-left foot has five toes, while the screen-right foot visibly has only three toe ends. The missing toe contours are conspicuous in the large, central full-length figure.
- **Faces:** Krishna’s face is legible and undistorted. No undisclosed forehead mark is visible.
- **Hands/feet:** Both hands are attached and normally shaped; five fingers are visible on the hanging hand and five on the hand resting on the stone feature. The defect is the screen-right foot at approximately x=748–857, y=880–925: only three distinct toe ends are drawn. This is a needs-fix anatomy/digit defect visible at full image size.
- **Clothing and cast:** One adult Krishna in a modest cream dhoti and ochre sash, with painted ochre ornaments and a low crown/peacock feather. The ornaments do not read as metallic or palace-like regalia. No other cast is required.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including in the water, ground, and corners.
- **Scene and reference fidelity:** The composition places Krishna centrally with orderly Dvārakā buildings, seawall, and calm open sea, without a halo or beams, matching the scene brief. Reference 001 is an underwater city image without Krishna, so its literal depiction differs from the canonical scene; the candidate follows the plan’s Krishna-and-sea-city requirement. The plan’s disclosed caption discrepancy about naming Vishwakarma and the gods is present in its reference guidance (lines 107, 123–126); the candidate does not literalize those names.
- **Character/deity contract:** Krishna’s skin reads matte deep indigo-blue, the required Dvārakā character color. Face, clothing, crown, and two-arm iconography fit the adult Dvārakā contract. Warm-brown skin sampling is not applicable to this character.
- **Verdict: needs-fix.** Correct the visibly three-toed screen-right foot in a new candidate. No approval is conferred.

### Stanza 2 — `candidate-v004.png`

- **Verified candidate SHA-256:** `bd0818253d7983cb3642af9437595dc5287653bb902c1543b09990da1d40a22e`
- **Inspection finished:** 2026-12-05 02:31:21 UTC (`date -u`)
- **Anatomy:** The visible figures have distinct faces and connected, proportionate limbs. No extra limbs, malformed faces, fused bodies, or accidental duplicate people are visible. The joined hands of Balarama and Revati overlap as a wedding gesture but do not show an anomalous digit. At native size the other small celebrant digits are not all individually resolvable; nothing visibly wrong is present at that scale.
- **Faces:** Krishna, Balarama, Revati, the older celebrant/King Revata, and the surrounding Yadavas have legible, distinct faces. No face is distorted or cut off.
- **Hands/feet:** Balarama’s visible bare foot in the close crop has five toe ends. Krishna’s blue feet are present and normally shaped; the smaller toes and the other partially obscured feet are at mural scale and no wrong digit is visible. The central Balarama–Revati handhold is a partly overlapping two-hand gesture, without visible extra or fused fingers. The older celebrant’s raised open hand shows five fingers; the lower open hand and the right-side celebrant’s open hand each show five. Krishna’s hands are joined in namaste, not open hands.
- **Clothing and cast:** The central adult couple are distinct and modestly clothed; Balarama’s bare upper torso is ordinary traditional dress. Painted ochre ornaments and wedding garlands are restrained and non-metallic. Krishna and a small, distinct Yadava gathering celebrate; an older royal celebrant is present in the giver/blessing role.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible in the full image or ground/corner crops.
- **Scene and reference fidelity:** The candidate depicts the plan’s joyful wedding scene and canonical relation. The caption’s “Revathan’s son” error is explicitly disclosed in the plan (lines 156–178) and is present in the source caption (intake caption line 13); the image depicts Revata as the older giver/blesser, not as Revati’s brother or son. Reference 002 shows Balarama and Revati as a standing couple rather than this wedding gathering, so the literal staging differs while the canonical plan is followed.
- **Character/deity contract:** Skin patches were sampled from the source pixels and medians computed per RGB channel. Balarama patch `(x=675,y=235,w=12,h=12)` median RGB `(187,106,48)`, R−B `139`; Revati patch `(875,270,12,12)` median `(192,108,48)`, R−B `144`; Yadava patch `(120,450,12,12)` median `(187,106,45)`, R−B `142`. Each reads as warm brown rather than orange/copper. Krishna remains matte indigo-blue. The clothing and adult life stages match the character contracts.
- **Verdict: pass.** No visible defect meeting the stated needs-fix threshold. This is only an independent visual review; artwork remains unapproved.

### Stanza 3 — `candidate-v002.png`

- **Verified candidate SHA-256:** `08cc08cfd8300266e8898bc76ca180fa38f9c2ead1af1f3d7500b38929366b04`
- **Inspection finished:** 2026-12-05 02:31:24 UTC (`date -u`)
- **Anatomy:** Rukmini, Rukmi, and Shishupala are distinct, normally proportioned figures with attached limbs; no duplicate or fused person is visible. Rukmi’s forward foot is clipped by the bottom frame edge at approximately x=580–770, y=927–940, cutting off the toe ends of a key extremity. This is visible at full size and meets the stated frame-cutoff defect threshold.
- **Faces:** All three faces are legible and undistorted. A small red circular forehead mark is visible on Rukmini at approximately x=292–302, y=282–291. Neither the plan nor her character contract discloses a forehead mark; the mark rule therefore makes it a needs-fix defect.
- **Hands/feet:** Rukmi’s open negotiating hand shows five fingers; Shishupala’s raised open hand shows five. Rukmini’s hand against her cheek is partly occluded by the face, and her other hand is resting on her lap; no malformed digit is visible. The seated figure’s feet are mostly covered or too small to resolve, and no wrong digit is apparent. Rukmi’s lower foot cannot be fully counted because the frame clips its toes as described above.
- **Clothing and cast:** The three figures are modestly dressed in restrained cream, maroon, and ochre court garments. Rukmini is set apart with a distressed expression; Rukmi and Shishupala negotiate without physical coercion or violence. No bridal ceremony is shown.
- **Text/signature artifacts:** The candidate contains no readable text, signature, logo, or watermark, including at the lower edge and ground. Reference 003 itself is a close Rukmini portrait with the words “Shri Rukmini”; those source-photo letters are absent from the candidate.
- **Scene and reference fidelity:** The candidate follows the plan’s three-person Vidarbha court scene and keeps Krishna physically absent (plan lines 180–228). Reference 003 is visually a Rukmini portrait rather than a court scene; the candidate stages the canonical planned conflict rather than reproducing that portrait. The caption’s narrative names the three people, but the source image’s framing is narrower.
- **Character/deity contract:** Warm-brown skin-only patches: Rukmini `(215,330,12,12)` median RGB `(163,94.5,48)`, R−B `115`; Rukmi `(705,180,12,12)` median `(163,94,50)`, R−B `113`; Shishupala `(1385,175,12,12)` median `(157,89,46)`, R−B `111`. All three read as natural warm brown, not orange/copper, and are below the captain’s 145 limit. The unauthorized Rukmini forehead dot remains a contract defect.
- **Verdict: needs-fix.** Remove Rukmini’s undisclosed forehead mark and recompose Rukmi’s lower foot so it is fully inside the frame. No approval is conferred.

## Commands and inspection artifacts

Commands run included the exact `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d078-review-a/expected.sha256`, `sha256sum` on the frozen contracts, mapped source files and reference photos, `identify -format '%wx%h'` on each candidate, `date -u` after each image inspection, and read-only `magick <input> -crop ... +repage <absolute scratch output>` crops. RGB medians were computed from raw pixel values of the specified skin-only 12 × 12 patches using Python’s `statistics.median`; the source candidates were never edited. Focus crops are in the worktree’s ignored `.review-scratch/` directory, including `s001-upper.png`, `s001-hands.png`, `s001-feet-enlarged.png`, `s002-heads.png`, `s002-hands-enlarged.png`, `s002-center-feet-close.png`, `s003-heads.png`, `s003-hands.png`, and `s003-rukmi-feet-close.png`.

## Recommendation and approval state

Revise stanza 1’s right foot and stanza 3’s Rukmini forehead mark and cropped foot as new versioned candidates, then obtain fresh checksum-bound review evidence for those versions. Stanza 2 passes this visual review. All three images remain unapproved; this review neither updates an approval manifest nor substitutes for explicit human art approval. No new captain decision/call is raised by this review; the pending art approval remains the standing state.
