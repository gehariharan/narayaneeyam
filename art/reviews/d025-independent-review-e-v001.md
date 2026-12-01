# D025 independent visual review — review E

## Scope and method

I independently inspected the three requested landscape candidates at native resolution (each 1672 × 941) and in focused detail crops. I compared each with the bound final plan, its mapped local reference photos (and verified matching OneDrive copies), and the frozen series and character contracts. Candidate, reference, and frozen-contract inputs were read only. Crops and enlargements were written under `.review-scratch/d025-review-e/` in the slot-5 worktree; no candidate, master, project file, or approval manifest was changed. This report is independent review evidence and does not approve any artwork.

Checksum gate run exactly as directed:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d025-review-e/expected.sha256'
```

Every listed candidate, source, and frozen contract file returned `OK`; there were no mismatches. Candidates were inspected individually at native resolution with ImageMagick `identify`, displayed in full with `view_image`, and enlarged with non-destructive `convert ... -crop ... +repage` outputs under the scratch directory. Skin measurements below are medians from skin-only 10 × 10 pixel patches; red-minus-blue is computed from the median RGB channels.

## Exact bytes reviewed

| File | SHA-256 |
|---|---|
| Frozen final plan `art/plans/d025.json` | `3990440c027bec4bc261fe7dd504c7b4340bb1acded670dd62fe7c47a18f6651` |
| Frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen Brahma contract | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| Frozen devas contract | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Frozen Indra contract | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| Frozen Shiva contract | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| Frozen D025 asura-host contract | `34d79d6aeabcd05e87c3e94c0dcfed660e158425de4401053e7a847e49fd15bf` |
| Frozen Hiranyakashipu contract | `2a0083141bef47681d7136e085f6d57dfa552d91b8c1a2d23d7f7637d4e6d7c1` |
| Frozen Narasimha contract | `2cbaa391e2ef1bd352d940c0be7ef6301202cf01f719b9aea19ef5088e59d99a` |
| Frozen Prahlada-child contract | `014eee46cf162cdcd320c48a4f51a512025bce4a4277e745dca36fb5a69a9031` |
| `content/sources/d025/reference-map.json` | `a7fecda77bcc4cee920091abfb95dd57c2e2563051f90650bbf9dbb7d151b26b` |
| `intake/D025/photo-captions.txt` | `85b5f72d32709e1fa133a522eaab8de7165c27dcff1a5fa38a2a801073f8b899` |

The plan’s stanza entries are at lines 47–92 (S001), 94–144 (S002), and 233–283 (S005). Its reference guidance records the disclosed deviations at lines 57, 104, and 242. The reference map assigns 001/001-2 to stanza 1 (lines 12, 23), 002/002-2 to stanza 2 (lines 34, 45), and 005 to stanza 5 (line 89). The canonical stanza text is in `content/daskams/d025.json` lines 16, 33, and 84. Local and OneDrive photo copies matched byte-for-byte for all five mapped photos; their SHA-256 values are:

- 001.jpg `f2ce0bd479bae4b461706b341947db9e7f2eb1e472558dd5726709c0464a6c77`
- 001-2.jpg `0400df7cecee523650fee596dfef5c5579215b853a211bfa1c6c3b22519d607a`
- 002.jpg `2066c490643cdfe24121fbb21abf600b157577eefbb7d7a85361bedc1ef47cc0`
- 002-2.jpg `618a253ad4464179d6e8da1bfaa18c12b6132c096b1905018d9f18f94afeae2a`
- 005.jpg `0930c9c0b1a3d6e5d9da3b2ec026922ef43d476a990c0e13258578b3529a1b45`

## Candidate findings

### Stanza 1 — landscape v003

- **Candidate and exact binding:** `artifacts/d025/s001/landscape/candidate-v003.png`; SHA-256 `b958d961334d2337f850ab1f25c076561b483cb5b715ce597d8e95ef419eb156`.
- **Reviewed at:** 2026-12-01T01:18:37Z.
- **Anatomy:** Hiranyakashipu’s body and both arms are connected and proportionate. Brahma’s seated body is coherent; all four arms are distinct and attached. There is no duplicate or fused person.
- **Faces:** Hiranyakashipu’s face is legible and not malformed. Brahma shows three distinct front-facing faces, consistent with the four-head contract’s front view.
- **Hands and feet:** The king’s open hand at approximately x=270–350, y=325–430 shows a thumb and four fingers. His two visible feet each show five toes. Brahma’s hands hold the lotus, scripture, beads, and water pot; his feet are covered by the seated pose and lotus and are not visible enough to count. His hands are small, but their attachments are clear.
- **Clothing and cast:** The king’s bare upper torso is ordinary traditional male dress; the maroon lower cloth and ochre drape are modest. No extra cast member appears. Brahma is seated on a lotus as planned.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible. I checked the full image, the lower-left ground/foot detail, and the Brahma detail crop.
- **Scene and reference fidelity:** The king strikes the cracked pillar, the sound rings are the focal action, the lamp remains visible, and Brahma is distant and visibly unsettled. The mapped 001.jpg reference depicts a manifested Narasimha even though the canonical stanza and plan require the roar to remain unseen; that disclosed mismatch is present in the reference, and this candidate correctly keeps Narasimha unseen. Mapped 001-2.jpg is the disclosed generic king/pillar confrontation without caption prose; it is used only as context. No Narasimha is visible in the candidate.
- **Character/deity contract and skin:** The king reads as natural warm brown. At patch center (328,297), median RGB was (182,102,49), R−B **133**. Brahma’s measured patch at (1445,260) was (213,125,58), R−B **155**; this is his contract’s distinct muted rose-ochre pigment, not a warm-brown requirement. His three visible faces and four attached arms comply. However, Brahma’s central crown at approximately x=1385–1485, y=148–190 has a clearly raised, tiered silhouette; it reads taller and more elaborate than the contract’s modest crown/head ornament. This remains visible in the full composition and is a genuine character-contract defect.
- **Verdict: needs-fix.**
- **Remaining flaw:** Brahma’s central head still has a conspicuous tall, tiered ochre crown (image region x≈1385–1485, y≈148–190), beyond the modest crown allowed by his contract.

### Stanza 2 — landscape v003

- **Candidate and exact binding:** `artifacts/d025/s002/landscape/candidate-v003.png`; SHA-256 `51da086f1b0e1db0cd77bd6da4078ada676ca22f58bec3ec3d60c6a17c85b0c5`.
- **Reviewed at:** 2026-12-01T01:18:45Z.
- **Anatomy:** Narasimha has one leonine head, one humanlike torso, two attached arms, and two natural legs. Hiranyakashipu is a separate connected figure. There is no duplicated or fused person. The breaking pillar and rubble are separate from the bodies.
- **Faces:** Both faces are legible and coherent. The reported Hiranyakashipu forehead fleck is absent in the enlarged face crop; no undisclosed forehead mark is visible. His crown is a low floral band, not a tall tiered crown. Narasimha’s muzzle, mane, eyes, and mouth read as a lion-headed human form.
- **Hands and feet:** Narasimha’s two raised open hands each show a thumb and four fingers. Hiranyakashipu’s raised open hand shows a thumb and four fingers; both king feet show five toes, and Narasimha’s visible foot shows five toes (the other is covered by the garment). The king’s palm-forward chest hand at approximately x=225–315, y=410–495 shows a thumb and three separated raised finger ends; the fourth finger is not visible in the enlarged crop. This reads as a malformed/missing-digit hand, not merely a tiny or unresolved figure.
- **Clothing and cast:** Both figures wear modest traditional dress; the king’s bare upper torso is ordinary male dress. No additional person is duplicated or fused.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible in the full image or detail views.
- **Scene and reference fidelity:** Narasimha emerges from the opened pillar as the king looks around in bewilderment; this follows the stanza’s single-head, two-arm plan. The mapped 002.jpg is the disclosed emerging-Narasimha reference and broadly fits the scene. The mapped 002-2.jpg is the disclosed generic multi-armed icon, which the plan restricts to iconographic context; the candidate correctly uses one head and two arms. The disclosed reference deviation is present in 002-2.jpg, not copied into the candidate.
- **Character/deity contract and skin:** Hiranyakashipu reads warm brown; patch center (225,320) median RGB (166,90,44), R−B **122**. Narasimha reads natural warm brown rather than orange/copper; patch center (1080,390) median RGB (178,94,42), R−B **136**, within the captain’s 140–145 allowance and below the hard ceiling of 145. The faces, body, mane, and two-arm depiction otherwise follow contract.
- **Verdict: needs-fix.**
- **Remaining flaw:** Hiranyakashipu’s palm-forward chest hand at x≈225–315, y≈410–495 shows only three raised fingers plus the thumb; the missing fourth finger is visible as a hand-anatomy defect.

### Stanza 5 — landscape v003

- **Candidate and exact binding:** `artifacts/d025/s005/landscape/candidate-v003.png`; SHA-256 `545ab9f3988479ffd91effe559219525e1eb26e96fba629b9fafcf290f44f60c`.
- **Reviewed at:** 2026-12-01T01:18:51Z.
- **Anatomy:** Narasimha and Hiranyakashipu are distinct, connected figures. Narasimha’s two arms attach naturally and catch the king across the arms. Hiranyakashipu’s sword and shield arms are attached; the raised sword hand is wholly inside the frame. No limb is cut off by the frame, fused, duplicated, or visibly malformed.
- **Faces:** Both faces are distinct and readable. No undisclosed forehead stroke or fleck is visible.
- **Hands and feet:** The hands are occupied in grips, so none is an open hand requiring open-digit counting; the sword and shield grips remain legible in enlarged views. Hiranyakashipu’s two visible feet each show five toes. Narasimha’s visible foot shows five toes; the other is covered by his garment.
- **Clothing and cast:** Both wear modest traditional lower garments and restrained painted ochre ornaments. Their bare upper torsos are ordinary traditional male dress. No extra cast member or duplicate appears.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible; the grass, ground, and corners show only painted scenery.
- **Scene and reference fidelity:** The candidate shows the renewed sword-and-shield rush, Narasimha catching both upper arms, and the mace nearby. The reference photo 005.jpg shows a related combat but differs in arm/weapon placement, as the plan discloses; that deviation is present in the reference, while the candidate follows the stanza and plan.
- **Character/deity contract and skin:** Narasimha’s chest patch center (500,390) median RGB (176,95,41), R−B **135**, and reads natural warm brown, not orange/copper. Hiranyakashipu’s chest patch center (1100,410) median RGB (126,50,19), R−B **107**, and reads brown. Narasimha has one head, one humanlike torso, two arms, two legs, and a low floral ochre circlet on the king; no tall tiered crown or other undisclosed ornament remains.
- **Verdict: pass.**
- **Remaining flaw:** None found. The sword hand and blade have clear top-frame clearance; the previously reported clipping is absent in this exact v003 image.

## Recommendation and captain-call inventory

Keep these findings bound only to the exact candidate checksums above. S001 and S002 remain needs-fix for the single image-specific flaws stated above; S005 passes this independent visual review. If a final selection proceeds with a remaining flaw, label it plainly and retain the exact version/hash. All three candidates remain unapproved; this review makes no art-approval decision.

I found no unresolved captain decision raised by this review. The standing pending art approval is unchanged and is not a call created by this review. Captain-call inventory for this review: **empty**.
