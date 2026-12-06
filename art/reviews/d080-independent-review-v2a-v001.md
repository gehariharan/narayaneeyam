# D080 independent candidate review (v2a)

## Scope and method

I independently reviewed the selected landscape candidates at native 1672 × 941 resolution, then inspected enlarged crops of faces, hands, feet, group anatomy, and the scene corners. I opened each candidate and its mapped local reference separately. Crops were written only under this worktree’s `.review-scratch/d080/`; the candidate, reference, contract, and project files were not changed. The review is bound to the exact candidate, frozen-plan, and contract hashes below. It does not approve artwork; all three images remain unapproved.

The candidate checksum gate was run exactly as instructed:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d080-review-v2a/expected.sha256
.../artifacts/d080/s001/landscape/candidate-v005.png: OK
.../artifacts/d080/s002/landscape/candidate-v004.png: OK
.../artifacts/d080/s003/landscape/candidate-v007.png: OK
```

I also ran `identify -format '%f %wx%h\\n'` on the three candidates; each is 1672 × 941. Skin measurements were calculated on skin-only rectangles selected from the original pixel coordinates: ImageMagick exported each crop as 8-bit PPM and Python `statistics.median` calculated channel medians; R-B is median red minus median blue. Measurements supplement, and do not override, the visible color assessment.

## Exact contract and source hashes

All frozen contract files supplied in the brief matched their expected SHA-256 values. Their actual hashes are:

| Frozen file | SHA-256 |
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

Source files in the review worktree:

- `content/sources/d080/reference-map.json` — `ec51e076f929ce91820d94a4362807410c4ed1b9c49ad6ea8205f410593ce84c`
- `content/sources/d080/photo-captions.txt` — `e2a1834f5461bd300e995848776a969391d442056e1b3f0dade99a680be466ec`

Reference photos opened from `intake/D080/` (the same numbered set was present in OneDrive):

- `001.jpg` — `c6da3efbd6e401eaec0cd47f97912086f4dc840e8b5198445ba7eb5d92166f56`
- `002.jpg` — `9905c15962fa2390a8b7dbef2876daed4ee67e9f41a822a5807df740563ff616`
- `003.jpg` — `cad7dcccc9a59f512d7874d98683d6b707d2868aafc3aefb2cc3d9f5edf92837`

Plan and source mapping: `art/plans/d080.json:88-128` maps S001 to `intake/D080/001.jpg`; `:133-174` maps S002 to `002.jpg`; `:179-220` maps S003 to `003.jpg`. Plan line 31 states the retained numbered photos map one-to-one to canonical stanzas. The D080 reference map independently records S001/S002/S003 at `content/sources/d080/reference-map.json:12-42`. Caption anchors are `content/sources/d080/photo-captions.txt:1-20`. The plan’s scene requirements and declared alignments are at `art/plans/d080.json:103-117`, `:149-162`, and `:196-210`. Adult Krishna’s allowed forehead, skin, costume, headpiece, and anatomy are in the bound character contract at `art/bible/characters/d080-krishna-dwaraka/character-v001.json:7-16`. The human-skin appearance threshold is in the bound series amendment at `art/bible/series-amendment-v001.json:8-13`; search-party skin and anatomy are in `art/bible/characters/d080-search-party/character-v001.json:7-14`.

## Image-specific findings

### Stanza 1 — `candidate-v005.png`

- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/17/narayaneeyam/artifacts/d080/s001/landscape/candidate-v005.png`
- **SHA-256:** `18bb41cbf800617af827d39e0dd2655e56a3b2f5998c510f1da5b7c8c75c1edc`
- **Inspection finished:** `2026-12-05T15:38:55Z`
- **Anatomy:** Krishna and Satrajit each have one distinct face, two attached arms, and two legs; proportions and attachments read coherently. No duplicate people, fusion, or malformed face is visible.
- **Faces:** Features are legible and distinct. Krishna’s forehead has a short white slanted stroke, approximately source pixels x=555–570, y=115–145. It is a single stroke, not a small U-shaped namam, and is a visible defect under the adult Krishna forehead rule.
- **Hands/feet:** Krishna’s two open hands each show five digits; both feet show five toes. Satrajit’s two feet show five toes. His hands cup the jewel; the visible digit contours are coherent, with some fingertips occluded by the jewel. No extra or fused digit is visible.
- **Clothing and cast:** Traditional modest dress. Krishna’s painted ochre necklace, armlets, bangles, and low crown are restrained. Satrajit’s costume and ornaments are also restrained. Two-figure cast and retained jewel match the plan.
- **Text/signature artifacts:** None seen in the full image or enlarged corners/ground. No border, logo, or watermark.
- **Scene and reference fidelity:** The courtyard conversation depicts Krishna requesting the jewel while Satrajit still holds it, matching the plan and the request shown in reference `001.jpg`. The candidate omits the caption’s speculative marriage motive as the plan requires.
- **Character/deity contract and skin:** Krishna reads as mature, two-armed, deep indigo, with restrained headwear. Skin-only Satrajit patch medians: cheek at x=1110–1198, y=205–225: RGB `[151,55,31]`, R-B `120`; forearm at x=1118–1166, y=345–369: RGB `[168,53,36]`, R-B `132`. Both numbers are within the series cap, but the cheek and forearm visibly read orange/copper rather than warm brown. This appearance is a genuine contract defect regardless of the numeric values.
- **Verdict: needs-fix.** The non-U forehead stroke at x=555–570, y=115–145 and copper-orange Satrajit skin are visible defects.

### Stanza 2 — `candidate-v004.png`

- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/17/narayaneeyam/artifacts/d080/s002/landscape/candidate-v004.png`
- **SHA-256:** `141a6d5c73fc88405f332c94aad92a2272f3b2bcc20d43c356bf4c4b8cea9326`
- **Inspection finished:** `2026-12-05T15:42:15Z`
- **Anatomy:** Jambavan has a coherent bear-like face and muzzle, two attached arms, and seated legs. The cub reads as a bear cub with attached forepaws and hind legs. The subdued lion has coherent feline anatomy and one head; Prasena’s fallen body is distinct and respectfully shown. No duplicate or fused bodies, malformed faces, or visible extra limbs.
- **Faces:** Jambavan, cub, lion, and Prasena have distinct readable faces; no malformed feature is evident.
- **Hands/feet:** Jambavan’s foreground open palm shows five digits. The cub’s raised paw visibly shows five claws/digits; other paw and foot details are coherent at this scale. Jambavan’s feet are partly overlapped by his seated pose, so hidden toes cannot be counted; no visible paw/toe defect. Prasena is a small background figure; his individual digits and toes are too small to resolve at native size, an observation only.
- **Clothing and cast:** Modest traditional garments; painted ochre ornaments remain matte. The scene contains the required Prasena, subdued lion, bear-like Jambavan, cub, and clear jewel handoff. No weapon-based violence or gore.
- **Text/signature artifacts:** None in the full image or enlarged top-left and bottom-right corners. No lettering from the comic reference was copied; no signature, watermark, logo, or border.
- **Scene and reference fidelity:** The handoff at the cave mouth and earlier path represented by Prasena and the separate lion agree with the stanza and reference `002.jpg`; the reference’s comic lettering is excluded as planned.
- **Character/deity contract and skin:** Jambavan’s bear identity and anatomy are consistent with the reused D031 contract; the cub is distinct from a human child. Prasena’s torso patch at x=190–240, y=405–440 has median RGB `[174,93,40]`, R-B `134`. Although below the numeric ceiling, the exposed torso reads copper-orange rather than warm brown in the full image and crop. This violates the appearance condition in the bound skin amendment. No Krishna appears in this scene.
- **Verdict: needs-fix.** Prasena’s copper-orange skin is visible in the torso and arm; a viewer sees a clear warm orange/copper cast despite R-B `134`.

### Stanza 3 — `candidate-v007.png`

- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/17/narayaneeyam/artifacts/d080/s003/landscape/candidate-v007.png`
- **SHA-256:** `d88d0b36c89a08bc68516869a938b072e9ed5c45b02c55d5b469452d67a3df33`
- **Inspection finished:** `2026-12-05T15:42:25Z`
- **Anatomy:** Krishna has one face, two attached arms, and two feet. The three companions are distinct: two stand behind Krishna and one crouches beside the tracks. Prasena and the lion are separate fallen bodies; the lion has coherent feline anatomy and one head. No duplicate, fused, or malformed person or animal is visible.
- **Faces:** Faces are distinct and legible. Krishna’s forehead has a short white slanted stroke, approximately source pixels x=605–630, y=105–130. It is not a U-shaped namam and is not disclosed by the contract.
- **Hands/feet:** Krishna’s open gesturing hand shows five digits; his lowered hand shows five; both feet show five toes. The standing companion’s visible relaxed hand shows five fingers. Prasena’s visible feet show five toes each and his relaxed hand has five visible fingers. Remaining small/partly occluded companion digits are not resolvable at native size and show no visible defect.
- **Clothing and cast:** Traditional modest clothing; bare male upper torsos are ordinary traditional dress. Companion costume colors and faces remain distinct. The scene includes the three companions, fallen hunter and lion, tracks, and cave as required.
- **Text/signature artifacts:** No lettering, signature, watermark, or logo visible in the full image or enlarged corners/ground; no frame border.
- **Scene and reference fidelity:** The plan’s disclosed period/style departure is present: reference `003.jpg` is a miniature-style painting, while this candidate is a matte temple-mural composition. The planned narrative is followed: Krishna and three companions find Prasena and the lion and follow tracks toward the cave; the public accusation is not rendered as text.
- **Character/deity contract and skin:** Krishna reads as adult Dwaraka-period indigo Krishna with low headband and no youth crown. Skin-only companion forearm at x=55–83, y=430–465 has median RGB `[186,68,38]`, R-B `148`; Prasena upper arm at x=1350–1395, y=695–725 has median RGB `[205,108,34]`, R-B `171`. Both exceed the amendment’s approximately 140 threshold and visibly read orange/copper rather than warm brown. This also conflicts with the search-party contract’s explicit warm-brown appearance rule.
- **Verdict: needs-fix.** Orange/copper human skin above the bound threshold and Krishna’s non-U forehead stroke are both visible defects.

## Recommendation and inventory

Regenerate each needs-fix candidate as a new version, addressing S001/S003 Krishna forehead marks and the orange/copper human skin findings; retain these candidates unchanged as historical review inputs. The images remain unapproved, and this review grants no art approval. No unresolved choice for the captain was raised by this review: the only standing state is pending art approval. My captain-call inventory is empty.

Evidence commands used included `sha256sum -c .../expected.sha256`, `sha256sum` on all listed frozen contracts and the two source metadata files, `identify -format '%f %wx%h\\n'` on all candidates, `magick ... -crop ... -resize 200% <absolute .review-scratch output>` for focused views, and `date -u '+%Y-%m-%dT%H:%M:%SZ'` separately when inspection of each candidate was complete. The three timestamps above are distinct and were recorded immediately after their respective inspections.
