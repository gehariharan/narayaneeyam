# D059 independent landscape review

Reviewed five selected landscape candidates individually at native size (1672 × 941) and in focused crops. The verdicts below bind only to the listed candidate SHA-256 and to the frozen plan and character contracts listed here. I made no changes to candidates, sources, contracts, or approvals. Crops and inspection scratch files are under `.review-scratch/d059-review-c/` in the review worktree. All reviewed art remains unapproved.

Review time recorded for each image: **2026-12-03 02:17 UTC**.

## Integrity and evidence

- Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d059-review-c/expected.sha256'`; all five candidate lines reported `OK`.
- The frozen contract hashes below were measured with `sha256sum`; each equals the expected value in the task brief.
- The source files `content/sources/d059/reference-map.json` and the chapter caption file were also hashed. The requested `content/sources/d059/photo-captions.txt` does not exist in checkout 1; the actual raw captions are in `intake/D059/photo-captions.txt`, and that is the file hashed and read here.
- Selected references were checked against the reference map's recorded hashes and matched. Stanza-to-reference entries are at `content/sources/d059/reference-map.json:12,23,67,78,111`; the corresponding canonical stanza entries are at `content/daskams/d059.json:16,33,101,118,169`.
- Plan entries and their relevant compositions: frozen `art/plans/d059.json:55` (s1), `:107` (s2), `:316` (s6), `:366` (s7), and `:520` (s10). Relevant composition requirements are at `:72`, `:126`, `:332`, `:385`, and `:539` respectively. In particular, the plan explicitly says the s2 photo is a flute scene rather than the departure moment (`:122`), the s6 photo shows Krishna physically present while the plan calls for a remembered hand-and-feet motif (`:330`), the s7 photo includes gopikas instead of the planned apsaras (`:380`), and the s10 photo omits Bhattathiri's prayer (`:534`).
- Character clauses consulted include gopika skin and group rules in frozen `characters/gopikas/character.json:16-27`; Krishna skin, forehead, costume and anatomy in `characters/krishna-vrindavan-youth/character-v002.json:6-24,54-64`; apsara rules in `characters/apsaras/character.json:12-22`; and Bhattathiri's skin and identity in `characters/bhattathiri/character.json:16-31`. The series palette and skin limits are in frozen `art/bible/series.json` and its bound amendment `art/bible/series-amendment-v001.json`.
- Inspected each complete candidate and its mapped photo with `view_image`; inspected enlarged crops made with `magick input -crop ... +repage absolute-output.png`. All crop outputs were directed to the review worktree scratch directory. Dimensions came from `identify`. For skin, I used `magick input -crop 16x16+X+Y +repage -channel RGB -separate -format '%[fx:median]' info:` and calculated median R minus median B from those channel medians. These are skin-only patches, not mixed-color samples.

### Frozen contract file hashes

| File read | SHA-256 |
| --- | --- |
| `art/plans/d059.json` | `3219f4b4754fcb04ada8d5a100ce95040b878119407127875f04f1779ef05c55` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/apsaras/character.json` | `7cb70047c6f0788f396556702e428409ca82ff6bd51eb289d423fc9eabf1a6cc` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/vraja-cattle/character.json` | `38422f6861aaca040d43d24a0c89b8413893b80bf4a077c2906c89012f291361` |

### Source hashes and selected reference files

- `content/sources/d059/reference-map.json`: `1cc2853aa7e91537564eb1046e6480d627a14e0316e3d580140b40bd861263d6`
- Actual caption file `intake/D059/photo-captions.txt`: `c6f71d3c8c39b5dd0d573239e8dc237c42195cb046840a6cd5d53a2e3ddfbbf4`
- `intake/D059/001.jpg` (s1): `29045f10c37282c0328a16e2682bf805a73cad7181c646e7a085978734f26310`
- `intake/D059/002.jpg` (s2): `9530c78a882099579ee6cb2fc233aca82f17ba8839b1e691dd12cdce62a074a0`
- `intake/D059/006.jpg` (s6): `b07b98871d64c3a42e7cb6ad7c531b1d4815980b869104b823b3529de520cd12`
- `intake/D059/007.jpg` (s7): `e20a45b5302c2bbd9d9169978e8591a1a19d338a9197a6b44ffd50088125bdd7`
- `intake/D059/010.jpg` (s10): `d390ea6396665dd06fe2ca7636b2dab425f3307201e40d59230d0482de55c7a4`

## Candidate findings

### Stanza 1 — candidate-v006

