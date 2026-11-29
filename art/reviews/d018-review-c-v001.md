# Independent visual review — Narayaneeyam dasakam 18

## Scope and method

I independently reviewed the two selected landscape candidates at their full native dimensions and in enlarged crops saved only under this worktree’s `.review-scratch/`. Candidate images and source references were read-only. I changed no project file or approval manifest. These are exact-checksum visual findings, not producer observations and not artwork approval; all art remains unapproved.

The supplied expected-checksum file was checked with `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d018-review-c/expected.sha256`; all 19 listed entries reported `OK`. Mapped reference-photo checks were generated from `content/sources/d018/reference-map.json` and checked with `sha256sum -c -`; `005.jpg`, `005-2.jpg`, and `010.jpg` all reported `OK`. The corresponding OneDrive photos, where present, have the same SHA-256 values as the local intake images.

Both candidates are 1672×941. I viewed each full image and enlarged the heads, hands, feet, weapon/cow, and relevant crowded/character areas using ImageMagick crops written to `.review-scratch/` with explicit absolute output paths. For skin, I sampled skin-only 40×40 patches from the original candidate pixels and calculated the median of per-pixel R−B values; the S010 cheek patch was 25×25. Review time for both images: **2026-11-29 10:58:41 UTC**.

## Plan and contract bytes used

The review is bound to the exact frozen final plan bytes at `data/d018-production/review-contract-c/art/plans/d018.json`, SHA-256 **a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083**. S005’s requirements are at plan lines 568, 592–595; S010’s are at lines 909, 927, 930. The plan maps S005 to `intake/D018/005.jpg` and `005-2.jpg`, and S010 to `010.jpg` (plan reference mapping; also `content/sources/d018/reference-map.json` lines 67–80 and 155–166). The photo caption records are at `intake/D018/photo-captions.txt` lines 38–51 and 93–99. Canonical stanza text is in `content/daskams/d018.json` at stanza 5 (line 84) and stanza 10 (line 169).

The exact SHA-256 values of the frozen contract files actually read are:

| Contract file | SHA-256 |
|---|---|
| `art/plans/d018.json` (frozen final plan) | `a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/d018-anga/character.json` | `10a2bc4d26c9af2a6856b50c44d6443151f5cc60f676bf5d3615d753d8a3b13a` |
| `art/bible/characters/d018-calf/character.json` | `01ca28bc11448e8fe930995fde638e4a98cb37237a4b12d8b71fd8a6c413f177` |
| `art/bible/characters/d018-prithu/character.json` | `89052553ccb0069708da9192bfbb906c386496c83d041b5b9b6fbc4b863236d7` |
| `art/bible/characters/d018-prithu-son/character.json` | `8ebffe15069a1acd927eb41ac40e305c6e3fbb22b6abbb289eaf4b4bb9593aee` |
| `art/bible/characters/d018-prithvi-cow/character.json` | `bc0f07043c0441c660bdf856862fc6ae3e05924c6e62e2fdabc59547d0aeafeb` |
| `art/bible/characters/d018-sacrificial-horse/character.json` | `b88a8ad557e18b5e3fa1e31b0fe2812df0cb62e775c888987499de30ee7ed60e` |
| `art/bible/characters/d018-venan/character.json` | `586cfefe9379b9b945067a4fbf0ab82416a9df654d6e40d80a7a45604ea32366` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/indra/character.json` | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/sanatkumara/character.json` | `5ed32bc1fbab4599d13c1a54d58309c5a99b2b7cc8297fa9fbe933707e6e9966` |

Additional read-only source hashes: `content/sources/d018/reference-map.json` **b208358a15d3d637e49cc13bb01040dea6729f65b5ca3332df06c4dab864f0d6**; `intake/D018/photo-captions.txt` **fbe3f6eeda5c825caa4e25c6a29921fbafe65516fcb55d67d6294ab3b2f874a2**.

There is a plan metadata/version discrepancy worth retaining with the binding: the frozen plan’s S005 landscape entry at line 618 still names candidate v002 and its old checksum, and S010 at line 952 still names v004 and its old checksum. This review instead addresses the explicitly selected v005 and v006 files below, mechanically verified by their actual hashes, and is bound to the exact plan hash above. No candidate identity was inferred from the stale plan fields.

## Candidate review: stanza 5, landscape v005

