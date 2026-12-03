# Independent D070 landscape review

## Scope and method

I independently reviewed the three specified landscape candidates against the frozen final plan, its bound character and series contracts, the mapped chapter reference photos, and the canonical stanza content. Each verdict below applies only to the candidate SHA-256 listed for that item. This is a visual review only; none of the artwork is approved.

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d070-review-e/expected.sha256'`; all three candidate entries returned `OK`. I computed the contract and source-file hashes with `sha256sum`; every contract hash matched the expected value in the brief. Candidate dimensions from `magick identify` were 1672×941 for S009 and 1670×941 for S006 and S010. I inspected each full image at native resolution and enlarged image crops saved only beneath `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/.review-scratch/`. Crop commands used `magick INPUT -crop GEOMETRY +repage OUTPUT` with explicit scratch output paths. I used `magick` pixel exports and a Python median calculation for the skin-only sample patches named below.

### Exact contract and source hashes

Frozen contract files are under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d070-production/review-contract-e/`; source files are under the stage 3 worktree at `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/`.

| Read-only file | SHA-256 |
|---|---|
| Frozen final plan `art/plans/d070.json` | `fd3d215d85f0eac1862d49a5d62ba3106baa297a4195bcd94197f0f68fb0af55` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Arishta bull contract | `8ad3ccd5c18175be5db5cb25069ef4b80c3fd2041bfaaad2febb9e168343c0ab` |
| Shankhachuda contract | `3f2f4fc8663a10a1fe0eb881bb2579d0697d05c3a4b09b44fab8b96b441f1eb2` |
| Sudarshana Vidyadhara contract | `3b8149344d78cce0a6a6317e3adf17746b3dc9ad68e14dba766932daa8f3a48e` |
| Balarama youth contract | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| Devas contract | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Gopas contract | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| Gopikas contract | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| Krishna youth contract v002 | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Nandagopan contract | `56c05bed530c956487d19773766dee57e2e1365511e99f084143491cb1241c36` |
| Vraja cattle contract | `38422f6861aaca040d43d24a0c89b8413893b80bf4a077c2906c89012f291361` |
| Bound series skin amendment v001 | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Earlier Krishna youth contract copy | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `content/sources/d070/reference-map.json` | `b82dd725dafb795b73709b7fed262c71c98dd6f4cb0d7ac0c9ab64b12fc6271b` |
| `content/sources/d070/photo-captions.txt` | `bf72702ef99a4328901df7fc24a590734f810927018aa3a527cd27a3d81b7df2` |

The final plan binds young Krishna to contract v002 and the captain's amendment, so its optional small U-shaped namam rule supersedes the older plain-forehead copy for these images. The plan's scene-specific rule also disallows other forehead strokes. The skin amendment accepts R-B near 140 only when skin still reads warm brown (series amendment lines 8–13); all measured patches are below that ceiling and visually read as warm brown.

### Reference mapping

The final plan maps S006 to `intake/D070/006.jpg` (plan lines 292–322; reference-map lines 67–75), S009 to `intake/D070/005-2.jpg` (plan lines 443–474; reference-map lines 100–109 and 146–157), and S010 to `intake/D070/010.jpg` (plan lines 493–522; reference-map lines 112–120). S009's disclosed filename/index mismatch is present: the file is indexed as stanza 5, while the image's verified caption/read-back says #9; the correction and canonical 70-9 mapping are recorded in the plan and reference map. I therefore judged S009 against the final #9 scene. The plan also says the older fallen-trees claim is absent from Sanskrit and excluded. S006's small stormy village photo is arrival context only; the plan directs omission of its storm, village and scale. S010's busy pastoral photo is to be recomposed as a smaller distinct group. No stanza in this set is disclosed as unpictured.

## Candidate findings

### Dasakam 70, stanza 9 — landscape v004

- **Candidate:** `artifacts/d070/s009/landscape/candidate-v004.png`
- **SHA-256:** `5ae5a74bedcafa8f2e2f051bb2ffe827e25dc3792e989862b573dd00268740b2` (verified by the supplied checksum list)
- **Inspection finished:** `2026-12-03T14:09:18Z` (`date -u`)
- **Anatomy:** Krishna's proportions and attached limbs look coherent. The single defeated bull has one head, two horns, four visible legs and one tail; its resting pose is readable, with no duplicate or fused animal. In Krishna's open right hand at approximately x=660–815, y=260–365, the enlarged crop shows only three extended fingers plus the thumb. The fourth finger is missing. This is a visible hand anatomy defect at this figure size.
- **Faces:** Krishna's youthful face is intact. His small U-shaped forehead mark is allowed by the bound v002 contract and plan. Deva and Gopika faces remain distinct in the enlarged view; the lower pastoral figures are small, and no malformed face is visible.
- **Hands and feet:** Krishna's extended right hand has three fingers plus the thumb (four visible digits total), a needs-fix anatomy defect. His foreground foot has five visible toes. The rear foot is partly overlapped and its small toe detail is not fully resolvable, with no visible wrong digit. The Devas' joined palms are intact; the other miniature digits are not resolvable at native size and show no visible defect.
- **Clothing and cast:** Krishna has the contracted yellow dhoti, muted red-orange shawl, simple low band and one upright feather. Three distinct Devas praise from the upper terrace; cowherds and Gopikas are separate and subordinate below. Ordinary bare male upper torsos and the women's modest village saris are observations only. No sexualized framing or exposed skin beyond ordinary dress.
- **Text/signature artifacts:** No readable text, signature, watermark, border or accidental mark was visible, including the ground and corners.
- **Scene and reference fidelity:** The image shows Krishna beside the defeated bull, upper-terrace Devas praising, and separate pasture witnesses, as required by plan lines 462–468. `005-2.jpg` is the plan-mapped #9 image despite its misleading download index; this disclosed mismatch is present. The candidate follows the canonical praise scene and does not add the excluded fallen trees.
- **Character/deity contract and skin:** Krishna reads as deep matte blue, with allowed U mark and restrained band/feather. A 10×10 skin-only patch on the foreground cowherd torso at x=110–119, y=445–454 had median RGB `(181, 102, 45)`, R-B **136**. It reads as warm brown, not orange/copper, and is within the bound amendment.
- **Verdict: needs-fix.** Missing fourth finger on Krishna's open right hand, exact region approximately x=660–815, y=260–365.

### Dasakam 70, stanza 6 — landscape v003

- **Candidate:** `artifacts/d070/s006/landscape/candidate-v003.png`
- **SHA-256:** `605d8d88dc0b2bf82d48c87aa2da5d275634395f1001142242386a64a82a7566` (verified by the supplied checksum list)
- **Inspection finished:** `2026-12-03T14:09:29Z` (`date -u`)
- **Anatomy:** Arishta is one coherent bull with one head, two horns, four attached legs and one tail. No fused or duplicate creature is visible. Krishna's open right hand at approximately x=610–735, y=420–480 has only three extended fingers plus the thumb; a fourth finger is missing and visible at this scale. Krishna's limbs and proportions otherwise look connected and natural.
- **Faces:** Krishna's face is youthful and undistorted, but a straight white vertical stroke on his forehead around x=485–500, y=150–175 is not a U-shaped namam. The plan allows only a bare forehead or small U-shaped mark, so this is a contract defect. Supporting faces are distinct; the distant witnesses are too small for fine facial detail, with no visible malformed face.
- **Hands and feet:** The open right hand has three extended fingers plus thumb, four visible digits total (needs-fix). Both Krishna feet are fully in frame and show five toes each. Other group digits are too small to resolve and no wrong digit is visible.
- **Clothing and cast:** Krishna wears the required yellow dhoti, muted red-orange shawl, low band and single feather. The Gopas are distinct; three Gopikas watch behind the bull in modest saris. Bare male torsos are ordinary traditional dress and not a defect. The additional distant cattle do not fuse with Arishta.
- **Text/signature artifacts:** No text, signature, watermark, border or accidental lettering is visible, including on the ground and corners.
- **Scene and reference fidelity:** The candidate depicts one dark bull facing Krishna on pasture, with the separated witnesses required by plan lines 310–322. The mapped `006.jpg` storm-and-village image is disclosed as arrival context only; the candidate omits the cinematic storm and village as directed. It retains a pastoral setting, which does not conflict with that guidance.
- **Character/deity contract and skin:** Krishna's blue skin and identity cues are consistent. A skin-only 8×8 patch on a foreground Gopa torso at x=95–102, y=445–452 had median RGB `(142.5, 75.5, 26.5)`, R-B **116**. It reads as warm brown, not orange/copper, and is within the bound amendment. The straight forehead stroke conflicts with the bound v002/scene rule.
- **Verdict: needs-fix.** Missing fourth finger on Krishna's open right hand (approximately x=610–735, y=420–480) and non-U forehead stroke (approximately x=485–500, y=150–175).

### Dasakam 70, stanza 10 — landscape v003

- **Candidate:** `artifacts/d070/s010/landscape/candidate-v003.png`
- **SHA-256:** `e6efbb0e437f25a7ad6bec2c73416e135608c90a6a3322de3184c8aa5d189d0b` (verified by the supplied checksum list)
- **Inspection finished:** `2026-12-03T14:09:41Z` (`date -u`)
- **Anatomy:** Krishna is one coherent youthful figure; the two running bulls are separate, each with one head, two horns, four legs and a tail. No duplicated or fused person or animal is visible. The open right hand at approximately x=945–1055, y=250–350 shows only three extended fingers plus the thumb; its fourth finger is missing. In the enlarged view the raised left foot at approximately x=460–510, y=755–800 shows four separate toe tips and no fifth; that missing toe is visible on the main figure and is a defect. The planted right foot shows five toes.
- **Faces:** Krishna's face is youthful and otherwise intact. A straight white vertical stroke on the forehead around x=775–790, y=150–175 is not the permitted small U-shaped namam and violates the plan's forehead rule. The laughing Gopa faces are distinct and intact.
- **Hands and feet:** The open hand has three extended fingers plus thumb (four digits total; needs-fix). The planted foot has five visible toes; the raised foot has four visible toe tips (needs-fix). Other running figures' feet and digits are small but no visible error can be made out.
- **Clothing and cast:** Krishna wears the required yellow dhoti, muted red-orange shawl, low band and upright feather. Three laughing, distinct Gopas are in ordinary cowherd dress; their bare upper torsos are traditional dress, not a defect. The two cattle are naturally separated and the home silhouette sits beyond them.
- **Text/signature artifacts:** No readable text, signature, watermark, border or accidental lettering is visible on the ground, house, or corners.
- **Scene and reference fidelity:** The homeward procession, laughing Gopas, bulls running ahead and distant Vraja home match plan lines 511–516. The mapped `010.jpg` is a busier pastoral reference; the final plan directs a smaller distinct group, which this candidate uses.
- **Character/deity contract and skin:** Krishna reads as deep matte blue; the low band and one feather fit the contract. A skin-only 10×10 patch on the left Gopa's torso at x=80–89, y=412–421 had median RGB `(177, 98, 42)`, R-B **135**. It reads as warm brown, not orange/copper, and is within the bound amendment. The forehead stroke is disallowed by the bound youth character and plan.
- **Verdict: needs-fix.** Missing fourth finger on Krishna's open right hand (approximately x=945–1055, y=250–350), missing fifth toe on the raised left foot (approximately x=460–510, y=755–800), and non-U forehead stroke (approximately x=775–790, y=150–175).

## Recommendation and approval status

Revise all three candidates for the image-specific defects above, then independently review each new exact candidate checksum. This review does not approve, select, or update any artwork. I found no unresolved choice that belongs to the captain; the pending captain art approval remains the standing state. My captain-call inventory for this review is empty.

## Review evidence commands

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d070-review-e/expected.sha256'` — all three candidate entries `OK`.
- `sha256sum` was run on every absolute frozen contract path in the table, plus the absolute stage 3 paths for `content/sources/d070/reference-map.json` and `content/sources/d070/photo-captions.txt`; each printed digest is recorded above. All frozen contract digests matched the values in the brief.
- `magick identify -format '%f %wx%h\n' <the three candidate paths>` — `candidate-v004.png 1672x941`, `candidate-v003.png 1670x941`, `candidate-v003.png 1670x941`.
- Full candidates and mapped references were opened read-only; focused `magick -crop` enlargements and skin-patch work were written only beneath the worktree's `.review-scratch/` directory. No candidate, reference, plan, contract or approval file was changed.
