# D088 independent landscape candidate review

## Scope and method

I independently inspected four landscape candidates at native resolution, then inspected focused crops for faces, hands, feet, skin, costumes, and foreground/background detail. Crops were written only under the worktree scratch directory `.review-scratch/d088/`; no candidate, reference, master, plan, source, or approval file was changed. The source and frozen contracts were read as read-only inputs. This is an exact-checksum visual review only; it does not approve any art. All four reviewed images remain unapproved.

The selection was verified with the required command:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d088-review-a/expected.sha256'
```

Output: all four candidate lines reported `OK`. Dimensions from `identify -format '%f %wx%h\n'`: S001 1672×941; S002 1671×941; S003 1672×941; S004 1670×941. Focus crops were made with `magick input -crop ... +repage output` to explicit `.review-scratch/d088/` paths. Skin patches were sampled from skin-only rectangles using ImageMagick PPM output and channel-wise medians computed with Python's standard library; coordinates and medians appear with each image.

The plan/reference map hashes are bound to this review. The frozen plan itself maps S001, S002, and S004 to the selected versions, but its S003 landscape entry still names `candidate-v002.png` / `v002` (plan lines 194–195), while this task selects S003 v003. I reviewed the supplied S003 v003 checksum against the stanza 3 scene contract in the frozen plan. The plan-to-candidate version mapping should be reconciled before treating the selection metadata as consistent.

## Frozen contract and source hashes

Every frozen contract hash below matched its expected SHA-256 from the brief. Actual values are recorded for the exact files read or hash-checked. The relevant image judgments use the plan and relevant character contracts; the remaining listed frozen character files were hash-checked as required but were not needed to judge these four scenes.

| Frozen contract file | Actual SHA-256 |
|---|---|
| `art/plans/d088.json` | `a064b508dc324ff97c3a77d1183f7e64fc05cc6cb57b9a94d45b9d27f6f9141a` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `art/bible/characters/arjuna-d088/character-v001.json` | `3bbe01dfdcc5fceeb434d567724bd515e0c03195bb732988efbae7a0d60117ae` |
| `art/bible/characters/bahulaswa-d088/character-v001.json` | `ca03398d6a8b84812a37568802ffe2b524ecadcf217aecfaab34fd4689ac6459` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d031-mahabali/character.json` | `e334bbe06ab91249be71bfe5ed494b5b7dff837a32b30fe5391a29796854dfc9` |
| `art/bible/characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `art/bible/characters/krishna-dwaraka/character.json` | `000d85d0f0bfacb4efd61619ed70b7b8e0727740ca6230475ef7ccaee9f1f6cd` |
| `art/bible/characters/mahalakshmi/character.json` | `e88a9b8105d433fa2ef7668fc56bb4f39766e0493fcc42318c11ca192c98f999` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/shrutadeva-d088/character-v001.json` | `a8eb5941a2389f9144602cef524f46c2b31b76c64e77f45c64f22db3057e91a8` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |

Additional source hashes:

| Source file | SHA-256 / result |
|---|---|
| `content/sources/d088/reference-map.json` | `53420008bf2858f9f5385ca15f27e08065cab396265502ff4f4dd4284216cc6e` |
| `intake/D088/photo-captions.txt` | `aa0b1bc07f724d0c53f36c3f8b75c50e621dd8ac0789e9ca87ba4b902c6d3ab9` |
| Requested `content/sources/d088/photo-captions.txt` | **Absent**; no hash can be recorded for that path. The chapter JSON and map refer to the intake captions; the intake copy exists and was hashed. |

The four reference photos were hash-checked against their plan mappings. Intake and OneDrive copies of 001.jpg–004.jpg have matching SHA-256 values. The reference-map mapping basis says source photos are contextual and canonical Sanskrit governs interpretation (`reference-map.json:5`); the selected stanza content/caption-source links are at `content/daskams/d088.json:21,38,55,72`.

## Findings by candidate

### Stanza 1 — v004

