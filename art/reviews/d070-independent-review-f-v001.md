# D070 independent landscape review

## Scope and method

I independently inspected the three selected candidate files at native resolution and in enlarged crops of faces, hands, feet, cast groups, creature anatomy, corners, ground, water, and textured areas. Crop/enlargement outputs were written only under this worktree's `.review-scratch/`; candidate and reference inputs were not changed. I did not read producer review records, existing D070 review reports, or approval manifests. These are checksum-bound review verdicts, not artwork approvals. All artwork remains unapproved.

I ran `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d070-review-f/expected.sha256`; all three candidate lines returned `OK`. I also ran `sha256sum` on each frozen contract file listed below and confirmed each actual value equals the expected value in the task brief. `identify` reported the landscape candidate dimensions as 1670×941 (S006), 1672×941 (S009), and 1670×942 (S010). Focus crops used `magick INPUT -crop ... +repage -resize ... ABSOLUTE_OUTPUT`, with every output under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/.review-scratch/`.

The mapped reference photos' actual checksums match `reference-map.json`: `006.jpg` = `3514643fbc20ecf0217e7a485288d37ad2fbc5a722b559ac59cd80ef3e34ba53`, `005-2.jpg` = `114fc046028c6cbf69048426602e998bf34d83251e00d1c3ea1a09ecdaec9a48`, and `010.jpg` = `79bb863a4c405468410c9dbfaf608e381094b8bab66836e7af6264ed30edb095`.

### Contract hashes actually read

| Contract file | SHA-256 |
|---|---|
| `art/plans/d070.json` (frozen final plan) | `fd3d215d85f0eac1862d49a5d62ba3106baa297a4195bcd94197f0f68fb0af55` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/d070-arishta-vrishabha/character.json` | `8ad3ccd5c18175be5db5cb25069ef4b80c3fd2041bfaaad2febb9e168343c0ab` |
| `art/bible/characters/d070-shankhachuda/character.json` | `3f2f4fc8663a10a1fe0eb881bb2579d0697d05c3a4b09b44fab8b96b441f1eb2` |
| `art/bible/characters/d070-sudarshana-vidyadhara/character.json` | `3b8149344d78cce0a6a6317e3adf17746b3dc9ad68e14dba766932daa8f3a48e` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/nandagopan/character.json` | `56c05bed530c956487d19773766dee57e2e1365511e99f084143491cb1241c36` |
| `art/bible/characters/vraja-cattle/character.json` | `38422f6861aaca040d43d24a0c89b8413893b80bf4a077c2906c89012f291361` |

Reference metadata hashes: `content/sources/d070/reference-map.json` = `b82dd725dafb795b73709b7fed262c71c98dd6f4cb0d7ac0c9ab64b12fc6271b`; `content/sources/d070/photo-captions.txt` = `bf72702ef99a4328901df7fc24a590734f810927018aa3a527cd27a3d81b7df2`.

Plan and source mapping evidence is in the frozen plan at stanzas S006/S009/S010 (lines 292, 443, 493), chapter source at `content/daskams/d070.json` (lines 101, 152, 169), and `content/sources/d070/reference-map.json` (lines 67–70, 100–103, 112–115). The chapter's own stanza 9 caption reread appears in `content/sources/d070/photo-captions.txt` under `005-2.jpg` and `#9`. The plan/reference map explicitly disclose that `005-2.jpg` has an incorrect download index/name inherited from stanza 5 and maps to stanza 9 by its verified caption; the plan excludes the older caption's fallen trees because they are absent from the canonical verse. The plan also discloses the S006 photo's storm, village, and scale as reference-only details to omit, and asks that the busy S010 reference be recomposed as a smaller distinct group.

## Candidate reviews

### Stanza 6 — landscape candidate v005

- **Candidate:** `artifacts/d070/s006/landscape/candidate-v005.png`
- **Verified SHA-256:** `b658ac239f1c40b663b95cfbe1acef60d731dd7babce01a5c80ae981899845e1`
- **Reference:** `intake/D070/006.jpg` (actual checksum above); map entry `reference-map.json:67–70`.
- **UTC inspection finished:** `2026-12-03T14:43:52Z` (`date -u`).
- **Anatomy:** Krishna has one face, two attached arms and two legs. The bull reads as one coherent animal with one head, two horns, four attached legs, and one tail; no extra or fused limbs. Human faces and bodies are distinct; no accidental duplicates are visible.
- **Faces:** Krishna's youthful face and the human faces are intact at enlarged scale. No malformed facial features. Krishna's forehead has no clearly visible disallowed mark.
- **Hands/feet:** Krishna's outstretched hand has five visible digits; his lowered hand has five. Both visible feet show five toes each. Bull feet are cloven hooves, not malformed human digits. No hand or foot is cut by the frame on Krishna.
- **Clothing and cast:** Krishna wears yellow dhoti, muted red-orange shawl, low ochre-gold band, and one upright peacock feather; restrained ornaments. Bare male gopa torsos are ordinary traditional dress. Three distinct Gopikas and a small cowherd group are present behind the focal action; dress is modest. Skin sample from a skin-only gopa chest patch at candidate pixels `(120,350)`–`(179,409)` has median R−B `142`. It reads warm brown rather than orange/copper and is within the captain's roughly 140–145 allowance when it remains visibly brown.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark seen in corners, foliage, water, ground, or other textured regions.
- **Scene and reference fidelity:** The formidable bellowing bull faces Krishna in a pasture, with the watchers behind. The supplied photo's stormy village and oversized scale are explicitly disclosed as reference-only and omitted as required; no conflicting reference detail was carried into the scene. No required scene element is missing.
- **Character/deity contract:** Krishna reads as matte deep blue, youthful, and two-armed; Arishta reads as a dark single bull. Palette, clothes, and symbols follow the binding contracts.
- **Verdict: PASS.**

