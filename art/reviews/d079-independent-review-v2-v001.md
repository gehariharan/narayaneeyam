# D079 independent landscape candidate review

## Scope and method

I independently reviewed the five selected landscape candidates against the byte-frozen final D079 plan, the applicable character and series contracts, the mapped source photos, and the D079 chapter text. This is an independent visual review, not a producer observation and not artwork approval. Every result below is bound to the exact candidate SHA-256 and frozen contract hashes listed here. All five images remain unapproved.

I ran `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d079-review-v2/expected.sha256`; all five lines returned `OK`. I then ran `sha256sum` on each of the 13 frozen plan/contract files and compared each result to its supplied expected digest; all 13 matched. The five candidates are each 1672×941 pixels. I inspected each full candidate at native resolution and made enlarged focus crops for faces, hands, feet, crowded groups, and shrine figures. All crops were written under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/.review-scratch/d079-v2/`; no input image was modified.

For skin checks I sampled skin-only 18×18 pixel patches from the original candidate with ImageMagick crop/export and calculated the median channel values and median R−B from the exported pixels using Python. Coordinates below are original-image pixel coordinates, with (0,0) at top left. The bound plan asks for human skin that reads warm brown, targets R−B 110–130, and rejects orange/copper or values above 145. The bound captain skin ruling permits values up to about 140–145 only when the skin still visibly reads warm brown; values above about 145 fail.

## Contract and source hashes

All values below are the actual SHA-256 values of the files read. All frozen plan/contract values equal the expected values in the task brief.

| Frozen file | SHA-256 |
|---|---|
| `art/plans/d079.json` | `560d16da02500d0aad26585195cc41702f5b31f7d02f87434871c8d2819d1b9d` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama-dwaraka-adult/character-v001.json` | `bb1fab29c4bb31b38bd906b9775eed5522cf734f30c47d20e2782625ff99c25a` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d079-chariot-horses/character-v001.json` | `da68c2713d9a450aeb47ebe9e2b318d5e65399acc1f80df3f032bcb28516b982` |
| `art/bible/characters/d079-royal-groups/character-v001.json` | `48604d2123ec4d842a3ad6f3bb912395077ad5dc3d6db93d64a32c8d4db7325e` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/rukmi-d079/character-v001.json` | `87f657939867de440baee11facb02412fb90a42eae50133f1bc24e37884ddf33` |
| `art/bible/characters/rukmini-d079/character-v001.json` | `f86fa85e0c0ebfc27e815ae1c224fe809093caef7709189dba065d06bf355315` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/characters/uma-d029/character.json` | `10a67fe2054d31325697e899df1f9905700e4145fed6acf4a9c8bb7ed10e8d03` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

Source-file hashes:

- `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/content/sources/d079/reference-map.json`: `f21a9415351aa9cfcd4f06f896820e5d518fbde23f6e66ac32e5768a0b433fd1`.
- The requested `/content/sources/d079/photo-captions.txt` does not exist. The caption file mapped by the plan and present with the intake photos is `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/intake/D079/photo-captions.txt`, SHA-256 `5f62b1bb6ee99dd10fa11b6b10022b14dd6df66a35752852d7575110bbcd772a`.
- The hashes of the five numbered reference photos (`003.jpg`, `005.jpg`, `006.jpg`, `008.jpg`, `012.jpg`) match their entries in `content/sources/d079/reference-map.json`.

Reference mapping evidence is `reference-map.json` lines 34, 56, 67, 89, and 133 respectively. The final-plan stanza entries begin at lines 160, 265, 317, 422, and 629. Corresponding sourced chapter entries are `content/daskams/d079.json` lines 50, 84, 101, 135, and 203. The plan itself binds caption anchors at those entries to `intake/D079/photo-captions.txt`.

## Candidate findings

### Stanza 3 — `candidate-v005.png`

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/artifacts/d079/s003/landscape/candidate-v005.png`
- Verified SHA-256: `e12f5f70e30ec30919c7fad2c4be0f87349d8bbe86f73d19f46fde63619f2160`
- Finished inspection: `2026-12-05T03:53:32Z`
- **Anatomy:** Rukmini’s body and limbs connect naturally. The two visible feet are fully in frame and show five toes each. The visible hand under the offering tray shows five digits; the other hand is obscured by the tray and flowers. The small Shiva/Uma shrine forms are intentionally miniature; fingers and toes are too small to resolve and no visible anatomy is wrong.
- **Faces:** Rukmini, the two guards, and attendants have distinct, readable faces. The small shrine presents one Shiva and one Uma figure, each appearing single-headed and two-armed. No malformed or duplicated face is visible.
- **Hands/feet:** No extra, missing, fused, or detached digit is visible in the enlarged Rukmini hand and foot crops. The attendants’ hands support their bowls; no visible hand defect.
- **Clothing and cast:** Bridal maroon sari, veil, flowers, and painted ochre-gold bridal ornaments are modest and consistent with Rukmini’s contract. Two armed guards, two offering attendants, and the shrine are secondary to Rukmini. No exposed skin beyond ordinary dress.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including at the ground and image corners.
- **Scene and reference fidelity:** The sunrise departure from the palace toward a nearby temple is clear; the guards are separated and Rukmini remains the focal action. Mapped `003.jpg` is only partially aligned: it shows richly dressed Rukmini in a palace/temple passage, while guards and departure are unclear. The candidate follows the plan’s canonical departure scene and adds the required distant shrine forms.
- **Character/deity contract:** Rukmini’s skin reads orange/copper rather than warm brown. A skin-only patch at `(1010,380)`, size 18×18, has median RGB `(203,111,54)` and median R−B **149**. That exceeds the bound ceiling and is visibly orange on her exposed forearm/face; this is a genuine full-image-visible color defect. The Shiva/Uma forms are secondary, single-headed and two-armed at the visible scale.
- **Verdict: needs-fix.** Skin color fails at the visible Rukmini face/arm regions; the rest of the scene has no observed defect.

