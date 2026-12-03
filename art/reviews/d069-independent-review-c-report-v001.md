# Independent visual review — D069 S004 landscape v006

## Scope and method

I independently reviewed the single selected landscape candidate at full native resolution (1672 × 941) and in enlarged crops of the full cast, faces, hands, and feet. I compared it with the stanza 4 source photo and the frozen final scene plan, series bible, character contracts, and bound series amendment. I did not read prior review records or producer notes, change project files, or confer artwork approval. Crops are scratch files under the reviewer worktree at `.review-scratch/`; the input candidate and reference remained read-only.

**Recommendation: needs-fix.** This verdict applies only to candidate v006 with the exact SHA-256 below. The broad human-skin areas read orange/copper rather than warm brown. I also see small unbound forehead marks on several gopis in the enlarged view. The scene otherwise follows the plan and has no obvious anatomy, text, or signature defects.

## Hash evidence

The supplied checksum file was checked with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d069-review-c/expected.sha256'
```

Output for the selected candidate: `.../candidate-v006.png: OK`.

The frozen contract files all matched their stated expected hashes. These are the actual SHA-256 values of the files read:

| Contract file | SHA-256 |
|---|---|
| `data/d069-production/review-contract-c/art/plans/d069.json` | `9c30e63fb34d2ed95235b7a0198399ee4f93e12e88f78538e2cf37b283d26d45` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/apsaras/character.json` | `7cb70047c6f0788f396556702e428409ca82ff6bd51eb289d423fc9eabf1a6cc` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Additional source hashes recorded:

- `content/sources/d069/reference-map.json`: `814b9b8a0a74438d9310065cca462f7db2eb09fd55a6f6bc6bf5e6d79d7f5138`
- `content/sources/d069/photo-captions.txt`: `e0755b271ea2ba1bc6f5cd402cc4360bef31c1aac9fe5d442022f2f4cd6ee298`

Candidate checksum, also confirmed directly with `sha256sum`:

`a48cf57c58eb576528c5d913c23804206e7448e188fb3f6d0b75c619315f664b`

## Candidate findings

- **Candidate:** D069, stanza 4, landscape, v006
- **Image:** `artifacts/d069/s004/landscape/candidate-v006.png` in the selected read-only checkout
- **Verified SHA-256:** `a48cf57c58eb576528c5d913c23804206e7448e188fb3f6d0b75c619315f664b`
- **Inspection finished:** `2026-12-03T10:00:20Z` (UTC, from `date -u` immediately after the visual inspection)
- **Anatomy:** One physical Krishna and four distinct gopis; each has one face, two connected arms, and two legs. I saw no duplicated or fused figures, detached limbs, malformed faces, or body proportions that read as defective. All five figures are within the frame.
- **Faces:** Faces are legible and individualized at the image’s native size. Krishna has a small U-shaped forehead mark, which the current contract allows. Enlarged crops show small dark marks/flecks on gopi foreheads around original-image coordinates (x=500–506, y=219–224), (x=1059–1064, y=156–160), and (x=1376–1380, y=242–246). The plan/character contract does not disclose these marks; they are visible in the focused crops. This is an additional contract mismatch.
- **Hands and feet:** I inspected the visible gesture hands and digit outlines in enlarged crops. The clearly spread hands show a thumb and four fingers; Krishna’s flute grip and shoulder-touch hand have no visible extra or missing digit. Every visible foot resolves to five toes: both feet on each of the five figures. No fused or detached hand/foot is apparent.
- **Clothing and cast:** All figures are modestly dressed. Krishna’s bare upper torso is ordinary traditional dress. The gopis wear saris and restrained painted ochre-gold jewelry; Krishna’s low band, peacock feather, and painted ochre ornaments remain within the stated allowance. No eroticized pose or palace-like regalia.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found, including inspection of the foliage, ground, water, and corners.
- **Scene and reference fidelity:** The final plan entry is `d069-s004` at `art/plans/d069.json:218–267`; it calls for one Krishna playing flute while dancing with a small number of gopis, a shoulder touch, rhythmic steps, and moving yellow waist cloth. Those elements are present. The mapped reference is `intake/D069/004.jpg` (`reference-map.json:44–53`, also named by the plan at line 224). The plan expressly notes that the photo repeats Krishna and does not make the flute clear, and directs a single physical Krishna. That disclosed deviation is present in the reference; the candidate correctly shows one Krishna and a clear flute. The candidate’s smaller cast is consistent with the plan’s “small number” instruction.
- **Character/deity contract and skin:** Krishna reads as youthful deep blue, with curly dark hair, one low band and feather, yellow dhoti, muted red-orange shawl, and an allowed small U-shaped namam. The gopis’ skin is broadly orange/copper in the full image, especially the lit faces and exposed arms, rather than natural warm brown. I measured 11 × 11 skin-only patches in the original image; median per-channel RGB and R−B were: left gopi forearm centered (117,318), `(187,109,46)`, R−B **141**; cream-sari gopi cheek centered (465,241), `(191,110,46)`, R−B **145**; red-sari gopi cheek centered (1050,195), `(171,100,40)`, R−B **131**; right gopi cheek centered (1370,240), `(190,108,44)`, R−B **146**. Although the amendment permits values up to about 140 when skin still visibly reads warm brown (and the task’s bound rule allows about 140–145 only under that same appearance condition), these broad patches visibly read orange/copper; one also exceeds 145. This is a needs-fix defect across large, readily visible skin areas, not a miniature-scale ambiguity.
- **Verdict:** **needs-fix** for this exact checksum. The warm-brown skin requirement fails visibly; the forehead marks above are a further undisclosed detail. Do not treat this independent review as artwork approval.

## Evidence commands and references

Commands used included `sha256sum -c` on the supplied expected list; a mechanical SHA-256 comparison of every frozen contract file against its brief-stated value; `identify -format '%wx%h\n'` and `sha256sum` on the candidate; `date -u`; `nl -ba` on the plan, source map, and chapter content; and ImageMagick `magick -crop ... -resize ...` to write enlarged detail crops to `.review-scratch/` under this worktree. Skin measurements came from 11 × 11 pixel patches read from the unchanged candidate and per-channel medians computed from those pixels.

Relevant source locations: the final plan’s stanza 4 starts at `art/plans/d069.json:218` and stanza 4 source mapping is `content/sources/d069/reference-map.json:44–53`. The canonical stanza 4 is `content/daskams/d069.json:67–75`; its commentary aligns with flute, dancing, bangles, shoulder touch, and moving waist cloth.

## Captain-call inventory

Inventory is empty. The pending captain art approval is the standing state and this independent review raises no captain decision. Artwork remains unapproved.