- Candidate: `artifacts/d088/s001/landscape/candidate-v004.png`
- Verified SHA-256: `9c7feaf45bde9bce8ada7b46aba87a10b5b9b734e375dfb9ebdc6cb6538e2929`
- Finished inspecting (UTC): **2026-12-06T17:23:38Z**
- Reference: `intake/D088/001.jpg` (hash `1dd79fabba42a3812c873d33ad5c1b2c0235de537cb560cb8eca686dca006898`); plan calls this a close narrative match (plan lines 64–67).
- Anatomy: Krishna, Devaki, six distinct sons, and a small distant Mahabali are present. No fused, duplicated, malformed, or disconnected person is visible. The sons' bare upper torsos are ordinary traditional dress.
- Faces: Krishna, Devaki, and the six sons have legible, normally arranged features; no malformed face or accidental duplicate appears. Devaki's small bindi is consistent with her contract.
- Hands/feet: Krishna's two open hands show five digits each; his two visible feet show five toes each. The clearly open son's hand shows five digits. Devaki's visible hand on the child's head has distinct fingers; the other reaching hand is partly occluded by the group. The small sons' remaining digits are not all resolvable at native size; no wrong digit is visible. No uncertain call is based on miniature details.
- Clothing and cast: The six sons and reunion are clear and the garments are traditional. **Needs-fix:** Devaki has a conspicuous gold forehead band, two large necklaces, armlets, and multiple bangles at approximately x=1110–1400, y=200–455. The contract specifies small earrings, one thin necklace, and no lavish palace costume (`characters/devaki/character.json:22,24–26`); this jewelry reads as lavish regalia in the full image.
- Text/signature artifacts: None visible in the full image, ground, water, or corners.
- Scene/reference fidelity: The reunion of Devaki with six returned sons and the restrained distant Mahabali match the plan (plan lines 71–86) and the reference's mother-and-children subject. No reference deviation is disclosed for this stanza.
- Character/deity contract and skin: Krishna has deep blue skin, two attached arms, a bare forehead, and restrained ochre ornaments. A skin-only patch on a standing son's upper arm at x=455–479, y=270–294 has median RGB **197, 110, 49**, R−B **148**. It reads orange/copper rather than warm brown and is above the stated ~145 ceiling. The warm-brown skin contract is explicit in the plan (`plans/d088.json:32–34`).
- **Verdict: needs-fix.** The orange/copper son skin and Devaki's contract-breaking jewelry are visible in the full image.

### Stanza 2 — v002

- Candidate: `artifacts/d088/s002/landscape/candidate-v002.png`
- Verified SHA-256: `8b9369210ac17f5794076f93946c5c7845b67624d768b11e98026d2dc6020208`
- Finished inspecting (UTC): **2026-12-06T17:24:22Z**
- Reference: `intake/D088/002.jpg` (hash `794e281b9f39ee739dc6c65323f70c6aaca5410316eee097c458dbdd240688fb`); the plan discloses a partial mismatch: source has two youthful figures and does not clearly identify the two devotees or Krishna's visit with sages (plan lines 114–117). That mismatch is present; the image is judged against the canonical stanza and plan.
- Anatomy: Krishna is two-armed. The king, Shrutadeva, and the sages have connected, ordinary adult bodies; no malformed, fused, or duplicated people are visible. Sages' smallest digits are too small to resolve, with no visible defect at that scale.
- Faces: Main faces are coherent. Two sages have white U-shaped forehead marks, at approximately x=1027–1050, y=180–207 and x=1110–1143, y=190–224. The sages contract does not disclose forehead marks (`characters/sages/character.json:10,13`), and the task's face-mark rule treats those visible strokes as defects.
- Hands/feet: Krishna's two open palms show five digits each; both visible feet show five toes each. Bahulaswa's joined hands are not open palms; his visible foot shows five toes. Shrutadeva's joined hands are not open palms; the visible foot shows five toes. Sage digits are miniature and unresolved, not a defect or uncertainty.
- Clothing and cast: Krishna arrives with a small sage group between the royal and modest household welcomes; both devotees are adults and receive equal attention. **Needs-fix:** Bahulaswa's crown at approximately x=185–355, y=245–370 is a tall, heavily tiered, elaborately jeweled crown, clearly beyond the contract's simple crown and restrained ornaments (`characters/bahulaswa-d088/character-v001.json:9,12`).
- Text/signature artifacts: None visible, including the courtyard ground and corners.
- Scene/reference fidelity: The image follows the plan's shared Mithila arrival with sages, Bahulaswa, and Shrutadeva (plan lines 121–140). The disclosed reference mismatch is present; the image does not copy its youthful pair.
- Character/deity contract and skin: Krishna's deep blue skin and two arms are correct. Skin-only median patches: Bahulaswa's exposed upper arm at x=210–230, y=465–485: RGB **173, 98, 53**, R−B **120**; Shrutadeva's cheek at x=1370–1386, y=345–361: RGB **172, 96, 50**, R−B **122**. Both read warm brown. The sages' undisclosed forehead marks remain a contract defect.
- **Verdict: needs-fix.** The uncontracted U-shaped marks on two sages and Bahulaswa's excessive crown are visible in the full image.

