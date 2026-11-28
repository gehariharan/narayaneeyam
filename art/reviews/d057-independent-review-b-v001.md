# D057 independent landscape review

Review completed: **2026-11-28 12:05:05 UTC**. This is an independent visual review of the 11 selected landscape candidates listed below. Each verdict applies only to the candidate SHA-256 printed in its section and is bound to the exact frozen plan bytes recorded here. The candidates remain **unapproved**; this report does not approve art or update any approval manifest.

## Review basis and verification

I read the studio workflow (`STUDIO.md`), the frozen D057 plan, the bound series amendment and character contracts, the D057 chapter text, and the source reference map. Plan stanza and candidate lines are `art/plans/d057.json:43-588`; the stanza records are `content/daskams/d057.json:16-202`; the reference map entries are `content/sources/d057/reference-map.json:12-137`. The relevant character contract rules include Balarama’s warm light-brown skin and two-arm anatomy (`d072-balarama-vraja-youth/character.json:12-26`), Shridama’s warm-brown-not-orange skin (`d057-shridama/character.json:12-25`), Krishna’s deep matte blue and forehead rule (`krishna-vrindavan-youth/character-v002.json:6-14,48-58`), and the bound amendment’s skin threshold (`series-amendment-v001.json:1-16`). The plan binds that v002 Krishna sheet and series amendment (`d057.json:6-23`).

All 11 candidates and the reference-map entry in the supplied checksum manifest passed `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d057-review-b/expected.sha256'` (exit 0; every reported line was `OK`). The exact frozen plan and all nine frozen bible/character files passed `sha256sum -c` against a list generated programmatically from the brief (exit 0; every line was `OK`). The plan hash is **01bdf9c90f268cdc3d9f1b5748fd428bd43b8083c093f970b3afe499eee2b4a0**. Thus all verdicts below bind to these exact plan bytes.

I opened each candidate individually at native resolution, made and viewed enlarged crops in `.review-scratch/d057-review-b/`, and checked faces, body connections, visible hands and feet, clothing, scene details, ground/water, and image corners. Focus crops were generated with `magick … -crop … +repage -resize …` to explicit paths under that scratch directory; no input image was edited. I inspected the 11 numbered local reference photos individually. The OneDrive numbered photos are present and SHA-identical to their local counterparts (all 11 matched). Skin measurements below use 16×16 pixel skin-only patches from the original candidates. For consistency, reported R−B is median red minus median blue for the patch; RGB is the per-channel median. The sampled patch coordinates are in original candidate pixels, with the upper-left corner as (0,0).

The requested `intake/D057/photo-captions.txt` does not exist in the supplied asset-bearing checkout or its OneDrive copy. The available intake caption file is `intake/D057/photo-captions-2026-11-27.txt`, SHA-256 **8e5a1055f999351e05de0c27095f79fa193fe99079d33109b5aa8fb291ebd776**; it is byte-identical to `content/sources/d057/photo-captions.txt`. I used the plan’s stanza mapping, the reference map, chapter text, and this available caption copy. The reference-map SHA-256 is **89b10555f999351e05de0c27095f79fa193fe99079d33109b5aa8fb291ebd776**.

### Frozen contract hashes actually read

