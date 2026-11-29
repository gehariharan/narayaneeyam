# Independent visual review — D050 stanza 7, landscape v019

Reviewed: **2026-11-28T20:58:40Z** (UTC)  
Scope: one candidate, inspected separately at native resolution and in focused crops. The review binds to the exact frozen plan and character-contract bytes listed below. This is an independent review, not producer observation or artwork approval. The candidate remains **unapproved**.

## Integrity and evidence

Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d050-review-j/expected.sha256'` exactly as supplied. Every line returned `OK`; no mismatch occurred. Actual SHA-256 values for the contract files read:

| Contract file | Actual SHA-256 |
|---|---|
| `art/plans/d050.json` (frozen final plan) | `8e860a9d985339654dc0bdce5a671b8fd592c2cdeabd82c785201428e281c7e0` |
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

Other input hashes recorded:

- Candidate `artifacts/d050/s007/landscape/candidate-v019.png`: `49dc76fc8d5d445018d1d87d273e19a664e88fc4cad296ca50b8c9bb7a813166`
- `content/sources/d050/reference-map.json`: `77fed3e8c4d53249d2cd416a52d0dac97e574d420d0b37f09be72f69d93ffd6d`
- `intake/D050/photo-captions.txt`: `5660eb4e4c87350f5f040e98e8e3beaacce1e1f343556f155e2053d7241cc5d5`
- Mapped reference `intake/D050/007.jpg`: `504c698b84986b565e76936b14e9fe4eb546cb4c97907d9d4eb9cddbe12587f2`; the same file was present in the specified OneDrive intake directory and had the same SHA-256.

Evidence commands and inspection: the supplied checksum check above; `sha256sum` on the candidate, mapped reference and the two source files; `file` (candidate is 1672×941 RGB PNG, reference is 419×528 JPEG); `magick` to create enlarged crops under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/1/narayaneeyam/.review-scratch/d050-s007-v019/`; and visual inspection of the full candidate and reference plus crops of the cast, faces, crane, beak, Krishna’s open hand, limbs, feet and drinking hands. No crop or scratch file was written under `artifacts/` or `intake/`; source images were not modified.

Contract and source references: frozen plan stanza 7 is at `art/plans/d050.json:340-389`; it binds `intake/D050/007.jpg` and states the pre-attack scene in `:352-368`, including closed beak, moving wings, no cattle, and five toes per visible human foot. The series mural and border/color rules are at `art/bible/series.json:4-24,34-64`. Krishna identity and anatomy rules are at `art/bible/characters/krishna-vrindavan-youth/character-v002.json:5-14,46-63`. Cowherd-boys rules are at `art/bible/characters/d046-cowherd-boys/character.json:10-25`; Bakasura bird anatomy is at `art/bible/characters/d050-bakasura/character.json:6-20`. The reference map identifies stanza 7’s photo at `content/sources/d050/reference-map.json:66-76`; its caption is `intake/D050/photo-captions.txt:36-41`.

## Candidate review

**Candidate:** D050 stanza 7 (`d050-s007`), landscape **v019**  
**Verified SHA-256:** `49dc76fc8d5d445018d1d87d273e19a664e88fc4cad296ca50b8c9bb7a813166`

- **Anatomy:** Krishna and the four companions have connected bodies and limbs, with no fused or duplicated people. The crane reads as one coherent bird with one head and beak, two attached wings, two legs and tail. **Defect:** Krishna’s far foot at approximately native-image pixels **x=478–555, y=850–884** resolves in the enlarged crop to only **three distinct toe tips**. The nearby foot resolves to five. The three-toed silhouette is visible at the lower river edge in the full composition and violates the plan’s explicit five-toe requirement; it is a viewer-noticeable anatomy defect.
- **Faces:** Krishna’s face is youthful, distinct and coherent; the boys’ faces are distinct with varied expressions. No malformed or duplicated face is visible.
- **Hands/feet:** Krishna’s open hand shows one thumb and four fingers; his lowered hand is naturally attached and not visibly malformed. The companions’ drinking/gripping hands overlap with the water vessel or pose; no visible digit artifact is apparent. Krishna’s near foot shows five toes; the far foot has the three-tip defect described above. Other small/partly occluded feet do not show a visible error at native size.
- **Clothing and cast:** The boys wear modest traditional wraps/dhotis; ordinary bare male upper torsos are not a defect. Cast matches the plan: Krishna, a small cowherd group and one crane demon. No cattle or extra animals are present.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark is visible, including at the corners, river, ground and foliage.
- **Scene and reference fidelity:** Candidate shows the Yamuna, companions drinking or preparing to drink, and one immense crane with wings spread before the attack. The plan-disclosed reference deviation is present: photo 007 depicts the attack with people already down, while the caption and plan call for the pre-attack approach. The candidate follows the caption and plan rather than reproducing that attack scene. It does not copy the reference’s fallen people or cattle. The crane’s beak appears closed. The riverbank and wooded setting support the planned scene.
- **Character/deity contract:** Krishna has one youthful face, two arms and legs, deep matte indigo-blue skin, dark curly hair, yellow dhoti, muted red-orange shawl, a low band and one upright peacock feather. His forehead appears bare; there is no extra mark or tall crown. A restrained ochre ornament is within the allowed identity range. Companions read as warm brown rather than orange. A skin-only patch on the left standing companion’s upper arm (native pixels x=70–149, y=410–469) measured median R=184 and B=39, **R−B=145** using ImageMagick channel medians. This is at the captain’s stated upper allowance and visibly reads warm brown, so it passes. The candidate’s matte mineral palette and firm mural contours are consistent with the series contract.

**Verdict: needs-fix.** The exact-checksum candidate fails on Krishna’s far foot, where the enlarged detail shows three distinct toes against the required five and the unusual foot silhouette is visible in the full image. Recommend a new candidate version correcting that foot, followed by a new checksum-bound review. This verdict does not approve any artwork.

## Captain-call inventory

Inventory is empty: this review identifies a clear image correction and no unresolved choice requiring a captain decision. The standing pending captain art approval remains pending; this review neither raises nor resolves it.
