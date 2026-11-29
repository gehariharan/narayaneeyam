# D002 independent landscape review

**Reviewer:** independent Firstmate scout review. **Review session:** 2026-11-29 21:28 UTC. This is visual review evidence only; no artwork is approved and the pending captain art approval remains the standing state. Each verdict applies only to the candidate SHA-256 printed below.

## Basis and integrity

I reviewed each of the ten selected PNGs separately at native resolution (1672×941, except S006, S008 and S010 at 1671×941), then inspected enlarged crops for faces, hands, feet, the S004–S006 foot corrections, and the full S010 Krishna forehead. I compared each with the corresponding numbered intake photograph and its stanza plan. Numbered photos 001.jpg–010.jpg in the local intake and the named OneDrive intake have matching SHA-256 values (verified programmatically); I inspected the local set. The plan’s `reference_paths` map S001–S010 to intake/D002/001.jpg–010.jpg respectively. Generated mural PNGs in intake were ignored.

The supplied `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d002-review-a/expected.sha256` returned `OK` for all ten candidate files and all five frozen contract files. The live `/10/narayaneeyam/art/plans/d002.json` and frozen final plan are byte-identical; both hash to `707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2` (`cmp -s` exit 0).

Contract files read and actual SHA-256:

- Final frozen plan, `data/d002-production/review-contract-a/art/plans/d002.json`: `707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2`
- Series bible, `data/d002-production/review-contract-a/art/bible/series.json`: `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- Bhattathiri character contract: `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535`
- Guruvayurappan character contract: `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456`
- Lakshmi character contract: `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c`

The requested `/10/narayaneeyam/content/sources/d002/reference-map.json` and `photo-captions.txt` do not exist at the specified paths (`sha256sum` reported “No such file or directory” for both), so no hash can truthfully be recorded for them. The plan itself names each matching numbered photo. This report therefore records the missing map/captions as a provenance limitation; it does not claim to have verified mapping against those absent files.

The captain’s corrected commentary was checked in `content/daskams/d002.json` (commentary lines 17, 34, 51, 68, 85, 102, 119, 136, 153, 170) and `/home/gehariharan/firstmate-narayaneeyam-mate/data/d002-commentary/captain-commentary-2026-11-29.txt`. Plan scene directions and reference-use notes are in the frozen plan at lines 24–460; particularly S001 lines 30–52, S002 80–108, S003 125–153, S004 171–199, S005 217–245, S006 261–289, S007 307–335, S008 351–379, S009 395–423, and S010 440–468. Character/style contracts are in the frozen series and character files above.

The visible source/plan deviations are disclosed in the plan and present in the photos: S001 photo 001 includes a flute, but the plan restricts it to iconographic details and forbids a flute; the candidate omits it. S003 photo 003 is a literal planet/flute/animal collage; the plan says to use it only for cosmic scale and remove those elements; the candidate does. S004 photo 004 is an underwater tableau and carries a watermark; the plan calls for a temple-celestial scene and watermark removal; the candidate follows that. S007 uses the photo only for devotional theme; S008 and S009 similarly direct conceptual/idea use rather than copying the labeled collage or contemporary photo scene. S010 photo 010 shows a large devotional hall, not a story-flood; the plan’s required story-flood is the controlling composition and the candidate follows that. These are scene-reference differences, not defects in the candidate where it follows the explicit plan.

## Per-candidate findings

All times below are the real UTC review-session time recorded at completion: **2026-11-29T21:28:29Z**. Coordinates are in the candidate’s 1672×941 pixel space, origin at top-left. “Matte goal” means the captain’s explicit S002–S010 rework requirement: flat matte mineral-mural fields, without glossy modelling, reflective gold, or cinematic depth.

### S001 — v008

- **Candidate checksum:** `6d521fd2514d2241215b145cdb1a6c41c70d2fa146a7b186fb06f9083c1cf78d`
- **Anatomy:** Full standing figure is intact and proportionate; no extra, fused, or missing limbs. The one raised hand and one lowered open hand each show five digits. Both feet show five toes; neither is cut off.
- **Faces:** Krishna’s face is cleanly formed, with two eyes, nose, and closed gentle smile. The forehead has the expected small U-shaped sandal mark only.
- **Hands/feet:** As above; hands are separated from garlands and body, both feet remain in frame.
- **Clothing and cast:** Yellow dhoti and red shawl are modest; restrained-to-moderate painted ochre jewelry and flower garlands. No other people are present.
- **Text/signature artifacts:** None seen in the full image, ground, or corners.
- **Scene/reference fidelity:** Full figure under a temple arch, balanced lamps and pillars, no flute as required. Paired makara/fish-shaped earrings are visible; the red neck Kaustubha and separate chest Srivatsa-like mark are visually distinct. Crown, upright tilak, and garlands are retained. The photo is a close portrait and has a flute, while the plan explicitly limits its use to iconography.
- **Character/deity contract and goal:** Deep blue skin, peacock feather, yellow clothing, compassionate expression, crown, tilak, earrings, necklaces, and garlands accord with the plan and identity contract. The specific S001 rework goal is **met**. Rendering is more saturated orange-red and gold than the series anchors, but at full view it reads as outlined mural painting; no separate conspicuous anatomy or text defect is visible.
- **Verdict: pass.**

### S002 — v003

- **Candidate checksum:** `e166a3e75708fd07d7335a0797528c36987866090acb51ceddc24c9bc7f6a7c3`
- **Anatomy:** Four distinct arms are visible and attach naturally; no fused or extra limbs. The closed emblem-holding hands are not open enough for reliable digit counting. Both deity feet show five toe marks. The small prostrate devotee is intact; tiny digits are below useful resolution and are not a defect.
- **Faces:** Krishna’s closed-eyed serene face is formed cleanly; devotee face is turned down at the feet without visible distortion.
- **Hands/feet:** The discus, conch, lotus, and mace are held by distinct hands and do not cross the face. Five toes are visible on each main foot. No open main hand is presented for a separate finger count.
- **Clothing and cast:** Yellow silk, red shawl, and ordinary modest devotee dhoti; no exposed skin beyond traditional male upper-body dress.
- **Text/signature artifacts:** None seen, including on the floor or corners.
- **Scene/reference fidelity:** The four emblems, ornaments, waist band, lotus feet, and a single devotee taking refuge match the plan. Reference 002 is a close, dramatic four-armed deity; the candidate relocates it to the planned sanctum without copying its background.
- **Character/deity contract and goal:** Deep blue Krishna and four-arm iconography are correct. **Matte goal not met:** full-frame, especially the gold halo/arch, jewelry and gada at approximately x=350–1240, y=0–900, uses modeled highlights, embossed texture and metallic-looking gold, with strong staged depth. This is a visible whole-image mismatch to the explicit matte series contract.
- **Verdict: needs-fix** for the visible style mismatch.

### S003 — v003

- **Candidate checksum:** `ac14fe089b0d2fceadf9ede9c667b570fb2b638540368243f135e6df3ed2649c`
- **Anatomy:** Central two-armed Krishna is intact. The blessing and lowered open hands each show five digits; both feet show five toes. The surrounding small devotees/musicians have no visible malformed or duplicated person; some tiny fingers are unresolvable at native size and are not defects.
- **Faces:** Main face is cleanly formed and calm; small surrounding faces are not visibly malformed.
- **Hands/feet:** Two main open hands: five digits each. Feet: five toes each, visible on the pedestal.
- **Clothing and cast:** Modest yellow dhoti and red shawl; celestial worshippers and earthly devotees are traditionally dressed.
- **Text/signature artifacts:** None seen in clouds, water, ground, or corners.
- **Scene/reference fidelity:** The Lord is the central focus across celestial, earthly, and inward realms; devotees’ gazes converge. Photo 003 contains planets, animals, flute, and multiple arms; the plan explicitly says to remove them and use only cosmic scale, which the candidate does.
- **Character/deity contract and goal:** Deep blue Krishna and permitted two-arm scene depiction are consistent with this plan, which explicitly removes extra arms from the source. **Matte goal not met:** across the frame, particularly the gold arch/halo and temple/water bands (x=0–1671, y=0–940), bright raised gold edges, fine overlay texture, shaded cloth and receding cinematic depth replace flat mineral fields.
- **Verdict: needs-fix** for the visible style mismatch.

### S004 — v004

- **Candidate checksum:** `a2dfaf2a8a1ee066b3b099b895e68f99e3239c40a4719a694a36ff7566da28d2`
- **Anatomy:** Krishna and Lakshmi are seated together with distinct, plausible limbs; no fused or extra limbs. Krishna’s two visible hands show five digits each. Lakshmi’s lotus-holding hand is closed around the stem and her other hand rests on her lap; no open palm to count. Krishna’s visible foot and Lakshmi’s two visible feet each show five toe marks in the enlarged crop (x=420–980, y=690–930); the corrected five-toe foot is present.
- **Faces:** Both faces are cleanly drawn, with distinct eyes and calm expressions; Lakshmi looks toward Krishna.
- **Hands/feet:** Counts above; no main extremity is cut off.
- **Clothing and cast:** Krishna’s yellow dhoti/red shawl and Lakshmi’s red sari/green blouse are modest and recognizably traditional. Two devotees at far right are ordinarily dressed and not duplicated.
- **Text/signature artifacts:** No watermark or readable text in the candidate. The source photo itself has a small lower-right watermark; the plan explicitly requires its removal, and it is absent from this image.
- **Scene/reference fidelity:** The couple sits on a lotus throne with Lakshmi’s gaze on the Lord and distant devotees at right. The underwater source setting is replaced as directed. Lakshmi’s complexion patch median is R=137, B=14, R−B=123; it reads as warm golden-brown, not orange.
- **Character/deity contract and goal:** Krishna is deep blue; Lakshmi has two arms, restrained crown, lotus, and traditional clothing. Five toes are visible on the corrected main foot. **Matte goal not met:** large areas of the arch, throne, silk and ornaments (x=100–1120, y=0–940) show polished gold-like highlights, fabric modelling and a deep stage-like setting.
- **Verdict: needs-fix** for the visible style mismatch; the foot correction passes.

### S005 — v004

- **Candidate checksum:** `95942a1e7035c4a8bfe73245ecf20013d93669177972053652ce6112f6ea1136`
- **Anatomy:** The foreground Lakshmi and devotees have connected, proportionate bodies; no visible duplicate or malformed face. Lakshmi’s hand holding the lotus and hand on her lap are closed/resting rather than open. Krishna’s distant feet show five toe shapes each in the enlarged crop; toes are small at native size, but no wrong digit is visible. The corrected five-toe foot is present.
- **Faces:** Lakshmi’s face is clear and attentive; the nearby singer’s mouth is visibly open in song. Other small faces show no clear defect.
- **Hands/feet:** Lakshmi has two arms; both main feet of the small Krishna murti show five toes in the crop, though the digits are miniature in the full image. No visible open main hand has malformed digits.
- **Clothing and cast:** Lakshmi’s red sari/green blouse and the men’s dhotis are modest, ordinary devotional dress. Bare male torsos are traditional, not a defect. Lakshmi cheek patch median is R=168, B=36, R−B=132 and reads golden-brown rather than orange.
- **Text/signature artifacts:** No lyrics or text; no signature/watermark on floor or corners.
- **Scene/reference fidelity:** Lakshmi is among devotees who sing and meditate, with a singer, mridangam, cymbals, lamps, flowers, and a shared sanctum focus. The source is a large celestial gathering; the plan asks for a simplified temple-mural congregation, which is what the candidate shows.
- **Character/deity contract and goal:** Lakshmi’s two-arm form, proportionate crown, bindi, lotus, sari and restrained jewelry fit her contract. **Matte goal not met:** the full scene (especially gold columns, silk, jewelry and polished floor, x=0–1671, y=0–940) has glossy highlights, detailed surface texture and deep perspective.
- **Verdict: needs-fix** for the visible style mismatch; the foot correction passes.

### S006 — v006

- **Candidate checksum:** `729a44c06860b228814d43d9d7692fd78d6197cc11b4d440f981e5b6b78d531a`
- **Anatomy:** Krishna has two attached arms and both main feet show five toes. The storyteller and foreground listeners have connected limbs; no visible fused bodies, duplicated person, or malformed face. Small rear procession figures are too tiny for digit counting and show no visible error.
- **Faces:** The storyteller and several listeners have open singing mouths and joyful expressions; no malformed close face seen.
- **Hands/feet:** Krishna’s two open palms each show five digits. The large gesturing/raised foreground hands in the singer arc were checked in the enlarged crop; visible fingers are distinct and no extra digit stands out. Main deity feet show five toe marks.
- **Clothing and cast:** Traditional modest dhotis, saris and shawl; bare male torsos are ordinary dress. No sexualized framing.
- **Text/signature artifacts:** None seen on paving, water, or corners.
- **Scene/reference fidelity:** The storyteller, joyful singing listeners, raised hands and divine vision are immediately legible. The small singer/storyteller group and joyful response goal is **met**. Photo 006 is a modern concert-like crowd; the plan restricts it to stanza context and requires a temple mandapa, which the candidate follows.
- **Character/deity contract and goal:** Deep blue Krishna and ordinary devotees are consistent. **Matte goal not met:** the entire mandapa/landscape (notably leaf canopy, gold shrine, lamps and modeled people, x=0–1671, y=0–940) contains glossy gold, detailed shading and staged depth rather than flat matte mineral-mural painting. The localized foot correction passes.
- **Verdict: needs-fix** for the visible style mismatch; joyful-response and foot goals pass.

### S007 — v005

- **Candidate checksum:** `4d2b3b0041dae0a01f9ba0713c03a8e3c9a1ea58be3e003efb1101308fee4b52`
- **Anatomy:** Krishna is intact with two arms. Both open hands show five digits. Feet are present and uncropped, but toe separations are too small to resolve reliably at native size; nothing visibly wrong. Foreground and side-path people have no obvious fused or duplicated bodies. Tiny side-path digits are unresolved at native size and are not defects.
- **Faces:** Krishna and the nearest people have distinct facial features; no malformed face seen.
- **Hands/feet:** Main hands: five digits each; main feet are visible, toes unresolved at this image scale. No visible extremity is cut off.
- **Clothing and cast:** Modest traditional attire across varied ages; no exposed skin beyond ordinary dress.
- **Text/signature artifacts:** No written path labels or watermark.
- **Scene/reference fidelity:** Three routes are legible: a direct flower-strewn center toward the Lord, helping/work activity to the left, and contemplative study at right. It uses the devotional theme of reference 007 and removes the photo’s flute-led crowd spectacle as the plan directs.
- **Character/deity contract and goal:** Krishna’s deep blue skin and identity markers are consistent. **Matte goal not met:** the full composition’s gold path, arch, sun and foliage (x=0–1671, y=0–940) use bright metallic-looking highlights, textured modeled surfaces and deep scenic perspective.
- **Verdict: needs-fix** for the visible style mismatch.

### S008 — v005

- **Candidate checksum:** `d433c87890c345b9c72464803649853674997270b2cb7f394e6ef6feb6d36138`
- **Anatomy:** Krishna has two attached arms; both open hands show five digits. Feet are visible, with toe details small but no wrong shape at native size. Human figures are intact. The dog at lower left has four legs and a continuous body; no malformed creature anatomy is visible.
- **Faces:** Main faces are distinct and normally formed; no accidental duplicate or malformed person seen.
- **Hands/feet:** Five fingers on each main open hand; toes on the small deity feet are not fully separable at native size, with nothing visibly wrong.
- **Clothing and cast:** Ordinary modest traditional dress; no exposed or sexualized framing.
- **Text/signature artifacts:** The plan’s no-label direction is met; no readable words, signature or watermark in the candidate.
- **Scene/reference fidelity:** Three zones read as selfless service at left, abstract contemplation in the center, and a devotee approaching the Lord at right. The split, labeled source photo is used conceptually only; no labels were copied.
- **Character/deity contract and goal:** Krishna remains deep blue and recognizable. **Matte goal not met:** full frame, especially the geometric sky/mandala, shrine, leaves, and silk (x=0–1671, y=0–940), uses reflective gold-like edges, strong tonal modelling and atmospheric depth instead of flat matte mineral fields.
- **Verdict: needs-fix** for the visible style mismatch.

### S009 — v005

- **Candidate checksum:** `952ffcf8a5d41f75ceca3e3de110a0bfe5437861577a1594d0a990ed9ffbe8e1`
- **Anatomy:** Krishna’s two arms are attached and distinct; each open hand shows five digits. Feet are present, with five toe marks visible on each in the main-image crop. The ritual worker, reasoning seeker and kneeling devotee have no visible fused limbs, duplicate figures, or malformed faces.
- **Faces:** Krishna and the kneeling devotee are clear; the central seeker’s profile is coherent. No visible face defect.
- **Hands/feet:** Main open hands: five digits each; feet: five toe marks each. Other small hands are not individually resolvable but show no visible anomaly.
- **Clothing and cast:** Traditional modest garments and bare upper torso on the ritual worker; ordinary devotional dress, no sexualized framing.
- **Text/signature artifacts:** No labels or writing on the ritual objects/books; no watermark or signature.
- **Scene/reference fidelity:** The three symbolic actions are clear: ritual work at left, abstract reasoning and maze centrally, and lotus-bearing devotion closest to Krishna. The modern split-photo reference is used only as an idea cue, as directed.
- **Character/deity contract and goal:** Krishna is blue with crown, feather and yellow clothing. **Matte goal not met:** the full frame’s gold maze, temple, leaves and modeled figures (x=0–1671, y=0–940) are richly shaded and textured, with metallic-looking gold and deep spatial recession.
- **Verdict: needs-fix** for the visible style mismatch.

### S010 — v005

- **Candidate checksum:** `ead942b95a694ce3049b25f4865f29f7db7f4fa470eb93b71c3bc3f4d53735f6`
- **Anatomy:** Foreground Bhattathiri has two attached arms, each ending in an open five-digit hand. The enlarged crop shows no extra/fused arm. Krishna’s two open hands each show five digits; both lotus-feet show five toes apiece in the crop around x=1270–1590, y=620–800. Rear story figures are miniature and their digits are below native resolution; none is visibly malformed.
- **Faces:** Bhattathiri is an older, clean-shaven scholar with a lined oval face and dignified expression; Krishna’s face is cleanly formed. Bhattathiri’s gaze and reaching gesture angle down/right toward Krishna’s lotus feet. His three ash bars and central mark match his contract. Krishna’s complete forehead from crown band to brows was enlarged: it contains the small U-shaped namam only, with no residual pale vertical streak, fleck or extra mark.
- **Hands/feet:** Counts above. Main feet are fully visible and not cut off.
- **Clothing and cast:** Bhattathiri wears cream dhoti, sacred thread and restrained beads; the bare torso is ordinary traditional dress. His small dark crown tuft is visible. No sexualized framing. Skin-only median patches: torso R=186, B=42, R−B=144; cheek R=156, B=33, R−B=123. They read as warm medium-brown with ochre highlights, not orange/copper overall.
- **Text/signature artifacts:** None seen in story motifs, river, floor, or corners.
- **Scene/reference fidelity:** The nectar-like story river flows toward the fully visible lotus feet; the foreground devotee is recognizable as Bhattathiri and his longing is directed toward those feet. Thus the S010 rework goal is **met**. Photo 010 is a crowded devotional hall rather than a story flood; the plan’s text/story-flood composition is followed instead of copying the photo.
- **Character/deity contract and goal:** Bhattathiri’s age, clean-shaven lined face, ash markings, tuft, slender shape, modest dress and warm-brown skin read consistently with his contract; Krishna’s deep blue skin, feather, yellow dress and small U-shaped mark fit his contract. **Matte goal not met:** the full river/temple field and subjects (x=0–1671, y=0–940) retain strong volume shading, textured backgrounds, luminous gold and cinematic depth instead of the required flat matte mineral mural. The removed forehead streak does not recur.
- **Verdict: needs-fix** for the visible style mismatch; S010 identity, feet and forehead rework goals pass.

## Review outcome and recommendation

The focused rework goals are met for S001 iconography, S004–S006 five-toe corrections, S006 joyful singing/listening, S010 recognizable Bhattathiri/lotus-feet longing, and S010 removal of the extra forehead streak. The explicit matte-style goal is **not met in S002–S010**: each full image still has conspicuous glossy/modelled rendering, raised or metallic-looking gold, texture, or cinematic recession. S001 passes its stated iconographic goal and has no full-view defect requiring a change. Therefore only S001 is a pass; S002–S010 need another style pass, bound to new candidate versions. These are independent visual judgements, not artwork approvals. No new captain decision is raised by this review; keep the existing pending art-approval state.

## Commands and evidence trail

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d002-review-a/expected.sha256'` — all 15 listed candidate/contract hashes returned `OK`.
- `sha256sum <the five frozen contract paths>` — returned the exact values listed above.
- `sha256sum <ten candidate PNG paths>` — returned the ten per-image values above.
- `sha256sum '/10/narayaneeyam/art/plans/d002.json' <frozen plan>` and `cmp -s <live plan> <frozen plan>` — same plan hash; `plan_cmp_exit=0`.
- `sha256sum` on the two requested source-map/captions paths — both returned “No such file or directory”; explicit `test -e` also reported both `MISSING`.
- A Python SHA-256 comparison over `intake/D002/001.jpg`–`010.jpg` and the matching OneDrive numbered photos returned `identical=True` for all ten pairs.
- `identify -format '%f %wx%h\n'` on the ten candidates — S001–S005, S007 and S009 are 1672×941; S006, S008 and S010 are 1671×941. Each full candidate was opened individually; scratch crops under `/7/narayaneeyam/.review-scratch/d002-review-a/` included `s001-main.png`, `s002-main.png`, `s003-main.png`, `s004-main.png`, `s005-lakshmi.png`, `s006-lord.png`, `s006-singers.png`, `s007-lord.png`, `s008-lord.png`, `s009-lord.png`, `s010-bhattathiri.png`, `s010-lord.png`, and enlarged foot/forehead views. Scratch outputs were written only to that worktree scratch directory; no input was edited.
- Source line references: frozen plan `art/plans/d002.json:24–468`; chapter commentary `content/daskams/d002.json:17–170`; series style contract `art/bible/series.json` (`style`, `global_avoid`); character contracts listed above.

**Captain-call inventory:** empty. The review raises style recommendations but no unresolved choice requiring the captain. No review record or approval manifest was read or changed.