### Stanza 5 — `candidate-v005.png`

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/artifacts/d079/s005/landscape/candidate-v005.png`
- Verified SHA-256: `256fda6469cdfabfac28efc0b8941cb25350c92327f14cf4482caba5178750eb`
- Finished inspection: `2026-12-05T03:54:44Z`
- **Anatomy:** Rukmini and Krishna each have one face, two attached arms, and two legs; proportions and connections look natural. Rukmini’s single visible foot is fully shown with five toes; Krishna’s two visible feet each show five toes. No main limb is cut off.
- **Faces:** Rukmini, Krishna, and the three watching royals have clear faces without visible deformation or duplication. Krishna’s forehead is bare.
- **Hands/feet:** Rukmini’s hanging open hand shows five digits; her other hand rests at the waist and is not presented as an open hand. Krishna’s hands are clasped at his waist; the enlarged crop shows connected overlapping hands without a visible digit defect. Krishna’s feet are complete and countable.
- **Clothing and cast:** Rukmini’s maroon sari and green blouse are modest; the three distinct kings watch from one side. Krishna waits apart on the other side. Krishna’s low circlet and single upright peacock feather are within contract. His upper torso is uncovered beneath a shoulder cloth; this is ordinary traditional male dress and an observation under the review rule, although the character file describes his Dwaraka attire as fully covering. His skin is deep indigo-blue; a skin-only patch at `(1380,300)`, size 18×18, has median RGB `(45,83,149)` and blue−red **104**, above the contract minimum of 40.
- **Text/signature artifacts:** No text, signature, logo, watermark, or ground/corner artifact is visible.
- **Scene and reference fidelity:** The candidate clearly shows Rukmini emerging from the temple, a small group of kings watching from the left, and Krishna waiting quietly apart on the right. The plan’s disclosed reference mismatch is present: mapped `005.jpg` is a solo temple portrait of Rukmini holding a lamp and omits the kings and waiting Krishna. The candidate follows the canonical plan instead.
- **Character/deity contract:** Rukmini’s skin is visibly orange/copper. A skin-only cheek patch at `(850,235)`, size 18×18, has median RGB `(230,119,43)` and median R−B **187**. The face is a prominent focal feature and fails the warm-brown rule.
- **Verdict: needs-fix.** The orange/copper Rukmini skin is visible at full-image scale and exceeds the bound threshold. The reference mismatch itself is disclosed and is not a defect in this candidate.

### Stanza 6 — `candidate-v005.png`

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/artifacts/d079/s006/landscape/candidate-v005.png`
- Verified SHA-256: `6eccb088bfbba8fdf9257444ef7e84e74ecb195e5cc231993fb4a809b95f62b1`
- Finished inspection: `2026-12-05T03:56:42Z`
- **Anatomy:** Rukmini and Krishna each have two attached arms and legs and one face. Their full bodies remain in frame. The five kings form a distinct middle-distance group without visible fused or duplicated bodies. Rukmini’s two feet are visible with five toes each; Krishna’s two feet are visible with five toes each.
- **Faces:** Rukmini and Krishna’s expressions and opposite-side positioning make the exchanged sidelong glance readable. Krishna’s forehead is bare; no extra forehead mark is visible. The kings’ faces are small but individually discernible.
- **Hands/feet:** Krishna’s raised open palm has one thumb and four fingers. His relaxed hand at his side has five visible digits. Rukmini’s hands meet over the garland; the enlarged crop shows the fingers overlapping naturally without an extra or missing digit. No visible foot defect.
- **Clothing and cast:** Rukmini’s maroon sari and green blouse are modest. Krishna wears a low circlet with one upright peacock feather and restrained painted ochre-gold ornaments. His upper torso is uncovered beneath the shoulder cloth, an ordinary traditional-dress observation under the review gate despite the character file’s fully-covering costume description. Krishna’s deep indigo-blue skin passes: a skin-only patch at `(1430,210)`, size 18×18, has median RGB `(47,66,136.5)` and blue−red **89**, above the minimum of 40.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or corner/ground artifact is visible.
- **Scene and reference fidelity:** The image shows Rukmini and Krishna at opposite sides of a temple threshold and a small group of watching kings in the middle distance. The plan’s disclosed reference mismatch is present: mapped `006.jpg` is a close private couple scene and omits the assembly and sidelong glance. The candidate follows the canonical scene plan.
- **Character/deity contract:** Rukmini’s skin is orange/copper rather than warm brown. A skin-only cheek patch at `(270,205)`, size 18×18, has median RGB `(222.5,111,36)` and median R−B **185**. This focal face visibly fails the bound palette rule.
- **Verdict: needs-fix.** The orange/copper Rukmini skin is prominent and exceeds the bound threshold. The disclosed photo mismatch is not itself a defect.

