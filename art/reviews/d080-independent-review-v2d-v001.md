# D080 independent landscape review — v2d

## Scope and method

I independently reviewed the two selected landscape candidates at native resolution (1672 × 941), then inspected focused crops for faces, hands, feet, clothing, scene details, borders, and possible text/signature artifacts. I compared each image with its frozen stanza plan entry, bound character/series contracts, mapped source photo, and canonical stanza. This is an independent exact-checksum review; it does not approve either image or alter an approval manifest. Candidate and source files remained read-only. Crops and enlarged scratch views were written only under this worktree’s `.review-scratch/` directory.

The candidate hash gate was run as required:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d080-review-v2d/expected.sha256
.../candidate-v004.png: OK
.../candidate-v005.png: OK
```

All listed frozen contracts matched their expected SHA-256 values. Actual hashes of every contract read are recorded below. The working-tree `reference-map.json` and `photo-captions.txt` hashes are also recorded below. Plan stanza entries are at `art/plans/d080.json:504-547` (S010) and `:549-593` (S011); the reference map identifies `010.jpg` and `011.jpg` at `content/sources/d080/reference-map.json:113-131`. The canonical stanzas are `content/daskams/d080.json:169-197`. Captions are `content/sources/d080/photo-captions.txt:64-78`.

## Contract and source hashes

Frozen review-contract files actually read (all matched the expected values):

| File | SHA-256 |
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

Working-tree source files:

| File | SHA-256 |
|---|---|
| `content/sources/d080/reference-map.json` | `ec51e076f929ce91820d94a4362807410c4ed1b9c49ad6ea8205f410593ce84c` |
| `content/sources/d080/photo-captions.txt` | `e2a1834f5461bd300e995848776a969391d442056e1b3f0dade99a680be466ec` |

The local and OneDrive copies of `010.jpg` have matching SHA-256 `3086a08b48718ba6b277994d84f5b6bd60f66488edba40938132a6003199c7f3`; both copies of `011.jpg` have matching SHA-256 `65cfca9ce1932e83107064724fe7ba7a66aca26e9d804699aa5ea6ed34922de7`.

## Candidate: stanza 10, landscape v004

- **Exact candidate:** `artifacts/d080/s010/landscape/candidate-v004.png`
- **SHA-256:** `16e946452f34f7960d0f9649861b071192306b4f0f42a10db7127a8ecc1b5ab8`
- **Reference:** `intake/D080/010.jpg`, mapped to stanza 10 by the S010 plan entry and reference map. The reference is a small devotional exchange; the plan explicitly permits it for story/cast context only.
- **Inspection finished:** `2026-12-05T13:05:18Z` (UTC; recorded with `date -u` immediately after this image’s inspection).
- **Anatomy:** Krishna and Akrura each read as distinct adult figures with one face, two attached arms, and two legs. No fused or duplicated people, detached props, or malformed body parts are visible. Their full figures and extremities stay inside the frame.
- **Faces:** Both faces are legible and distinct. Krishna reads as a mature adult; his small forehead mark is a traditional U-shaped namam. Akrura’s downcast face and posture convey humility. No unallowed face marks are visible.
- **Hands/feet:** Krishna’s open and lowered hands each show five digits. Akrura’s two hands visibly support the cloth and jewel with no extra or missing digit apparent. Visible toes on both figures’ feet are individually delineated and show no count defect. No extremity is cut off.
- **Clothing and cast:** Both wear modest traditional clothing. Akrura’s bare upper torso is ordinary male traditional dress. The only figures are the planned Krishna and Akrura; jewelry is painted ochre, without reflective metal. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or border is visible. I checked the floor, furnishings, and image corners.
- **Scene and reference fidelity:** Krishna stands beside the jewel and offers it while Akrura lowers his gaze and holds the jewel on the folded cloth. This follows the planned humility/trust moment and the mapped reference’s exchange context without copying its composition or style. The chest behind them is not being used as a substitute for the required jewel, which is clearly shown between them.
- **Character/deity contract:** Krishna is deep matte indigo-blue, adult-proportioned, two-armed, with a restrained painted ochre headpiece and allowed U-shaped namam; no peacock-feather crown or extra arms. Skin-only sample on Akrura’s exposed arm at image pixels `(1260,345)`, `75×40`, had median RGB `(191,96,31)`, so median R−B = **160**. The sampled patch and Akrura’s face/arms visibly read orange/copper rather than warm brown, exceeding the contract ceiling of about 145. This is a genuine full-image color defect.
- **Verdict: needs-fix.** The orange/copper human skin is visible across Akrura’s face and arms (approximately x=1090–1400, y=190–490); the patch measurement is above the stated limit. It is noticeable at full-image size. Other reviewed areas pass.

## Candidate: stanza 11, landscape v005

- **Exact candidate:** `artifacts/d080/s011/landscape/candidate-v005.png`
- **SHA-256:** `ba44fb7ec4c0ac865e890894d8903f5260a9748c817d92bf82e7012d0df556e6`
- **Reference:** `intake/D080/011.jpg`, mapped to stanza 11 by the S011 plan entry and reference map. The plan notes the caption adds Bhattathiri’s prayer; that devotional note is not rendered as an extra person. This disclosed departure is present and is not a defect.
- **Inspection finished:** `2026-12-05T13:06:02Z` (UTC; recorded with `date -u` immediately after this image’s inspection).
- **Anatomy:** The five figures (Krishna, Akrura, Kritavarma, Balarama, and Satyabhama) remain visually distinct, with no apparent duplication, fusion, malformed face, or extra/missing limb. All main figures’ faces, hands, feet, and the jewel are within the image. Akrura kneels with a connected body and ordinary proportions.
- **Faces:** The five faces are distinct and legible. Krishna’s small forehead mark is a traditional U-shaped namam; no unallowed forehead stroke or fleck is apparent on the other faces. Akrura and Kritavarma read as adult men; Satyabhama as an adult woman; Balarama as an adult man.
- **Hands/feet:** On the action figures, Krishna’s two presenting hands show five digits each; Akrura’s two receiving hands show five digits each. Balarama’s resting hands appear normally formed; Satyabhama’s joined hands are too small/overlapped for every digit to resolve at native scale, with no visible wrong digit. Visible toes on Krishna, Akrura, Balarama, and Satyabhama are small; their digits are not all independently resolvable at native scale, and no visible toe error is apparent. This is a miniature-scale observation, not a defect or uncertainty.
- **Clothing and cast:** The five-person cast follows the plan: Krishna reveals the jewel before Balarama and Satyabhama; Akrura receives it, while Kritavarma is present. Bare male upper torsos are ordinary traditional dress. Satyabhama is modestly covered and dignified; there is no sexualized framing. No Duryodhana appears, so the Duryodhana crown restriction is not implicated.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or border is visible. I checked the water, ground, and corners.
- **Scene and reference fidelity:** The candidate makes the return/revelation and entrusting of the jewel clear in a calm Dwaraka assembly, which follows the Sanskrit and the S011 plan. It departs from the supplied crowded, glossy source composition as instructed. The disclosed Bhattathiri prayer addition remains absent as a figure.
- **Character/deity contract:** Krishna is adult, matte indigo-blue, two-armed, with no Vraja peacock crown; the simple yellow hairband is a low restrained headpiece and his forehead mark is an allowed namam. Warm-brown human skin fails: skin-only patches yielded median RGB / R−B of `(201,110,38)` / **163** on Akrura’s forearm at `(1030,475)`, `70×35`; `(195,105,37)` / **158** on Balarama’s face at `(320,218)`, `40×35`; and `(193,103,38)` / **155** on Kritavarma’s face at `(1450,205)`, `35×35`. These regions and the other exposed human skin visibly read orange/copper, not brown, and exceed the about-145 ceiling.
- **Verdict: needs-fix.** Orange/copper skin is conspicuous on the human cast, especially Akrura’s large exposed forearm and torso, and the sampled R−B medians are 155–163. It is visible in the full image and violates the skin contract. No other reviewed area presents a visible defect.

## Commands and review evidence

Commands run included:

```text
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d080-review-v2d/expected.sha256'
sha256sum <all frozen review-contract paths> <reference-map.json> <photo-captions.txt>
file <both candidate paths> <010.jpg> <011.jpg>
magick <candidate> -crop ... <absolute .review-scratch output>
magick <candidate> -crop ... -channel R|G|B -separate -format '%[fx:median]' info:
```

The full candidate images and their focused scratch crops were visually viewed individually. ImageMagick channel medians were normalized to 0–1 in its output and converted to 8-bit RGB for the values above. The scratch crops are review aids only; originals were not edited.

## Recommendation and approval state

Regenerate both candidates with human skin that visibly reads warm brown and measures at or below the plan’s ceiling; then obtain a fresh independent visual review bound to each new exact checksum. These findings do not constitute artwork approval. Both images remain unapproved. I found no unresolved question requiring a captain decision, so the captain-call inventory for this review is empty.
