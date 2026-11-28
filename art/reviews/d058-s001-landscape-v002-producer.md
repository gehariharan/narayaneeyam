# D058 S001 landscape candidate v002 — producer review

- Result: needs-fix; not a selected or published version.
- Inspected: 2026-11-27T22:06:30-08:00 at native 1672×941, then focused face, both hands, feet and skin crops.
- Candidate: `artifacts/d058/s001/landscape/candidate-v002.png`
- Candidate SHA-256: `8f1ca137ce68c5c9fd6fdb81e400b632b371f684f61a5f9d574a587cf5f283ae`
- Prompt: `artifacts/d058/s001/landscape/prompt-v002.txt` (SHA-256 `4ccbc4648ec979fc3c4e65ba7db23c0ba8ceff5a927434249acada854644781d`)
- Character and series contract hashes match the v001 producer record.
- References and native ImageGen arguments: `artifacts/d058/s001/landscape/arguments-v002.json`.

The scene still matches stanza 1, with Krishna and distinct gopas playing while cattle graze at a distance. Krishna now has a plain forehead and deep indigo-blue skin: a 31×31 cheek median at `(745,325)` is RGB `(55,74,115)`, blue-minus-red 60, meeting the contract. His raised open hand and extended hand each show four fingers plus a thumb in enlarged crops; no extra hand or limb is visible.

Human skin remains too orange in three tested skin-only 31×31 patches: a left gopa arm at `(120,330)` is RGB `(187,103,39)`, red-minus-blue 148; an upper gopa face at `(470,275)` is `(190,108,38)`, difference 152; a right gopa torso at `(970,350)` is `(189,105,38)`, difference 151. The required warm-brown limit is under about 120, so this candidate needs one more localized correction. The D049 comparison arm patch is `(159,95,30)`; the edit target is a less saturated brown near `(145,95,55)`. Krishna's visible feet are partly obscured by foliage in this crop; toe count is not resolved here and must be checked on the next version. This is a producer review, not an independent review or approval.
