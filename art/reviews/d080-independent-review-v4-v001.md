# D080 independent visual review — v4

## Scope and method

I reviewed the two named landscape candidates against the frozen D080 plan, the listed series/character contracts, the mapped chapter references, the stanza content, and the supplied S005/S007 focus instructions. I opened each candidate at its native 1672×941 resolution, then inspected enlarged detail crops of the figures, hands, and feet. Crops were written only to this worktree’s `.review-scratch/d080-v4/`; input images were not modified. The S005 crops were `s005-figures.png`, `s005-right-figures.png`, `s005-hands.png`, and `s005-feet.png`; S007 crops were `s007-left-group.png`, `s007-right-action.png`, and `s007-hands.png`.

Candidate checksum verification ran as required:

```text
$ sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d080-review-v4/expected.sha256
.../s005-landscape-candidate-v006.png: OK
.../s007-landscape-candidate-v005.png: OK
```

`identify` reported both candidates as PNG 1672×941. The mapped references are `intake/D080/005.jpg` (735×774) and `intake/D080/007.jpg` (852×1063). Their measured SHA-256 values match both `reference-map.json` and the corresponding OneDrive copies. The S007 reference omission is explicitly disclosed by the plan; that deviation is present, and I judged the candidate against the rest of the scene and character contracts as well.

## Contract and source hashes

Actual SHA-256 values of the frozen contract files read (all matched the expected values in the task brief):

