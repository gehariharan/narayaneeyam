# D050 stanza 7 landscape candidate review

**Review type:** independent exact-checksum visual review. This is not a producer observation, artwork approval, or approval-manifest update. I did not read any earlier review records or producing-task evidence. No captain decision is raised by this review; pending captain art approval remains the standing state.

**Reviewed image:** `artifacts/d050/s007/landscape/candidate-v020.png` (stanza 7, landscape, 1672 × 941 px)

**Verdict:** **needs-fix** for this exact candidate checksum.

**Review time:** 2026-11-28T23:36:48Z (UTC)

## Integrity and review basis

I ran the supplied file exactly: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d050-review-k/expected.sha256'`. All 16 entries printed `OK`; there were no mismatches. I then independently printed the candidate and local source-file hashes with `sha256sum`. The contract hashes below are the actual SHA-256 values read from the frozen review-contract-f files; all match the expected hashes in that verified list.

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d050.json` | `8e860a9d985339654dc0bdce5a671b8fd592c2cdeabd82c785201428e281c7e0` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| `art/bible/characters/d050-bakasura/character.json` | `71d51fcaea9a8a81733ce533e21a42e52daac5f8eb5dab1007def5950178bd42` |
| `art/bible/characters/d050-vatsasura/character.json` | `e71775bf42e95156f8338b2f1e31b76a690d1e0be944f35922202a75b3ff61d7` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/nandagopan/character.json` | `56c05bed530c956487d19773766dee57e2e1365511e99f084143491cb1241c36` |
| `art/bible/characters/yashoda/character.json` | `4184ee9aaad05fe1ecb5e2cf392ed82c88cba7ae20bb51b6527ddb6ea8601d1d` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

| Other reviewed input | Actual SHA-256 |
|---|---|
| `artifacts/d050/s007/landscape/candidate-v020.png` | `1a3f85d4f17cca7d08fd7b6604e5569a092f820cb535dc7b490a6afc0a87b63f` |
| `content/sources/d050/reference-map.json` | `77fed3e8c4d53249d2cd416a52d0dac97e574d420d0b37f09be72f69d93ffd6d` |
| `intake/D050/photo-captions.txt` | `5660eb4e4c87350f5f040e98e8e3beaacce1e1f343556f155e2053d7241cc5d5` |
| OneDrive `Pictures/Narayaneeyam Studio/intake/D050/007.jpg` | `504c698b84986b565e76936b14e9fe4eb546cb4c97907d9d4eb9cddbe12587f2` (same bytes as local mapped photo; 59,094 bytes) |

The final frozen plan is byte-bound by the plan hash above. Its stanza 7 entry (frozen plan lines 340–388) binds the amendment and versioned Krishna sheet at lines 546–557, and names Krishna, the D046 cowherd boys, and Bakasura at lines 341–350. The plan requires Krishna and a small group at the Yamuna facing one immense, wings-in-motion crane with closed beak, before the attack; no cattle or other animals (lines 363–375). Its human skin requirement says warm brown, not orange or copper, with R−B around 140 and conditional acceptance to about 145 only when the appearance still reads warm brown (line 373). The bound amendment says warm-brown appearance and anything above about 140 needs redraw (frozen amendment lines 8–13). The versioned Krishna contract permits a small U-shaped namam or bare forehead, one low band and one feather, and ordinary two-arm/two-leg anatomy (frozen `character-v002.json` lines 7–14). The boys' contract requires clearly brown skin, child proportions, and modest dhotis/shawls (frozen D046 character lines 11–17); the Bakasura contract specifies one head/beak, two wings, two attached legs, and one coherent bird body (frozen D050 Bakasura character lines 6–20).

The source map maps stanza 7 to `intake/D050/007.jpg` (local `content/sources/d050/reference-map.json`, lines 66–70). The local photo is 59,094 bytes, SHA-256 `504c698b84986b565e76936b14e9fe4eb546cb4c97907d9d4eb9cddbe12587f2`; the present OneDrive copy has the same size and hash, so the visual comparison applies to both identical copies. Caption #7 says they go to drink at the Yamuna and see the crane flapping (local `intake/D050/photo-captions.txt`, lines 36–41). The disclosed mismatch is present in the reference photo: `007.jpg` depicts the attack with people already down. As the plan directs, I treated it as story evidence only and compared the candidate to the caption, stanza, and pre-attack plan rather than copying the later attack scene. The canonical stanza is `content/daskams/d050.json`, entry n=7 (lines 1–16 onward).