### Stanza 8 — `candidate-v004.png`

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/artifacts/d079/s008/landscape/candidate-v004.png`
- Verified SHA-256: `9fe70bfe8a14a44d878acee51dfe9aa324ab742842b61e54ebc3b78d87682024`
- Finished inspection: `2026-12-05T03:58:09Z`
- **Anatomy:** Krishna and Balarama each have two attached arms and legs and one face. Their main limbs and feet are completely in frame. Krishna’s feet each show five toes. The Yadava defenders and kneeling kings are distinct people; no fused bodies, extra limbs, or visible duplicate figure is apparent. The kneeling kings’ small digits are not resolvable at native size and no visible defect appears.
- **Faces:** Krishna is calm; Balarama and the other defenders have distinct faces. No malformed face or undisclosed forehead mark is visible on Krishna.
- **Hands/feet:** Krishna’s two hands rest at his waist; each enlarged hand shows a thumb and four fingers. Balarama’s hands grip the mace shaft; the overlapping grip is connected and has no visible extra digit. Krishna’s two feet are complete. No main extremity is cut off.
- **Clothing and cast:** Krishna has deep matte indigo-blue skin, one low circlet and one upright feather. A skin-only patch at `(500,300)`, size 18×18, has median RGB `(46,88,156)` and blue−red **110**, above the contract minimum of 40. Balarama and the defenders’ sampled skin reads warm brown: patch `(700,310)`, size 18×18, median RGB `(178,98,41.5)`, median R−B **112**. Traditional dhotis, shoulder cloths, modest painted ornaments, and weapons are in keeping with the cast. Krishna’s uncovered upper torso is ordinary traditional male dress under the review rule.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or ground/corner artifact is visible.
- **Scene and reference fidelity:** The restrained skirmish aftermath is legible: Krishna remains composed in the foreground, Balarama and defenders hold a line, and defeated kings lower themselves with weapons on the ground. No gore or literal dogs appear. The disclosed mismatch is present: mapped `008.jpg` depicts the chariot abduction associated with stanza 7, rather than the stanza 8 fight. The candidate follows the plan and canonical scene.
- **Character/deity contract:** Krishna’s blue tone, single head, two arms, low crown/feather, and bare forehead conform. Sampled human skin reads warm brown and is within the bound range. No other contract defect was observed.
- **Verdict: pass.** No genuine viewer-visible defect was found. The mapped photo mismatch is explicitly disclosed by the plan and the candidate correctly follows the stanza 8 scene.

### Stanza 12 — `candidate-v004.png`

- Candidate: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/artifacts/d079/s012/landscape/candidate-v004.png`
- Verified SHA-256: `b842ccaac40cb3ea59b8005361cc61806a08e08f8d179b298ba7347353e81369`
- Finished inspection: `2026-12-05T04:02:11Z`
- **Anatomy:** Bhattathiri sits supported in the foreground; Krishna and Rukmini sit together as one physical pair. The adults have one face and two attached arms each. Krishna’s two feet and Rukmini’s two feet remain in frame; each shows five toes. Bhattathiri’s visible foot has five toes; his other foot is tucked beneath his seated posture. No fused or duplicated figure is visible.
- **Faces:** Bhattathiri is older and clean-shaven, with the disclosed small hair tuft, three horizontal sacred-ash stripes, and central forehead mark. Krishna’s forehead is bare. Rukmini has no visible forehead mark beyond her hair ornament. Faces are distinct and not malformed.
- **Hands/feet:** Krishna’s open gesturing hand has one thumb and four fingers; his other hand rests on Rukmini’s shoulder with five visible digits. Rukmini’s hands rest together on her lap; visible fingers are connected with no digit error. Bhattathiri’s joined prayer hands show five fingers on each hand. No main extremity is cut off.
- **Clothing and cast:** Bhattathiri wears the contract’s simple cream dhoti and prayer beads; his cane and supported seated posture preserve dignity. Rukmini’s covered maroon sari and green blouse are modest. Krishna’s painted ornaments are ochre-gold and restrained; his upper torso is uncovered beneath the shoulder cloth, an ordinary traditional-dress observation under the review rule. Krishna’s blue skin passes: a skin-only patch at `(1050,330)`, size 18×18, has median RGB `(26,77,164)` and blue−red **140**. Rukmini’s skin reads warm brown: patch `(1290,220)`, size 18×18, median RGB `(183,94,45)`, R−B **138**, acceptable under the bound captain tolerance because it still visibly reads brown. Bhattathiri’s cheek patch at `(390,390)`, size 18×18, has median RGB `(191,99,43)` and R−B **148**; it reads orange/copper and is above the bound ceiling.
- **Text/signature artifacts:** No readable text, manuscript marks, signature, logo, watermark, or corner/ground artifact is visible.
- **Scene and reference fidelity:** The candidate places the praying poet in the near foreground and Krishna with Rukmini in the background, as required. The disclosed partial mismatch is present: mapped `012.jpg` shows Krishna comforting Rukmini but omits Bhattathiri’s concluding prayer. The candidate adds the required prayer scene.
- **Character/deity contract:** Bhattathiri’s identity markers and devotional posture match his contract, but his skin sample is above the allowed bound and visibly copper-orange. Krishna’s blue tone, low crown/feather and bare forehead conform; Rukmini’s measured skin remains visibly warm brown.
- **Verdict: needs-fix.** Bhattathiri’s focal face is orange/copper and has median R−B 148, above the bound ceiling. The disclosed reference mismatch is not itself a defect.

## Recommendation and approval state

Keep the candidates unapproved. Request a new version for stanzas 3, 5, and 6 addressing the warm-brown Rukmini palette, and for stanza 12 addressing Bhattathiri’s warm-brown palette. Stanza 8 passes this independent review on the exact checksum above. This report makes no approval decision and does not update `art/approved/` or any master checksum.

Captain-call inventory attestation: empty. The pending captain art approval remains the standing state; this review raises no captain call.
