# Independent visual review: Narayaneeyam dasakam 88

Review completed 2026-12-07 UTC. This is an independent, read-only visual review bound to the candidate checksums below and the frozen contract bytes. It does not approve any artwork. No candidate, reference, plan, character contract, or approval manifest was changed. Every selected image was opened separately at native resolution, then reviewed in enlarged left/right scratch crops; foot, face, and identity crops were added where needed. Scratch outputs are under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch/d088-review-v2/`, outside `artifacts/` and `intake/`.

## Verification and evidence

- Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d088-review-v2/expected.sha256'`. All 11 candidate lines reported `OK`; the per-image checksum below is the checksum reviewed.
- Read the frozen final plan, series bible, and every character contract listed in the contract-hash table. Each actual hash matches the expected hash supplied for this task.
- Opened the mapped local numbered reference photos for every selected stanza. The reference-map SHA-256 matches its recorded file hash; each numbered photo's SHA-256 matches both the map and the same numbered OneDrive copy.
- Skin figures below are 24×24 native-pixel, skin-only patches. Values are the median per-pixel `R-B` difference in 8-bit RGB. The visual color judgment is stated separately; a numeric value below 145 does not pass when the patch visibly reads orange/copper.
- Review tooling/evidence commands: `sha256sum -c <the exact expected.sha256 path above>`; `sha256sum <frozen contract paths>`; `identify -format '%w %h' <candidate>`; `/usr/bin/magick <candidate> -crop <native rectangle> +repage -resize 200% <absolute scratch path>`; pixel sampling used `/usr/bin/magick <candidate> -crop 24x24+x+y +repage -depth 8 txt:-` and a median of each pixel's `R-B`.
- Relevant source locations: frozen plan entries begin at `art/plans/d088.json:56,106,156,205,254,303,400,451,500,549,599`; corresponding reference-map stanza entries are at `content/sources/d088/reference-map.json:12,23,34,45,56,67,89,100,111,122,133`. The canonical stanza commentary is in `content/daskams/d088.json`; the mapping basis is `content/sources/d088/reference-map.json:4-9`. Character-rule locations include `krishna-dwaraka/character.json:8-22`, `devaki/character.json:14-28`, `arjuna-d088/character-v001.json:8-20`, `mahalakshmi/character.json:8-20`, and `bhattathiri/character.json:8-32`.
- The task-named `content/sources/d088/photo-captions.txt` does not exist in the candidate worktree. The preserved file is `intake/D088/photo-captions.txt`, SHA-256 `aa0b1bc07f724d0c53f36c3f8b75c50e621dd8ac0789e9ca87ba4b902c6d3ab9`; it was read for mapping context. The content-side reference map is SHA-256 `53420008bf2858f9f5385ca15f27e08065cab396265502ff4f4dd4284216cc6e`.

### Frozen contract hashes

| File | Actual SHA-256 |
|---|---|
| `art/plans/d088.json` | `a064b508dc324ff97c3a77d1183f7e64fc05cc6cb57b9a94d45b9d27f6f9141a` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `characters/arjuna-d088/character-v001.json` | `3bbe01dfdcc5fceeb434d567724bd515e0c03195bb732988efbae7a0d60117ae` |
| `characters/bahulaswa-d088/character-v001.json` | `ca03398d6a8b84812a37568802ffe2b524ecadcf217aecfaab34fd4689ac6459` |
| `characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `characters/d031-mahabali/character.json` | `e334bbe06ab91249be71bfe5ed494b5b7dff837a32b30fe5391a29796854dfc9` |
| `characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `characters/krishna-dwaraka/character.json` | `000d85d0f0bfacb4efd61619ed70b7b8e0727740ca6230475ef7ccaee9f1f6cd` |
| `characters/mahalakshmi/character.json` | `e88a9b8105d433fa2ef7668fc56bb4f39766e0493fcc42318c11ca192c98f999` |
| `characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `characters/shrutadeva-d088/character-v001.json` | `a8eb5941a2389f9144602cef524f46c2b31b76c64e77f45c64f22db3057e91a8` |
| `characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |

## Image findings

### Stanza 1 — candidate v005