| Contract | SHA-256 |
|---|---|
| `art/plans/d057.json` (frozen final plan) | `01bdf9c90f268cdc3d9f1b5748fd428bd43b8083c093f970b3afe499eee2b4a0` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d057-pralamba-asura/character.json` | `1a4dd903c3992a843e6ccfd91ecd6a2abd653f9c5a39b312baf4d8189d62b06f` |
| `art/bible/characters/d057-shridama/character.json` | `8c4d72f474416f0f440d4c6b40384ba59430bc77ee535f486d063a7d40093963` |
| `art/bible/characters/d057-vraja-boys/character.json` | `88a827c1f5cd95b8fe2435edf1e5c458d27f30e96b18dbe681c086ee6b40b07d` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` (plan-bound) | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/series-amendment-v001.json` (plan-bound) | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

## Candidate findings

### Stanza 1 — v003

- **Candidate:** `artifacts/d057/s001/landscape/candidate-v003.png`; **SHA-256:** `ddbed4e15ae230106300fbb0f99c4e3848fcdc3e0b1796cc9d6f62b925dcc0b8`; **native:** 1670×941; **reviewed:** 2026-11-28 12:05:05 UTC.
- **Anatomy:** The walking figures, cows, and calves have connected bodies and natural proportions; no extra, fused, or detached human limbs are visible.
- **Faces:** Krishna, Balarama, and the boys have readable, distinct faces; no malformed or duplicate person is apparent.
- **Hands/feet:** Krishna’s open gesturing hand shows five fingers. Balarama’s staff hand is closed around the staff and his other relaxed hand is attached. Both main figures’ visible feet show five toes each; no digit defect is visible.
- **Clothing and cast:** Modest traditional wraps and dhotis; Krishna is blue, Balarama and the boys brown. The walking group and calm cattle match the plan.
- **Text/signature artifacts:** None found in the ground, foliage, water, or corners.
- **Scene/reference fidelity:** Forest walk with Krishna, Balarama, boys, and cows matches stanza 57-1 and the plan (`d057.json:43-91`; source mapping `reference-map.json:12-26`; chapter text `d057.json:16-32`). The photo is ornate and crowded, but the candidate follows the stanza-led plan.
- **Character/deity contract:** Balarama chest patch at (596,380), RGB median (137, 70.5, 22), R−B **115**; it reads warm brown. Krishna is deep matte blue, with his low band and single feather; forehead appears bare. No contract deviation found.
- **Verdict: pass.**

### Stanza 2 — v003

- **Candidate:** `artifacts/d057/s002/landscape/candidate-v003.png`; **SHA-256:** `d7d5c029bc5d705e19c3222ad8d00717ddb3fa07cb0597f37186db4c57215748`; **native:** 1671×941; **reviewed:** 2026-11-28 12:05:05 UTC.
- **Anatomy:** The four boys and two main youths are distinct, with connected limbs and no visible fusion or duplication.
- **Faces:** Krishna, Balarama, and the boys have clear, non-malformed faces.
- **Hands/feet:** Krishna’s open hand gesturing toward the grove has five visible fingers. Balarama’s hands are relaxed and attached. Both youths’ visible feet show five toes each; no digit error is apparent.
- **Clothing and cast:** Traditional clothing is modest. Balarama’s skin is brown, not Krishna-blue; Krishna’s yellow and red-orange clothing and blue skin are consistent.
- **Text/signature artifacts:** None found on the river, ground, foliage, or corners.
- **Scene/reference fidelity:** Krishna points toward a mature banyan while Balarama and boys approach, as required (`d057.json:94-142`; `reference-map.json:27-37`; chapter text `d057.json:33-49`). **The disclosed reference mismatch is present:** photo 002 depicts Krishna with a flute and cow, not Balarama at the Bhāṇḍīraka banyan. The candidate follows the Sanskrit-led plan.
- **Character/deity contract:** Balarama chest patch at (450,350), RGB median (164, 103, 60), R−B **104**; it reads warm brown. Krishna’s color and headwear match the bound youth contract; forehead appears bare. No contract deviation found.
- **Verdict: pass.**

### Stanza 3 — v003

- **Candidate:** `artifacts/d057/s003/landscape/candidate-v003.png`; **SHA-256:** `5519f7420db5377a8d424e991a9369e47af79237942a5a72e0bf7bac6d0efa27`; **native:** 1672×941; **reviewed:** 2026-11-28 12:05:05 UTC.
- **Anatomy:** Krishna, Balarama, the disguised newcomer, and cattle have connected anatomy; no extra or fused limbs are visible.
- **Faces:** The newcomer’s face is ordinary and readable, not monstrous; Krishna’s and Balarama’s faces are distinct and natural.
- **Hands/feet:** Krishna’s open explanatory hand and the newcomer’s open answering hand each show five fingers. Balarama’s hands hold a staff or rest closed. Main figures’ visible feet show five toes each.
- **Clothing and cast:** Modest village dress. The brown-skinned newcomer is subtly distinct from the group, with no premature asura reveal.
- **Text/signature artifacts:** None found on the landscape or corners.
- **Scene/reference fidelity:** Krishna notices a new cowherd joining the path at the grove edge, matching the plan and stanza (`d057.json:145-191`; `reference-map.json:38-48`; chapter text `d057.json:50-66`). Photo 003 is a close view of Krishna speaking to a boy; the candidate is consistent with that story context.
- **Character/deity contract:** Disguised Pralamba cheek patch at (1300,272), RGB median (174, 98, 47), R−B **127**; it reads warm brown. Krishna remains deep blue with a low band and feather; no forehead mark is visible. No contract deviation found.
- **Verdict: pass.**

### Stanza 4 — v003

- **Candidate:** `artifacts/d057/s004/landscape/candidate-v003.png`; **SHA-256:** `5b0dafdf98d7ed99109e458ccdf06e7bacf975055cebdd4ac9248a1d178adfb8`; **native:** 1671×941; **reviewed:** 2026-11-28 12:05:05 UTC.
- **Anatomy:** Multiple piggyback pairs are visible. The central Krishna-and-boy pair has attached arms and legs; no fused or duplicated person is evident. Other pairs remain readable as separate bodies.
- **Faces:** Krishna and the boys have natural, distinct faces. No malformed face is visible.
- **Hands/feet:** The central figures’ hands are holding/supporting rather than open; the visible feet are attached, with five toes where resolvable. No visible digit error.
- **Clothing and cast:** Traditional wraps are modest. No revealed or monstrous Pralamba form appears, as the plan requires at this point.
- **Text/signature artifacts:** None found in the foliage, ground, or corners.
- **Scene and reference fidelity:** The scene reads as several simultaneous piggyback games near a banyan, while the plan calls for Krishna knowingly welcoming one disguised Pralamba into the contest (`d057.json:195-242`; `reference-map.json:49-59`; chapter text `d057.json:67-83`). The plan’s friendly-game/no-reveal deviation from a literal fight is followed. The photo 004 supports Krishna’s welcome and group game.
- **Character/deity contract:** A representative boy skin patch at (320,350), RGB median (159, 93.5, 47.5), R−B **111.5**; it reads brown. Krishna’s blue skin and youth identity are intact; forehead appears bare.
- **Verdict: uncertain.** The frame does not make clear which, if any, boy is the subtly set-apart disguised newcomer. Across the broad central group (approximately x=0–1670, y=150–900), every figure reads as one of several generic piggyback pairs. Pralamba may be among them, but the required identity link is not visually legible enough to call this a pass; I cannot establish a definite omission from the pixels alone.

### Stanza 5 — v004

- **Candidate:** `artifacts/d057/s005/landscape/candidate-v004.png`; **SHA-256:** `450f33ad4f77ba2ac41948dca0d1f821c065fa32d2219384c14bdc3e7d15f0bf`; **native:** 1672×941; **reviewed:** 2026-11-28 12:05:05 UTC.
- **Anatomy:** Krishna, Balarama, and the boys are separate, with attached arms and legs; no duplicate or malformed body is visible.
- **Faces:** All primary faces are clear and natural.
- **Hands/feet:** Krishna’s two open hands each show five fingers; Balarama’s gesturing hand shows five, and his resting hand is attached with fingers visible. Main youths’ visible feet show five toes; no digit error is apparent.
- **Clothing and cast:** Modest traditional clothing. Krishna’s painted ochre-gold necklace, armlets, and bangles are restrained and within the ornament allowance. The small tilted forehead mark is a U-shaped namam in perspective and is permitted by the bound v002 contract. The left and right groups read as teams led by Krishna and Balarama; the disguised boy is within Krishna’s team.
- **Text/signature artifacts:** None found.
- **Scene/reference fidelity:** The team-forming scene matches the plan and stanza (`d057.json:246-294`; `reference-map.json:60-70`; chapter text `d057.json:84-100`). Photo 005 supplies game context; the candidate makes the two teams more legible.
- **Character/deity contract:** Balarama chest patch at (1047,341), RGB median (173, 104, 58), R−B **115**; it reads warm brown. Krishna is deep blue with one low band and feather. The small mark falls within the explicit U-shaped namam allowance (`character-v002.json:11,48-58`).
- **Verdict: pass.**

### Stanza 6 — v006

- **Candidate:** `artifacts/d057/s006/landscape/candidate-v006.png`; **SHA-256:** `b9f098ec0c81acb0b4cc123f0729478eb7257a19ea9f543fc9ae76e72bf42702`; **native:** 1672×941; **reviewed:** 2026-11-28 12:05:05 UTC.
- **Anatomy:** Krishna carries one distinct boy on his back; both bodies remain attached and readable. No duplicate person or extra limb is visible.
- **Faces:** Krishna is calm and Shridama is joyful with a natural, distinct face; neither is malformed.
- **Hands/feet:** Krishna’s hands support Shridama’s legs; they are not open palms. Shridama’s two hanging feet show five toes each; Krishna’s visible feet show five toes each. No digit defect is visible.
- **Clothing and cast:** Shridama wears a modest cream-and-olive village wrap. Two separate boys look on. No sexualized framing or exposed skin beyond ordinary traditional dress.
- **Text/signature artifacts:** None found in the river, ground, foliage, or corners.
- **Scene/reference fidelity:** The back-carry clearly matches stanza 57-6 and the plan (`d057.json:298-345`; `reference-map.json:71-81`; chapter text `d057.json:101-117`). **The disclosed reference limitation is present:** photo 006 is crowded and does not clearly establish the captioned back-carry; the candidate follows the Sanskrit-led scene.
- **Character/deity contract:** Shridama cheek patch at (800,170), RGB median **(216, 121, 55)**, R−B **161**. The enlarged face reads orange/copper rather than warm brown; a second clean face patch at (820,160) has RGB median (215,124,59), R−B **156**. Both exceed the allowed approximate 140–145 range, and the orange appearance is visible in the full image. This contradicts Shridama’s warm-brown-not-orange rule (`d057-shridama/character.json:16`).
- **Verdict: needs-fix.** The orange face is a visible, full-image character-color defect, not a miniature detail.

### Stanza 7 — v003

- **Candidate:** `artifacts/d057/s007/landscape/candidate-v003.png`; **SHA-256:** `8dd3abd7c04eb53ea2c77a4fd4497451b212f2804a7c97f947543cb8345dad21`; **native:** 1672×941; **reviewed:** 2026-11-28 12:05:05 UTC.
- **Anatomy:** One large Pralamba carries one Balarama; the two attached arms, two legs, and distinct bodies are readable. No extra or fused limb is visible.
- **Faces:** Balarama is composed; Pralamba’s face is forceful but readable and non-gory. The distant Krishna is a single small figure.
- **Hands/feet:** Balarama’s raised and gripping hands are closed fists. Pralamba’s hands hold Balarama’s legs. Balarama’s visible foot and both visible Pralamba feet show five toes each. No digit error is apparent.
- **Clothing and cast:** Balarama has modest blue and cream/red cloth; Pralamba has restrained earth-toned cloth and bare upper torso in ordinary traditional dress. Two small boys remain in the background.
- **Text/signature artifacts:** None found.
- **Scene/reference fidelity:** The central carry-away action with distant Krishna follows the plan and stanza (`d057.json:349-396`; `reference-map.json:82-92`; chapter text `d057.json:118-134`). **The disclosed reference mismatch is present:** photo 007 is a crowded composite of several carry moments; the candidate isolates Pralamba carrying Balarama.
- **Character/deity contract:** Balarama cheek patch at (1180,190), RGB median (170, 102, 55), R−B **115**; it reads warm brown. Pralamba’s revealed form is large and umber-brown, with one face and coherent limbs. No contract deviation found.
- **Verdict: pass.**

### Stanza 8 — v002

- **Candidate:** `artifacts/d057/s008/landscape/candidate-v002.png`; **SHA-256:** `9cc00a82cbd8615393bc91b172c48a65efc17951f1472a6ed22fb8ad98e16023`; **native:** 1672×941; **reviewed:** 2026-11-28 12:05:05 UTC.
- **Anatomy:** One large Pralamba carries one seated Balarama. Main limbs remain attached and the pair is distinct; no extra limb or duplicated figure is visible.
- **Faces:** Balarama’s startled face is readable and composed; Pralamba’s asura face is expressive but not malformed or gory.
- **Hands/feet:** Pralamba’s extended open hand has five visible fingers. His other hand grips Balarama’s leg; the fingers visible there are anatomically attached. The visible Balarama foot has five toes; both visible giant feet show five toes. No digit error found.
- **Clothing and cast:** Traditional cloth is modest. Pralamba’s bare upper torso is ordinary male dress in this scene; Balarama stays brown and wears blue-hued cloth.
- **Text/signature artifacts:** None found on the sky, foliage, ground, or corners; no beams or lettering.
- **Scene/reference fidelity:** Balarama sits securely on the giant’s shoulder as Pralamba reveals his form; the low stance and ground compression convey weight without violent impact (`d057.json:400-446`; `reference-map.json:93-103`; chapter text `d057.json:135-151`). Photo 008 supports this moment.
- **Character/deity contract:** Balarama cheek patch at (1215,110), RGB median (145, 81, 24), R−B **121**; it reads brown. Pralamba’s deep umber skin and large but coherent form fit his contract. Krishna in the background remains blue. No contract deviation found.
- **Verdict: pass.**

### Stanza 9 — v003

- **Candidate:** `artifacts/d057/s009/landscape/candidate-v003.png`; **SHA-256:** `971dbd09fc07c7afd17897355ab49b1c0fa45b60e52e66717d2b8b2a0035db14`; **native:** 1672×941; **reviewed:** 2026-11-28 12:05:05 UTC.
- **Anatomy:** Balarama’s two arms connect naturally; one fist reaches Pralamba’s head and the other is held at his waist. Pralamba bends on coherent limbs; no extra or fused body part is visible.
- **Faces:** Balarama’s face is calm and readable; Pralamba’s strained face remains recognizable and non-gory. Distant Krishna is a single blue figure.
- **Hands/feet:** Balarama’s fists are closed. Pralamba’s two visible open hands each show five fingers. Visible feet of both main figures show five toes where resolved; no digit error is present.
- **Clothing and cast:** Traditional clothing is modest; exposed male torsos are ordinary dress. Cows and a few boys remain separate background figures.
- **Text/signature artifacts:** None found on grass, water, ground, or corners; no blood or wound marks.
- **Scene/reference fidelity:** Balarama strikes the bending Pralamba while Krishna watches from a distance, matching the plan (`d057.json:450-498`; `reference-map.json:104-114`; chapter text `d057.json:152-168`). The fist contacts the top of Pralamba’s head, as the caption says; the plan discloses that the Sanskrit does not require this precise impact point. The depiction is non-gory.
- **Character/deity contract:** Balarama cheek patch at (480,230), RGB median (168, 95, 45), R−B **123**; it reads warm brown. Pralamba is deep muted umber-brown with connected anatomy; distant Krishna remains blue. No contract deviation found.
- **Verdict: pass.**

### Stanza 10 — v003

- **Candidate:** `artifacts/d057/s010/landscape/candidate-v003.png`; **SHA-256:** `bd34a3bb6032f28494648843cd93814e96127f58017511bbe42a430b6688dc60`; **native:** 1672×941; **reviewed:** 2026-11-28 12:05:05 UTC.
- **Anatomy:** Krishna and Balarama embrace as two distinct youths with attached limbs; no second Krishna or fused body is visible. The three background devas are separate two-armed figures.
- **Faces:** The two youths’ faces are natural and distinct. Deva faces are small but discernible and not visibly malformed.
- **Hands/feet:** The embrace uses holding hands rather than open palms. The visible feet of Krishna and Balarama show five toes where resolvable. Deva digits are too small to resolve at native scale; no visible defect at that scale.
- **Clothing and cast:** Traditional modest wraps; bare male upper torsos are ordinary dress. Devas wear modest crowns and cream/ochre/maroon clothing, consistent with their contract. Flowers visibly fall over the reunited youths.
- **Text/signature artifacts:** None found in foliage, ground, or corners.
- **Scene/reference fidelity:** The reunion and flower shower follow stanza 57-10 (`d057.json:502-549`; `reference-map.json:115-125`; chapter text `d057.json:169-185`). **The disclosed reference mismatch is present:** photo 010 does not show the embrace or devas; the candidate follows the Sanskrit-led plan.
- **Character/deity contract:** Balarama cheek patch at (850,260), RGB median (169, 98, 47), R−B **122**; it reads warm brown. Krishna’s exposed skin patch at (545,350), RGB median (35, 80, 151.5), B−R **116.5**, reads deep matte blue. The devas’ crowns are restrained and the figures have two arms each. No contract deviation found.
- **Verdict: pass.**

### Stanza 11 — v004

- **Candidate:** `artifacts/d057/s011/landscape/candidate-v004.png`; **SHA-256:** `0e757a285abc2b8a19d6209062bf402568c82ae226937aab1b2bbfe84280eb92`; **native:** 1672×941; **reviewed:** 2026-11-28 12:05:05 UTC.
- **Anatomy:** Krishna is one normally proportioned youthful figure with two attached arms and legs; no duplicate or malformed body is visible.
- **Faces:** Krishna’s face is serene and natural. The forehead appears plain.
- **Hands/feet:** The extended open hand shows five fingers; the resting hand is attached, with no visible malformed digits. Both visible feet show five toes each.
- **Clothing and cast:** Krishna wears the contract’s yellow dhoti and muted red-orange shawl, low band, and single peacock feather. No invented human narrator or extra deity appears.
- **Text/signature artifacts:** None found on the river, ground, foliage, or corners.
- **Scene/reference fidelity:** The quiet devotional forest and restrained horizon fit the closing prayer (`d057.json:553-598`; `reference-map.json:126-137`; chapter text `d057.json:186-202`). **The disclosed reference mismatch is present:** photo 011 depicts Krishna with an asura, while the candidate follows the stanza’s closing prayer and does not invent a portrait of Bhattathiri.
- **Character/deity contract:** Krishna skin patch at (545,350), RGB median (35, 80, 151.5), B−R **116.5**, is deep matte blue. Face, single peacock feather, clothing, and plain forehead meet the bound character sheet. No contract deviation found.
- **Verdict: pass.**

## Conclusion and recommendation

Results: **9 pass, 1 uncertain (stanza 4), 1 needs-fix (stanza 6)**. Revisit stanza 4 if the producer can point to the intended disguised Pralamba in the current frame; otherwise make that identity legible while preserving the no-reveal disguise. Redraw stanza 6’s Shridama skin to read clearly warm brown and keep representative face-patch R−B within the bound limit. All other selected candidates pass this independent exact-checksum review. All remain unapproved.

No captain decision was raised by this review. The standing pending captain art approval remains unchanged. **Captain-call inventory for this review: empty.**
