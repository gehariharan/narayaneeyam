# D057 independent visual review

Independent read-only review of the two selected landscape candidates against the exact frozen plan and character/series contract bytes. I opened each candidate at native resolution, inspected enlarged crops of faces, torsos, hands, feet and the crowded game groups, and compared each with its mapped source photo. Scratch crops were written only under this worktree's `.review-scratch/`. I did not edit project files, candidates, masters or approval manifests, and I did not confer approval. Both candidates remain unapproved.

## Evidence and source binding

- Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d057-review-c/expected.sha256'`. Every line returned `OK`; this included the two candidate PNGs and the reference map. No mismatch occurred.
- The frozen plan hash is `22c1a3b5390dadfa0cfb5e43c94b3d21835cc13d24009e9d1f6fd8264392f82a`. The plan binds the Krishna v002 identity and the D057 cast at lines 30–39; S004's exact scene and candidate binding are at [plan lines 195–236](</home/gehariharan/firstmate-narayaneeyam-mate/data/d057-production/review-contract-c/art/plans/d057.json:195>), and S006's are at [plan lines 298–339](</home/gehariharan/firstmate-narayaneeyam-mate/data/d057-production/review-contract-c/art/plans/d057.json:298>).
- Contract SHA-256 values verified and read:

  | Contract file | SHA-256 |
  | --- | --- |
  | `art/plans/d057.json` (frozen final plan) | `22c1a3b5390dadfa0cfb5e43c94b3d21835cc13d24009e9d1f6fd8264392f82a` |
  | `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
  | `art/bible/characters/d057-pralamba-asura/character.json` | `1a4dd903c3992a843e6ccfd91ecd6a2abd653f9c5a39b312baf4d8189d62b06f` |
  | `art/bible/characters/d057-shridama/character.json` | `8c4d72f474416f0f440d4c6b40384ba59430bc77ee535f486d063a7d40093963` |
  | `art/bible/characters/d057-vraja-boys/character.json` | `88a827c1f5cd95b8fe2435edf1e5c458d27f30e96b18dbe681c086ee6b40b07d` |
  | `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
  | `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
  | `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
  | `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
  | `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

- The reference map SHA-256 is `89b10555f999351e05de0c27095f79fa193fe99079d33109b5aa8fb291ebd776`. It maps S004 to `intake/D057/004.jpg` (map lines 49–57) and S006 to `intake/D057/006.jpg` (lines 71–79). The source and OneDrive copies of both reference photos had matching hashes: S004 `077af34e580e4a0a4c5f6788d9fd4b96030bc61eeb4502f606fa8c985b879a9d`; S006 `b87c649a9072c687ea0436ea485a4885f607a5ee13de7ccf103aeffe5d1eefc8`.
- The requested `intake/D057/photo-captions.txt` does not exist in the source checkout. The staged caption file is `intake/D057/photo-captions-2026-11-27.txt`, SHA-256 `8e5a105e4c79df6f4b6c7c780a88e23ed70e54ae7ab05563ec394cbcbd0d3737`; its #4 and #6 entries agree with the plan anchors. The same versioned caption file exists in OneDrive. This path discrepancy does not change the map-based reference identification or the frozen plan bytes.
- Read `STUDIO.md`, the D057 chapter content and the plan's reference mapping notes. Inspected candidate files at native sizes reported by `identify`: S004 `1670x941`; S006 `1671x941`. Focused scratch crops were made with `magick -crop ... -resize ...` using absolute output paths under `.review-scratch/`; I used no in-place image operation. The exact inspected originals were the candidate hashes stated below.

## S004 — stanza 4, landscape v004

**Candidate SHA-256:** `6039223b165f532ad9c54b426da98211b2ed70b081d51f44af2212a87cadd8d8`  
**Review time:** 2026-11-28T20:13:46Z  
**Verdict: pass** (this exact checksum only)

