# Independent visual review — D061 stanza 1 landscape v004

Review time: **2026-12-03 02:26 UTC**. This is an independent read-only visual review of one candidate. I inspected the full 1672×941 image at native resolution and enlarged focused crops of the faces, hands, and feet. Scratch crops were written under this worktree's `.review-scratch/`; no candidate, reference, master, project metadata, or approval manifest was changed. This review is not artwork approval.

## Integrity and source binding

The supplied checksum list passed with `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d061-review-c/expected.sha256`: the selected candidate returned `OK`. I generated `.review-scratch/contracts.sha256` from the contract hashes in the task brief and ran `sha256sum -c` on it; all eight contract files returned `OK`. The actual SHA-256 values of the contract bytes read are:

| Contract file | SHA-256 |
|---|---|
| `data/d061-production/review-contract-a/art/plans/d061.json` | `164573d77c2c2f7d0bd9d658cce8e92261cd6d185d734b390418de3a2e09c948` |
| `data/d061-production/review-contract-a/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `data/d061-production/review-contract-a/art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `data/d061-production/review-contract-a/art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `data/d061-production/review-contract-a/art/bible/characters/d057-vraja-boys/character.json` | `88a827c1f5cd95b8fe2435edf1e5c458d27f30e96b18dbe681c086ee6b40b07d` |
| `data/d061-production/review-contract-a/art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `data/d061-production/review-contract-a/art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `data/d061-production/review-contract-a/art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |

The source-map SHA-256 is `02bf4967fc469af5409987b3f2da10317cd73381a851baa6a260f5c8d9f942bd` for `content/sources/d061/reference-map.json`. Its stanza 1 entry (lines 12–20) maps to `intake/D061/001.jpg`, whose SHA-256 is `4f17bd48eb3bb37a766ecde4771bb48f72d5b0038ed3e393b990b36905902572`. The matching OneDrive `001.jpg` has the same hash. The map points captions to `intake/D061/photo-captions.txt`; the requested `content/sources/d061/photo-captions.txt` path is absent. The actual intake caption file's SHA-256 is `0ed82c212a77ecedba58340efddf8c5eb77b01358c84875f3dc09614934c04ae`, matching the OneDrive caption file.

The frozen plan's stanza 1 entry is at `art/plans/d061.json:62–113`; its forest path, open pasture, cast, and exclusions are stated at lines 70–96. The plan explicitly says the reference caption adds Balarama and cows beyond the canonical scene (lines 95–96). The inspected reference visibly includes Balarama and cattle; that disclosed deviation is present. Candidate v004 omits both additions and depicts Krishna with three distinct cowherd boys. The frozen plan's landscape metadata still names v002 (lines 102–106); this report reviews the task-selected **v004** candidate against the exact frozen plan bytes above.

## Candidate findings

Candidate: `artifacts/d061/s001/landscape/candidate-v004.png`  
Stanza: **1** · version: **v004** · dimensions: **1672×941**  
Verified SHA-256: `c4eeb23d5d9a064600c1db0e1871eaf94dc390757eb0537692bf0dfb00e2eea9`

- **Anatomy:** Four distinct people are visible, with connected ordinary human proportions. I see no extra, fused, detached, or duplicated people or limbs, and no face or key extremity is cut off by the frame.
- **Faces:** The faces are distinct and not visibly malformed. Krishna has one youthful face and a small U-shaped forehead namam, which the scene plan and character contract allow (`d061.json:79–81`; `character-v002.json:7–13, 47–56`).
- **Hands and feet:** I inspected enlarged crops. Each of the five visible open hands (Krishna's two, the gesturing boy's, and two hanging boy hands) shows a thumb and four fingers. Krishna's two visible feet each show five toes. The boys' smaller toe details are not all resolvable at native size; I see no wrong toe shape or count at that scale. This is an observation, not a defect.
- **Clothing and cast:** The boys wear modest wraps/dhotis. Their bare upper torsos are ordinary traditional dress, not a defect. Krishna wears the required yellow dhoti, muted red-orange shawl, one low gold band and one upright feather; no elaborate jewelry or tall tiered crown is visible. The cast is Krishna plus three distinct boys.
- **Text/signature artifacts:** No readable text, caption, signature, logo, watermark, or decorative border is visible. I checked the ground, foliage, and image corners in the full image and detail views.
- **Scene and reference fidelity:** Woodland, a path, and open pasture clearly communicate the forest journey required by `d061.json:70–75`. The mapped reference depicts Krishna, Balarama, cattle, and gopas; the reference's Balarama/cattle additions are the plan's disclosed mismatch. The candidate omits them and does not copy the reference's paired flute-playing figures, cattle, framing, or ornate costume. The disclosed deviation is present; the candidate otherwise follows the canonical scene.
- **Character/deity contract and skin:** Krishna reads as deep matte blue. Skin-only median samples from the candidate (native pixel boxes, x/y inclusive start and exclusive end) were: leftmost boy cheek `(208,272)–(225,285)`, median RGB `(184,100,35)`, **R−B 149**; middle boy chest `(355,345)–(374,365)`, median RGB `(180,96,35)`, **R−B 145**; rightmost boy chest `(575,350)–(595,368)`, median RGB `(180,98,36)`, **R−B 144**. These clean skin patches visibly read as saturated orange/copper across the boys in the full image, not warm brown. The `d061.json` plan requires warm-brown skin and flags orange/copper appearance or values above about 145 (`:79`); the bound amendment accepts values only when the skin still reads warm brown and says values above about 140 need redraw (`series-amendment-v001.json:8–13`). The boy contract also says clearly brown, never saturated orange (`d057-vraja-boys/character.json:13–20`). This is a genuine, full-image-noticeable palette defect. Krishna's sampled chest/forearm have median RGB `(70,110,181)` / `(74,113,183)`, blue-minus-red 111 / 109, and read deep matte blue, meeting the plan's blue requirement.

**Verdict: needs-fix.** The boys' visibly orange/copper skin violates the bound warm-brown contract, with three measured skin-only patch medians of R−B 149, 145, and 144. Recommend a new candidate version with the same scene and cast but warm-brown skin. This verdict applies only to the exact candidate SHA-256 recorded above. All artwork remains unapproved.

## Evidence commands and completion

Commands used for integrity and dimensions: `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d061-review-c/expected.sha256`; `sha256sum -c .review-scratch/contracts.sha256`; `sha256sum` on the source map, intake caption file, candidate, mapped reference, and OneDrive copies; and `identify -format '%f %wx%h %[channels]\n'` on candidate and mapped reference. The image was reviewed with the full-resolution view and enlarged scratch crops of left figures, Krishna's upper body/face and hands, and the feet. Relevant contract and mapping line references are given above.

Captain-call inventory for this review: **empty**. The standing pending artwork approval is not a decision raised by this review; this independent review does not approve the artwork.
