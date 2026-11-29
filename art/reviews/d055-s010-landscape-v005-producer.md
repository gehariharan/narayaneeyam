# Producer visual review: D055 S010 landscape v005

- Reviewer role: producer; not independent.
- Reviewed at: 2026-11-28T06:43:39Z
- Candidate: `artifacts/d055/s010/landscape/candidate-v005.png`
- SHA-256: `8ee0eeb7634bc33f17122fb5270a1dec86e2ac885acea86e67820421b0faa7c5`
- Native dimensions: 1672x941 (16:9)
- Result: **needs-fix**; the targeted hand repair succeeded, but warm-brown skin and a forehead mark remain.

## Inspection

I inspected the whole native-resolution candidate against `intake/D055/010.jpg`, its caption and the final scene plan, then examined the raised hand, both feet, Krishna's upper body, the gopas, sages and Bhattathiri in enlarged crops. One youthful Krishna dances on Kaliya's connected multi-hood fan. The gopas, sages, devas and Bhattathiri are visually distinct; I found no duplicate Krishna, fused people, detached limbs, readable text, signature, watermark, beam or shaft. Kaliya's hood fan connects through the necks into a shared body. Krishna's right raised hand is attached at the wrist and has a visible thumb plus four separate fingers at the 5x detail. His foot on Kaliya has five separate toes; the lifted foot is angled with only three toe ends visible, with the other side occluded by the pose. The blue on Krishna's raised palm has median RGB (111,130,168), giving B-R 57; it meets the deep-blue threshold. Krishna's forehead is not plain: a short pale vertical stroke descends from the headband onto it. This remains pending the captain call and was not edited.

Warm-brown samples still exceed the target. I measured median channels on native 24x24 skin-only patches:

| Figure / patch | Box (x,y) | Median RGB | R-B |
|---|---:|---:|---:|
| Left gopa torso | 90,365 | (182,107,48) | 134 |
| Seated gopa torso | 255,405 | (181,108,51) | 130 |
| Bhattathiri face | 116,695 | (177,105,49) | 128 |
| Left deva face | 440,65 | (178,108,51) | 127 |
| Right deva face | 1280,65 | (179,107,51) | 128 |

These are above the plan's R-B <120 warm-brown target, and the exposed skin reads orange-leaning. No further generation is authorized in the current repair allowance. The candidate remains unapproved and needs-fix.

Focused details saved under `artifacts/d055/s010/inspection-v005/`: raised hand, upper body/forehead, both feet, gopas/Bhattathiri and sages. This is producer evidence only; it does not confer art approval.

## Bound production inputs and contracts

- Prompt `artifacts/d055/s010/prompts/landscape-v005.md` — SHA-256 `6d88620d969ad1241dfa543d691d580cd98a3e607e721326f1ed3eeaf0571ddd`
- Reference arguments `artifacts/d055/s010/landscape/reference-arguments-v005.json` — SHA-256 `9a25c1c0f8eacc50f44e4b33690dbb3e3f935d2a378e9d77b4d3fad04ea84b59`
- Native return `/home/gehariharan/.codex-b/generated_images/01a220b2-c925-7022-9e78-d301e9343689/exec-7fabca49-387c-412c-8f9b-80577e883706.png`
- Candidate metadata `artifacts/d055/s010/landscape/candidate-meta-v005.json` — SHA-256 `c39ab709d1ad90a8dee2926bb2a9d90cabdf54a80b8fb52349fcb8185ba6fd35`
- Mapped photo `intake/D055/010.jpg` — SHA-256 `9dfabc301a2bf4b3a08920fb11e8a31e0d598c7597cde423b23278afa7d0f7ff`
- Reference map `content/sources/d055/reference-map.json` — SHA-256 `1cfd3ec05360a35f81b06712321eef1502db1bcdd0fa6e449179712dbac11977`
- Final plan `art/plans/d055.json` — SHA-256 `7f35831c9d3b22bd3cdce832f58270cc974e4b64ab36acd4bce7ee2f89ca7185`
- Series bible `art/bible/series.json` — SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- Krishna contract `art/bible/characters/krishna-vrindavan-youth/character.json` — SHA-256 `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d`
- Gopas contract `art/bible/characters/gopas/character.json` — SHA-256 `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0`
- Kaliya contract `art/bible/characters/kaliya/character.json` — SHA-256 `53e4ef84c76bb42484ce7ee3d8df72acfead8d81ca6773a8fc0085be1b4dfd71`
- Sages contract `art/bible/characters/sages/character.json` — SHA-256 `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c`
- Devas contract `art/bible/characters/devas/character.json` — SHA-256 `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138`
- Bhattathiri contract `art/bible/characters/bhattathiri/character.json` — SHA-256 `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535`
