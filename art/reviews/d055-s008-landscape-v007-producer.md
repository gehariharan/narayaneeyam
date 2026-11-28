# Producer visual review: D055 S008 landscape v007

- Reviewer role: producer; not independent.
- Reviewed at: 2026-11-28T07:21:28Z
- Candidate: `artifacts/d055/s008/landscape/candidate-v007.png`
- SHA-256: `aaf639d9b09cf5132fc5759f2874a6ebb10002ced45fc1ecc80f941d425ab3c2`
- Native dimensions: 1672x941 (16:9)
- Result: **needs-fix**; selected as the best current lead over v006, but not cleared.

## Inspection

I inspected the full native image and enlarged the gopa group, Krishna's forehead and both open hands. The #8 photo depicts a later dance with a woman, but the caption and Sanskrit describe release; this candidate follows the plan with Krishna rising smiling from Yamuna and distinct gopas on the far bank, with no woman or dance. There is one youthful blue Krishna, with two attached arms, low band, upright feather, yellow dhoti and muted red-orange shawl. Both fully visible open hands show one thumb plus four fingers at enlarged resolution. Krishna's feet are submerged/hidden by the water and cloth. The gopa group has distinct people and ordinary connected limbs; some small fingers and toes cannot be individually resolved but no definite anomaly is visible. Kaliya's many heads and hoods connect into one continuous serpent body and coils. No duplicate or fused person, detached serpent head, readable text, signature, watermark, beam or shaft is visible.

The pale vertical stroke on Krishna's forehead remains visible below the band, approximately x=890–905/y=245–267. It was preserved unchanged under the captain-call hold. Skin-only 17x17 patches, using the same native positions that independent reviewer C measured on v006, were:

| Gopa patch | Box (x,y) | Median RGB | R-B |
|---|---:|---:|---:|
| Left-side cheek | 80,310 | (177,106,59) | 118 |
| Central cheek | 320,280 | (183,109,59) | 124 |
| Right-side cheek | 440,270 | (183,108,58) | 125 |

Two of three remain above the plan's R-B <120 warm-brown target. The new candidate is slightly lower than v006 in the comparable patches (v006 R-B 125,126,130), so it is the best lead, but the human skin remains orange-leaning and needs-fix. Krishna remains deep blue: a skin-only palm patch at x=565–584/y=610–629 has median RGB (63,107,186), B-R 123.

Focused detail crops are under `artifacts/d055/s008/inspection-v007/`. This is producer evidence only and does not confer art approval.

## Bound production inputs and contracts

- Prompt `artifacts/d055/s008/prompts/landscape-v007.md` — SHA-256 `48780e60fdca5f397f549ceefd6d7952d04def4d76a3fa612c6eb2c28ea2a728`
- Reference arguments `artifacts/d055/s008/landscape/reference-arguments-v007.json` — SHA-256 `42f376f9c778c4af55f9f79e562c2d22873e2c1b6e578706228eda6eb4c9f1c3`
- Native return `/home/gehariharan/.codex-b/generated_images/01a220b2-c925-7022-9e78-d301e9343689/exec-0c670876-805e-42ec-ad5f-76da0ead61fd.png`
- Candidate metadata `artifacts/d055/s008/landscape/candidate-meta-v007.json` — SHA-256 `64f681ea52c91ffcc490bb1cab5b37e84a20b817244b1fcf1d67074a4be8874c`
- Mapped photo `intake/D055/008.jpg` — SHA-256 `5ae62875cb0319068fc7549a397b71a9d2fcd793c57ba853c2632c85f2698c0d`
- Reference map `content/sources/d055/reference-map.json` — SHA-256 `1cfd3ec05360a35f81b06712321eef1502db1bcdd0fa6e449179712dbac11977`
- Final plan `art/plans/d055.json` — SHA-256 `5d2ac0a992406d09f36cdbb9a0e763ae2009811aa8cd8453c3b67404f0a81e1e`
- Series bible `art/bible/series.json` — SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- Krishna contract `art/bible/characters/krishna-vrindavan-youth/character.json` — SHA-256 `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d`
- Gopas contract `art/bible/characters/gopas/character.json` — SHA-256 `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0`
- Kaliya contract `art/bible/characters/kaliya/character.json` — SHA-256 `53e4ef84c76bb42484ce7ee3d8df72acfead8d81ca6773a8fc0085be1b4dfd71`
