# Independent visual review — Narayaneeyam dasakam 75, stanza 4

## Scope and method

I independently reviewed the selected landscape candidate at its native 1671 × 941 pixel resolution, then examined enlarged scratch crops of the brothers’ faces and torsos, their hands and feet, and the right-side crowd. Scratch crops are under this worktree at `.review-scratch/d075-s004-v006/`; no candidate, reference, master, or project file was changed. The candidate remained unapproved.

Checksum verification was done before inspection with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d075-review-i/expected.sha256'
```

Output: `.../artifacts/d075/s004/landscape/candidate-v006.png: OK`. The listed contract hashes below were computed with `sha256sum` on the exact frozen copies and match the expected values in the task brief. `identify -format '%w %h %[channels]\\n'` reported candidate `1671 941 srgb` and reference `443 639 srgb`.

Skin samples were taken from skin-only rectangles on the original candidate. ImageMagick emitted each rectangle as 8-bit PPM; Python’s standard-library `statistics.median` calculated the median of the per-pixel R−B channel differences. Regions are native-image x,y,width,height. Values are measurements, not a substitute for the visual color reading.

## Frozen contract file hashes

| Frozen file | SHA-256 |
|---|---|
| `art/plans/d075.json` | `387bb9cadd0dc277280ded32b65681b550a5d2f05e17bb7b53617984e8941bf4` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/d075-chanoora/character.json` | `995d1d5552270ce7d9da235826dc80390e22053d2aab43975511c9b24002c120` |
| `art/bible/characters/d075-mushtika/character.json` | `84ea9e293f5623f4613294237f314ea9a15c789f2bf66c36f06b80fe578b947e` |
| `art/bible/characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/kamsa/character.json` | `350e683816ad1e7a3edc8ecb6dac2b3a1c4a8dd910a34a3af9d2cf41983b0ab6` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/kuvalayapida/character.json` | `d4a64b51bb346ace041b55ad852e7a7223d0473d5085c05c5e47f18b3758ff35` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/characters/ugrasena/character.json` | `715d8a8b6722d40f91e0706d3e710ca0196d7bd6a8027486f474eafa9e738cd2` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The plan and series skin-rule citations are at frozen plan lines 345–389, the Balarama clothing/skin contract at `d072-balarama-vraja-youth/character.json:16–19`, Krishna’s skin and forehead contract at `character-v002.json:8–11`, and the bound skin amendment at `series-amendment-v001.json:8–13`.

## Source mapping and source hashes

`content/sources/d075/reference-map.json` SHA-256: `0eb70781dfeae98ada6ba54894b1bea46dcaf127716fbe5cbb87d14f006381f3`. Its stanza 4 primary mapping is `intake/D075/004.jpg`, lines 45–48; the map says no stanzas are missing (line 122). The referenced photo’s actual SHA-256 is `79c505c11d1ad451f902597f7e50abd2bddd3105cec283ed6da34406fe25fb3d`, matching the map and plan. The plan’s stanza 4 entry, reference guidance, and assessment are at `art/plans/d075.json:345–360`.

The separately requested `content/sources/d075/photo-captions.txt` is absent at the specified path, so it has no actual SHA-256 to report. The frozen plan records the stanza 4 caption anchor `intake/D075/photo-captions.txt#4`, caption text hash `0aa887ec015d3937572e11792b970b47f13c01ab735704f06af3fc4db794fda8`, and says its caption depicts Krishna carrying tusks into the arena with Balarama. I inspected the mapped `004.jpg` itself. It shows the two youths with tusks in the arena context, but has a different pose and clothing; the plan explicitly directs an independent re-composition, so that compositional difference is not a deviation. The candidate’s tusk-on-Krishna’s-shoulder entrance matches the frozen scene plan.

## Candidate review

### D075 S004 — landscape v006

- **Candidate:** `artifacts/d075/s004/landscape/candidate-v006.png`
- **SHA-256:** `f0cb83593a8f6a62f717c1ad1b3d74289e6a96f076cc880cbf376b9a28f12d02`
- **Finished inspection:** `2026-12-04 13:38:59 UTC`
- **Checksum binding:** findings apply only to the checksum above.
- **Plan metadata note:** the selected task candidate is v006, but the frozen stanza 4 landscape entry still names `candidate_version: v005` and `candidate-v005.png` (`art/plans/d075.json:389`). I reviewed the explicitly selected v006 against that frozen scene and character contract; I did not alter the plan.

