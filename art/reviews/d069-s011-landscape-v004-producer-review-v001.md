# D069 S011 landscape candidate v004 producer review

- Reviewer: Codex producer self-review
- Inspected at: 2026-12-03T09:18:56Z
- Candidate: `artifacts/d069/s011/landscape/candidate-v004.png`
- SHA-256: `2185969ad95a4e0d82ffbb1a9dd7f4fa73aae6a4d78b27853581c1fbdb2a77e0`
- Native dimensions: 1672x941
- Mapped reference: `intake/D069/011.jpg` (SHA-256 `d8e1db1882d26ea36a31300b64c299e37cd747d63c14c1deaef00dabad3b71b7`)
- Caption mapping: `intake/D069/photo-captions.txt#11` (unpadded caption key)
- Frozen plan: `art/plans/d069.json` (SHA-256 `9c30e63fb34d2ed95235b7a0198399ee4f93e12e88f78538e2cf37b283d26d45`)
- Prompt: `artifacts/d069/s011/landscape/prompt-v004.txt` (SHA-256 `30b55fd92913ad2033b6a27ec29b907c8621fd59f4f8bcf43d3abbc1bcbfaa62`)
- Call arguments: `artifacts/d069/s011/landscape/reference-arguments-v004.json` (SHA-256 `9e95223a3aca3c34f27c1ead553ff9bd92431f9864c1d41bde9a6c386db9ab72`)
- Series amendment: `art/bible/series-amendment-v001.json` (SHA-256 `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476`)
- Character contracts: Krishna youth v002 (`eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`); gopikas (`a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665`); Brahma (`art/bible/characters/brahma/character.json`); Shiva (`art/bible/characters/shiva/character.json`).
- Detail views: Brahma crowns and heads `artifacts/d069/s011/landscape/inspection-v004/brahma-crowns-2x.png` (SHA-256 `bad3cf26d42c6bf7616bf22e0a9aa0d25bb8dbef701296de014c242df4d3a246`); Krishna forehead/face `artifacts/d069/s011/landscape/inspection-v004/krishna-face-2x.png`; Krishna open hand `artifacts/d069/s011/landscape/inspection-v004/krishna-open-hand-2x.png` (SHA-256 `2845e980b9c8bdba19031d2963aec24b68998eee7d4e50bacf9fbc2530d5a9c7`); Shiva face/blessing hand `artifacts/d069/s011/landscape/inspection-v004/shiva-hand-face-2x.png`.

## Findings

The mapped `011.jpg` depicts Vishnu on Shesha with Lakshmi and Shiva, while the candidate follows the disclosed canonical scene: one Krishna, seated gopis, Brahma and Shiva. Krishna's forehead has a single small U-shaped namam, not the earlier angled stroke. Brahma's visible crowns are short, modest ochre ornaments rather than tall palace-like tiers; three front faces and four attached arms remain distinct. Shiva retains his three ash lines, crescent and raised palm. Krishna's raised open hand shows a thumb and four fingers; Shiva's raised blessing hand is connected and countable. No duplicate Krishna, fused body, readable text or watermark is visible.

Skin-only 13×13 patch medians: central gopi at (1045,425) RGB (190,104,52), R−B 138; right gopi at (1330,430) RGB (202,112,59), R−B 143. Both read warm brown at the high end of the allowance. Brahma at (960,100) RGB (231,173,128), R−B 103, matches his warm muted rose-ochre contract; Shiva remains cool blue-grey. Krishna's blue patch at (500,380) RGB (64,107,172) gives B−R 108.

## Outcome

Pass for producer reference-versus-candidate review only. Candidate remains unapproved; fresh independent exact-checksum review is pending. This is a producer review, not an independent review or art approval.
