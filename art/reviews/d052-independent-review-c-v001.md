# D052 landscape lead review — independent exact-checksum review

## Scope and result

I independently inspected the ten selected landscape candidates for dasakam 52 against the frozen plan, frozen series/character contracts, each mapped numbered reference photo, and the source captions. Each candidate was viewed separately at native resolution and in focused scratch crops. Scratch images are only under this worktree at .review-scratch/d052-review-c/. No candidate, master, plan, contract, source text, intake item, approval manifest, or project file was changed.

**Verdicts:** pass — stanzas 2, 8, 9, 10; uncertain — stanzas 4, 5, 6; needs-fix — stanzas 1, 3, 7. Every verdict is bound to its candidate SHA-256 below and the exact plan SHA-256 0dc978e70d589b58a5c52e4f82cd5524ce147bd8c280b1370d62b577c66552a0. None of these findings approves artwork. All candidates remain unapproved.

## Integrity, mapping, and method

I ran the mandated command against the supplied checksum file, exactly as provided:

    sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d052-review-c/expected.sha256

All 26 entries returned OK: ten candidates, reference-map.json, photo-captions.txt, and fourteen listed frozen contract files. I separately recorded the actual frozen plan and all series/character file hashes below; each matched its expected digest.

The plan maps photo 001 through 010 to stanzas 1 through 10 (plan rows at art/plans/d052.json:64, 122, 175, 228, 282, 335, 390, 442, 496, 549; reference-map rows at content/sources/d052/reference-map.json:26, 41, 56, 71, 86, 101, 116, 131, 146, 161). The mapped files are intake/D052/001.jpg through 010.jpg. All ten matching OneDrive files were present and had the same SHA-256 as their intake counterparts. The two nostanza files are text/script pages, not scene images; no stanza is left without a numbered scene reference. I viewed the ten numbered photos individually. Where the plan identifies a partial or thematic source, that disclosed deviation is present and the candidate is judged against the canonical plan as instructed.

Source metadata actually read:
- content/sources/d052/reference-map.json — SHA-256 5960c2a44d4ac2dbdfe8500829309df1a9e0c5c1ef590313bbdce8e7761a8e6
- intake/D052/photo-captions.txt — SHA-256 4c8bce6fb21a14901a80009ed95e7054d1d0310c0aa286791a39463740561b91

The ten candidates are 1670–1672 by 941–942 pixels. I inspected full images and enlarged detail crops, including faces, main-figure hands and feet, group joins, Brahma’s heads/arms, Shesha’s body/hoods, and image corners/ground/water. No candidate contains readable text, signature, logo, or watermark. Manuscript-like strokes in scene objects are not legible writing. Skin measurements use ImageMagick channel medians on 20×20 pixel skin-only patches; coordinates use the candidate’s top-left origin, and R−B is in 8-bit channel values. Measurements support the visual judgment; they do not replace it. Commands run included identify -format '%f %wx%h\n' on each candidate, sha256sum -c on the supplied expected.sha256 file, sha256sum on each frozen contract, and magick crop/channel-median calls such as magick candidate-v014.png -crop 20x20+1335+130 +repage -channel R -separate -format '%[fx:round(median*255)]' info: (repeated for G and B). Detail crops were written with magick to absolute paths under this worktree’s .review-scratch/d052-review-c/ and viewed separately. The expected-file check returned OK for every line; candidate dimensions are recorded above.

## Exact contract hashes

All values below are the SHA-256 of the exact frozen bytes read for this review. Paths are relative to /home/gehariharan/firstmate-narayaneeyam-mate/data/d052-production/review-contract-c/.

| Contract file | Actual SHA-256 |
|---|---|
| art/plans/d052.json | 0dc978e70d589b58a5c52e4f82cd5524ce147bd8c280b1370d62b577c66552a0 |
| art/bible/series.json | cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa |
| art/bible/characters/adishesha/character.json | d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c |
| art/bible/characters/brahma/character.json | 839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389 |
| art/bible/characters/d027-vishnu/character.json | 65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24 |
| art/bible/characters/d072-balarama-vraja-youth/character.json | d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc |
| art/bible/characters/gopikas/character.json | a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665 |
| art/bible/characters/krishna-vrindavan-youth/character.json | bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d |
| art/bible/characters/lakshmi/character.json | 541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c |
| art/bible/characters/sages/character.json | 4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c |
| art/bible/characters/vraja-boys/character.json | 70cedf227d0ad65abc880fa42062a4aa38e8d2f9e08f21d14fee619e5914ee53 |
| art/bible/characters/vraja-cattle/character.json | 38422f6861aaca040d43d24a0c89b8413893b80bf4a077c2906c89012f291361 |
| art/bible/characters/krishna-vrindavan-youth/character-v002.json | eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454 |
| art/bible/series-amendment-v001.json | 1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476 |

