# D070 independent landscape candidate review

## Scope and method

I independently reviewed the five selected landscape candidates at native resolution and in focused enlarged crops. I compared each against its stanza entry in the frozen final plan, the applicable character and series contracts, and its mapped reference photo. Candidate files and reference photos were read-only. All crops and sample views were written under this worktree’s `.review-scratch/d070-review-d/crops/`; no generated image or approval manifest was changed.

This is an independent visual review bound to each exact candidate checksum and to the contract bytes listed below. It is not artwork approval. The pending captain art approval remains the standing state; this review raises no new captain call.

## Verification evidence

The supplied checksum file was checked exactly as instructed:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d070-review-d/expected.sha256
candidate-v003 (s006): OK
candidate-v002 (s007): OK
candidate-v005 (s008): OK
candidate-v003 (s009): OK
candidate-v003 (s010): OK
```

The candidate hashes reported below were also read with `sha256sum`. Native dimensions were read with `identify`; they are 1670×941 (s006), 1672×941 (s007), 1672×941 (s008), 1672×941 (s009), and 1670×941 (s010). I made focused `magick -crop ... +repage` views only under `.review-scratch/d070-review-d/crops/`. Those include face and body views, hands/feet, creature anatomy, and the crowded groups. The full native images were inspected separately from the crops.

Skin measurements use skin-only patches sampled from the candidate PNGs through ImageMagick’s 8-bit pixel stream. I took the median of per-pixel red-minus-blue (R-B) values; coordinates below are source-image pixels from the upper-left. These measurements supplement, rather than replace, the visual color judgement.

Reference mapping and source files were checked read-only. `reference-map.json` maps stanzas 6, 7, 8, 9, 10 to `006.jpg`, `007.jpg`, `008.jpg`, `005-2.jpg`, `010.jpg` respectively (lines 67–114). It records that `005-2.jpg` is caption-labeled #9 although its download filename/index says #5 (lines 100–109); the separate caption read-back confirms #9 (photo-captions.txt:3–6). `reference-map.json` reports `source-mapped-needs-review`; the map and captions were not modified.

### Contract-file SHA-256 values actually read

All actual hashes match the expected values in the task brief.

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d070.json` | `fd3d215d85f0eac1862d49a5d62ba3106baa297a4195bcd94197f0f68fb0af55` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d070-arishta-vrishabha/character.json` | `8ad3ccd5c18175be5db5cb25069ef4b80c3fd2041bfaaad2febb9e168343c0ab` |
| `art/bible/characters/d070-shankhachuda/character.json` | `3f2f4fc8663a10a1fe0eb881bb2579d0697d05c3a4b09b44fab8b96b441f1eb2` |
| `art/bible/characters/d070-sudarshana-vidyadhara/character.json` | `3b8149344d78cce0a6a6317e3adf17746b3dc9ad68e14dba766932daa8f3a48e` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/nandagopan/character.json` | `56c05bed530c956487d19773766dee57e2e1365511e99f084143491cb1241c36` |
| `art/bible/characters/vraja-cattle/character.json` | `38422f6861aaca040d43d24a0c89b8413893b80bf4a077c2906c89012f291361` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The D070 plan binds the series skin amendment and Krishna v002 contract. I applied those frozen rules over the older unamended skin/forehead wording: human skin may measure up to about 140–145 R-B when it still reads warm brown; young Krishna may have a small traditional U-shaped namam. The amendment does not change other character and scene constraints.

### Source-file hashes

| Source file | SHA-256 |
|---|---|
| `content/sources/d070/reference-map.json` | `b82dd725dafb795b73709b7fed262c71c98dd6f4cb0d7ac0c9ab64b12fc6271b` |
| `content/sources/d070/photo-captions.txt` | `bf72702ef99a4328901df7fc24a590734f810927018aa3a527cd27a3d81b7df2` |

## Image findings

### Stanza 6 — candidate v003

- **Candidate:** `artifacts/d070/s006/landscape/candidate-v003.png`
- **Verified SHA-256:** `605d8d88dc0b2bf82d48c87aa2da5d275634395f1001142242386a64a82a7566`
- **Inspection finished (UTC):** `2026-12-03T13:27:15Z`
- **Reference:** `intake/D070/006.jpg` (map stanza 6, reference-map.json:67–70). The reference is a small stormy village scene; plan guidance says to use it for arrival/context and omit the cinematic storm, village, and scale.
- **Anatomy:** Krishna has one face, two attached arms and legs. Arishta has one head, two horns, four attached legs, and one tail. No extra, missing, fused, or detached limbs; no duplicated people or creatures. The bull’s shouting face and limbs remain coherent.
- **Faces:** Krishna is youthful and recognizable; the visible cowherds and three cowherd women have distinct, intact faces. No malformed face or undisclosed forehead mark.
- **Hands/feet:** Krishna’s open hand shows five digits; the relaxed lower hand shows five. Each visible foot shows five toes. The supporting group’s small extremities are not large enough to count reliably and show no visible error.
- **Clothing and cast:** Yellow dhoti, red-orange shawl, simple low band and one peacock feather follow Krishna’s contract. Bare upper torso is ordinary traditional dress. The gopas and three gopikas are distinct and modestly dressed; ornaments are restrained painted ochre.
- **Text/signature artifacts:** None visible in the full image or inspected ground, water, foliage, and corners; no text, signature, logo, or watermark.
- **Scene and reference fidelity:** The dark bull faces Krishna in a pasture with watchers behind; the composition omits the source photo’s storm and village effects as the plan directs. The figures and bull are readable at full size.
- **Character/deity contract:** Krishna’s skin is deep matte blue and the human skin reads warm brown, not orange. Skin-only patch at `(215,295)`, `24×24`: median R-B **135**. Bull is dark charcoal as contracted. No defect found.
- **Verdict: PASS.**

