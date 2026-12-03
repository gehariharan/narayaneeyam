# D059 independent landscape review — review B

Reviewed independently at native resolution and in enlarged crops. Each verdict applies only to the exact candidate SHA-256 below and the frozen plan/contract bytes listed here. This report records visual review evidence; it does not approve art or change an approval manifest. All three candidates remain unapproved.

## Integrity and evidence basis

The supplied checksum file was checked exactly as requested:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d059-review-b/expected.sha256
.../candidate-v004.png: OK   # S006
.../candidate-v002.png: OK   # S009
.../candidate-v004.png: OK   # S010
```

The plan and all frozen contracts matched the expected hashes. These are the actual SHA-256 values read for this review:

| Contract file | SHA-256 |
|---|---|
| `data/d059-production/review-contract-a/art/plans/d059.json` | `3219f4b4754fcb04ada8d5a100ce95040b878119407127875f04f1779ef05c55` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/apsaras/character.json` | `7cb70047c6f0788f396556702e428409ca82ff6bd51eb289d423fc9eabf1a6cc` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/vraja-cattle/character.json` | `38422f6861aaca040d43d24a0c89b8413893b80bf4a077c2906c89012f291361` |

Source evidence hashes:

- `content/sources/d059/reference-map.json`: `1cc2853aa7e91537564eb1046e6480d627a14e0316e3d580140b40bd861263d6`.
- The worktree's `content/sources/d059/photo-captions.txt` is absent. The permitted OneDrive intake copy at `/home/gehariharan/OneDrive/Pictures/Narayaneeyam Studio/intake/D059/photo-captions.txt` exists and hashes to `c6f71d3c8c39b5dd0d573239e8dc237c42195cb046840a6cd5d53a2e3ddfbbf4`; it was used to confirm caption numbering. This is the actual caption file hash, not a hash for the missing worktree path.
- The mapped references are numbered `006.jpg`, `009.jpg`, and `010.jpg`; their actual SHA-256 values are respectively `b07b98871d64c3a42e7cb6ad7c531b1d4815980b869104b823b3529de520cd12`, `7205df0a298d08e2aa05028b69960d00e6739425586e71f44dac179a1b534bb4`, and `d390ea6396665dd06fe2ca7636b2dab425f3307201e40d59230d0482de55c7a4`. They match the reference map.

Plan mapping is bound to the frozen plan's stanza 6 (`d059.json` lines 316–363), stanza 9 (lines 470–517), and stanza 10 (lines 520–571). The reference-map entries identify each primary photo by same-number stanza; the candidate scenes below are compared to both those photos and the canonical stanza context in `content/daskams/d059.json` (S006 line 101 onward, S009 line 152 onward, S010 line 169 onward).

The checks run included `sha256sum -c` on the supplied expected file, `sha256sum` on every frozen contract and the source files, `identify` on each candidate (all are 1672×941), full-image native-resolution viewing of each candidate and mapped reference, enlarged face/body/scene crops, and pixel sampling from skin-only boxes with ImageMagick `convert` plus a Ruby median calculation. Crops and grid scratch files were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/.review-scratch/`; inputs were not modified. Reported R−B values are the median of per-pixel red-minus-blue differences in each stated source-image box; median RGB is included to make the measurements auditable.

## S006 — candidate v004, landscape

- **Candidate:** `artifacts/d059/s006/landscape/candidate-v004.png`
- **SHA-256:** `b97c0da39d40a4ba2ddbeef0a28e1f9f11a9db0bde87394449e12168a48e13de`
- **Review time:** 2026-12-03T01:38:21Z
- **Verdict: needs-fix**

**Anatomy.** Five distinct gopikas have connected, plausible two-arm anatomy and no fused or duplicate bodies. The symbolic oval contains one blue flute hand and the crossed tapping feet only, with no second physical Krishna or face, as the plan requires. The hand and feet are legible; the inset hand presents one thumb and four fingers, and both feet show five toes. No malformed face, limb, or digit is apparent in the enlarged views.

**Faces.** The five women's faces are individually distinct and readable. No face is malformed or cut off. No extra forehead mark is prominent at full-image size.

**Hands and feet.** Visible hands are attached and naturally posed: cheek-resting hands, folded arms, and lap hands. The open lap hand at about `(x=482,y=613)` shows four fingers and a thumb; the blue inset hand is as counted above. Feet tucked under skirts are partly obscured; no malformed visible toe is apparent. Tiny individual toes on the gopikas are not a defect at this scale.