### Stanza 3 — v003

- Candidate: `artifacts/d088/s003/landscape/candidate-v003.png`
- Verified SHA-256: `dae9929dd9f238a9042ddffe795cbbc12275e7aa586009008907fdf9e0087537`
- Finished inspecting (UTC): **2026-12-06T17:24:28Z**
- Reference: `intake/D088/003.jpg` (hash `043cb88639952cff9c9494e216443e2c368cc31985228958bbffeee3c85977c6`); the plan describes a close thematic match to royal and modest household worship (plan lines 163–166).
- Anatomy: The two Krishnas are intentional, complete simultaneous manifestations required by the stanza. Each has two attached arms, two legs, and a distinct face. No malformed, fused, or accidental duplicate figure is visible.
- Faces: Both Krishna faces, Bahulaswa, Shrutadeva, and the household members are coherent at their displayed size. No stray forehead mark is visible.
- Hands/feet: Both Krishna manifestations' two visible hands each show five digits, and each manifestation's two feet shows five toes. Other household figures' joined hands are not open palms; their smaller feet/digits are not all resolvable at native size, with no visible error.
- Clothing and cast: The royal and simple household panels are distinct and balanced; each has one complete Krishna. **Needs-fix:** Bahulaswa's crown at approximately x=125–320, y=300–480 is tall, multi-tiered, and ornament-heavy, beyond the chapter contract's simple crown and restrained ornaments (`characters/bahulaswa-d088/character-v001.json:9,12`).
- Text/signature artifacts: None visible in the rug, ground, or corners.
- Scene/reference fidelity: The twin household manifestation matches the plan (plan lines 170–189) and the composite reference's thematic contrast. Both manifestations have similar scale and visual weight. The frozen plan still declares v002 in its landscape candidate fields (lines 194–195); this review is bound to the requested v003 checksum and stanza scene, with that metadata discrepancy explicitly recorded above.
- Character/deity contract and skin: Both Krishnas are deep matte indigo blue, two-armed, and bare-foreheaded. Skin-only median patches: Bahulaswa's forearm at x=180–200, y=500–520: RGB **209, 116, 50**, R−B **159**; Shrutadeva's cheek at x=1348–1366, y=420–438: RGB **198, 107, 43**, R−B **155**. Both visibly read orange/copper, exceeding the ~145 ceiling for required warm-brown skin.
- **Verdict: needs-fix.** Orange/copper skin and Bahulaswa's excessive crown are conspicuous in the full image.

### Stanza 4 — v003