### Stanza 7 — candidate v002

- **Candidate:** `artifacts/d070/s007/landscape/candidate-v002.png`
- **Verified SHA-256:** `9b0112cdfcd3f49f4fa46a376387d66bd49d7a288b50e5b2978c99a5c1ac80f2`
- **Inspection finished (UTC):** `2026-12-03T13:27:23Z`
- **Reference:** `intake/D070/007.jpg` (map stanza 7, reference-map.json:78–81). It is an urban battle crowd; plan guidance calls for a pastoral herd and says to omit city, rays, and photographic effects.
- **Anatomy:** The charging bull has one head, two horns, four visible attached legs, and one tail. The ordinary cattle are distinct with readable bovine anatomy. Krishna’s two arms and two legs are attached; no visible extra or fused anatomy or duplicated person/animal.
- **Faces:** Krishna’s face is calm and intact. Gopas and two distant gopikas have distinct readable faces; no malformation or forehead mark.
- **Hands/feet:** Krishna’s raised open palm shows five digits. Each visible foot shows five toes. His lowered hand is relaxed and shows no visible digit error. Tiny herd details are too small for individual digits, with no visible wrong anatomy at that scale.
- **Clothing and cast:** Krishna wears the contracted yellow dhoti, red-orange shawl, low band and single feather. Supporting cowherds wear simple village clothing; two distinct women watch from the far edge. No sexualized framing or exposed skin beyond ordinary traditional dress.
- **Text/signature artifacts:** None visible, including in ground, river, foliage, and corners.
- **Scene and reference fidelity:** The large dark bull scatters the herd toward Krishna. Gopas are behind the animal and the women remain separate at the far edge. It follows the planned pasture rather than the reference’s city/crowd treatment.
- **Character/deity contract:** Krishna’s blue is matte and not purple. A skin-only gopa face patch at `(150,230)`, `24×24`, has median R-B **142**; at full-image scale the skin reads warm brown rather than copper/orange and falls within the captain’s approximate 140–145 allowance. Bull color and anatomy match the dark-bull contract.
- **Verdict: PASS.**

### Stanza 8 — candidate v005

- **Candidate:** `artifacts/d070/s008/landscape/candidate-v005.png`
- **Verified SHA-256:** `e3d0f6b620138106cebef784f29547bf6a9bda8369baf8f2c1d2f2ebb2493b4a`
- **Inspection finished (UTC):** `2026-12-03T13:27:31Z`
- **Reference:** `intake/D070/008.jpg` (map stanza 8, reference-map.json:89–92). The candidate recomposes the horn-grip action in the plan’s matte mural style.
- **Anatomy:** Krishna has one face and ordinary two-arm/two-leg anatomy. He grips the bull’s two horns. The defeated bull has one head, two horns, four folded attached legs and one tail; no gore or malformed creature anatomy. No duplicated figures.
- **Faces:** Krishna’s youthful face is intact. The three upper-sky devas, gopas and three gopikas have no visible malformed or duplicated faces.
- **Hands/feet:** Each horn-gripping hand shows four fingers and an opposed thumb (five digits). Both visible Krishna feet show five toes. The devas’ joined hands are small but visibly conventional; no wrong limb is apparent.
- **Clothing and cast:** Krishna’s contracted clothing and simple feather band are present. Three distinct devas praise from above; ordinary cowherds and gopikas witness from the sides. Costumes are modest with restrained painted ornaments.
- **Text/signature artifacts:** None visible in the full image or inspected ground, water, foliage, and corners.
- **Scene and reference fidelity:** Krishna catches both horns as required; the bull is down without gore. The three devas and separated witnesses are present. It recasts the supplied dramatic reference in the requested mural style.
- **Character/deity contract:** Krishna is matte deep blue. His forehead has a small traditional U-shaped namam, explicitly allowed by the bound v002 contract. A skin-only deva face patch at `(1100,55)`, `24×24`, has median R-B **135** and reads warm brown. Arishta is dark charcoal with two horns and four legs. No defect found.
- **Verdict: PASS.**

### Stanza 9 — candidate v003

