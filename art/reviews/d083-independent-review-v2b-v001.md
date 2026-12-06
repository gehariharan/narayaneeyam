# D083 landscape candidate review — v2b

## Scope and method

I independently inspected the two selected landscape candidates at native resolution, then made and inspected enlarged detail crops for faces, torsos, hands, feet, Dvividha's muzzle, the Sāmba gate scene, and the city/river boundary. The images and references were read-only. Crops and pixel-sampling scratch files are under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/.review-scratch/`. I did not read prior review records, producer notes, or approval status files, and I did not change the project or approval manifest.

The exact supplied checksum-list command was:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d083-review-v2b/expected.sha256
```

Output: S009 `candidate-v004.png: OK`; S010 `candidate-v007.png: OK`. Each was also checked with `sha256sum` directly; the actual hashes are recorded below. The frozen plan and all listed contract files matched their expected hashes. The source map maps stanza 9 to `intake/D083/009.jpg` and stanza 10 to `intake/D083/010.jpg` (reference-map lines 100–118); the source captions and chapter content support those mappings (captions lines 61–70; `content/daskams/d083.json` lines 152 and 169). Both OneDrive reference photos were present and have the same hashes as the local references.

The first checksum-list run used the producer's mistyped S009 expected hash and marked S009 failed. Firstmate supplied the corrected value and updated `expected.sha256`; rerunning the exact file above verified both candidates OK. The candidate file itself did not change.

`content/sources/d083/photo-captions.txt` is absent from the inspected worktree. The caption source at `intake/D083/photo-captions.txt` exists and its SHA-256 is recorded below. The exact photo-captions file read for the mapping/caption text is that intake copy.

The selected candidates are 1672×941 PNGs (`magick identify`). Skin patches were sampled from native pixels. I used `magick` to extract each native patch as text pixels and Python's `statistics.median` to calculate the channel medians; R−B is the median red channel minus the median blue channel. Sample coordinates below are origin-based `(x,y)` in the candidate's native pixels. Plan amendment v001 accepts warm-brown readings only to about R−B 140 when they still visibly read brown; skin above about 140 or orange/copper is a defect (amendment lines 7–14). The Dvividha character contract separately requires matte brown fur and no orange skin (lines 11–14).

## Frozen contract and source hashes

Each actual SHA-256 below matched the expected value supplied with the task.

| File | Actual SHA-256 |
|---|---|
| Frozen final plan `art/plans/d083.json` | `2fabaf65ba16a46a2c56594bc617e73e677ecfa312b76bf37366ff046890b004` |
| Series bible `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Balarama `art/bible/characters/balarama-dwaraka-adult/character-v001.json` | `bb1fab29c4bb31b38bd906b9775eed5522cf734f30c47d20e2782625ff99c25a` |
| Kṛtyā `art/bible/characters/d083-krtya/character-v001.json` | `6e9e7c499ba0c36c95a0b754e1b5a47e0c199cbcaf3ad99694c46bd5a8c06f8d` |
| Royal groups `art/bible/characters/d083-royal-groups/character-v001.json` | `ddb8869d57d25cb0ae657780dbed9642d6db8f186f3bdb233606fafa7d388300` |
| Dvividha `art/bible/characters/dvividha/character-v001.json` | `b258b32becc25a8012d42f17a5f163d11a8a787a89e3709c8f901d1ef0acfe0d` |
| Gopikas `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| Adult Krishna `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| Pauṇḍraka `art/bible/characters/paundraka/character-v001.json` | `c63a412b68a09bf7e93bb368a1a8bb5a9ced42c1ffe01a87cd4ee54cfc2a9a96` |
| Sudakṣiṇa `art/bible/characters/sudakshina/character-v001.json` | `472a79ab3dc01a88f8eef075fca73207605008ef9758a1763f17b34ac759f504` |
| Series amendment `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Worktree `content/sources/d083/reference-map.json` | `7e7cbc67db841335b186afabd78edc5f3bb34b2825e3408220425ba80737348f` |
| Worktree `intake/D083/photo-captions.txt` (the requested `content/sources/...` copy is absent) | `65325a6e0d99ced62ec68018fe8eb4f9c53d680584472b39037e1b7b8373555e` |
| Reference `intake/D083/009.jpg` | `b5ada693baa442dfc506576207c81d79217db245d088bfb024c54e678ddbaccd` |
| Reference `intake/D083/010.jpg` | `ca854a31ddc254cba3d77c7ca7596722c0203d7badd5ffbb075e9101ee9ede25` |

The OneDrive copies of `009.jpg` and `010.jpg` returned the same respective hashes. Candidate hashes are listed with their individual findings.

## S009 — landscape candidate v004

- **Candidate:** `artifacts/d083/s009/landscape/candidate-v004.png`
- **SHA-256:** `43295c4aa2bea812fbefb53707a9e65bf01f8b3d02e19f14bcba1c56dbd7480a`
- **Reference:** `intake/D083/009.jpg`, mapped by the stanza 9 plan entry and reference map. The photo depicts the Balarama–monkey fight, matching the plan's stated central action. The plan says to use it for story context, not pose or rendering (plan lines 447–479; reference-map lines 100–108).
- **Finished inspection:** `2026-12-06T02:40:31Z` (`date -u '+%Y-%m-%dT%H:%M:%SZ'` output).
- **Anatomy:** Balarama has one face, two attached arms, and two legs. Dvividha reads as one coherent monkey body with two arms, two legs, and one distinct tail attached at the lower back. The plough connects to Balarama's hands and strikes once; Dvividha falls backward without gore. No fused or duplicated fighters. No limb is cut off by the frame.
- **Faces:** Balarama's face is natural and distinct, with a moustache; Dvividha has one natural monkey face. No duplicate or malformed face. Focused inspection of the muzzle shows matte brown, not glossy or orange: patch `(1284,350)`, 20×13 px, RGB median `[186,100,46]`, R−B **140**. The specific prior muzzle fault is corrected.
- **Hands and feet:** Dvividha's two visible open hands each show one thumb plus four fingers. Both visible Dvividha feet show five toes each. Balarama's hands are closed around the plough; both visible feet show five toes. No extra, missing, or fused digits are visible.
- **Clothing and cast:** Balarama's cream dhoti and muted blue-green shoulder cloth are traditional and modest; his ochre ornaments are painted matte. Dvividha wears a simple red waist cloth, with no armor or human crown. No sexualized framing or exposed skin beyond ordinary traditional dress.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark found in the full image, corners, ground, or water.
- **Scene and reference fidelity:** The candidate follows the plan: a rocky Dvārakā outskirts, Balarama striking Dvividha with the plough, and no Rāma-era battle added. The small city detail is visible. The candidate interprets the mapped photo's central fight consistently with the plan.
- **Character/deity contract and color:** Balarama's exposed upper-arm patch `(310,325)`, 26×26 px, has RGB median `[151,78,34]`, R−B **117**, and reads as natural warm brown. Dvividha's muzzle is matte brown as measured above. However, both exposed Dvividha palms read copper-orange against his brown fur. Raised palm patch `(1168,211)`, 20×20 px: RGB median `[193.5,100.5,46]`, R−B **147.5**. Far palm patch `(1510,462)`, 20×20 px: RGB median `[196,106,48]`, R−B **148**. These visible skin patches exceed the captain's approximate 145 ceiling and look orange/copper at the inspected scale, contrary to the Dvividha contract's “no orange skin” requirement (character-v001 lines 11–14). This is a viewer-visible color defect in both open hands.
- **Verdict: needs-fix.** Correct Dvividha's two exposed palms to matte warm brown. The muzzle touch-up itself passes.

## S010 — landscape candidate v007

- **Candidate:** `artifacts/d083/s010/landscape/candidate-v007.png`
- **SHA-256:** `d7c1abb1810526bdc8c8a140345f626a3408b3268e7e29d52831d2fd19d0ea1c`
- **Reference:** `intake/D083/010.jpg`, mapped by the stanza 10 plan entry and reference map. The photo shows Balarama lifting the city but omits Sāmba and the Kaurava gate scene. This disclosed photo/plan deviation is present; the image is judged against the full plan (plan lines 494–524; reference-map lines 111–118).
- **Finished inspection:** `2026-12-06T02:45:32Z` (`date -u '+%Y-%m-%dT%H:%M:%SZ'` output).
- **Anatomy:** Balarama has one face, two attached arms, and two legs; Sāmba and the gate group are distinct and not fused or duplicated. Balarama's hands grip the plough; both visible feet show five toes. Sāmba's two open hands each show five digits, and both feet show five toes in the enlarged gate crop. The rope hangs free in the elder's hands and is not attached to Sāmba. No falling people, casualties, or detached plough.
- **Faces:** Balarama has one natural face with a moustache and no visible extra face or mark. Sāmba and the elders have distinct, recognizable faces at their displayed size; no malformed or duplicated faces.
- **Hands and feet:** The visible open hands of Sāmba and the elders have no apparent digit errors; Sāmba's two open hands were counted at five digits each. Balarama's closed plough grip shows no visible extra digit. Balarama's feet each show five toes; Sāmba's feet show five toes each. The elders are small figures, but their limbs remain visibly attached; details too small to resolve are not treated as defects.
- **Clothing and cast:** Traditional, modest dhotis and shoulder cloths; Sāmba's bare upper torso is ordinary traditional dress. The Kaurava elders react at the gate. Sāmba is visibly free of restraint: the loose rope is in a Kaurava's hands and does not connect to his wrists. Krishna and the Yādava army are absent as required. No sexualized framing.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark found, including the corners, river, and foreground.
- **Scene and reference fidelity:** Balarama draws the visibly tilted city toward the river with his plough. Buildings remain standing and there are no casualties. The gate vignette contains the released Sāmba and reacting elders, correcting the previously missing release. However, the plan requires two distinct river banks to remain clear (plan lines 506–509). In native-pixel region approximately `x=1280–1671, y=430–730`, the river reaches the right frame edge without a second bank; only the city-side bank is drawn. The absent far bank is a required scene element and is apparent in the full image. Also, enlarged wall detail shows open jagged fractures across the city wall around `x=780–1000, y=350–520`, rather than an intact wall as required by plan line 506; this reads as damage in the otherwise intact city.
- **Character/deity contract and color:** Balarama's bent upper-arm patch `(565,465)`, 20×20 px, has RGB median `[206,114,45]`, R−B **161**; a separate chest patch `(710,445)`, 18×18 px, has `[198,109,41]`, R−B **157**. Both visibly read orange/copper, above the amendment's approximate ceiling. Sāmba's exposed chest patch `(365,360)`, 16×16 px, has `[203,118,39.5]`, R−B **163.5**, also visibly orange/copper. These are not warm-brown readings and conflict with Balarama's contract (lines 14–18) and the human-skin amendment (lines 7–14); the royal-group contract also requires visibly warm-brown skin (royal-groups lines 11–14). The focused concern about orange Balarama skin is not corrected.
- **Verdict: needs-fix.** Repaint the human skin to natural warm brown; add a visible far river bank; redraw the wall without the conspicuous fractures. The previously missing Sāmba release is now present.

## Review disposition

Both candidates remain unapproved. This review did not update `art/approved/d083.json` or any master. The review itself raises no captain decision: the findings are direct redraw recommendations. Captain-call inventory for this review is empty; the pending art approval remains the standing approval state, not a decision made here. I attest the empty inventory separately through the required `fm-captain-hold.sh complete ... --none` command.


Completion gate command: `FM_HOME='/home/gehariharan/firstmate-narayaneeyam-mate' bash '/home/gehariharan/firstmate-narayaneeyam-mate/bin/fm-captain-hold.sh' complete 'd083-review-v2b' --none`. Output: `complete: d083-review-v2b captain-call inventory reviewed` (exit 0).