Contract details used include Krishna v002 skin/headwear/forehead rules (character-v002.json:8, 49, 54–55, 70), Brahma’s four-head/four-arm and rose-ochre rules (brahma/character.json:22–29, 33–40), D027 Vishnu’s four-arm and restrained-ornament rules (d027-vishnu/character.json:13–27), Shesha’s continuous couch and connected odd hood fan (adishesha/character.json:17–25), ordinary-cattle anatomy (vraja-cattle/character.json:13–24), and the scene-specific contract text in the remaining listed files.

## Candidate-by-candidate findings

### Stanza 1 — candidate-v014.png, 1672×941
- **Version / checksum:** v014 — 07dec3ec4665f9f790c078e42b0bed633dc73df5a15f2925a1f2512894e30f7e
- **UTC review time:** 2026-11-28T20:27:27Z
- **Anatomy:** One Krishna with ordinary two-arm/two-leg anatomy; cattle are distinct and bovine-shaped. Brahma has four heads total (three visible) and four attached arms. The swan is complete within frame.
- **Faces:** Krishna’s face is proportionate. A thin pale vertical mark at approximately x=488–520, y=145–210 is not a small U-shaped namam. Brahma’s face reads orange rather than the contracted muted rose-ochre. A skin-only 20×20 patch at x=1335, y=130 measured RGB [198,116,68], R−B=130; the visible orange cast is the defect even though the numeric difference is below 145.
- **Hands / feet:** Krishna’s two visible hands each show a thumb and four fingers. Near foot shows five toe forms; side-on far foot shows four distinct toe ends, with a fifth not confirmable. Brahma’s attribute grips obscure some digits, but I see no fused hand.
- **Clothing and cast:** Modest pastoral clothing and restrained Krishna ornaments; no instrument or musical action. Cattle remain distinct.
- **Text / signature artifacts:** No readable text or corner/ground/water signature or watermark. The palm-leaf object has non-legible painted strokes only.
- **Scene and reference fidelity:** The disclosed deviation is present: photo 001 is a thematic image of Brahma on a swan, not the concealment scene. The candidate follows the plan by showing the start of calf concealment, Krishna at left-middle, and Brahma with the complete swan at right.
- **Character / deity contract:** The forehead stroke and orange-reading Brahma skin violate the bound plan/character contracts. Krishna’s dark blue appearance and Brahma’s head/arm count otherwise match.
- **Verdict: needs-fix.** The pale non-U forehead stroke and orange-reading Brahma face are visible defects. The far-foot toe count is also not fully confirmable.

### Stanza 2 — candidate-v002.png, 1672×941
- **Version / checksum:** v002 — cd88f130767f7e1082717cee96497995d82779a2b2e2970626155013cf315374
- **UTC review time:** 2026-11-28T20:27:28Z
- **Anatomy:** Single youthful Krishna, no duplicate bodies; nearby cattle have distinct heads and legs. The three distant cave boys are miniature at this image’s pixel size; their small digits are not resolvable and nothing visible at that scale is wrong.
- **Faces:** Krishna’s face is clean and the forehead is bare. No malformed or duplicated face.
- **Hands / feet:** The extended open hand shows one thumb and four fingers. The rice-ball grip is naturally closed around the food. Both visible feet show five toe forms.
- **Clothing and cast:** Traditional modest dhoti and shawl; no exposed or sexualized framing. Nearby animals read as ordinary cattle, not divine cattle.
- **Text / signature artifacts:** None visible.
- **Scene and reference fidelity:** Photo 002 shows Brahma over boys in a cave and omits Krishna and the calves. That partial-reference deviation is disclosed and present; the candidate adds the planned single Krishna searching with half-eaten rice and keeps cave boys far in the background.
- **Character / deity contract:** Krishna’s deep matte blue skin, low band and single feather fit v002; no uncontracted mark or ornament. The cave figures are too small for a reliable skin-only patch.
- **Verdict: pass.**