- **Checksum:** `df4b4ebc716e39e67ecd37e0e28ac4490f0e5f30c4d8c6522e0a783b746f2a4e` (verified).
- **Anatomy:** Krishna has one face, two attached arms, and two legs; the three women are distinct with ordinary proportions. No duplicated or fused people. No visible cut-off face or key extremity.
- **Faces:** Faces are legible and distinct. Krishna's forehead mark is a small U-shaped namam and is allowed; no other unapproved facial marks are apparent.
- **Hands and feet:** Krishna's two visible hands each show one thumb and four fingers (5 digits); each exposed foot shows five toes. The woman holding her face has five visible digits on each hand. The other women's clasped/prayer hands overlap by pose; no malformed digit is visible. Most women's feet are hidden by saris or too small to resolve, with no visible error.
- **Clothing and cast:** Modest village saris and restrained jewelry. Krishna's yellow dhoti, red-orange shawl, simple feather band, and painted ochre necklace/wrist ornaments stay within the character allowance. Non-erotic devotional scene.
- **Text/signature artifacts:** None seen, including in the lower ground and corners.
- **Scene and reference fidelity:** Quiet grove, absorbed gopikas, calm Krishna; no flute-playing is added. The mapped photo (001.jpg) shows Krishna among women but adds flute, elaborate headwear, and jewelry; the candidate follows the stanza plan rather than those incidental details.
- **Character/deity contract and color:** Krishna reads matte blue and his small U-mark and low feather band comply. A skin-only 16×16 patch on the central woman's forearm at **(965,404)–(981,420)** has median RGB **(211,116,37)**, R−B **174**. It reads orange/copper in the full image and exceeds the 140–145 ceiling. This is a visible warm-brown contract failure.
- **Verdict: needs-fix.** The large exposed orange forearm/face fields are noticeable at full-image size; correct the human skin palette.

### Stanza 2 — candidate-v005

- **Checksum:** `f854a0908083e28490dd131cce15a6685458045695c2b6b684bd3b3ddb7ad3c0` (verified).
- **Anatomy:** The foreground women, two departing gopas, Krishna, and three cattle are distinct. Krishna has one face, two attached arms, and two legs. The visible cattle have plausible heads and attached legs; no malformed or fused figures. No face or key extremity is cut off.
- **Faces:** Main faces are legible and individually formed. No unapproved mark is apparent on Krishna's forehead.
- **Hands and feet:** Krishna's two visible hands each show five digits; his two visible feet show five toes each. The foreground woman's open gesture shows five digits. Other women's hands are in joined or face-covering poses; no malformed digit is visible. Gopas' distant hands and feet are small, but nothing visible at that scale is wrong; toes are not resolvable and are not treated as a defect.
- **Clothing and cast:** Women wear modest village saris; gopas wear ordinary cowherd clothing; Krishna wears the planned dhoti and shawl with a simple feather band. The exposed male torso is ordinary traditional dress. Cows are ordinary and unornamented.
- **Text/signature artifacts:** None seen in the path, ground, foliage, or corners.
- **Scene and reference fidelity:** The gopikas remain in the village foreground while Krishna, gopas, and cows recede on the path at daybreak. The disclosed reference mismatch is present: 002.jpg shows a flute-playing scene rather than the departure moment. The candidate follows the canonical stanza and plan, including no flute-playing.
- **Character/deity contract and color:** Krishna reads matte blue with the specified simple band and feather. A skin-only 16×16 patch on the foreground woman's exposed forearm at **(100,520)–(116,536)** has median RGB **(205,117,43)**, R−B **162**. It reads orange/copper rather than warm brown and exceeds the ceiling.
- **Verdict: needs-fix.** The orange exposed forearm and faces are large and visible; bring the human skin back to warm brown.

### Stanza 6 — candidate-v005

- **Checksum:** `7ff761a66faf35a9f347ef5f8e54e1c67409567723e5ada3f3cb305f94a6bfb6` (verified).
- **Anatomy:** Five distinct women sit in the grove. The oval contains the planned hand, flute, and crossed feet only; it does not add a face or full second body. No malformed, duplicated, or fused person. No face or key extremity is cut off.
- **Faces:** The women's faces are individually readable and normally formed. No Krishna face or unapproved forehead mark appears.
- **Hands and feet:** The symbolic blue hand over the flute shows one thumb and four fingers (5 digits). Both symbolic feet are fully visible and show five toes each. The women's visible resting or cheek-touching hands have no visible digit error; partly concealed feet remain small/covered and show no wrong anatomy.
- **Clothing and cast:** The women are modestly dressed in village saris with restrained jewelry. No erotic framing or added cast.
- **Text/signature artifacts:** None seen. The decorative oval is the planned memory motif, not an outer border or text.
- **Scene and reference fidelity:** The mapped photo (006.jpg) shows Krishna physically playing flute among women; the plan's disclosed deviation is present because this candidate places only his remembered flute-hand and feet in an oval while the women remain physically present. That follows the canonical stanza and plan.
- **Character/deity contract and color:** The symbolic hand and feet read matte deep blue. A skin-only 16×16 patch on a gopika's exposed arm at **(440,540)–(456,556)** has median RGB **(172,93,36)**, R−B **136**. It visibly reads warm brown and is within the accepted ceiling. No disallowed Krishna ornament or mark is present.
- **Verdict: pass.** The image meets the plan and contract in the inspected full image and details. This is an independent visual review only, not artwork approval.