| Contract file | SHA-256 |
|---|---|
| `art/plans/d080.json` | `f7e4180f4c7d792873cc896c2b05362c6b7a5e3ee58471cf2316ad477344656e` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d031-jambavan/character.json` | `588f6794a03fc0a6b139c945bfda57bc249a2bd5576a2aad37ff9d3ab9c96586` |
| `art/bible/characters/d072-akrura/character.json` | `87842eebf4afd622f33f2002063e478737b79627ecdf5daab7003ce57f638e16` |
| `art/bible/characters/d080-balarama/character-v001.json` | `b1b7eb94474aa8a5b60276ff605c8c7943af10673649c20c6da3bd3f00b17958` |
| `art/bible/characters/d080-duryodhana/character-v001.json` | `b86a5c59e304106d87d2abf32c649c2a89941b1a4f507397d3ce5f559d571bcd` |
| `art/bible/characters/d080-jambavan-cub/character-v001.json` | `10bd8a86346df90e1cef03bfe9e71bac5cc8436412bd7cd68de7e8c7b9cada7e` |
| `art/bible/characters/d080-krishna-dwaraka/character-v001.json` | `e3639e913e16a98848c9bd44300f9af99582193045f5b00ebdba4ca4560074e5` |
| `art/bible/characters/d080-kritavarma/character-v001.json` | `d3fa93b5a3126298b0ed98ba4df73b3ef7b00410e2d1392d19a75c661736a648` |
| `art/bible/characters/d080-lion/character-v001.json` | `1e5d175b257ae51545936c915e32a1ae1faa2e3ff6fd4beeba2a3c51dc778b84` |
| `art/bible/characters/d080-prasena/character-v001.json` | `993c88e0c4735a65be3ea80f3c2ac4063e8b58a9a0627a5db9ae7dc4ed24ca39` |
| `art/bible/characters/d080-satrajit/character-v001.json` | `ee5cdfdef9a5e9f28dce22b2fb29771020e0b8d2921f75a6cd0ba1771898c39d` |
| `art/bible/characters/d080-satyabhama/character-v001.json` | `b7d8cb969ddfca537c744a950c1bd7f413d63af1801a14c8713f4ecc8798250a` |
| `art/bible/characters/d080-search-party/character-v001.json` | `bcdc0afeb784e25c5c359108268927e67f42d181654f03c35cd8bd0a6fa7d308` |
| `art/bible/characters/d080-shatadhanva/character-v001.json` | `580823c17cf47ef57600128b3093b07373492e5ce125456b3dd0e6bbdd32e1c3` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

Read-only chapter source hashes:

- `content/sources/d080/reference-map.json`: `ec51e076f929ce91820d94a4362807410c4ed1b9c49ad6ea8205f410593ce84c`
- `content/sources/d080/photo-captions.txt`: `e2a1834f5461bd300e995848776a969391d442056e1b3f0dade99a680be466ec`
- `intake/D080/005.jpg`: `33210482560f2b007800f8f96f9dd9b3db6dbb5fc3aad6107ad7d401a229a81a` (same in OneDrive)
- `intake/D080/007.jpg`: `136a1abd7e6bd227c93bec3f306ea0ace1082610ee5e0ef5739d57ee6fc7fb1e` (same in OneDrive)

## Candidate: stanza 5, landscape v006

- Candidate: `/home/gehariharan/firstmate-narayaneeyam-mate/data/d080-production/repaint-s005-s007/s005-landscape-candidate-v006.png`
- SHA-256: `6e81abd50d13713a82455c425841239fb325cfb217f6876dcfbd7558eaed8b16`
- Inspection finished: **2026-12-05T23:34:59Z** (`date -u '+%Y-%m-%dT%H:%M:%SZ'` immediately after the S005 full-image and detail-crop inspection).
- Reference mapping: `005.jpg`, mapped as stanza 5 in `reference-map.json` lines 56–64. The reference is the cave gift with Krishna, Jambavan, and the woman; it omits Satrajit receiving the jewel. The plan discloses this at `art/plans/d080.json` lines 288–290, and the candidate instead shows the palace return.

**Anatomy:** Krishna, Satrajit, the bearded man, and the woman each appear as single, connected figures with two arms and two legs. No fused bodies, extra limbs, malformed faces, or cut-off key extremities are visible. The bearded man’s face and body read as human, without the bear-like face/muzzle required for Jambavan by `d031-jambavan/character.json` lines 6–8; this is an identity/character-contract defect, not a malformed-face observation.

**Faces:** Krishna is recognizably adult and deep indigo-blue. Satrajit and the woman have coherent faces; none is distorted or duplicated. The figure identified by the scene as Jambavan has a human face, beard, and ordinary human ears rather than a bear-like muzzle.

**Hands and feet:** The exchange hands are visible around the jewel. Krishna’s fingers are partly overlapped by the jewel and the two hands; I see no malformed or extra digit. Satrajit’s two open receiving hands each show five digits. On the enlarged figure crop, the visible feet of Krishna, Satrajit, Jambavan, and the woman each show five toes per foot (two feet per figure); no malformed toe is visible.

**Clothing and cast:** Clothing is modest traditional dress. Krishna’s ochre ornaments and restrained royal headpiece read as painted mural ornament; no exposed skin beyond ordinary male upper-torso dress appears. The woman stands beside the bearded man but is not presented as his daughter being given to Krishna: there is no handoff, gesture, or other visual relationship cue. She reads as a generic palace woman; the frozen plan labels her Satyabhama.

**Text/signature artifacts:** No readable text, caption, signature, logo, or watermark is visible. I checked the ground, foliage, water/stone areas, and all four corners; no hidden lettering or mark is apparent.

**Scene and reference fidelity:** The jewel exchange from Krishna to Satrajit is clear and the jewel is prominent. The candidate includes four figures, but the focus correction is not met: the woman is not unmistakably Jambavan’s daughter Jambavati being given to Krishna. The frozen plan itself contains an identity conflict: its S005 `alt` says “Jambavan’s daughter” (line 290), while `characters` and `must_show` name her as Satyabhama (lines 274–278 and 294–299). The S005 caption says Jambavan gave his unnamed daughter (photo-captions lines 29–34); stanza 5 commentary likewise says Jambavan gave his daughter (d080.json lines 86–92). The S6 commentary separately names Satyabhama as Satrajit’s daughter (d080.json lines 101–109). I followed the task’s explicit correction and canonical sequence when assessing identity; the plan/source inconsistency should be corrected before another review.

**Character/deity contract:** Krishna has two arms, adult proportions, deep blue skin, no visible uncontracted forehead mark, and no apparent contract violation. The woman’s identity/presentation and Jambavan’s non-bear anatomy are the scene defects noted above. Skin samples were measured as the median of per-pixel R−B values from skin-only rectangular patches in the native image: Satrajit upper arm at `(1030,365)` 18×18 px = **128**; Jambavan chest at `(1160,315)` 18×18 px = **150**; woman’s cheek at `(1430,170)` 10×10 px = **139**. Though the numerical medians differ, the human skin is visibly orange/copper rather than natural warm brown, especially on Jambavan and the woman. Per the task’s instruction, this skin assessment is recorded but was not needed to reach the verdict.

**Verdict: needs-fix.** The scene visibly lacks Jambavan’s required bear-like identity and does not depict the woman as his daughter given to Krishna; these are noticeable full-image story/identity defects. Recommend correcting the S005 plan cast entry and repainting with Jambavan’s daughter (Jambavati) visibly associated with the jewel transfer, while retaining the palace return if that remains the intended canonical composite.

## Candidate: stanza 7, landscape v005

- Candidate: `/home/gehariharan/firstmate-narayaneeyam-mate/data/d080-production/repaint-s005-s007/s007-landscape-candidate-v005.png`
- SHA-256: `84d64744bef96c8d1f74a3afcdc2cb33605dc9a834b6e364a159cd3cc29abcd1`
- Inspection finished: **2026-12-05T23:35:59Z** (`date -u '+%Y-%m-%dT%H:%M:%SZ'` immediately after the S007 full-image and detail-crop inspection).
- Reference mapping: `007.jpg`, mapped as stanza 7 in `reference-map.json` lines 78–85. The source photo shows only Krishna and Satyabhama, omitting the departure and theft beats; this disclosed mismatch is explicitly present in the plan at `art/plans/d080.json` lines 380–383. I assessed the full candidate against the plan’s other requirements.

**Anatomy:** The two Krishna depictions each have one coherent adult face, two arms, and two legs. Shatadhanva and the fallen Satrajit are coherent human figures; I see no fused limbs, malformed face, or extra/missing limb. The second Krishna is a full, clearly recognizable duplicate figure in the same mural and violates the one-physical-Krishna-per-scene contract (`d080-krishna-dwaraka/character-v001.json` lines 13–16) and the S007 explicit “No second Krishna” rule (`art/plans/d080.json` lines 386–395). This is a visible composition defect, not a miniature-scale observation.

**Faces:** Faces are legible and not malformed. Both blue, crowned men are recognizably the same adult Krishna. The two sari-clad women have very similar maroon-and-gold dress, hair, and floral adornment; the second woman behind the messenger is a duplicate-like extra in a stanza with one Satyabhama and no second woman contracted.

**Hands and feet:** The messenger’s open signaling hand shows five digits. The walking Krishna’s two relaxed hands show five digits each; Satrajit’s raised hand shows five, and his lower visible hand shows five. Shatadhanva’s hand holding the jewel and his hand gripping Satrajit’s clothing are connected; the grip/jewel partially hides digits and shows no visible count error. On the full image/detail crop, both visible feet of each Krishna depiction show five toes each; Shatadhanva’s one visible foot and Satrajit’s one visible foot show five toes each. The women’s visible feet each show five toes; no visible hand or foot is malformed.

**Clothing and cast:** All figures are modestly dressed. Satrajit’s bare male torso is ordinary traditional dress, not sexualized. The far-left sari-clad woman (approximately x=35–220, y=235–825 px) and the woman behind the messenger (approximately x=570–685, y=245–640 px) are near-duplicates in clothing and appearance; no second woman is identified or required by the S007 cast. The messenger is a distinct adult male figure. No uncontracted instigators are shown.

**Text/signature artifacts:** No readable text, caption, signature, logo, or watermark is visible. The ground, foliage, palace areas, and corners show no lettering or accidental mark.

**Scene and reference fidelity:** The scene shows the messenger bringing news, Krishna beside Satyabhama, a second Krishna walking alone to the right, and Shatadhanva taking the jewel from Satrajit’s uninjured-looking body. Thus the lone walking Krishna can be read as leaving without Satyabhama, and the theft follows; Satyabhama is not shown accompanying that walking figure. However, this chronology is depicted by duplicating Krishna, against both the frozen plan’s no-second-Krishna clause and the character contract. There are also two nearly matching sari-clad women in the departure group, despite only one Satyabhama being in the cast. The victim is unbloodied and there is no gore. The reference image’s limited cast is the plan-disclosed deviation, not a reason to excuse these defects.

**Character/deity contract:** Both Krishna depictions have adult proportions and deep blue skin, two arms each, no visible uncontracted forehead mark, and painted ochre royal ornament. The two physical depictions violate the one-Krishna rule. Human skin patch medians (per-pixel R−B) are: Shatadhanva forearm `(1300,490)` 20×20 px = **149**; Satrajit cheek `(1515,550)` 18×18 px = **157**; messenger cheek `(505,320)` 16×16 px = **112.5**; far-left woman’s cheek `(130,310)` 16×16 px = **182**. The human skin broadly reads orange/copper, especially on the woman, Satrajit, and Shatadhanva. As directed, these values and appearance are recorded, but the verdict rests on the duplicate figures and scene contract.

**Verdict: needs-fix.** The full image visibly repeats Krishna and adds a second near-duplicate sari-clad woman. The chronology can be read as Krishna departing alone after the news, but the second Krishna makes that temporal device fail the one-Krishna contract. Recommend a single-Krishna composition that still shows his departure after the news without Satyabhama accompanying him, and remove the extra woman.

## Review disposition

Both verdicts apply only to the exact candidate checksums above. This is a visual review, not an artwork approval; all artwork remains unapproved. No source text, candidate, master, or approval manifest was changed. No unresolved captain decision was discovered: the S005 identity inconsistency has a clear correction path and does not require a choice from the captain. Captain-call inventory is empty; the pending art approval remains standing and was not raised or resolved by this review.

Evidence commands included `sha256sum -c .../expected.sha256`, `sha256sum` for every frozen contract and the two source-map/caption files, `sha256sum` for mapped references and their OneDrive copies, `identify` for native dimensions, `nl -ba`/`rg -n` for the cited plan and source line references, `magick ... -crop ...` for scratch-only enlargements, and a small Python/stdlib calculation over ImageMagick PPM output for the stated per-pixel median R−B samples. The visible inspection was performed on both native full images and the named focused crops; no prior review records or producer review notes were read.
