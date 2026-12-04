# Independent visual review — Dasakam 75, selected landscape candidates

## Scope and method

I independently inspected the two specified files at native resolution (both 1672 × 941) and in focused scratch crops. I used the frozen plan and series/character contracts listed below, mapped the references through the D075 plan and `reference-map.json`, and checked the full frames, faces, visible hands and feet, clothing, limbs, elephant anatomy, scene action, borders/corners, ground and vegetation for artifacts. Skin measurements were computed from RGB pixels exported from 20 × 20 pixel skin-only patches with ImageMagick; reported R−B is the median of per-pixel red-minus-blue values.

All artwork remains **unapproved**. These are independent checksum-bound findings, not approval decisions. Focused crops and enlargements were written only under the worktree scratch directory `.review-scratch/`; no input image, project file, or approval manifest was changed.

The specified `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d075-review-h/expected.sha256` returned `OK` for both candidate files. I separately ran `sha256sum` on every frozen contract path listed in the brief and compared the returned values with the expected values there; every value matched. Contract hashes are recorded below.

## Frozen contract and source hashes

| File | SHA-256 |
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
| `content/sources/d075/reference-map.json` | `0eb70781dfeae98ada6ba54894b1bea46dcaf127716fbe5cbb87d14f006381f3` |
| `content/sources/d075/photo-captions.txt` | Not present in the lane-4 worktree at the requested path. The OneDrive intake copy exists and hashes to `0aa887ec015d3937572e11792b970b47f13c01ab735704f06af3fc4db794fda8`, matching the plan's `caption_text_sha256`. |

The relevant written contracts say: the bound plan requires human skin to read warm brown, names the 110–130 target and approximate 145 ceiling, and requires Krishna's deep indigo skin; the bound amendment describes warm-brown appearance and its approximately 140 measurement threshold; the Balarama sheet requires a cool-blue dhoti with cream or muted red-orange upper cloth; Krishna's bound sheet permits a bare forehead or small U-shaped namam, low band and single feather, and ordinary two-arm anatomy. See frozen plan lines 26–32 and 304–336 / 360–392; amendment lines 6–14; Balarama contract lines 14–20; Krishna v002 lines 7–14. For the decision threshold in this review, I followed the task's explicit captain rule: values up to about 140–145 pass only when visibly warm brown; orange/copper fails regardless of number and values above about 145 fail.

## Candidate 1 — stanza 3, landscape v008

- **Exact file:** `artifacts/d075/s003/landscape/candidate-v008.png`
- **SHA-256:** `375186c03bc10851d3103599923d9fa72ddfff1d81f71aec20fb3aa7c2f839b4`
- **Finished inspection:** `2026-12-04T13:17:53Z` (UTC; recorded separately from the other candidate)
- **Plan binding:** reviewed against the exact frozen plan hash above. The plan currently names landscape candidate v006 at lines 333–334, while this task selected v008; this report is explicitly bound to the supplied v008 checksum and the frozen plan bytes.
- **Mapped reference:** `intake/D075/003.jpg`, SHA-256 `9d7a8dcbaf93cf773ffd1f5040d67ccedb01ec892b5cf9b1d7b7460f00774e4a`; `reference-map.json` lines 34–42. The reference depicts a dead elephant, and the plan explicitly records that deviation from the Sanskrit, requiring the candidate to show a living elephant (plan lines 304–315). The candidate does show the elephant alive and upright; the disclosed reference mismatch is present and correctly handled.

**Findings by area**

- **Anatomy:** Krishna has one head and two attached arms; the two gopas have ordinary two-arm/two-leg anatomy. The elephant is upright and has four legs, a raised trunk, one remaining tusk and no visible malformed or fused anatomy. No duplicate person or creature is apparent.
- **Faces:** Krishna and both prominent gopas have distinct, legible faces. Krishna's forehead mark is a small U-shaped mark permitted by his bound contract. No other unexplained face mark is visible.
- **Hands/feet:** Krishna's two hands visibly grip the tusk. His two visible feet each show five toes. The left gopa's open raised hand shows one thumb and four fingers; his other hand is relaxed at his side. The right gopa grips his shawl with both hands. Both gopas' four visible feet show five toes apiece. No visible digit is malformed or fused.
- **Clothing and cast:** Krishna wears the contracted yellow dhoti and muted red-orange shawl with restrained painted ochre ornaments. The two distinct supporting gopas wear simple olive/cream and yellow/cream garments. No exposed skin beyond ordinary male upper-body dress is present.
- **Text/signature artifacts:** No readable text, signature, watermark, logo or border is visible. I checked corners, ground and vegetation as well as the central figures.
- **Scene/reference fidelity:** Krishna holds one uprooted tusk with pearls visible at its root; the elephant is still living; two distinct cowherd friends watch. This follows the stanza plan. The numbered reference's dead-elephant scene is the disclosed mismatch noted above; the candidate follows the plan's canonical-Sanskrit direction instead.
- **Character/deity contract and skin:** Krishna reads as deep blue and follows the bound hair, dress, low band, single feather and forehead rules. The gopas' skin has these skin-only medians: left gopa cheek **R−B 142**, left gopa chest **136**; right gopa cheek **128**, right gopa chest **140**, and right gopa exposed upper arm **149**. The 20 × 20 px upper-arm patch at candidate coordinates **x=1605–1624, y=420–439** is entirely skin and exceeds the task's approximate 145 ceiling. The right gopa's exposed skin also visibly reads orange/copper in the full image and enlarged crop, not natural warm brown. The left gopa's patches are below the ceiling but have a similarly orange cast; the two figures do not read consistently warm brown under the plan's rule.