### Stanza 3 — candidate-v006.png, 1672×941
- **Version / checksum:** v006 — 0664a92e3d2bf21392563a03dd9881ec5866af023a4d7bdae596929a243f75fc
- **UTC review time:** 2026-11-28T20:27:28Z
- **Anatomy:** One clearly singular blue Krishna, three distinct boys and distinct cattle/calves; no duplicated or fused person. No visible animal with an extra or missing leg.
- **Faces:** The boys’ faces are distinct. Krishna has a pale curved forehead stroke at approximately x=505–535, y=145–180; it is not a small U-shaped namam.
- **Hands / feet:** Krishna’s open hand shows one thumb and four fingers. The flute hand is closed around the instrument; no malformed grip is visible. One foot has five toe forms; the side-on trailing foot has four clear toe ends and the fifth is not separately confirmable.
- **Clothing and cast:** Boys wear simple wraps; bare upper torsos are ordinary traditional dress. No sexualized framing.
- **Text / signature artifacts:** None visible in foliage, ground, or corners.
- **Scene and reference fidelity:** The disclosed deviation is present: photo 003 is a glossy multi-form devotional assembly without a clear evening return or readable calf group. The candidate follows the canonical plan with one Krishna, distinct boys/calves, late light, and a village return path.
- **Character / deity contract:** Sampled boy cheek at x=230, y=245 measured RGB [166,102,51], R−B=115; it reads warm brown. Krishna is deep blue and singular. The forehead stroke violates the explicit v002 rule.
- **Verdict: needs-fix.** The non-U forehead mark is visible at native size and conflicts with the contract.

### Stanza 4 — candidate-v009.png, 1670×942
- **Version / checksum:** v009 — 6e92f96bcc9842d07ead7a2550ba516a9539d0a65a3dbedc9d68fffd6f538417
- **UTC review time:** 2026-11-28T20:27:28Z
- **Anatomy:** Distinct mothers, boys, cows and calves; no fused bodies or duplicated people/animals. Krishna has ordinary two-arm anatomy.
- **Faces:** Faces are individually formed and legible; Krishna’s forehead is bare.
- **Hands / feet:** Both open Krishna hands show a thumb and four fingers. One Krishna foot shows five toe forms; the side-facing foot has four clearly separated toe forms and a fifth is not resolved in the enlarged native crop around x=800–1040, y=790–930.
- **Clothing and cast:** Modest village saris and wraps. The women’s covered dress is traditional and not sexualized. Cows nuzzle calves.
- **Text / signature artifacts:** None visible.
- **Scene and reference fidelity:** Photo 004 directly shows boys and calves received by women/cows; that correspondence is present in the candidate’s different full-bleed arrangement.
- **Character / deity contract:** Mother patch x=176, y=375 measured RGB [156,92,40], R−B=116; boy patch x=540, y=405 measured [178,105,48], R−B=130. Both read warm brown. Krishna remains blue with the expected youth identity.
- **Verdict: uncertain.** The side-on Krishna foot has an ambiguous four-versus-five toe count; I cannot confirm a defect, so it is not a pass.

### Stanza 5 — candidate-v003.png, 1672×941
- **Version / checksum:** v003 — 3877576ba175951d8ecec7a6475929cc910ad133db3b163c720144b4f4218f60
- **UTC review time:** 2026-11-28T20:27:28Z
- **Anatomy:** One Krishna, one mother, one cow and one calf; bodies and joins are coherent. The mother’s hand rests across Krishna’s shoulder without a fused arm.
- **Faces:** Both faces are legible and natural; Krishna has a bare forehead.
- **Hands / feet:** The mother’s visible hand has five digits; Krishna’s hanging hand is relaxed with five visible digits. Near foot shows five toe forms. In the enlarged far-foot crop at approximately x=930–1110, y=820–920, four toe forms are distinct and a fifth is not confirmable.
- **Clothing and cast:** The mother wears a traditional sari/blouse; the visible midriff is ordinary sari styling, not sexualized framing. The cow nuzzles its calf.
- **Text / signature artifacts:** None visible in the tree, ground, or corners.
- **Scene and reference fidelity:** Photo 005 supports the affection theme but is not the same composition. The candidate shows one mother embracing Krishna as her child and the cow/calf pair nearby, matching the planned intimate moment.
- **Character / deity contract:** Mother cheek patch x=1190, y=245 measured RGB [182,117,63], R−B=119; it reads warm brown. Krishna is singular, blue, youthful, and has no forehead mark.
- **Verdict: uncertain.** Four toe ends are visible on the side-on far foot; the fifth may be overlapped or absent. This is a main-figure foot, not a miniature detail.

