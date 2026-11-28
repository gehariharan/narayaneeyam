# Producer visual review: D055 S007 landscape v006

- Reviewer role: producer; not independent.
- Reviewed at: 2026-11-28T06:07:20Z
- Candidate: `artifacts/d055/s007/landscape/candidate-v006.png`
- SHA-256: `9ff1d78b611e36207867729e41a28b36f9a047dcd619d4612282aaaede8f5a69`
- Native dimensions: 1672x941 (16:9)
- Result: **needs-fix**; excluded from lead selection.

## Inspection

I viewed the full candidate at native resolution, enlarged the four faces, the raised hand, a hanging hand, the lower bodies and calves, and compared the scene with mapped `intake/D055/007.jpg` and the existing S007 lead. The reference photo depicts women under trees, while the caption and canonical stanza describe gopas and boys hurrying with calves; this candidate correctly follows the plan and shows no women or Krishna. It contains four distinct male figures, two calves, a village edge, a trembling pot, birds and the river ahead. No duplicated person or fused body is apparent. The raised open hand has a thumb and four fingers; the hanging hand's thumb is occluded by its angle. The visible feet look naturally attached; several toe tips are small or overlapped and not individually countable in the full group crop. No readable text, signature, watermark, beam or shaft was found.

The skin defect remains and is more pronounced than on the selected v004 lead. I sampled four skin-only chest boxes after checking their positions on `skin-sample-overlay.png`:

| Figure | Box | Median RGB | R-B |
|---|---|---|---:|
| gopa 1 | 260,395 12x12 | (195,107,42) | 153 |
| gopa 2 | 585,410 12x12 | (195,107,42) | 153 |
| gopa 3 | 870,350 12x12 | (199,106,38) | 161 |
| gopa 4 | 1199,394 12x12 | (194,105,41) | 153 |

All four medians exceed the plan's R-B <120 guide, and the exposed skin reads saturated orange against the earth. The single authorized full generation is therefore not a better lead than v004, whose independent review A recorded skin-only R-B values of 128–139 (with one shaded cheek patch at 112). No further generation was attempted.

Enlarged inspection files are under `artifacts/d055/s007/inspection-v006/`, including `people-and-calves.png`, four face/group crops, `raised-hand-4x.png`, `hanging-hand-4x.png`, `feet-and-calves.png`, and the checked sample-box overlay.

## Bound inputs and contracts

- Prompt `artifacts/d055/s007/prompts/landscape-v006.md` — SHA-256 `1183c6aff17ad01229f617bcd1724a1f7db8d77b8d1888b88ac634d688c8a045`
- Reference arguments `artifacts/d055/s007/landscape/reference-arguments-v006.json` — SHA-256 `f6313e22f9b4e0e3e7e4efe28c23bb336ba49dadcb84dcf71925dae4a7ae1401`
- Native-return metadata `artifacts/d055/s007/landscape/candidate-meta-v006.json` — SHA-256 `c197c8ee7c028be928a8881fcef2fc8d7faf18eee48911eb9f06134c236ab161`
- Mapped photo `intake/D055/007.jpg` — SHA-256 `bb629925fdd85918eb0670eb17f56ba105ee8264d152bf7223c5019290cdd7ed`
- Reference map `content/sources/d055/reference-map.json` — SHA-256 `1cfd3ec05360a35f81b06712321eef1502db1bcdd0fa6e449179712dbac11977`
- Final plan `art/plans/d055.json` — SHA-256 `33ab9ab8d9736a1344f38c50332223ea811ca89a2d77e0a1e5214b513f174e98`
- Series bible `art/bible/series.json` — SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- Gopas contract `art/bible/characters/gopas/character.json` — SHA-256 `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0`

This is producer-only evidence. No art approval is given or implied.