**Verdict: NEEDS-FIX.** The prominent right-side gopa's exposed upper arm at **x=1605–1624, y=420–439** measures median R−B 149 and visibly reads copper/orange. That color is apparent at full-image scale; it is not a tiny-figure ambiguity. Repaint human skin to visibly warm brown and keep skin-only medians within the stated acceptance range.

## Candidate 2 — stanza 4, landscape v005

- **Exact file:** `artifacts/d075/s004/landscape/candidate-v005.png`
- **SHA-256:** `25f6995dfd394046bed31243ed85678522cd21ade5ec4d3d7d892eccf6a03745`
- **Finished inspection:** `2026-12-04T13:18:01Z` (UTC; distinct from stanza 3)
- **Plan binding:** reviewed against the exact frozen plan hash above; the plan names this same v005 path at lines 389–390.
- **Mapped reference:** `intake/D075/004.jpg`, SHA-256 `79c505c11d1ad451f902597f7e50abd2bddd3105cec283ed6da34406fe25fb3d`; `reference-map.json` lines 45–53. The plan describes the reference as matching the stanza's tusk-entry scene (plan lines 360–371).

**Findings by area**

- **Anatomy:** Krishna and Balarama each have one head, two attached arms, two legs and ordinary youthful proportions. Krishna carries the tusk securely across his shoulder, with his hand gripping it. No extra, missing, fused or detached limb and no duplicated person is visible. The small gallery crowd has miniature features; nothing visibly wrong at its rendered scale.
- **Faces:** Krishna's profile and Balarama's distinct youthful face are legible. Krishna's forehead is bare; he has the simple low band and one upright peacock feather. No undisclosed mark or malformed face is visible.
- **Hands/feet:** Balarama's two open hanging hands each show one thumb and four fingers. Krishna's free hanging hand shows five digits; his other hand is a closed grip around the tusk, not an open hand. Both brothers' visible feet show five toes each. The folded hands of the foreground spectators are coherent; tiny gallery hands are too small to count reliably, and no visible error is apparent.
- **Clothing and cast:** **Balarama's upper cloth is blue and his dhoti is cream.** This is the reverse of his bound contract, which requires a cool-blue dhoti with cream or muted red-orange upper cloth (Balarama contract lines 19–20). The blue upper drape occupies approximately **x=410–560, y=265–620**; the cream dhoti occupies approximately **x=400–580, y=445–780**. This is prominent on the focal brother at full resolution. Krishna's yellow dhoti and muted red-orange shawl are correct; his ochre ornaments are restrained and permitted. Ordinary bare male upper torsos and traditional crowd clothing are observations, not defects.
- **Text/signature artifacts:** No readable text, signature, watermark, logo or border is visible. The reference itself contains a watermark, but none is carried into the candidate.
- **Scene/reference fidelity:** Krishna, not Balarama, carries the tusk on his shoulder as the pair enters through the arena gate. A varied admiring crowd watches. This matches the plan and the stanza's focal action. The reference scene broadly aligns; the candidate recomposes it.
- **Character/deity contract and skin:** Krishna is blue and follows the bound youthful cowherd colors and iconography. Balarama remains warm light-brown rather than blue. Skin-only 20 × 20 px patches on Balarama measured **R−B 141** on the face (x=480,y=230), **145** on the chest (x=490,y=350), and **144** on the upper arm (x=390,y=360). His skin visibly reads copper/orange in the full image and detail crop rather than natural warm light-brown, so the boundary-level measurements do not rescue it under the appearance rule. The blue/cream garment reversal is independently a clear character-contract mismatch.

**Verdict: NEEDS-FIX.** The required exact answer is: **Krishna carries the tusk. Balarama's upper cloth is blue and his dhoti is cream; those colors are reversed from his bound contract.** The reversal is a clear, focal costume error. Balarama's skin also reads copper/orange despite medians of 141, 145 and 144, contrary to the warm light-brown appearance rule. Correct both issues in a new version.

## Evidence, recommendation and attestation

Commands used for evidence:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d075-review-h/expected.sha256'` returned `OK` for both supplied candidate paths.
- `sha256sum` was run with each of the 17 frozen contract paths in the table and the lane-4 `reference-map.json` and `photo-captions.txt` paths as arguments. The contract outputs matched every expected value. The local captions path was absent; the OneDrive intake copy was separately hashed and matched the plan's caption hash.
- `identify -format '%f %wx%h\n'` was run on both candidates and both mapped reference photos. It returned 1672 × 941 for each candidate, 500 × 383 for reference 003 and 443 × 639 for reference 004.
- Focus crops used ImageMagick `magick <input> -crop <geometry> +repage <absolute-output>`; each output was explicitly placed under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/.review-scratch/`. Skin medians used `magick <input> -crop 20x20+X+Y -depth 8 txt:-` and a Python parser to take the median per-pixel R−B. All scratch outputs are outside `artifacts/` and `intake/`.
**Recommendation:** keep both selected versions unapproved and request new versioned candidates correcting the S003 gopa skin color and the S004 Balarama clothing reversal and copper/orange skin. Do not modify prior candidate bytes or the approval manifest. The plan's S003 landscape pointer still names v006 while this review was directed at v008; reconcile that selection metadata separately if v008 is to remain the active selection.

**Captain-call inventory:** empty. I found no unresolved captain choice in this review; the pending art approval is the standing state and this review does not grant it. This is my empty-inventory attestation.