### Stanza 6 — candidate-v007.png, 1672×941
- **Version / checksum:** v007 — fa87641ef101d50929742efabe5df8f9ddf3c77b1b6789a2882184424592c62d
- **UTC review time:** 2026-11-28T20:27:28Z
- **Anatomy:** Balarama is a distinct youthful two-arm figure. Krishna is singular with two attached arms; the boys and cattle are separate.
- **Faces:** Krishna and Balarama have distinct, natural faces; Krishna has no forehead mark. Balarama’s face is not a duplicate of Krishna.
- **Hands / feet:** Main figures’ hands are folded/posed rather than open; no fused fingers are visible. Both Balarama feet show five toe forms. Krishna’s near foot shows five; the side-on far foot has four distinct toe ends with a fifth not separately resolved.
- **Clothing and cast:** Balarama wears restrained blue cloth and ordinary ornament; Krishna’s small ochre ornaments are within the stated allowed style. Bare male torsos are ordinary traditional dress. The background mother/cow welcomes a calf.
- **Text / signature artifacts:** None visible.
- **Scene and reference fidelity:** Photo 006 is a general reunion and does not visually distinguish Balarama’s year-end realization; this disclosed limitation is present. Here Balarama’s contemplative pose makes that realization legible.
- **Character / deity contract:** Balarama cheek patch x=230, y=180 measured RGB [171,103,54], R−B=117; it reads natural warm brown. Krishna remains deep blue. A small earlobe ornament is restrained and does not exceed the supplied young-Krishna ornament rule.
- **Verdict: uncertain.** The far Krishna foot’s fifth toe is ambiguous in the enlarged crop; I see no definite malformed limb.

### Stanza 7 — candidate-v004.png, 1672×941
- **Version / checksum:** v004 — fe77f96f800dd833645043af00a5ae1ee3cf6c4a7015a0e4fd7751d347c929b1
- **UTC review time:** 2026-11-28T20:27:28Z
- **Anatomy:** One Narayana with exactly four attached arms; the extra arms belong to the planned divine vision, not narrative Krishna. Brahma has four heads total (three shown) and four attached arms. The seated boys and cattle are distinct.
- **Faces:** Narayana’s face is serene. Brahma’s heads are separate, with no merged facial features.
- **Hands / feet:** Narayana’s open lotus hand shows one thumb and four fingers; remaining hands hold distinct attributes. Feet are inside frame; the side-facing foot has an ambiguous toe count in the native crop. Brahma’s attribute grips are not visibly malformed.
- **Clothing and cast:** Boys’ wraps are modest. Narayana is dressed as a divine figure.
- **Text / signature artifacts:** None visible.
- **Scene and reference fidelity:** Photo 007 is a broad devotional image and does not clearly show Brahma’s year-end recognition; the plan’s representative single-Narayana vision is present, with Brahma watching among the pastoral group.
- **Character / deity contract:** Boy cheek patch x=370, y=665 measured RGB [188,120,71], R−B=117; it reads warm brown. Narayana’s jewelry at approximately x=505–715, y=75–430 (high jeweled crown/diadem, multiple heavy necklace strands and chest medallion, large jeweled armlets and broad ornamented belt) reads as palace-like regalia rather than the plan’s restrained ochre ornaments and D027’s restrained sacred ornament. This is a visible, prominent contract mismatch.
- **Verdict: needs-fix.** The divine vision is over-adorned in the central focal area; the discrepancy is noticeable in the full image.