- **Exact candidate:** `artifacts/d018/s005/landscape/candidate-v005.png`
- **SHA-256:** `3bf4136d99fcb9b6de9c28b1e079d7f6a523ecec3ef2913e0681714248875f17` (verified `OK`)
- **Native size:** 1672×941
- **Anatomy:** Pṛthu is a single, proportionate adult with one face, two attached arms and two legs. The cow is one coherent animal; I see one head, two horns, four legs and one tail. Neither figure is duplicated, fused, malformed, or cut off.
- **Faces, hands and feet:** Pṛthu’s face is coherent; no undisclosed forehead stroke is visible. The open hand extended toward the cow has five visible digits. The other hand grips the bow; its digits wrap around the shaft without a visible malformed or extra digit. Both visible Pṛthu feet resolve to five toes each in the enlarged crop; no toe defect is visible.
- **Clothing and cast:** Cream dhoti and muted maroon/ochre cloth provide modest traditional coverage. Bare upper torso is ordinary traditional dress. The only figures are Pṛthu and the cow required by the stanza and plan.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark is visible, including in the ground and corners.
- **Scene and reference fidelity:** The bow is held low and nearly vertical on Pṛthu’s left, its curved tip away from the cow; there is no arrow in flight or weapon contact, and the cow is visibly safe and unstruck. The dry landscape supports the plan. The primary photo shows a celestial/earth-sky scene with a fleeing cow; the extra photo depicts Earth as a landscape figure. The candidate departs from those reference compositions in favor of the frozen plan’s grounded, lowered-bow scene and canonical-safe treatment. This is consistent with the plan’s explicit instruction (line 592) and its caption/canonical note that the caption’s attack-with-arrow detail is not stated (plan line 270); it is an observed reference difference, not a visual defect.
- **Character contract:** Sampled skin-only median R−B is **140** on the torso patch (native approx. x320–359, y260–299) and **135** on the upper-arm patch (approx. x255–294, y360–399). In the image the skin reads warm brown, not orange/copper, and both measurements are within the stated ~145 ceiling. The ochre crown is accompanied by a plainly visible peacock feather (native approx. x267–365, y0–88). Pṛthu’s contract allows a modest ochre crown (`d018-prithu/character.json`, line 7), and the stanza-5 plan says to use only the stated characters and no undisclosed decorative motif. This feather is not disclosed and is conspicuous at full size; a viewer would notice it as an out-of-contract ornament.
- **Verdict: NEEDS-FIX.** The specific visible defect is the peacock feather attached to Pṛthu’s crown at approx. x267–365, y0–88. Other reviewed areas pass.

## Candidate review: stanza 10, landscape v006

- **Exact candidate:** `artifacts/d018/s010/landscape/candidate-v006.png`
- **SHA-256:** `2ca0e520a03c5788736fc1e6e47d85a620e99a9a051cf7403961f1d119fd6638` (verified `OK`)
- **Native size:** 1672×941
- **Anatomy:** Aged Pṛthu is a single coherent seated person with one face, two attached arms and two legs. Vishnu appears once as a distinct devotional image, with one face and the four arms permitted for the four-armed divine form by `d027-vishnu/character.json` (line 18). No fused or duplicate person or malformed limb is visible; neither figure is cut off.
- **Faces, hands and feet:** Pṛthu’s two lap hands are now clearly separated and well formed. Each has **four clearly countable fingertips**; the thumbs are tucked/occluded at the palm-lap edges rather than visibly malformed. No fused or extra digit is visible. Both crossed feet are fully in frame and each has five countable toes. Pṛthu’s closed eyes and face are coherent. Pṛthu’s forehead from crown/headband to brow is clear of any stroke, fleck, or streak. Vishnu’s face/forehead also shows no stray mark.
- **Clothing and cast:** Pṛthu wears cream dhoti and muted maroon upper cloth with ordinary traditional bare upper torso. No extra person is present. Vishnu’s cream/ochre clothing and restrained sacred ornaments remain visually distinct from Pṛthu’s clothing.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark is visible, including across foliage, ground, water and corners.
- **Scene and reference fidelity:** The candidate shows an aged Pṛthu meditating in a forest grove with a single separate devotional image of the Lord; there is no literal bodily fusion. It follows the final plan at line 927. The mapped photo `010.jpg` shows a teaching scene indoors with assembled sages, so the candidate does not reproduce that reference composition. The final plan intentionally calls for forest meditation, consistent with canonical stanza 10; the photo caption’s “merged with the Lord” wording is interpretation and the plan explicitly avoids literal fusion (plan line 270). The visible departure follows the plan and does not create a defect.
- **Character/deity contract and skin:** Pṛthu’s sampled skin-only median R−B is **149** on the cheek patch (approx. x450–474, y210–234) and **146** on the torso patch (approx. x410–449, y345–384); the sampled face/chest visibly read orange/copper rather than natural warm brown. Per the specific standing captain rule supplied for this review, these S010 skin residuals are auto-accepted; they are reported here but are not treated as a needs-fix basis. Vishnu reads as deep muted indigo-blue against the green grove and has four arms, as contracted. Both figures otherwise retain matte painted treatment and restrained ornaments.
- **Verdict: PASS.** Lap hands are clearly formed and countable: four visible fingertips on each, thumbs tucked/occluded; feet are five-toed each. The forehead is clear. The skin residual is disclosed above and auto-accepted under the standing rule.

## Evidence commands and output

Key mechanical checks run:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d018-review-c/expected.sha256
# All 19 expected entries: OK

sha256sum -c -  # expected hashes taken programmatically from reference-map.json
.../intake/D018/005.jpg: OK
.../intake/D018/005-2.jpg: OK
.../intake/D018/010.jpg: OK

identify -format '%f %wx%h\\n' <candidate-v005.png> <candidate-v006.png>
candidate-v005.png 1672x941
candidate-v006.png 1672x941
```

Full-size views and enlarged crops were made from the read-only candidates with `magick <input> -crop <region> -resize <size> <absolute .review-scratch output>`. The output directory was within this worktree and outside both `artifacts/` and `intake/`. Skin medians were calculated from RGB pixels exported from those original candidate patches, not resized crops. The reference-photo SHA-256 checks above were generated from the map’s stanza 5/10 entries and passed.

## Review inventory and recommendation

This review raises **no captain decision**; the pending captain art approval remains the standing state, not a call created by this review. Empty captain-call inventory attested separately through the required completion gate. Recommendation: correct the one out-of-contract Pṛthu crown feather in a new candidate version, then re-review that exact checksum against the same frozen contract before any approval. S010 passes this independent visual review. Neither result grants approval.