- **Verified SHA-256:** `e3b66fcb59deedd86c46acc6ab1ff18aa8900cf28185883832c427eabb6fc784`
- **Inspection finished:** `2026-12-07T01:52:28Z`
- **Anatomy:** Krishna, Devaki, and six distinct sons are connected and proportionate; no duplicate or fused person is visible.
- **Faces:** Faces are intact. No undeclared face mark is visible on the cast.
- **Hands/feet:** Krishna's two open hands each show four fingers and a thumb; both visible feet show five toes. Devaki's two touching hands are well connected. The sons' small hands/feet do not resolve clearly enough at native scale to count, and nothing visible is malformed.
- **Clothing/cast:** Devaki wears the muted maroon sari, simple blouse, earrings, and one thin necklace; no off-contract jewelry is visible. The small distant Mahabali figure has ordinary royal dress and does not crowd the reunion.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including the ground and corners.
- **Scene/reference fidelity:** The close narrative match in photo `001.jpg` is present: Krishna presents the six sons to Devaki. The candidate keeps the reunion central and avoids infant-death imagery.
- **Character/deity contract and skin:** Krishna is blue, two-armed, with a restrained headband and ochre ornaments. A skin-only son patch at `(490,340)`, 24×24, has median `R-B = 120`; it reads warm brown.
- **Verdict: pass.**

### Stanza 2 — candidate v003

- **Verified SHA-256:** `ef3f101687db5a28bf79c69cd74bbeb39d58c927adb6639d9e438efeb82c44bd`
- **Inspection finished:** `2026-12-07T01:52:40Z`
- **Anatomy:** Krishna, King Bahulaswa, Shrutadeva, and the sages are distinct adults with connected limbs; no duplicated or fused people are visible.
- **Faces:** Faces are intact. Krishna's small U-shaped namam is the allowed mark; no other face mark is visible.
- **Hands/feet:** Krishna's two open hands each show four fingers and a thumb; his two feet show five toes each. Bahulaswa and Shrutadeva's joined hands are coherent; visible toes are not malformed.
- **Clothing/cast:** Adult Krishna is centered between a restrained royal welcome and a simple household welcome. The low king's band and Krishna's feathered band are not oversized or tiered crowns.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible.
- **Scene/reference fidelity:** The plan's disclosed mismatch is present in photo `002.jpg`: it depicts a youthful pair rather than the named adult devotees and visit with sages. The candidate correctly follows the stanza by showing Krishna, both adult devotees, and sages with equal dignity.
- **Character/deity contract and skin:** Krishna has two arms and matte blue skin. A skin-only Bahulaswa patch at `(245,485)`, 24×24, has median `R-B = 140`; it reads warm brown rather than orange/copper.
- **Verdict: pass.**

### Stanza 3 — candidate v004

- **Verified SHA-256:** `27a950a5c2af868836b566c718f75bee1c9f61ada6a73b95c975337f1375bdc2`
- **Inspection finished:** `2026-12-07T01:52:52Z`
- **Anatomy:** The two Krishnas are the plan-required simultaneous manifestations, separated by architecture; each is a complete two-armed body. No accidental duplicate is present.
- **Faces:** Both Krishna faces are intact and carry only small U-shaped namams. Other faces are distinct and intact.
- **Hands/feet:** Each Krishna has one open hand with four fingers and thumb, a second natural hand, and two feet with five toes each. Devotees' joined hands show no visible defect.
- **Clothing/cast:** Both manifestations wear the same yellow/maroon/ochre palette and similarly restrained feathered bands. The two household scenes are balanced.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible.
- **Scene/reference fidelity:** The close thematic match in composite photo `003.jpg` is present: royal and simple household worship are contrasted. The candidate preserves equal presence and blessing.
- **Character/deity contract and skin:** Krishna's blue skin and two-arm form fit the contract. A skin-only Shrutadeva patch at `(1380,455)`, 24×24, has median `R-B = 146`; this exceeds the stated cap and visibly reads copper/orange.
- **Verdict: needs-fix.** The orange/copper required-brown skin is a visible contract failure.

### Stanza 4 — candidate v004