## Image-specific findings

- **Anatomy:** At native scale and in focused crops, Krishna and four companion boys have connected limbs and plausible youthful proportions; faces/bodies are not visibly fused or duplicated. Bakasura reads as one crane with one head and closed beak, two attached wings, and two attached legs. Krishna's two open hands each visibly show four fingers and a thumb. The boys' hands at the shoulder and water vessels are closed, occluded, or too small to resolve at native pixel size; no wrong digit is visible. Resolved bare feet in the focused views show five toes; partially tucked or occluded feet are too small to resolve, with no visible counting error. This is an observation, not uncertainty under the miniature rule.
- **Faces:** Krishna reads as a youthful figure, not an infant. The four boys have distinct, recognizable faces; no malformed face or accidental duplicate person is visible.
- **Hands and feet:** No visible extra, missing, or fused digit. Krishna's fingers and feet were examined in enlarged crops; companions' visible feet and the drinking/shoulder-contact hands were also examined. No key face or extremity is cut off by the image frame.
- **Clothing and cast:** Krishna wears a yellow dhoti, muted red-orange shawl, simple low gold band, and one upright peacock feather. His forehead is bare in the image; no extra forehead mark is visible. Companions wear simple dhotis and short wraps; the bare male upper torsos are ordinary traditional dress, not a defect. No cattle or unrelated animals are present. There is no sexualized framing or excessive ornament.
- **Text/signature artifacts:** None visible. I checked corners, ground, foliage, and river for readable marks, signatures, logos, and watermarks; none were found.
- **Scene and reference fidelity:** The full 16:9 frame shows the group at the Yamuna, some drinking/preparing to drink, facing one large flapping crane with closed beak. The pre-attack moment is clear; there is no attack, fallen person, or cattle. This correctly follows the plan despite the mapped photo's disclosed later-event mismatch.
- **Character/deity contract:** Krishna is matte indigo-blue, youthful, and has the required low band/feather. A skin-only 16×16 px patch at candidate coordinates x=413–428, y=562–577 has median RGB (73, 107, 167), so B−R=94, above the plan's minimum 40. Two skin-only companion arm patches read orange/copper in the full image and enlarged views. Mechanically measured with ImageMagick pixel export and a Python median over each 16×16 patch: x=87–102, y=472–487 median RGB (190, 100, 41), R−B=149; x=294–309, y=444–459 median RGB (191, 100, 40), R−B=151. These are above the plan's conditional ceiling and the bound amendment's approximate 140 ceiling, and the visible skin does not read as natural warm brown. This is the needs-fix defect: the boys' exposed arm areas in these exact pixel rectangles visibly read orange/copper at full-image viewing size.

## Inspection evidence and recommendation

I inspected the candidate and reference individually using `view_image` at their native dimensions, then used `magick identify` (candidate 1672×941; reference 419×528) and generated focused crops/enlargements with `magick -crop` into `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/2/narayaneeyam/.review-scratch/d050-s007-v020/`. All crop outputs were absolute paths outside `artifacts/` and `intake/`; inputs remained read-only. Representative crops include `people-upper.png`, `people-lower-hands-feet.png`, `crane.png`, `kneeling-child-lower-2x.png`, `left-children-feet-2x.png`, `krishna-feet-3x.png`, and `left-edge-figure-3x.png`. Color medians were computed from `magick ... -depth 8 txt:-` pixel exports using Python `statistics.median`; the rectangles and results are reported above.

**Recommendation:** retain v020 as an unapproved candidate, but do not clear it. Regenerate a new version with the human skin corrected to visibly natural warm brown within the bound tolerance, then obtain a fresh independent review bound to the new image and exact plan/character hashes. This verdict applies only to candidate SHA-256 `1a3f85d4f17cca7d08fd7b6604e5569a092f820cb535dc7b490a6afc0a87b63f`.

**Captain-call inventory:** empty. This review identifies a clear contract defect and recommendation, not an unresolved captain choice. No captain-call entry is warranted. All artwork remains unapproved.