**Clothing and cast.** Modest saris and ordinary village jewelry; no exposed skin beyond ordinary dress, no sexualized framing, and no palace-like regalia. The cast and contemplative mood fit the stanza.

**Text/signature artifacts.** None found in the full image, grass, ground, inset, or corners. No readable text, logo, signature, or watermark.

**Scene and reference fidelity.** The candidate follows the plan: a calm grove, five absorbed gopikas, and a restrained memory symbol containing flute-playing fingers and crossed feet. The plan's disclosed deviation is present in reference 006: that photo shows Krishna physically playing among gopikas and birds, while the stanza's visualization is represented symbolically here. The candidate correctly follows the canonical stanza and plan rather than copying the photo's physical Krishna, moonlit setting, crown, or jewelry.

**Character/deity contract and skin samples.** Blue inset skin is visibly deep blue. The gopikas' skin reads orange/copper rather than warm brown at native size, especially the exposed arms and central face. Representative mid-tone boxes (source coordinates, origin top-left; `w×h+x+y`) were sampled on each of the five figures:

| Figure / skin area | Pixel box | Median RGB | Median R−B |
|---|---:|---:|---:|
| Left gopika, cheek | `20×20+216+307` | `186,99,36` | **150** |
| Left gopika, upper arm | `24×24+125+465` | `188,102,40` | **148** |
| Seated left gopika, cheek | `20×20+474+459` | `189,102,37` | **151** |
| Seated left gopika, upper arm | `24×24+374+555` | `192,104,40` | **152** |
| Central gopika, cheek | `20×20+1001+389` | `183,101,39` | **141** |
| Central gopika, forearm | `22×22+939+453` | `141,68,28` | **119** |
| Rear gopika, cheek | `20×20+1280+292` | `174,97,37` | **135** |
| Rear gopika, hand/forearm | `24×24+1316+516` | `187,102,8` | **148** |
| Right gopika, cheek | `20×20+1461+414` | `177,96,38` | **138** |
| Right gopika, upper arm | `24×24+1410+557` | `186,99,35` | **149** |

The central face sample is below the numeric ceiling, but the face and neighboring skin still look copper-orange in the full image; other representative facial and arm patches are 148–152, above the plan's accepted range. This is a visible, image-wide palette defect, not an isolated highlight. Redraw the human skin toward matte warm brown.

## S009 — candidate v002, landscape

- **Candidate:** `artifacts/d059/s009/landscape/candidate-v002.png`
- **SHA-256:** `0a1ac2ddbbeb9755d7f82d8fa2aac72020d32abb3c9ddefcd88959c1d98f1707`
- **Review time:** 2026-12-03T01:38:21Z
- **Verdict: pass**

**Anatomy.** Three distinct gopikas have attached, plausible limbs; no malformed or duplicated people are visible. The left figure's hand in the grain basket has five digits discernible (four fingers and thumb). The standing figure's hands overlap the folded cloth; the enlarged view shows natural attachment and no extra digit. The right figure's lap hand shows four fingers and thumb. Her visible foot at the lower edge has five toes; other feet are hidden by skirts. No visible anatomy defect.

**Faces.** All three faces are distinct, intact, and directed toward the forest path. No visible malformed face or unauthorized forehead mark at full-image size.

**Hands and feet.** Hands are attached to forearms in the cheek-resting, cloth-holding, and grain-handling poses. The few overlapped/partly occluded digits are not visibly malformed. The right foot and toes are inside the frame; no key extremity is cut off.

**Clothing and cast.** Ordinary modest village saris, restrained jewelry, and covered bodies; no sexualized framing or clearly excessive regalia. The unfinished grain basket, cloth, bowls, and water pots support the planned paused household duties.

**Text/signature artifacts.** None found, including in the courtyard ground, pots, path, foliage, or corners.

**Scene and reference fidelity.** The candidate shows household work paused in a shallow village courtyard, with the women gazing toward the forest and no physical Krishna. The plan's disclosed deviation is present in reference 009: the reference depicts Krishna with gathered gopis and does not show household tasks abandoned; the candidate adds the paused grain, cloth, and vessels required by the stanza plan. The composition follows that plan and does not copy the source's Krishna gathering.

**Character/deity contract and skin samples.** The women's skin reads as warm brown at full size, not orange/copper. All sampled patches are at or below the amendment's approximately 140 ceiling:

| Figure / skin area | Pixel box | Median RGB | Median R−B |
|---|---:|---:|---:|
| Left gopika, cheek | `20×20+276+362` | `171,98,45` | **121** |
| Left gopika, hand/forearm | `18×18+300+465` | `174,97,39` | **131** |
| Standing gopika, cheek | `20×20+482+112` | `187,104,47` | **140** |
| Standing gopika, hand at cloth | `16×16+500+309` | `167,93,44` | **101** |
| Right gopika, cheek | `20×20+795+319` | `185,104,47` | **138** |
| Right gopika, forearm | `20×20+835+574` | `166,87,5` | **131** |

The cheek and forearm colors are warm, earthy brown rather than orange/copper despite their red bias; none exceeds the bound threshold. No Krishna is shown, as the plan calls for.

## S010 — candidate v004, landscape

- **Candidate:** `artifacts/d059/s010/landscape/candidate-v004.png`
- **SHA-256:** `656453bee95a501bd8bacd6be545277a854e6200284a503041e8363256ec0403`
- **Review time:** 2026-12-03T01:38:21Z
- **Verdict: needs-fix**

**Anatomy.** Bhattathiri is a single, connected older devotee with a plausible seated posture and joined hands. The shrine Krishna has one face, two arms, two legs, and attached hands/feet. The memory vignette contains one small Krishna with the gopikas, separately framed. No malformed or duplicated body is apparent. Bhattathiri's joined hands show five fingers on each hand in the prayer pose; the visible foot at the lower right has five toes. The shrine figure's flute hands and both feet show ordinary five-digit anatomy at this scale. The vignette is too small for individual digits to resolve, with no visible digit error.

**Faces.** Bhattathiri's lined, clean-shaven face is coherent; the horizontal ash stripes and central mark match his contract. The shrine Krishna's face is serene, and his small U-shaped namam is explicitly allowed. The three gopika faces in the memory vignette are miniature but individually distinct; none is visibly malformed.

**Hands and feet.** Bhattathiri's joined hands are connected and naturally posed; neither palm has a visible extra or missing digit. The shrine Krishna's hands meet the flute naturally; no visible fused fingers. The vignette's miniature extremities are observations only at native size, and no visible limb is wrong.

**Clothing and cast.** Bhattathiri has the required cream Kerala dhoti, sacred thread, modest prayer beads, ash markings, and small hair tuft. His bare upper torso is ordinary traditional dress, not a defect. The small gopikas wear modest saris. The shrine Krishna has a low band and one upright feather, yellow dhoti, and muted red-orange drape; no tall tiered crown or disallowed forehead mark.

**Text/signature artifacts.** None found in the full mural, temple floor, walls, arch, lamps, or corners.

**Scene and reference fidelity.** Bhattathiri is foregrounded in prayer to the large Guruvayurappan shrine form, while an upper background vignette recalls Krishna among gopikas; both required parts of the closing stanza are present and compositionally distinct. The plan's disclosed deviation is present in reference 010: that photo shows Krishna among gopis but omits Bhattathiri's first-person prayer; the candidate adds Bhattathiri as required by the canonical close. The large temple arch and the remembered scene are readable as shrine and vignette, not a crop of the reference.

**Character/deity contract and skin samples.** Bhattathiri's face and exposed arm read orange/copper at full size. His cheek and arm samples exceed the accepted range. The small vignette gopikas also appear bright orange; their face boxes are small because the figures are miniature, but the color shift is visible:

| Figure / skin area | Pixel box | Median RGB | Median R−B |
|---|---:|---:|---:|
| Bhattathiri, cheek | `20×20+377+414` | `210,119,57` | **153** |
| Bhattathiri, exposed arm | `24×24+329+566` | `221,130,67` | **154** |
| Bhattathiri, joined hands | `18×18+480+512` | `164,74,35` | **129** |
| Left vignette gopika, cheek | `12×12+332+236` | `242,139,57` | **186** |
| Center vignette gopika, cheek | `12×12+416+190` | `241,133,52` | **187** |
| Right vignette gopika, cheek | `12×12+742+231` | `234,134,36` | **194** |

The focal Bhattathiri cheek at `(x=377–396,y=414–433)` is plainly orange/copper and R−B 153; his exposed arm is similarly orange and R−B 154. Both independently fail the plan and amendment threshold. The vignette face medians are much higher and read orange at native size as well. Redraw the human skin toward matte warm brown.

## Recommendation and captain-call inventory

Regenerate S006 and S010 with corrected human skin; S009 passes this independent review against its exact checksum and frozen plan. Do not infer approval from any pass: the pending captain art approval remains the standing state, and all selected artwork remains unapproved. The review itself raises no unresolved captain choice. **Captain-call inventory: empty.**