- **Verified SHA-256:** `7dc448b913e2ea324439e84cda26b1976c4c63c87de3141527e2c8f5218463bf`
- **Inspection finished:** `2026-12-07T01:53:06Z`
- **Anatomy:** Krishna, Arjuna, and the grieving parents have connected, natural anatomy; Krishna has two arms. No duplicate or fused person is visible.
- **Faces:** Faces are intact. Krishna's forehead carries a small U-shaped namam, allowed by his contract; Arjuna and the parents show no undeclared mark.
- **Hands/feet:** Krishna's gesturing hand shows four fingers and a thumb; his other hand rests naturally with four fingers visible. Arjuna's hand-at-chin pose is coherent. No feet are exposed in the seated figures; the parents' joined fingers are small but show no visible defect.
- **Clothing/cast:** Traditional garments are modest. The parents are grieving without depicting a dead child. Krishna's feathered band is low, not tiered.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible.
- **Scene/reference fidelity:** Photo `004.jpg` shows Krishna and Arjuna but omits the grieving family; the plan discloses this partial match. The candidate adds the parents and keeps the scene calm, without copying the reference's beams or war framing.
- **Character/deity contract and skin:** Krishna's matte blue two-arm form fits. Arjuna's skin-only patch at `(240,500)`, 24×24, has median `R-B = 124` and reads warm brown.
- **Verdict: pass.**

### Stanza 5 — candidate v003

- **Verified SHA-256:** `1551cf22f5889a353fcc3043607aa182083066354f44f8bc9c16874099ac6433`
- **Inspection finished:** `2026-12-07T01:51:22Z`
- **Anatomy:** The family and principal figures are distinct; no fused or duplicate person is visible. The foreground Arjuna foot is malformed as detailed below.
- **Faces:** Faces are intact. Krishna's forehead mark is small and U-shaped; no other undeclared face mark is visible.
- **Hands/feet:** Krishna's open palm shows four fingers and a thumb; Arjuna's hand at his chest and relaxed hand are connected and show five fingers each. **Arjuna's foreground foot at approximately x=720–855, y=850–910 has four distinct toes**, visible in the enlarged foot crop and discernible in the full frame.
- **Clothing/cast:** Modest traditional dress; the Brahmin family is present, and the small fire is contained. No child is shown in danger.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible.
- **Scene/reference fidelity:** The disclosed mismatch is present: photo `005.jpg` supplies a fire motif but lacks Arjuna and the family. The candidate adds the vow scene and keeps the altar secondary.
- **Character/deity contract and skin:** Krishna's two-arm blue form is correct. Arjuna's skin-only patch at `(840,420)`, 24×24, has median `R-B = 132`; in the full image it reads copper/orange, not warm brown.
- **Verdict: needs-fix.** The four-toed foot is a visible anatomy defect; the skin also fails the warm-brown requirement.

### Stanza 6 — candidate v005

- **Verified SHA-256:** `d1c96bd2c6e755902fd7b62e4799b501c87fb57db1a03135db513789661386b3`
- **Inspection finished:** `2026-12-07T01:51:35Z`
- **Anatomy:** Krishna, Arjuna, and the family are distinct with connected limbs. The bow is coherent. The rear Arjuna foot is malformed as detailed below.
- **Faces:** Faces are intact. Krishna's U-shaped namam is allowed; no undeclared Arjuna mark is visible.
- **Hands/feet:** Krishna's halting palm and second open hand each show a thumb and four fingers. Arjuna's rear foot at approximately x=250–335, y=860–905 shows four distinct toes. Krishna's visible feet show five toes each.
- **Clothing/cast:** Modest garments; the family remains at a respectful distance. The fire is small and contained, and no one is endangered.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible.
- **Scene/reference fidelity:** The plan discloses that photo `006.jpg` shows reassurance but omits the guarded room and fire-stopping moment. The candidate depicts Krishna stopping Arjuna at the fire as required.
- **Character/deity contract and skin:** Krishna's blue, two-arm form fits. Arjuna's skin-only patch at `(460,415)`, 24×24, has median `R-B = 122` and reads warm brown.
- **Verdict: needs-fix.** The four-toed rear foot is a visible anatomy defect.

