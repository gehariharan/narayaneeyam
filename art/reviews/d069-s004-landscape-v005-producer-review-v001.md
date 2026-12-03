# D069 S004 landscape candidate v005 producer review

- Reviewer: Codex producer self-review
- Inspected at: 2026-12-03T09:16:49Z
- Candidate: `artifacts/d069/s004/landscape/candidate-v005.png`
- SHA-256: `bef257ecc13c7f603566d60a40343809e105538d1a076f0a613adb7041666442`
- Native dimensions: 1672x941
- Mapped reference: `intake/D069/004.jpg` (SHA-256 `6cc238afd8762540a925239382ecd6fe476cbfbb27b912eb2f0791ea9f032321`)
- Caption mapping: `intake/D069/photo-captions.txt#4` (unpadded caption key)
- Frozen plan: `art/plans/d069.json` (SHA-256 `9c30e63fb34d2ed95235b7a0198399ee4f93e12e88f78538e2cf37b283d26d45`)
- Prompt: `artifacts/d069/s004/landscape/prompt-v005.txt` (SHA-256 `e625de5c7ff98382cbb7e10cf02e27ab002a4b64e910ac216e636d002b94ce7f`)
- Call arguments: `artifacts/d069/s004/landscape/reference-arguments-v005.json` (SHA-256 `84e7f22fd3d4d2361a8c7b0680bba05ca79b6fffe99700eefb69d92064991e70`)
- Series amendment: `art/bible/series-amendment-v001.json` (SHA-256 `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476`)
- Character contracts: Krishna youth v002 (`eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`); gopikas (`a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665`).
- Detail views: flute and hands `artifacts/d069/s004/landscape/inspection-v005/flute-hands-2x.png` (SHA-256 `26b8e5e569a1e50a955916b6facf301d8376ea9a8ae18f172fb87a97a289e0f2`); right gopi face `artifacts/d069/s004/landscape/inspection-v005/right-gopi-face-2x.png` (SHA-256 `971dab03f1a4d3d0c1fad258dd0d41f236e008c5bb4e090d6b04afdf7f299776`); feet overview `artifacts/d069/s004/landscape/inspection-v005/feet-overview.png`.

## Findings

The exact native image preserves one Krishna playing the flute among four distinct, modestly dressed gopis, including the shoulder touch. Faces are distinct, limbs remain connected, and the visible flute hands and feet show no clear anatomy defect. The forehead mark is a small U-shaped namam and is allowed. No text or watermark is visible.

The selected gopi cheek patch at (1025,220), sampled over 20×20 skin-only pixels, has median RGB (187,106,42), R−B 145. In the full image and enlarged face view it still reads orange-copper, so it fails the warm-brown appearance rule despite reaching the stated upper numeric edge. This is the best inspected S004 version after the authorized fresh generation; skin remains a residual.

## Outcome

Needs-fix for reference-versus-candidate review only, with the skin-only residual recorded under `skin-forehead-standing-rule-20261129`. This is a producer review, not an independent review or art approval. Candidate remains unapproved; fresh independent exact-checksum review is pending.
