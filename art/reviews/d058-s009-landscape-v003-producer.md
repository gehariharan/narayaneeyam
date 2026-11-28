# Producer visual review: D058 S009 landscape v003

- Reviewer: producer
- Reviewed at: 2026-11-28T19:55:17Z (UTC)
- Candidate: `artifacts/d058/s009/landscape/candidate-v003.png`
- SHA-256: `04b3ee093143056b5463b8ea6ff43766bcb5f8927e9a17e8950aa2a2bb619dbd`
- Native dimensions: 1672x941
- Result: **uncertain; superseded after targeted hand edit**
- Inspected the full candidate at native resolution and individual enlarged figure, face, right-hand, and feet views. Compared it with `intake/D058/009.jpg` and the shared Krishna identity reference.

## Bound inputs

- Final scene plan `art/plans/d058.json` — SHA-256 `f92fecbca169993df1f44132f90ce902ef25743ce7a6296d6cc2bda4994bcb64`
- Stanza reference `intake/D058/009.jpg` — SHA-256 `88466c8574c5296264fe6b1fd78f65117a1f3ff1e6ac119e6cd3e2ae201064e6`
- Prompt `artifacts/d058/s009/landscape/prompt-v003.txt` — SHA-256 `a0b82c6c0000848547f4b4ab9735a0f233e1730018aae2ba1786d1cd46558efa`
- Arguments `artifacts/d058/s009/landscape/arguments-v003.json` — SHA-256 `623179f601405e06c5f911c5c1a5ca6b9d973b6f48f995d801efc11729b0bf39`
- Provenance `artifacts/d058/s009/landscape/provenance-v003.json` — SHA-256 `8bda509053cb00f45934d17fd07fcdf29e2e5ee3ba11cd0dde692dfe4093ad2e`
- Series bible `art/bible/series.json` — SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- Bound series amendment `art/bible/series-amendment-v001.json` — SHA-256 `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476`
- Bound Krishna contract `art/bible/characters/krishna-vrindavan-youth/character-v002.json` — SHA-256 `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`
- Gopas contract `art/bible/characters/gopas/character.json` — SHA-256 `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0`

## Image-specific observations

The deep-blue correction worked: skin-only 20x20 patch medians were `(56,75,112)` at the cheek (B-R 56), `(55,79,122)` at the torso (B-R 67), `(56,73,108)` at the left forearm (B-R 52), and `(51,71,105)` at the right forearm (B-R 54). These meet the bound Krishna contract's B-R minimum of 40.

Krishna has one coherent face, two attached arms, and two legs. His left resting hand shows four fingers and a thumb; his right resting hand shows four distinct fingers, but no separate thumb is visible in the enlarged crop, so its five-digit count cannot be confirmed. Both feet show five toe forms. The small U-shaped forehead mark is permitted by the bound versioned Krishna contract. Yellow dhoti, muted red-orange shawl, low gold band and one upright peacock feather are present.

The scene shows Krishna in the Govardhana cave with three distinct peacocks and scattered white flowers, following the canonical stanza and plan. The mapped painting shows flute-playing and a deer without the cave; the plan correctly records that discrepancy. No readable text, signature, logo, watermark, light rays, extra person, or detached limb was visible.

## Finding and disposition

The right-hand thumb was not visible at this version. Do not use v003 as the selected comparison candidate. A single localized hand correction was made in v004; this record remains producer evidence for the superseded v003 image only. Artwork remains unapproved.