### Stanza 8 — candidate v006

- **Verified SHA-256:** `4cc1d485ba8c67eecc24bbd95bd8e7a0d4ec07c0e3c3239bb3f2271473e03b88`
- **Inspection finished:** `2026-12-07T01:51:51Z`
- **Anatomy:** Krishna has exactly two attached arms. Adishesha forms one coherent couch/body and a symmetrical odd-numbered canopy; no detached coils or extra hands are visible.
- **Faces:** Krishna and Arjuna's faces are intact. Krishna's U-shaped namam is allowed; no other undeclared face mark is visible.
- **Hands/feet:** Krishna's head-resting hand and hand on his leg each show four visible fingers and a thumb. Arjuna's joined hands are coherent. Arjuna's visible foot at approximately x=42–115, y=875–920 shows four distinct toes in the focused crop.
- **Clothing/cast:** Krishna's dress is modest and the weapons are small emblems. Lakshmi is shown at Krishna's chest, but her separate head/torso and tall tiered crown at approximately x=700–840, y=250–390 read as independent courtly regalia rather than the restrained chest presence in the plan/character guidance.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible.
- **Scene/reference fidelity:** Photo `008.jpg` has four arms and fireworks; the plan's disclosed deviation is present in the candidate, which preserves two arms and omits fireworks while retaining the reclining Adishesha scene.
- **Character/deity contract and skin:** Krishna's blue two-arm form and Adishesha's anatomy fit. Arjuna's skin-only patch at `(240,540)`, 24×24, has median `R-B = 81` and reads brown.
- **Verdict: needs-fix.** The four-toed foot and the visibly oversized tiered crown are defects.

### Stanza 9 — candidate v006

- **Verified SHA-256:** `b42b0e76b5f6e77a07541b146394d9ef9e160aff787efdc21e9f2f2bdcc55b1d`
- **Inspection finished:** `2026-12-07T01:53:17Z`
- **Anatomy:** Krishna, Arjuna, the father, and six sons are distinct; no duplicated child or fused body is visible.
- **Faces:** Faces are intact. Krishna wears the allowed small U-shaped namam; Arjuna and the father have no undeclared mark.
- **Hands/feet:** Krishna's outward hand shows four fingers and a thumb; the hand at his chest is natural. Krishna's and Arjuna's visible feet each show five toes. The sons' small digits are not resolvable at native scale and show no visible error.
- **Clothing/cast:** Traditional dress is modest; Arjuna's bow is clear and does not confuse the figures. The sons are a distinct small group.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible.
- **Scene/reference fidelity:** Photo `009.jpg` shows the Brahmin, Krishna, and Arjuna but omits the restored sons. The disclosed difference is present; the candidate includes the six sons required by the verse.
- **Character/deity contract and skin:** Krishna's two-arm blue form fits. A skin-only father patch at `(150,350)`, 24×24, has median `R-B = 140`; it visibly reads orange/copper rather than warm brown.
- **Verdict: needs-fix.** The required warm-brown skin reads copper/orange.

### Stanza 10 — candidate v003

- **Verified SHA-256:** `a3a736461daa86281a1726a5f3f2ed86557f82fee07e033bab6b1fb286abf0bd`
- **Inspection finished:** `2026-12-07T01:52:03Z`
- **Anatomy:** Krishna and the community figures are separate, connected people; no accidental second Krishna or fused body is visible.
- **Faces:** Faces are intact. The foreground prayer figure at approximately x=1070–1160, y=380–500 has a clear moustache and does not match Bhattathiri's required older clean-shaven identity. Krishna's small U-shaped namam is allowed.
- **Hands/feet:** Krishna's gesturing hand shows four fingers and a thumb; his lowered hand shows four fingers and thumb. His visible foot has five toes. The foreground devotee's joined hands show five fingers per hand.
- **Clothing/cast:** The Yadava celebration and Brahmin ritual are present, but the figure serving as Bhattathiri is moustached, contrary to the Bhattathiri contract (`never`: no beard or moustache); the required named poet is therefore off-contract in a plainly visible face region.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible; the dark ground flecks are small painted ground details, not lettering or a signature.
- **Scene/reference fidelity:** Photo `010.jpg` is only a symbolic lotus-feet reference. The candidate correctly avoids copying the oversized isolated feet and depicts a community, sacrifice, and modest lotus motif.
- **Character/deity contract and skin:** Krishna has a two-arm blue form. A skin-only Yadava patch at `(420,420)`, 24×24, has median `R-B = 138`; the exposed human skin reads orange/copper.
- **Verdict: needs-fix.** Both the moustached Bhattathiri depiction and orange/copper skin are visible contract failures.

