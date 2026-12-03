# D071 independent landscape candidate review

## Scope and method

I independently reviewed five read-only landscape candidates against the frozen final plan, the bound series and character contracts, canonical stanza content, and each mapped numbered intake photograph. I viewed each 1672 × 941 candidate at native resolution and inspected focused enlargements saved only in this worktree under `.review-scratch/`. I checked image faces, connected anatomy, visible extremities, scene details, borders, ground, water, and corners for text or signature artifacts. The scratch crops are review aids only; no candidate, master, approval manifest, or project file was changed. The review is bound to the exact candidate SHA-256 and final-plan SHA-256 below. It does not confer artwork approval.

Mechanical candidate verification: `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d071-review-a/expected.sha256` returned `OK` for all five candidates. The expected list was used as supplied. The frozen contract files below all hashed to their expected values. Candidate dimensions were checked with `file`; focused enlargements were made with ImageMagick `magick ... -crop ... +repage <absolute .review-scratch path>`; all output paths were under this worktree's `.review-scratch/`.

The frozen final plan SHA-256 is `e119780bebe09a17b3bc0ba9c47a39b50b913dca2845382448867d948f0ebad1`. The five stanza entries and scene/reference guidance are at `data/d071-production/review-contract-a/art/plans/d071.json:49-257` (entries begin at lines 49, 89, 134, 177, and 220). The source chapter's stanza records begin at `content/daskams/d071.json:16,33,50,67,84`; the corresponding photo map entries are at `content/sources/d071/reference-map.json:12-58`. Numbered intake photos 001.jpg–005.jpg are mapped respectively to stanzas 1–5. Their OneDrive copies have the same hashes as the worktree intake photos.

The plan discloses the relevant reference differences: stanza 1's photo shows a dark horse in woods, while the plan follows the canonical Sindhu shore arrival; stanza 2's photo omits the roar's effect on Gokula; stanza 3's hoof-to-chest contact is unclear in its photo; stanza 4's photo shows Krishna on Keśī, contrary to the verse-led throw; stanza 5's photo shows Krishna's arm in Keśī's mouth. I state these deviations per image and judge all other areas against the final plan. The source map hash is `a82e35e9835e515c0b28aef06f08d70ace5e45da0d7f847b5b3fbe4ed7052197`. The requested `content/sources/d071/photo-captions.txt` was absent at the specified checkout path, so it has no hash to report; the mapped intake copy at `intake/D071/photo-captions.txt` exists and hashes to `3cde047bad68b5fd6ea57d7981f7ec232ad1d98d878e671deba16d906e4f2ab0`.

## Contract-file SHA-256 values

These are the actual hashes of the frozen files read/checked for this review; each equals the expected value supplied in the brief.

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d071.json` (final plan) | `e119780bebe09a17b3bc0ba9c47a39b50b913dca2845382448867d948f0ebad1` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| `art/bible/characters/d071-keshi-horse/character-v001.json` | `e39856c41ec499d16586bff4b6a8a5308d4fb11b21a58e812b152a2a38490197` |
| `art/bible/characters/d071-vyomasura/character-v001.json` | `2e8455d9be6b3ff5928454b373a674a7bdfe6d8b1cc898b39202217709766b88` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/kamsa/character.json` | `350e683816ad1e7a3edc8ecb6dac2b3a1c4a8dd910a34a3af9d2cf41983b0ab6` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Other reference evidence hashes: `intake/D071/001.jpg` `6f2bee8e3528857fc5a91433294f2fc82ab340266ef044d5fbc3f484093f4872`; `002.jpg` `5eaac9bb35de5f7cd7787ec35225754dc510d4a9ae8e6bcd2158f821398d530b`; `003.jpg` `995f070bfc5eeef052717a56e4f4c4cf02a683ce448389618239e29006c2fbaa`; `004.jpg` `1e89fb4060db2ec66996d81271155d98a4a69923890e58c6433e462b50d134be`; `005.jpg` `717fb1bce6d7d41377bcea72d6532c2d0e3ade1b3366e96d809bc18b8cca5ab9`. Each corresponding OneDrive file returned the same hash.

## Candidate findings

### Stanza 1 — landscape candidate v001