### Stanza 8 — candidate-v006.png, 1670×941
- **Version / checksum:** v006 — 152199517d0a28c2a6854982867f3c4de2268f90d7568f7e08c25c20c728ff13
- **UTC review time:** 2026-11-28T20:27:28Z
- **Anatomy:** One reclining Narayana with four attached arms, on one continuous Shesha body. The seven connected hoods form an orderly odd-numbered fan. Lakshmi has two arms; Brahma shows three faces with the fourth turned behind, and four attached arms; the sages are distinct.
- **Faces:** Narayana, Lakshmi, Brahma and the sages have legible, non-duplicated faces. No malformed face visible.
- **Hands / feet:** Narayana’s four arms are distinct and hold/position attributes without fused limbs. Lakshmi’s two hands are distinct; one attends the feet. Narayana’s visible toes are partly overlapped by Lakshmi’s attending hand, with no visible malformed toe. The sages’ small joined hands are too small for digit checks and show no visible error.
- **Clothing and cast:** Traditional deity garments and ascetic cloth; no exposed or sexualized framing. The Shesha body is calm and continuous, not aggressive.
- **Text / signature artifacts:** No candidate lettering or signature. The reference photo’s signature is not reproduced.
- **Scene and reference fidelity:** Photo 008 directly shows reclining Narayana, Lakshmi at his feet and Brahma on a lotus; its sages are not prominent. The candidate includes the planned distinct worshipping sages.
- **Character / deity contract:** Lakshmi patch x=1060, y=470 measured RGB [198,123,70], R−B=128, natural golden-brown. Sage patch x=1430, y=390 measured [108,81,61], R−B=47, warm dark brown. The reclining form, connected Shesha couch and deity anatomy fit the contracts.
- **Verdict: pass.**

### Stanza 9 — candidate-v004.png, 1671×941
- **Version / checksum:** v004 — 3074548796173cc800b7866018c4f865793b15412ef78e130b720464be502eab
- **UTC review time:** 2026-11-28T20:27:28Z
- **Anatomy:** Brahma has four heads total (three visible) and four attached arms. Krishna is a single two-arm youth. The repeating lotus forms are motifs, not cloned deity bodies.
- **Faces:** Krishna and Brahma are distinct and well-formed; Krishna’s forehead is bare.
- **Hands / feet:** Krishna’s raised open hand has one thumb and four fingers; the other hand holds the half-eaten rice. Both visible feet show five toe forms. Brahma’s four hands are attached and hold separate attributes.
- **Clothing and cast:** Modest traditional clothing and restrained Krishna ornaments; no sexualized framing.
- **Text / signature artifacts:** No writing or signature in the lotus echoes, ground, or corners.
- **Scene and reference fidelity:** Photo 009 reads as a pastoral meal and does not clearly show Brahma or the receding Narayana vision. The disclosed deviation is present; the candidate follows the plan with one Krishna, half-eaten rice, Brahma, and ordered lotus echoes without rays or duplicate bodies.
- **Character / deity contract:** Brahma cheek patch x=320, y=285 measured RGB [186,99,67], R−B=119; it reads muted rose-ochre rather than orange. Krishna’s low band and single feather are not a tall crown; no non-U forehead mark is present.
- **Verdict: pass.**

### Stanza 10 — candidate-v009.png, 1672×941
- **Version / checksum:** v009 — 5c70ffdfd27ad4c4eaa930a87316078322261180e1af5b5f5939caa8bd87a883
- **UTC review time:** 2026-11-28T20:27:28Z
- **Anatomy:** Krishna is singular with ordinary two-arm/two-leg anatomy. Boys, calves and cows are distinct. Brahma has four heads total (three visible) and four separate attached arms.
- **Faces:** Faces are legible, with no duplicates or malformed features. Krishna’s forehead is bare.
- **Hands / feet:** Krishna’s open hand has one thumb and four fingers; his other hand carries the flute. Both visible feet show five toe forms. Brahma’s four attribute hands are attached.
- **Clothing and cast:** Simple cowherd wraps, traditional dress, and no sexualized framing. Brahma is seated at the far edge with his heads lowered toward the returning group, reading as a subdued witness.
- **Text / signature artifacts:** None visible.
- **Scene and reference fidelity:** Photo 010 depicts Brahma bowing but omits the restored herd/homecoming; that disclosed limitation is present. The candidate puts the joyful return and village path in the foreground and Brahma at the edge.
- **Character / deity contract:** Boy cheek patch x=185, y=270 measured RGB [177,108,53], R−B=124; second boy patch x=375, y=305 measured [172,104,50], R−B=122. Both read warm brown. Krishna’s identity markers and blue skin fit v002.
- **Verdict: pass.**

## Recommendation and approval boundary

Proceed only with pass candidates as visually cleared for this independent review gate. Redraw/review stanzas 1, 3, and 7; reinspect exact toe detail before clearing stanzas 4, 5, and 6. This is a review recommendation, not an artwork approval. No checksum or review evidence here authorizes changing art/approved/d052.json.

Captain-call inventory for this review: empty. The pending captain art approval remains the standing state and is not a new decision raised by this review.