- Candidate: `artifacts/d088/s004/landscape/candidate-v003.png`
- Verified SHA-256: `05f6606b1875ba15312976d7477893f4fe0fbd3236350e9e031063feb7c1198c`
- Finished inspecting (UTC): **2026-12-06T17:24:32Z**
- Reference: `intake/D088/004.jpg` (hash `1c02d198dd5e1dbf55f3ad369c0b36b38f8d9e935597e3a37f446a50030e3c32`); the plan discloses that the photo omits the Brahmin family and the pride-correction purpose and that its radiant beams/Gita framing must not be copied (plan lines 212–215). The deviation is present; the candidate adds the family and omits beams.
- Anatomy: Krishna, Arjuna, and both Brahmin parents have connected, ordinary anatomy. No malformed, fused, or duplicated body is visible.
- Faces: Main faces are coherent. Krishna's forehead has the allowed small U-shaped namam. The Brahmin father has three conspicuous horizontal white forehead strokes at approximately x=565–647, y=166–201; the Brahmin contract does not disclose them (`characters/brahmins/character.json:19,22–23`).
- Hands/feet: Krishna's two visible open hands show five digits each. Arjuna's visible hand is a thoughtful chin gesture, not an open palm; his resting hand's visible digits are attached and not malformed. The parents' joined hands are not open palms. Feet are covered by the seated figures' garments, so there are no visible feet to count.
- Clothing and cast: The plan's compassionate family, speaking Krishna, and attentive Arjuna are present; traditional dress is modest. **Needs-fix:** Arjuna's crown at approximately x=145–390, y=180–376 is an elaborate high, tiered royal crown rather than the contract's simple crown band or head wrap (`characters/arjuna-d088/character-v001.json:9,12`). This is a visible contract deviation.
- Text/signature artifacts: None visible in the sky, water, carpet, or corners.
- Scene/reference fidelity: The three-part relationship is legible and avoids the reference's beams and war setting, as required by plan lines 219–238. The disclosed reference deviation is present.
- Character/deity contract and skin: Krishna is deep matte indigo-blue, two-armed, and has only the permitted small U-shaped namam. Skin-only median patches: Arjuna's cheek at x=410–426, y=285–301: RGB **152, 91, 45**, R−B **107**; Brahmin father's torso at x=574–594, y=340–360: RGB **155, 85, 36**, R−B **119**. Both read warm brown. The father's undisclosed forehead mark and Arjuna's excessive crown are contract defects.
- **Verdict: needs-fix.** The forehead strokes and Arjuna's oversized tiered crown are visible at full-image scale.

## Recommendation and completion state

All four exact-checksum reviews are **needs-fix**. Correct the identified skin, ornament/crown, and forehead-mark defects in new candidates, preserve these reviewed files, and then repeat independent exact-checksum review against the final plan and contracts. Reconcile stanza 3's selected v003 with the plan's v002 candidate pointer before relying on selection metadata. No captain decision is raised by this report: the pending art approval is the standing state and remains ungranted. Captain-call inventory for this review is empty. No artwork approval is conferred.

## Evidence references

- Frozen scene plan: `art/plans/d088.json:56–103` (S001), `106–153` (S002), `156–202` (S003), `205–251` (S004); version mismatch at `194–195`.
- Series rendering and artifact rules: `art/bible/series.json:5–6,34–48,51–63`.
- Character contracts: Krishna Dwaraka `characters/krishna-dwaraka/character.json:11–19`; Devaki `characters/devaki/character.json:18–29`; Bahulaswa `characters/bahulaswa-d088/character-v001.json:9–18`; Shrutadeva `characters/shrutadeva-d088/character-v001.json:9–18`; sages `characters/sages/character.json:10–20`; Brahmins `characters/brahmins/character.json:19–29`; Arjuna `characters/arjuna-d088/character-v001.json:9–20`.
- Reference mappings and checksums: `content/sources/d088/reference-map.json:5–8,14–52`; canonical content/caption source links: `content/daskams/d088.json:21,38,55,72`.
- Review command evidence: candidate `sha256sum -c` supplied four `OK` results; frozen contract `sha256sum` outputs matched every expected value listed above; local and OneDrive reference hashes matched for photos 001.jpg–004.jpg; `identify` reported the dimensions listed above.