- **Candidate SHA-256:** `0a066a0dd547624f23b19a04fce8a1da2e617c61aa0a2f6b121e212d4e5f738d`
- **Finished inspection (UTC, from `date -u`):** `2026-12-03T12:38:22Z`
- **Anatomy:** One recognizable horse with one head, two ears, four attached legs and one tail. The running pose is coherent; no duplicated or fused body parts.
- **Faces:** Horse face and open mouth are coherent at native and enlarged views. No human faces are required.
- **Hands/feet:** No human hands or feet. Four hooves are visible and attached.
- **Clothing and cast:** The sole character matches the planned single Keśī arrival. A conspicuous patterned ochre-gold collar/neckpiece with a round medallion occupies the horse's neck (approximately native pixels x=735–995, y=300–475). The plan and Keśī contract do not disclose this character ornament; the exception for restrained gold ornaments applies to young Krishna, not Keśī.
- **Text/signature artifacts:** None visible in the sky, shore, path, vegetation, or corners.
- **Scene/reference fidelity:** The candidate shows the plan's pale Sindhu shoreline, open land path, and Vraja-bound movement. The mapped photo (001.jpg) instead shows a dark horse in woods; the plan explicitly records that mismatch and asks for verse-led recomposition. The candidate follows that plan.
- **Character/deity contract:** Horse anatomy and dark coloring fit the Keśī contract. The undisclosed ornate collar is the visible defect cited above.
- **Verdict: needs-fix.** Remove the conspicuous undisclosed gold collar/medallion; the rest of the scene is clear.

### Stanza 2 — landscape candidate v002

- **Candidate SHA-256:** `70a2eec1758134140b7feb50da4d987116d20760e14c705cf9ed89d6301380aa`
- **Finished inspection (UTC, from `date -u`):** `2026-12-03T12:38:31Z`
- **Anatomy:** Keśī has one head and four connected legs in a readable rearing pose. Krishna has one face, two attached arms and two legs. The three retreating residents remain distinct with connected limbs; no visibly malformed or duplicated person. Some resident digits are small at native size and show no visible error.
- **Faces:** Krishna and the three residents have readable, distinct faces. Horse face/mouth reads as a neigh. Krishna's forehead is bare.
- **Hands/feet:** Krishna's two hands are closed, so there is no open hand to count; both visible feet show five toes each. The small background hands/feet are visible without a defect.
- **Clothing and cast:** Krishna wears a yellow dhoti, muted red-orange shawl, low band, and one upright peacock feather. The residents form a small distinct group in modest village wraps/dhotis; ordinary bare male upper torsos are not a defect. Two skin-only patches on adult residents measured median R−B **130** and **110**. Both read as natural warm brown, not orange, and are within the bound approximately 140 ceiling.
- **Text/signature artifacts:** No text, signature, logo, or watermark. The curved strokes from the horse's mouth read as sound cues, not text or rays.
- **Scene/reference fidelity:** The mapped photo (002.jpg) shows a rearing Keśī before Krishna but no frightened Gokula group. The plan discloses the missing roar disturbance and requires a small retreating group; the candidate supplies it and places Krishna steady in the clearing.
- **Character/deity contract:** Krishna's indigo-blue skin, youthful proportions, two-arm anatomy, and low band/feather fit. Keśī is dark and equine. Residents read warm brown and wear modest clothing.
- **Verdict: pass.**

### Stanza 3 — landscape candidate v001

- **Candidate SHA-256:** `c7bafd8a30b35e1d2f85ef658ac4c04c199c829e7a5bcde8ec1267ea564ec049`
- **Finished inspection (UTC, from `date -u`):** `2026-12-03T12:42:48Z`
- **Anatomy:** Krishna has one face, two attached arms and two legs. Keśī has one head and four connected legs; one forehoof visibly meets Krishna's upper chest. No injury or fused body. Krishna's two visible hands each show five digits; both feet show five toes.
- **Faces:** Krishna is calm and recognizable; horse face is expressive but not malformed. A narrow orange-gold single vertical stroke is visible on Krishna's forehead (approximately native pixels x=421–443, y=131–160). It is not a bare forehead or a clearly U-shaped namam.
- **Hands/feet:** As counted above, five digits on each visible hand and five toes on each foot; no extra or missing digits seen.
- **Clothing and cast:** Krishna's dhoti and shawl are modest and fit the scene. No other human cast.
- **Text/signature artifacts:** None visible in the river, ground, foliage, sky, or corners.
- **Scene/reference fidelity:** The mapped photo (003.jpg) shows Keśī rearing toward Krishna, with the chest-kick contact unclear. The candidate makes hoof-to-chest contact as required by the plan, without injury.
- **Character/deity contract:** Krishna's youthful blue form and two-arm anatomy fit, but the forehead stroke is not the allowed bare/small traditional U-shaped mark. Keśī is rendered lavender/pink with a cream mane across the main body (approximately native pixels x=585–1515, y=50–880), clearly unlike the contract's single dark horse. Both differences are plainly visible at full-image scale.
- **Verdict: needs-fix.** Remove the non-U forehead stroke and render Keśī dark as required by the bound character contract.