- **Anatomy:** I inspected the complete busy game tableau and close views around the three piggyback pairs. The riders and carriers read as distinct connected bodies; I saw no extra, missing, fused or detached limb, and no malformed joint or duplicated person. The two far-edge boys are peripheral figures; their cropping at the mural edges is natural and not a cut-off key face or extremity.
- **Faces:** Krishna, the disguised Pralamba and the other boys have distinct, readable youthful faces. Krishna's visible face is serene and proportionate; Pralamba's reserved side-glance distinguishes him without revealing his asura form. I saw no malformed face or obvious duplicated face.
- **Hands and feet:** Krishna's two blue hands rest on the carrier and remain connected; the enlarged view shows separated finger shapes (some are partly overlapped by the pose), with no visible extra or fused digit. The clearly visible foreground feet have ordinary five-toe outlines; Krishna's toes are small at scene scale and partly occluded, with no visible error. Other small/far figures' digits are below useful resolution, an observation only.
- **Clothing and cast:** Krishna wears a yellow dhoti, muted orange-red wrap, low band and upright peacock feather. No forehead mark or tall crown is present. The boys wear ordinary modest wraps; exposed male upper torsos are conventional dress. Pralamba is included as an ordinary cowherd boy in a lightly distinguished cream wrap, as the plan asks; no sexualised framing or revealing costume is visible.
- **Text/signature artifacts:** I inspected the whole frame, grass, ground, leaves and corners. No readable text, caption, signature, logo or watermark is visible.
- **Scene and reference fidelity:** The candidate shows a friendly game at the banyan with Krishna, the boys and disguised Pralamba, without violence or a reveal, matching the S004 brief at plan lines 210–221. The mapped photo #4 (reference-map lines 49–57) depicts a tug-of-war style game; this candidate changes the pose to paired carries but retains the captioned play/game episode. The plan does not disclose a stanza 4 reference mismatch.
- **Character/deity contract:** Krishna reads as deep blue, not a different deity color; an independently sampled 16×16 face patch at source pixels `(810,250)` had median RGB `(44,102,154)`, B−R `110`. Warm-brown skin samples read naturally brown: Pralamba cheek `(1290,225)` median RGB `(179,104,52)`, R−B `127`; central boy cheek `(825,385)` median RGB `(178,101,50)`, R−B `128`. Both are below the bound amendment's approximate 140 ceiling and do not read orange. Krishna's forehead is bare; headwear is the simple band and single feather. No excessive ornament is apparent.

## S006 — stanza 6, landscape v011

**Candidate SHA-256:** `fdcc74bc1a8fc58f143752ba28aaa931d0a672f4c1b4d72e84af9348c12a3cda`  
**Review time:** 2026-11-28T20:13:46Z  
**Verdict: pass** (this exact checksum only)

- **Anatomy:** The central piggyback pair is clear. Krishna's two attached arms hold Shridama's legs; Shridama's visible arm wraps across Krishna's shoulder, while his other side is naturally occluded by their bodies. Both figures have coherent torsos and connected legs. I saw no extra, missing, fused or detached limb, malformed joint or duplicated person. Both main figures' faces and feet remain inside the frame.
- **Faces:** Krishna and Shridama have distinct, readable youthful faces and natural expressions. No face is malformed or duplicated.
- **Hands and feet:** Shridama's visible hand has a thumb and four curled fingers around Krishna's shoulder; no extra/fused digit is visible. Krishna's hands are closed around Shridama's legs, so individual digits are partly occluded by the grip; no wrong digit shape is visible. The two blue feet at the bottom of the frame are fully visible and each shows five toe tips; the carried boy's two brown feet are visible with ordinary toe shapes. The onlooker's digits are small but no visible error is present.
- **Clothing and cast:** Krishna wears the expected yellow dhoti and muted orange-red shawl, with a low band and single feather; his forehead is bare. Shridama is a modestly clothed warm-brown cowherd boy in muted cream/olive with a maroon accent. The two onlookers are ordinary boys in village wraps; their bare upper torsos are conventional dress. No sexualised framing is visible.
- **Text/signature artifacts:** Full frame, foliage, water, ground and corners show no readable text, caption, signature, logo or watermark.
- **Scene and reference fidelity:** It depicts the required single Krishna-carries-Shridama back-carry in a grove, with two boys watching, as specified at plan lines 313–324. The mapped source photo #6 is visibly ambiguous and does not clearly show the captioned back-carry; the plan explicitly discloses this at lines 38–39 and directs a verse/caption-led scene. The candidate follows that plan. This is the disclosed reference deviation; I judged all other areas against the stanza and contracts.
- **Character/deity contract:** Shridama's skin reads warm brown, not orange: cheek patch `(845,145)` median RGB `(160,84,57)`, R−B `103`; exposed arm `(884,280)` median RGB `(177,97,57)`, R−B `120`. Krishna is distinctly blue: cheek `(1000,160)` median RGB `(81,115,172)`, B−R `91`, and reads as the contracted blue deity rather than a different color. Bare forehead, youthful face, ordinary two-arm anatomy and simple feather band comply. Visible gold-colored trim is restrained painted ornament, not palace-like regalia.

## Recommendation and approval state

Both exact candidate versions pass this independent visual review. Keep them unapproved pending the standing captain art approval; this report does not update or imply approval. There is no new unresolved question for the captain from this review, so my captain-call inventory is empty. The only content-path caveat is the absent unversioned caption filename noted above; the versioned caption file and reference map were present and hashed.