### Stanza 11 — candidate v007

- **Verified SHA-256:** `76da1d7525df04b9f5a27f9433c83f85e5c23c62e902dea199e274214a3fe44c`
- **Inspection finished:** `2026-12-07T01:53:30Z`
- **Anatomy:** Narada, Vasudeva, Krishna, and Uddhava are distinct adults with connected, ordinary anatomy; no duplicate Krishna or fused figures are visible.
- **Faces:** Narada is clearly male, mature, bearded, and composed; Krishna's small U-shaped namam is allowed. No undeclared mark is visible on Vasudeva or Uddhava.
- **Hands/feet:** Narada's open hand shows four fingers and thumb; his resting hand is natural. Vasudeva's and Uddhava's joined hands each show five fingers per hand. Krishna's teaching hand shows four fingers and thumb; the other rests with four visible fingers. Feet are covered by seated poses.
- **Clothing/cast:** Narada's veena rests beside him and does not obscure the gesture. The two teaching pairs are legible, and the distant mountain path suggests Uddhava's journey.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible.
- **Scene/reference fidelity:** The plan's disclosed mismatch is present: photo `011.jpg` associates a musician with Narada but does not show either specified teaching pair. The candidate depicts Narada teaching Vasudeva and Krishna teaching Uddhava.
- **Character/deity contract and skin:** Krishna's two-arm blue form fits. A skin-only Narada patch at `(230,430)`, 24×24, has median `R-B = 140`; it reads orange/copper in the full frame.
- **Verdict: needs-fix.** The required warm-brown human skin reads copper/orange.

### Stanza 12 — candidate v005

- **Verified SHA-256:** `2052acb4321f5237308ba116721d6ce67f200c819cfa36247d11fb713b345ce3`
- **Inspection finished:** `2026-12-07T01:52:13Z`
- **Anatomy:** Krishna, the relationship groups, and Bhattathiri are distinct with connected limbs; no duplicate central Krishna or fused body is visible.
- **Faces:** Krishna's small U-shaped namam is allowed. Bhattathiri is clean-shaven with a small tuft; his bowed face is intact, and no undeclared facial mark is visible.
- **Hands/feet:** Krishna's open gesture shows four fingers and thumb; his lowered hand has four visible fingers and thumb. Both visible Krishna feet show five toes. Bhattathiri's joined hands are natural; his feet are covered by his pose.
- **Clothing/cast:** The friendship, affection, reverence, and devotional groups surround Krishna without violence. Bhattathiri is shown in a humble prayer; his sacred-ash stripes are on the upper arm and his face is bowed.
- **Text/signature artifacts:** No text, labels, signature, or watermark is visible.
- **Scene/reference fidelity:** Photo `012.jpg` is only a thematic Krishna reference and lacks the stanza's relationship groups and Bhattathiri. The disclosed difference is present; the candidate supplies those groups and the concluding prayer.
- **Character/deity contract and skin:** Krishna's two-arm blue form fits. A skin-only Yadava patch at `(205,285)`, 24×24, has median `R-B = 149`; it visibly reads orange/copper and exceeds the cap.
- **Verdict: needs-fix.** The required warm-brown human skin reads copper/orange.

## Recommendation and inventory

Three candidates pass (S001, S002, S004). Eight need fixes (S003, S005, S006, S008, S009, S010, S011, S012); none is uncertain. Rework the cited defects and request a fresh exact-checksum review of each new version. This review does not approve any artwork, and all art remains unapproved.

I independently attest an empty captain-call inventory for this review. The pending captain art approval remains the standing state; this review raises no captain decision.