### Stanza 9 — landscape candidate v005

- **Candidate:** `artifacts/d070/s009/landscape/candidate-v005.png`
- **Verified SHA-256:** `2daaace9e853503e19732b039ecce15b17cc3c794b434f8122608c0baceae182`
- **Reference:** `intake/D070/005-2.jpg` (actual checksum above); map entry `reference-map.json:100–103`.
- **UTC inspection finished:** `2026-12-03T14:44:02Z` (`date -u`).
- **Anatomy:** Krishna has one face, two attached arms and two legs. The defeated bull is one coherent animal, naturally recumbent; no visible extra or missing limb. The Devas, cowherds, and Gopikas are distinct, with no fused or duplicated person.
- **Faces:** Krishna, the Devas, and foreground Gopikas have legible, normally formed faces at enlarged scale. Krishna wears a small traditional U-shaped namam, allowed by the bound character contract. No other facial mark is visible.
- **Hands/feet:** Krishna's raised hand shows five digits and his lowered hand five; each visible foot shows five toes. Gopikas' palms are joined in prayer and are not open hands. No key extremity is cut off.
- **Clothing and cast:** Krishna's yellow dhoti, muted red-orange shawl, low band, and single feather conform; Gopikas wear modest village saris. Devas, cowherds, and Gopikas form distinct, subordinate groups. Skin-only patches at candidate pixels `(985,135)`–`(1034,184)` on a Deva and `(1360,560)`–`(1409,609)` on a Gopika arm measured median R−B `136` and `135`, respectively; both read warm brown, not orange/copper.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark seen in corners, tree, sky, grass, or ground.
- **Scene and reference fidelity:** Devas praise Krishna from the upper terrace while he stands beside the defeated bull, with cowherds and Gopikas below. The corrected stanza 9 reference mapping is present as disclosed; the older fallen-trees detail is omitted as required. No required scene element is missing.
- **Character/deity contract:** Krishna's form, palette, and allowed namam conform. The generic Devas' faces, skin, dress, and two-arm forms are otherwise consistent with their contract. **Visible defect:** each of the three Devas at approximately candidate pixels `x=1015–1450, y=8–100` wears a tall stacked, highly ornamented gold crown. The repeated tiered headpieces read as elaborate palace-like regalia, beyond the Devas contract's modest crowns. They are clearly visible on the full image and conspicuous in the enlarged terrace crop; this is not an incidental tiny detail.
- **Verdict: NEEDS-FIX.** Reduce all three crowns to modest, restrained headwear consistent with the Devas character contract. This finding is bound only to the candidate checksum above.

### Stanza 10 — landscape candidate v006

- **Candidate:** `artifacts/d070/s010/landscape/candidate-v006.png`
- **Verified SHA-256:** `843239049060d41e1a5fb89c279015962c0aa85ee4eda1837eb45df35256e627`
- **Reference:** `intake/D070/010.jpg` (actual checksum above); map entry `reference-map.json:112–115`.
- **UTC inspection finished:** `2026-12-03T14:45:05Z` (`date -u`).
- **Anatomy:** Krishna has one face, two attached arms, and two legs in a readable running pose. The three cowherds are distinct and naturally proportioned. Two running bulls are individually readable with normal bovine heads, horns, legs, and tails; their overlaps do not fuse their bodies. No accidental duplicate people or creatures.
- **Faces:** Krishna and the laughing cowherds have intact youthful/adult faces, no malformed features, and no unallowed forehead mark on Krishna.
- **Hands/feet:** Krishna's open hand shows five digits; the cupped calling gesture beside the third gopa's face shows four upright fingers, with the thumb hidden by the hand's angle/face overlap and no visible digit anomaly. Krishna's two visible feet each show five toes. The enlarged runner-foot crop shows natural bare feet and no visible extra, missing, or fused toes.
- **Clothing and cast:** Krishna's yellow dhoti, muted red-orange shawl, simple low band, and one feather conform; the cowherds' simple village dress is modest. A skin-only gopa patch at candidate pixels `(140,360)`–`(189,409)` measured median R−B `137` and reads warm brown, not orange/copper.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark in corners, foliage, path, ground, or other textured areas.
- **Scene and reference fidelity:** Krishna and laughing cowherds playfully urge running bulls along the homeward path, with a Vraja home silhouette beyond. The dense pastoral reference is recomposed into a smaller distinct group as required. No required element is missing.
- **Character/deity contract:** Krishna is the single deep matte blue youth in the specified clothing and headwear; the ordinary cattle have natural proportions and muted coats. No contract mismatch seen.
- **Verdict: PASS.**

## Recommendation and captain-call inventory

Keep S006 v005 and S010 v006 at pass for their exact checksums. Request a revision of S009 v005 to reduce the three Devas' crowns, then conduct a fresh review against the resulting exact candidate checksum. These findings do not approve or publish any art and do not change an approval manifest.

I inventoried the complete findings above and found no unresolved captain decision raised by this review. The standing pending art approval remains pending and is not a decision made here. The captain-call inventory for this review is empty.