### Stanza 4 — landscape candidate v004

- **Candidate SHA-256:** `220d003e72e7de4b43779c31261bee63772cf64fd418f103316309c16942a362`
- **Finished inspection (UTC, from `date -u`):** `2026-12-03T12:38:54Z`
- **Anatomy:** Krishna has one face, two attached arms and two legs. He grips one of Keśī's lower hooves with one hand; his other arm is extended naturally. Keśī has four connected legs and one body; a single dust trail suggests the return without a duplicate horse. Krishna's open hand shows five fingers and each visible foot shows five toes.
- **Faces:** Krishna is serene and horse face is coherent. No malformed face or unauthorized forehead mark is visible.
- **Hands/feet:** Five fingers on the open hand; five toes on both visible feet. The hoof-gripping hand is closed around the hoof.
- **Clothing and cast:** Krishna's clothing and single low feather band are modest and within contract. Keśī has a small decorative gold collar (approximately native pixels x=1190–1320, y=115–225); this horse ornament is not disclosed by the plan or Keśī contract.
- **Text/signature artifacts:** None visible in the sky, dust trail, ground, vegetation, or corners.
- **Scene/reference fidelity:** The mapped photo (004.jpg) shows Krishna riding/standing on Keśī. The plan explicitly discloses that conflict and requires the verse-led hoof-grip throw. This image shows Krishna throwing one horse into open space; the dust arc implies the return and no second horse is drawn.
- **Character/deity contract:** Krishna's youthful indigo-blue form, ordinary two-arm anatomy, modest clothing, and bare forehead fit. Keśī is dark and anatomically equine. The undeclared collar is a visible character ornament outside the plan/contract.
- **Verdict: needs-fix.** Remove the undeclared gold collar; the throw composition follows the canonical scene plan.

### Stanza 5 — landscape candidate v001

- **Candidate SHA-256:** `6e981355ab368b7f560124d8eca8f27ec9a71bda6b43b0716a26ecde42928556`
- **Finished inspection (UTC, from `date -u`):** `2026-12-03T12:39:01Z`
- **Anatomy:** Keśī has one head and four attached legs. Krishna has one face and exactly two attached arms: one visibly enters the horse's mouth and the other extends clearly to his side. The expanded arm is connected and non-graphic. Both figures' visible extremities remain within the frame. Krishna's open hand shows five fingers; each visible foot shows five toes.
- **Faces:** Krishna is calm; horse face and open mouth are coherent. Krishna's small forehead mark reads as a traditional U-shaped namam, which the bound contract allows.
- **Hands/feet:** Five fingers on the open hand and five toes on each visible foot. The arm inside the mouth is not detached; no extra hand appears.
- **Clothing and cast:** Krishna's yellow dhoti and muted red-orange shawl are modest; one low band and one upright feather. No other human cast.
- **Text/signature artifacts:** No text or signature in the foliage, ground, river, or corners. No gore.
- **Scene/reference fidelity:** The mapped photo (005.jpg) also shows Krishna's arm in Keśī's mouth. The plan's required visible arm path, expanded throat contact, and non-graphic treatment are clear.
- **Character/deity contract:** Deep matte blue youthful Krishna and dark equine Keśī fit the bound character contracts. No unauthorized ornament or mark observed.
- **Verdict: pass.**

## Recommendation and captain-call inventory

Rework and reinspect the exact candidate versions with needs-fix findings (stanzas 1, 3, and 4), then bind any new review to each new checksum and the same exact final-plan bytes unless the plan changes. Stanzas 2 and 5 pass this independent review. All artwork remains unapproved; this report makes no approval decision.

Captain-call inventory for this review: **empty**. The standing pending captain art approval is outside this report and was not raised or answered here. I reviewed the full findings surface for new decision requirements and found none; the fixes are direct applications of the supplied contracts and plan.