### Stanza 7 — candidate-v005

- **Checksum:** `2f2824ceaa0c41bd8e5279d3f053d183fd36e08acb4fc2e07f7b8e819b2b3196` (verified).
- **Anatomy:** Krishna, two women, birds, deer, and cattle are distinct. Krishna has one face, two attached arms, and two legs; the visible deer and cattle have natural species anatomy. No fused or duplicate people/animals and no cut-off face or key extremity.
- **Faces:** The three human faces are legible and distinct. Krishna's forehead mark is a small traditional U; no other unapproved facial mark is apparent.
- **Hands and feet:** Krishna's extended and lowered hands each visibly show one thumb and four fingers (5 digits). Both exposed feet show five toes each. The women's folded/posed hands are not open; no visible digit defect. Their feet are under sari hems; no visible error.
- **Clothing and cast:** Krishna's dress and simple feather band comply. The two women are modestly dressed and distinct; there are a few birds, deer, and ordinary cattle. The photo's gopikas/flute-playing emphasis is not copied; the plan's disclosed shift to apsaras, forest creatures, and root/leaf contact is present.
- **Text/signature artifacts:** None seen in the foliage, ground, water, or corners.
- **Scene and reference fidelity:** Krishna stands among forest life; exposed roots and leaf litter meet his feet. The mapped photo (007.jpg) shows Krishna with gopikas, birds, and cattle rather than the planned apsaras and forest tableau; this disclosed deviation is present, and the candidate follows the plan.
- **Character/deity contract and color:** Krishna reads matte blue and has the permitted small U mark. A skin-only 16×16 patch on the left celestial woman's exposed upper arm at **(450,286)–(466,302)** has median RGB **(220,125,28)**, R−B **192**. The large skin fields visibly read orange/copper and exceed the ceiling.
- **Verdict: needs-fix.** The orange skin across both women is conspicuous; correct it to warm brown.

### Stanza 10 — candidate-v005

- **Checksum:** `ebff0f7b29a9c4eea92bf2394299b29e92588a44a9cebe450d90c64936d966b3` (verified).
- **Anatomy:** Bhattathiri is a distinct, clean-shaven older man with a small hair tuft. The vignette and shrine figure are separately rendered; no malformed or fused person is apparent. No face is cut off. Bhattathiri's visible foot remains inside frame.
- **Faces:** Bhattathiri's face and ash stripes with central mark match his contract; Krishna's small U-shaped forehead marks are allowed. Faces in the upper vignette are small but have no visible malformed features.
- **Hands and feet:** Bhattathiri's palms are joined in prayer, so the fingers overlap by pose; no extra or malformed digit is visible. The visible foot at approximately **(600,866)–(673,908)** shows five toes. Krishna's hands hold the flute rather than presenting open palms; his visible feet in the small vignette and shrine image are too small for finer toe resolution, with no visible error.
- **Clothing and cast:** Bhattathiri wears a simple cream Kerala dhoti, sacred thread, and restrained beads; no beard or moustache. The upper vignette contains Krishna among gopikas. The prominent shrine image reads as Guruvayurappan in the prayer scene; it is larger than the small memory vignette specified by the plan but does not obscure Bhattathiri or the vignette. No exposed or sexualized framing.
- **Text/signature artifacts:** No readable text, signature, watermark, or logo seen. Temple ornament and lamps contain no text.
- **Scene and reference fidelity:** The mapped photo (010.jpg) shows Krishna among gopikas but omits Bhattathiri's closing prayer; the candidate adds Bhattathiri in the foreground and a separate memory vignette, as planned. Its large shrine figure is a compositional variation, recorded above as an observation.
- **Character/deity contract and color:** Bhattathiri's skin-only 16×16 patch on the exposed upper arm at **(370,560)–(386,576)** has median RGB **(192,100,43)**, R−B **149**. It reads copper/orange and is above the accepted maximum. The visible skin area is prominent.
- **Verdict: needs-fix.** The exposed arm and face do not meet the warm medium-brown contract; correct the human skin palette.

## Captain-call inventory and disposition

There is no unresolved captain decision raised by this review. The pending human art approval remains the standing state; this report neither requests nor grants approval. The five exact-version independent review outcomes are: **needs-fix** for s1, s2, s7, and s10; **pass** for s6. No approval manifest or master was touched.
