# Independent review: D085 stanza 3 landscape v005

## Scope and method

I reviewed the single selected image `artifacts/d085/s003/landscape/candidate-v005.png` at native resolution (1672 × 941) and in enlarged detail crops for faces, torsos, hands, feet, corners and the ground texture. Crops were written only to `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/20/narayaneeyam/.review-scratch/d085-s003-v005/`. The candidate and reference were read-only. No approval manifest or project file was changed.

The supplied checksum list was verified using:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d085-review-v3/expected.sha256'
```

Output: `.../artifacts/d085/s003/landscape/candidate-v005.png: OK`.

The final plan and the character and series contract copies were read from `data/d085-production/review-contract-v3/`. Every listed contract hash matched its expected value. The scene plan is `art/plans/d085.json:186-218`; the series color/style contract is `art/bible/series.json:4-6,20-23,34-42`; the adult Krishna contract is `art/bible/characters/d080-krishna-dwaraka/character-v001.json:7-16`; human skin/anatomy contracts are cited below. The plan maps stanza 3 to `intake/D085/003.jpg` and discloses that this photo shows wrestlers rather than the commission (`art/plans/d085.json:70-75,189-195`). The reference-map repeats the stanza/photo mapping at `content/sources/d085/reference-map.json:34-42`. The caption in `intake/D085/photo-captions.txt:15-20` describes Yudhishthira sending Krishna, Bhima and Arjuna to Jarasandha.

The requested `content/sources/d085/photo-captions.txt` is absent in the supplied checkout, so it has no hash to report. The preserved caption copy at `intake/D085/photo-captions.txt` was read and hashed. The OneDrive copy of reference photo 003 was present and byte-identical to the worktree photo.

## Contract and source hashes

Hashes below are actual SHA-256 values of the exact frozen files read. `sha256sum -c expected.sha256` passed for the selected candidate.

| File | SHA-256 |
|---|---|
| `art/plans/d085.json` | `e4af994b37ca554d89a8bbc50efbe8528189a4409a593a3c10cc714854d1083a` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/arjuna-d081/character.json` | `c94aeb0b7f15ac2fbfefe7e45a9afe936fbc3c6629d9d34bca9484dec0a2037c` |
| `art/bible/characters/bhima-d085/character.json` | `5bb7a10e389b091a73eb8d62b178d5949cd7858f5cbf8d878888451bd8080e8e` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/captured-kings-d085/character.json` | `4e284eb7cba1762efe6e809ee896e8a47f16cc18e24b47ee0cb2f9486a27448e` |
| `art/bible/characters/d077-jarasandha/character-v001.json` | `223c01b3e45caf8804a74e82a625ab0e462573e1f0f064bcfab4fe1822e75a0a` |
| `art/bible/characters/d080-duryodhana/character-v001.json` | `b86a5c59e304106d87d2abf32c649c2a89941b1a4f507397d3ce5f559d571bcd` |
| `art/bible/characters/d080-krishna-dwaraka/character-v001.json` | `e3639e913e16a98848c9bd44300f9af99582193045f5b00ebdba4ca4560074e5` |
| `art/bible/characters/draupadi-d085/character.json` | `c057dcb2c73dfce0dc62fe292cdb518e7ef451f334f8a10f82be58ff309b387f` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/royal-messenger-d085/character.json` | `d8ae018de98faab91e4e3ed1be4e4ee906349040e2977dccf61611d3077b99c0` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/sahadeva-d085/character.json` | `233db43191db072d889fb0de368446f37d38a55d03d256a92aea364b6dba4aa4` |
| `art/bible/characters/shishupala-d085/character.json` | `6b0b92052477868a19ce4bf25ea52b8a3d2eb2a6e9bed8f3a5bdd35ffbd26ce2` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |
| `art/bible/characters/yudhishthira-d085/character.json` | `e8040ca76961e4db5d5211b2120af5b619653cf92dc7ee9ac8a6c839b59535ce` |
| `content/sources/d085/reference-map.json` | `09047a655fb09286ad12f9dba5ce89400bd19c06edda3168a26d245de0aa8423` |
| `content/sources/d085/photo-captions.txt` | **Missing at the requested path** |
| `intake/D085/photo-captions.txt` (preserved caption copy) | `2b69d0d6bf8be015b013d9d6dcca520aed474310aede3fddb8dfe09238cf77c1` |
| `intake/D085/003.jpg` | `f9534282c8bbb7d7bf07fb7e4a4fb051524042206690ab4df72e7c7bddce671f` |
| OneDrive `intake/D085/003.jpg` | `f9534282c8bbb7d7bf07fb7e4a4fb051524042206690ab4df72e7c7bddce671f` |

## Candidate review

- **Image:** D085 stanza 3, landscape, candidate v005
- **SHA-256:** `c210dadd4013ff29eb0814a3dd74686e9936260f885d4324afd265580fa60141` (verified by the supplied checksum list)
- **Inspection finished:** `2026-12-06T08:13:57Z` (UTC; read from `date -u` after finishing this image's inspection)
- **Verdict: needs-fix**

### Anatomy

Krishna, Bhima, Arjuna and Yudhishthira each have one face, two attached arms and hands, and two attached legs and feet. Their proportions and limb connections look coherent in the full image and enlarged crops. No extra, missing or fused limbs are visible. Main feet are fully shown; the visible toes resolve as five on each foot. No face is malformed or cut off. Peripheral figures cropped by the frame are incidental attendants; their edge crops are natural. No anatomy defect found.

### Faces

The four principal faces are individually distinct and normally formed. However, two attendants on the right repeat the same moustached, pink-turbaned face: approximately candidate pixels **x=1230–1300, y=215–290** and **x=1550–1620, y=205–285**. In the enlarged views they share the same eye/brow, nose, moustache, cheek and profile treatment. The matching repeated face is apparent in the full scene and violates the plan's no-duplicated-people requirement (`art/plans/d085.json:194-195`). This is a visible defect.

### Hands and feet

I counted five digits on each of Krishna's two relaxed open hands and on both of Yudhishthira's hands (one extended, one resting on his knee). Bhima's hands are closed; Arjuna's hands are joined in prayer. No malformed digits are visible on those poses. The feet of the four principal figures are present with five toes on each visible foot. Tiny edge attendants' digits are too small to resolve and are not defects.

### Clothing and cast

The image shows Yudhishthira commissioning Krishna, Bhima and Arjuna in a royal hall, with a clear route through the opening behind the travelers. Arjuna wears simple Brahmin clothing and carries no weapon. Bhima's bare upper torso is ordinary traditional male dress, not a defect. Clothing is modest and no sexualized framing is present. Krishna's ochre ornaments and headpiece read as painted traditional ornaments, without metallic reflections or excessive palace regalia.

### Text and signature artifacts

No readable text, caption, signature, logo or watermark is visible. I checked the full frame and enlarged carpet/ground and corner crops. No artifact found.

### Scene and reference fidelity

The candidate follows the stanza plan's commission scene, not combat. The mapped `intake/D085/003.jpg` reference depicts two wrestlers with raised maces, as the plan explicitly discloses; that disclosed scene mismatch is present. The candidate correctly avoids copying the wrestling scene. Its hall, mission gesture and departing trio fit the stanza. The wrong-scene reference is not a candidate defect.

### Character and deity contract

Krishna reads as one mature adult with deep matte blue skin, a bare forehead, ordinary two-arm anatomy, and painted ochre adornments. No unapproved facial mark is visible. Human skin fails the warm-brown contract: the sampled skin-only face patches all read orange/copper in the enlarged views and exceed the stated ceiling. Using `magick` to export each 18 × 18 RGB patch and Python's channel-wise median:

| Figure and skin patch | Candidate region (x, y, width, height) | Median RGB | Median R−B |
|---|---:|---:|---:|
| Bhima, cheek | (256, 282, 18, 18) | (200, 108, 49) | **151** |
| Arjuna, cheek | (470, 268, 18, 18) | (202, 106, 44) | **158** |
| Yudhishthira, cheek | (1370, 276, 18, 18) | (206, 110, 48) | **158** |

These exceed the contract's 110–130 target and the captain review ceiling of about 145. More importantly, each face visibly reads orange/copper rather than natural warm brown in the full image. The Bhima, Arjuna and Yudhishthira contracts require visibly warm-brown skin and reject orange/copper (`character.json` for Bhima and Yudhishthira, lines 7–8; Arjuna `character.json`, lines 14–20); the stanza plan requires the same (`art/plans/d085.json:191-193`). This is a full-image-visible defect.

## Recommendation and approval state

Regenerate this landscape candidate with clearly natural warm-brown human skin and individually distinct attendant faces, then review the new exact checksum. This report is an independent visual review only; candidate v005 remains unapproved and this report does not confer artwork approval.

**Captain-call inventory:** empty for this review pass. The standing pending captain art approval is not a new decision raised by this review.

## Evidence commands

Key read-only verification and inspection commands included:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d085-review-v3/expected.sha256'
sha256sum '/home/gehariharan/firstmate-narayaneeyam-mate/data/d085-production/review-contract-v3/art/plans/d085.json' '/home/gehariharan/firstmate-narayaneeyam-mate/data/d085-production/review-contract-v3/art/bible/series.json' '/home/gehariharan/firstmate-narayaneeyam-mate/data/d085-production/review-contract-v3/art/bible/characters/'*/*.json
identify '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/13/narayaneeyam/artifacts/d085/s003/landscape/candidate-v005.png'
magick <candidate> -crop <region> +repage -resize <scale> <absolute-output-under-.review-scratch>
```

The crop command outputs used absolute paths under the scratch directory above; no candidate or reference input was modified. The skin-patch medians were computed from raw RGB bytes read from the candidate, with each channel median measured independently. Candidate checksum verification and all frozen contract checks completed without a mismatch.