- **Candidate:** `artifacts/d070/s009/landscape/candidate-v003.png`
- **Verified SHA-256:** `7137b74d11aa073821c7f27b28099448677c48538626af2d661744b45f871e8c`
- **Inspection finished (UTC):** `2026-12-03T13:27:38Z`
- **Reference:** `intake/D070/005-2.jpg` (map stanza 9, reference-map.json:100–109). **The disclosed mapping deviation is present:** the intake filename/download index follows the wrong stanza #5, while the photo’s later Facebook read-back caption identifies #9. The final plan retains that verified #9 mapping and excludes the older fallen-trees text that is absent from canonical Sanskrit. I judged the rest of the image against that final plan.
- **Anatomy:** Krishna and the bull each have coherent ordinary anatomy. The bull has one head, two horns, four folded legs and one tail. No extra/fused limb, duplicated figure, or malformed body is visible.
- **Faces:** Krishna and the visible gopas, two gopikas, and three devas have intact distinct faces. Krishna’s small U-shaped forehead mark is allowed.
- **Hands/feet:** Krishna’s open hand shows five digits; both visible feet show five toes. Supporting figures’ visible hands are conventionally joined or resting; no visible digit error.
- **Clothing and cast:** Krishna’s yellow dhoti, red-orange shawl, simple band and feather are within contract. Supporting figures wear modest village dress; deva crowns are small at this scale and remain subordinate. No sexualized framing.
- **Text/signature artifacts:** None visible in the full image or inspected ground, foliage, and corners.
- **Scene and reference fidelity:** Krishna stands beside the defeated bull; three devas praise him and the cowherd groups remain below. No fallen-trees action is added. Two concrete plan/contract deviations are visible: **(1)** the planned upper terrace is absent; the devas occupy a cloud across approximately `(790,20)`–`(1580,270)`, so a required architectural scene element is missing. **(2)** Arishta’s body across approximately `(640,455)`–`(1325,820)` is light tan/ochre, not the contracted dark charcoal. Both differences are obvious in the full image, not only in a detail crop.
- **Character/deity contract:** Krishna remains matte deep blue with the allowed U-shaped mark. A skin-only gopa face patch at `(95,390)`, `20×20`, has median R-B **126** and reads warm brown. The tan defeated bull violates the Arishta character contract (`character.json:7`), which specifies a coherent dark charcoal bull.
- **Verdict: NEEDS-FIX.** Restore the planned upper-terrace setting and the dark-charcoal Arishta appearance. These are genuine visible scene/character mismatches.

### Stanza 10 — candidate v003

- **Candidate:** `artifacts/d070/s010/landscape/candidate-v003.png`
- **Verified SHA-256:** `e6efbb0e437f25a7ad6bec2c73416e135608c90a6a3322de3184c8aa5d189d0b`
- **Inspection finished (UTC):** `2026-12-03T13:27:46Z`
- **Reference:** `intake/D070/010.jpg` (map stanza 10, reference-map.json:112–115). The plan calls for a smaller distinct homeward group and playful bull chase rather than copying the busy reference composition.
- **Anatomy:** Krishna and three running gopas have connected limbs and readable proportions. The two running bulls have distinct heads and coherent visible legs; no extra or fused limbs, duplicated figures, or malformed faces are visible.
- **Faces:** Krishna is youthful; the laughing cowherds have readable distinct faces. Their open mouths are expressions, not malformed features. No forehead mark is visible.
- **Hands/feet:** Krishna’s open hand shows five digits; each visible Krishna foot shows five toes. The gopas’ running extremities are visible at native size and show no wrong digits; where their small toes are not individually resolvable, that is only a scale observation.
- **Clothing and cast:** Krishna’s yellow dhoti, red-orange shawl and low feather band follow contract. The gopas wear ordinary village dhotis and shawls; one bare male upper torso is ordinary traditional dress. No sexualized framing.
- **Text/signature artifacts:** None visible in the full image or inspected ground, foliage, and corners.
- **Scene and reference fidelity:** A small home silhouette sits beyond the group; Krishna and laughing gopas chase two bulls running ahead. The playful homeward action fits the stanza plan and retains the rural subject of the source image.
- **Character/deity contract:** Krishna is matte deep blue with a simple feather band and no visible forehead mark. A skin-only gopa arm patch at `(75,405)`, `20×20`, has median R-B **136.5** and reads warm brown. The cattle have ordinary pale cream/tan coats, consistent with the Vraja cattle contract. No defect found.
- **Verdict: PASS.**

## Recommendation and approval state

Keep candidates for stanzas 6, 7, 8, and 10 eligible for the next human review step. Request a new version for stanza 9 to correct the missing upper terrace and restore Arishta’s contracted dark-charcoal coat. All verdicts apply only to the exact candidate SHA-256 values above. No image is approved by this report; all artwork remains unapproved.

No unresolved choice for the captain was discovered while reviewing the complete selected set. The pre-existing pending captain art approval remains a standing state and was not raised or inferred as a new decision by this review. My captain-call inventory for this review is empty.
