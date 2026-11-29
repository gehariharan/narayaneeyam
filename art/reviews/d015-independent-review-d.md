# Independent visual review — Dasakam 15, stanza 1

Reviewed candidate `artifacts/d015/s001/landscape/candidate-v010.png` independently at native resolution and in enlarged, focused crops. This is an image-specific review bound to the candidate and frozen plan/contract bytes listed below. The artwork remains unapproved; this report does not confer approval.

## Byte checks and review context

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/artifacts/d015/s001/landscape/candidate-v010.png`
  - `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d015-review-d/expected.sha256` reported `OK` for this candidate and every other listed input.
  - Actual SHA-256: `8102bec4089873b15966a8a7eb13292d756fec5ed0a4466ce730d50713fd604d`
  - Native dimensions: 1672×941.
- The frozen plan's landscape metadata currently names v004 and its older checksum (plan lines 64–72); this review was explicitly assigned v010 and is bound to v010's checksum plus the exact frozen plan hash above. It does not silently change plan metadata.
- Frozen contract-file SHA-256 values actually read:

  | File | SHA-256 |
  |---|---|
  | `data/d015-production/review-contract-d/art/plans/d015.json` | `6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e` |
  | `data/d015-production/review-contract-d/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
  | `data/d015-production/review-contract-d/art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
  | `data/d015-production/review-contract-d/art/bible/characters/d015-devahuti/character.json` | `ddc44a4c9e56fe4624e154bf3ac461831573f271e8ab8b90d1ab76bd12311e4a` |
  | `data/d015-production/review-contract-d/art/bible/characters/d015-kapila/character.json` | `df7f1452ecf1f01568033bc97ec65581c1a439767176ec603a479f601363d64f` |
  | `data/d015-production/review-contract-d/art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
  | `data/d015-production/review-contract-d/art/bible/characters/garuda/character.json` | `574f6ce4c4488129b475bf6967dd8e0219e16bb213a27212f4fd35d446755035` |
  | `data/d015-production/review-contract-d/art/bible/characters/guruvayurappan/character.json` | `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456` |
  | `data/d015-production/review-contract-d/art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |

- Read-only source metadata SHA-256: `content/sources/d015/reference-map.json` = `bbc53ab4ae5fe0523a7184cccfbf7d9610358c36d1e55935487ee239b171cbc4`; `intake/D015/photo-captions.txt` = `925ee4b2284be313714f15860c0fd25cfca7ed395334fdd2487abc355fed086d`.
- Stanza 1 reference mapping is `intake/D015/001.jpg` (plan stanza entry, frozen plan lines 37–47). Its actual SHA-256 `fd58dc1a47c46f827e893df97007fb1b43115ce5b53715f1d0f1939adfecc06e` matches the reference map entry.
- Plan basis: the image should show Kapila teaching Devahuti, seated opposite across a simple symbolic path/lotus-root contrast (plan lines 48–59). This is the disclosed primary reference; its labeled three-guna rooted tree is contextual only (line 46), so the candidate correctly does not copy its labels/layout.
- Review time: `2026-11-29T10:40:57Z` (UTC).

## Findings — stanza 1, landscape v010

**Anatomy:** Kapila and Devahuti each read as one connected adult figure with one head, two arms, and two legs. Their proportions and joints are coherent. The additional small seated figure is fully inside the cage; cage bars visibly pass in front of the figure. That figure is too small for reliable digit counting, and no visible anatomical defect is apparent at native size. It is not a duplicate of either teaching figure. No face or key extremity is cut off.

**Faces:** Kapila has a calm, youthful adult face; Devahuti reads as an adult with a composed listening expression. Both faces are intact and distinct. The caged miniature's face is small but not visibly malformed. The clear defect is Devahuti's skin color: a skin-only cheek patch at candidate pixels x=1340–1354, y=295–309 has median RGB `(221, 119, 49)`, R−B `172`. A second skin-only exposed forearm patch at x=1310–1324, y=635–649 has median RGB `(187, 104, 45)`, R−B `142`. In the full image and enlarged face/limb crops her skin reads orange/copper, not warm brown; the cheek sample is also above the contract's 145 ceiling. This is prominent on her face and upper arm, so a viewer would notice it. The Devahuti contract requires clearly warm brown rather than orange/copper and gives a 110–130 target (character file lines 10–16; plan lines 51–58).

**Hands and feet:** Kapila's open teaching hand at approximately x=565–687, y=353–462 has one thumb and four fingers (five digits). His resting hand at x=365–459, y=727–788 shows five fingers. His single visible foot at x=474–610, y=812–894 has five toes. Devahuti's visible overlapping hand area at x=1170–1310, y=650–745 shows five fingertip ends; no extra or fused digits are visible. Her sari hem covers both feet completely; no toes are visible. This v010 touch-up meets the stated foot-coverage focus. No other hand/foot defect is visible. The cage miniature's digits are too small to resolve and are observation only.

**Clothing and cast:** Both main figures wear modest, traditional cloth. Kapila's simple cream and saffron drape with maroon edge fits the sage-teacher contract; Devahuti wears a modest cream and maroon sari. No exposed skin beyond ordinary dress, sexualized framing, elaborate crown, or peacock-feather ornament on Kapila is visible. Devahuti's small round earring is simple ornament. The caged person provides a legible symbol of bondage, not an accidental duplicate. No regression is visible in the explicitly focused details: the person remains fully inside the cage with bars in front; Kapila has no peacock-feather ornament; Devahuti's foot is fully covered.

**Text/signature artifacts:** No readable text, caption, signature, logo, or watermark is visible. I checked the corners and ground/foliage/water-like areas in the native image; no accidental text-like artifact stands out.

**Scene and reference fidelity:** The image places Kapila and Devahuti opposite one another in a hermitage-like garden. The winding path and lotus create the devotion/release side; the caged figure provides the attachment/bondage contrast. This follows the stanza 1 plan without reproducing the reference's labels. There is no disclosed stanza 1 reference mismatch: the plan says the labeled guna-tree reference fits the guna/attachment theme and is contextual only (line 46). The image has a busier, saturated foliage background than the plan's “wide quiet” and “uncluttered” guidance (lines 51–55), but the main teaching relationship and symbolic path remain clear; this is an observation, not a separate defect. No rays or beams are present.

**Character/deity contract:** Kapila's skin-only cheek patch at x=411–425, y=250–264 has median RGB `(69, 110, 190)`, blue−red `121`; chest patch x=320–334, y=480–494 has median RGB `(65, 103, 191)`, blue−red `126`. Both satisfy the indigo-blue contract minimum of 40 (Kapila character file lines 10–16). Devahuti's measured skin is orange/copper as described above, contrary to the plan and her character contract (plan lines 51–58; Devahuti character file lines 10–22). No multi-head or multi-arm depiction is required for these characters.

**Verdict: NEEDS-FIX** — exact candidate checksum `8102bec4089873b15966a8a7eb13292d756fec5ed0a4466ce730d50713fd604d`. Devahuti's face at x=1330–1365, y=285–330 and exposed arm at x=1300–1330, y=625–655 visibly read orange/copper; the cheek patch median R−B is 172. This is a genuine, prominent mismatch with the warm-brown character/scene contract. The sari foot-coverage touch-up and cage composition are present, but they do not offset this defect.

## Reproduction and scratch evidence

Commands used included:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d015-review-d/expected.sha256'` — every listed candidate/source/contract line returned `OK`.
- `sha256sum <frozen plan, series, and character files> <reference-map.json> <photo-captions.txt> <candidate-v010.png>` — actual hashes recorded above and matched all supplied contract expectations.
- `sha256sum '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/intake/D015/001.jpg'` — matched the reference map's stanza 1 hash.
- `identify -format '%wx%h %[channels]\n' <candidate>` — `1672x941 srgb`.
- `convert <candidate> -crop ... -resize ... <absolute .review-scratch output>` and equivalent crop commands for the reference. Full image and crops were visually inspected. All crop/enlargement scratch files were written under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/2/narayaneeyam/.review-scratch/`, outside `artifacts/` and `intake/`; input files were not modified.
- Skin medians were computed from the RGB bytes of explicit 15×15 skin-only crops using ImageMagick and Python `statistics.median`; coordinates and medians are listed above.

## Recommendation and captain-call inventory

Revise Devahuti's face and exposed skin toward the contract's warm-brown mineral color, save as a new candidate version, and obtain a fresh exact-checksum review. No project file or approval manifest was changed by this review. The empty captain-call inventory is attested: the pending captain art approval remains the standing state, and this review raises no new captain decision.