**Anatomy:** Krishna and Balarama each read as one youthful person with one face, two attached arms, and two legs. Their limbs connect naturally; no extra, missing, fused, or duplicated main figure is visible. The support crowd is varied and no obvious cloned person or malformed face appears. At native scale, the small spectators’ digits are too small to resolve; no visible wrong limb at that scale.

**Faces:** The brothers’ faces are legible and distinct. Krishna’s forehead has a small orange curved stroke/fleck near the hairline, approximately native pixels x=849–862, y=165–178. It is not a small U-shaped namam. The bound v002 contract allows only a bare forehead or a small traditional U-shaped mark (frozen `character-v002.json:11`, `48`); this clearly visible non-U stroke is a defect. Balarama and the visible crowd faces show no other conspicuous unintended forehead marks.

**Hands and feet:** Balarama’s two hanging hands each show five digits (four fingers and thumb); both feet show five toe forms. Krishna’s tusk-gripping hand shows a thumb and four fingers; his lowered hand shows five digits. His two feet show four clear toe forms apiece from their angled, overlapping side views; no toe is visibly malformed or detached. No digit defect is apparent in the main figures. The crowd’s joined prayer hands are miniature at full image scale and individual digits are not reliably resolvable; this is a scale observation, not a defect.

**Clothing and cast:** Krishna carries the elephant tusk on his shoulder. Balarama’s upper cloth is cream and his dhoti is cool blue, both within his bound contract, which permits cream or muted red-orange upper cloth and calls for a cool-blue dhoti (`d072-balarama-vraja-youth/character.json:19`). Krishna has a yellow dhoti and orange-red shawl; his low band and single upright peacock feather follow the character design. Balarama’s bare upper torso is ordinary traditional dress and not a defect. The crowd is modestly dressed and admiring. Balarama’s exposed skin, however, reads orange/copper rather than natural warm light-brown. Skin-only R−B medians: face 142 (12×12 at x480,y220), neck 149 (14×14 at x450,y295), arm 151 (12×16 at x380,y500), other arm 144 (12×16 at x610,y500). The warm-brown appearance condition fails visibly, and two patches exceed the amendment’s approximately 140 tolerance (`series-amendment-v001.json:8–13`).

  Krishna reads as blue rather than warm brown, as required. Skin-only R−B medians: face −110 (14×14 at x835,y220), torso −114 (18×18 at x805,y390), arm −127 (14×18 at x700,y525). These are consistent with the bound deep matte blue identity (`character-v002.json:8`).

**Text/signature artifacts:** No readable text, caption, logo, signature, or watermark is visible in the full frame, ground, foliage, water, or corners. The image is full bleed with no separate border.

**Scene and reference fidelity:** The brothers enter through an arena gate with a watching crowd; the tusk rests across Krishna’s shoulder as planned. The mapped #4 reference’s pose is not copied, consistent with the plan. No disclosed plan/reference mismatch applies to stanza 4. The landscape frame is approximately 16:9. The image has conspicuous smooth shading and bright skin highlights, especially on Balarama’s face, arms, and legs, and reads more glossy/illustrative than the requested matte mural. This departs from the series and plan’s matte/no-gloss rules (`series.json:1–10, 51–62`; plan `d075.json:373–387`).

**Character/deity contract:** Krishna has the required deep blue skin, youth identity, yellow dhoti, orange-red shawl, low band, and single feather. The visible forehead stroke is outside the allowed mark. The major human-color failure is Balarama’s orange/copper skin (measurements above); his blue dhoti and cream upper cloth are correct. No multi-headed or multi-armed deity is required or depicted.

**Verdict: NEEDS-FIX.** The visible non-U forehead stroke on Krishna and Balarama’s orange/copper skin are genuine defects. The skin-color defect is apparent at full-frame viewing, and the forehead mark is readily visible in the enlarged face crop. The gloss departure is also visible against the matte series contract. These findings are independent review only; they do not approve artwork.

## Commands and evidence trail

Commands run included the exact supplied `sha256sum -c` list; `sha256sum` on each frozen contract and the reference-map/photo-caption paths; `identify` on the candidate and mapped reference; `magick` crops written only below `.review-scratch/d075-s004-v006/`; and Python standard-library median calculations over PPM pixel data. The missing caption file was returned by `sha256sum` as `No such file or directory`. No tests or project validation were run because this is a read-only visual review.

## Captain-call inventory

Empty for this review. The pending captain art approval remains the standing state; this review raises no new captain decision. I do not confer approval. Recommendation: redraw the reviewed candidate to remove Krishna’s forehead stroke, correct Balarama’s warm-brown skin appearance and measurements, and restore matte skin rendering, then independently review the new checksum.
