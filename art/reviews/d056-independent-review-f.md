# D056 S005 landscape v004 visual review

Reviewed the exact landscape candidate at native size and in focused enlarged crops. The review is bound to the final plan and character contract bytes listed below. No candidate, master, source, approval manifest, or other project file was changed; all review crops were saved under `.review-scratch/d056-review-f/` in the worktree. The artwork remains unapproved.

**Review time:** 2026-11-28T11:49:02Z  
**Candidate:** `artifacts/d056/s005/landscape/candidate-v004.png` (1671×941)  
**SHA-256:** `a9042410e0dcd016a690dc7c389a37e2bc4f3cfab94a6e154a8d3b451d677afa`  
**Verdict:** **needs-fix**

## Exact input hashes

The supplied command `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d056-review-f/expected.sha256'` reported `OK` for every listed file, including the candidate, all frozen contract files, and the reference-map/captions files. Actual hashes of the contract/context files read:

| File | SHA-256 |
|---|---|
| Final plan, `data/d056-production/review-contract-f/art/plans/d056.json` | `a9019066aea9a7a81836772079b0b1c2d040be377485a24e350d88d40fc2c53b` |
| Series bible, `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Kaliya contract, `.../characters/d056-kaliya/character.json` | `39c53d882b334b1bfb76b600b8958fe05e374387dde49fdf83d3fb6abc15c7b2` |
| Naga-wives contract, `.../characters/d056-naga-wives/character.json` | `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666` |
| Devas contract, `.../characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Gopas contract, `.../characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| Krishna youth contract, `.../characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Bound Krishna v002 contract, `.../characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Series amendment v001, `.../art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Reference map, `content/sources/d056/reference-map.json` | `ac99f403b5dcdce2c3666aa59dedb12dcde6784dc26185d923464b5796e32daf` |
| Photo captions, `intake/D056/photo-captions.txt` | `002f7a485e56688cbb50e94bcc77e48cbcc7c84f96474b5fafad052cb71e3d36` |

The required reference is `intake/D056/005.jpg`, mapped to stanza 5 in `content/sources/d056/reference-map.json:56-64`; its SHA-256 is `aecf0ddb28d78bb714c364f1ff091109c160d68a0f5540d6cd989fc22295500b`. The numbered OneDrive copy has the same dimensions and hash. The plan explicitly calls the standing-on-Kaliya source pose a mismatch and directs the scene to follow canonical surrender instead (`art/plans/d056.json:281-288`). The candidate does not reproduce the source photo’s standing-on-Kaliya pose; it shows Krishna released from the serpent and Kaliya bowed beside his wives. That disclosed source deviation is present; other scene elements were judged against the plan. The chapter stanza is identified at `content/daskams/d056.json:84-92`.

## Findings for this image

- **Anatomy:** Krishna has one face, two connected arms and two legs. Kaliya’s six discernible raised cobra faces/hoods form one connected neck/head structure and one continuous coiled serpent body, consistent with the Kaliya contract. The three naga wives each have one face, two attached arms, an upper body connected to a serpent tail, and separate readable silhouettes. No duplicate or fused person/body is apparent. Krishna’s far/right foot has only **three separately readable toe ends** in the enlarged crop; the remaining toe contours merge, leaving a visible digit-count defect on a prominent, non-miniature figure. The affected native-image region is approximately **x=350–398, y=776–812**. The near/left foot has five distinct toes. This far-foot defect is the reason for needs-fix.
- **Faces:** Krishna’s face is calm and youthful. The serpent faces are distinct and coherent. All three wives have individually readable faces; none is malformed or cut off.
- **Hands and feet:** Krishna’s raised open hand at approximately x=244–300, y=278–405 and outward open hand at x=465–553, y=430–500 each show five digits (four fingers and thumb). The near/left foot shows five toes; the far/right foot shows three separated toe ends as described above. The wives’ joined hands read as prayer at the image’s native size; their digits are small, but nothing visibly wrong at that scale.
- **Clothing and cast:** Krishna wears a yellow dhoti and muted red-orange shawl; his bare upper torso is ordinary traditional dress. The wives wear modest cream, maroon, and ochre wraps. The three wives are plainly visible as praying naga women: one at about **x=1025–1235, y=400–850**, one at **x=1225–1455, y=350–850**, and one at **x=1435–1665, y=320–820**. Each has a humanlike female upper body, dark hair, joined hands, and a visible attached serpent tail. They are not absent or merely implied; a viewer can read all three as praying naga women in the full image and enlarged group crop.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found in the full image or enlarged water, ground, and corner details.
- **Scene and reference fidelity:** The full-bleed landscape follows the plan’s subdued riverbank surrender scene: Krishna stands clear of the hoods, Kaliya bows toward him, and the praying wives are beside the serpent king. The source photo’s standing-on-Kaliya pose is a disclosed mismatch and is not copied. The candidate’s matte mural palette and shallow decorative setting fit the series bible.
- **Character/deity contract:** Krishna reads as deep matte indigo-blue, with youthful proportions, a low gold band, one upright peacock feather, yellow dhoti, and muted red-orange shawl. His forehead is bare. The necklace, armlets, wrist bangles, and other visible ochre-painted ornaments are restrained; they do not read as metallic or palace-like regalia. For the three warm-brown naga wives, I measured skin-only 8×8 px cheek patches from the original candidate using ImageMagick pixel output: left wife at `(1098,467)` median R−B **119**; middle wife at `(1285,408)` **117**; right wife at `(1490,385)` **114.5**. All three visibly read as natural warm brown, not orange, and fall within the bound plan’s tolerance. No character-color or forehead-mark defect is present.

## Inspection evidence and commands

- Checksum verification: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d056-review-f/expected.sha256'` — all entries `OK`.
- Dimensions: `identify -format '%f %wx%h %[channels]\n' .../candidate-v004.png` — `1671x941 srgb`.
- Candidate hash: `sha256sum .../candidate-v004.png` — matched the frozen plan and supplied expected digest above.
- Native full candidate and mapped reference were opened with `view_image`. Focus crops were made read-only from the source with ImageMagick `convert -crop ... +repage -resize ...`, with absolute output paths under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch/d056-review-f/`. Inspected crops include `naga-wives.png`, `kaliya-heads-body.png`, `krishna-head-torso.png`, `raised-hand-correct.png`, `extended-hand-correct.png`, `both-feet-nearest.png`, `rear-foot-detail2.png`, and `right-ground-detail.png`.
- Skin medians were computed from 8×8 original-image crops by parsing `convert ... txt:-` RGB pixel output and taking the median of per-pixel R−B values.

**Independence note:** I did not open any report/review directories or separate producer notes. While extracting the stanza entry from the required frozen plan, the output included its embedded `candidate_status` sentence at `art/plans/d056.json:309`, which summarizes earlier necklace and foot observations. I did not use that text as evidence; the findings above come from the candidate and crops inspected in this review. The prompted tie-break about the wives was settled directly from the full image and enlarged wife-group crop.

## Recommendation and captain-call inventory

Revise the far/right foot so its five toes are separately legible, then review the new candidate by its own checksum. No other change is indicated by this review. This is a review recommendation only; it does not approve the art. I raise no captain decision: the pending art approval remains the standing state, not a decision this review creates. Captain-call inventory for this review is empty.
