# D058 S001 landscape candidate v004 — producer review

- Result: needs-fix; not selected as the lead.
- Inspected: 2026-11-27T22:11:58-08:00 at native 1672×941, then focused Krishna face, both hands, both feet and skin-only patches on each visible human figure.
- Candidate: `artifacts/d058/s001/landscape/candidate-v004.png`
- Candidate SHA-256: `14c2f2232d0437f602c15372e033e1dac329b24f1b7a05272a142c0c82fb3778`
- Prompt: `artifacts/d058/s001/landscape/prompt-v004.txt` (SHA-256 `ca235eba9e168ce4a4c368637fd823792600e07905c1245315f6b173211bcb9d`)
- Character and series contract hashes match the v001 producer record.
- Ordered inputs, role labels, hashes and native ImageGen arguments: `artifacts/d058/s001/landscape/arguments-v004.json`.

The full generation makes the complete figure and both feet easier to inspect. Krishna has one face, two attached arms and legs, plain forehead, low band, one upright peacock feather, yellow dhoti and muted red-orange shawl. Both hands have four fingers and one thumb in the enlarged crops. The left foot has five visible toes. The strongly side-view right foot has only four distinct toe/nail forms; one is not separately visible, so this is not a clear five-toe pass. Krishna cheek skin-only 41×41 median at `(630,250)` is RGB `(69,107,168)`, blue-minus-red 99, which passes.

Gopa skin still fails the warm-brown limit. Skin-only 41×41 medians were `(185,105,43)` on the standing boy's face `(285,235)`, delta 142; `(190,109,44)` on the seated boy's face `(125,505)`, delta 146; `(191,108,44)` on the seated boy's arm `(205,590)`, delta 147; and `(192,109,43)` on the right boy's arm `(1320,405)`, delta 149. These exceed the target red-minus-blue under about 120. The image also adds a ball-like prop not explicit in the Sanskrit; it is interpretable as an illustration of play but is unneeded. Since two localized edits and the single fresh full generation have been used, v003 is retained as the better lead: it meets all measured skin limits and hand counts, with only the right foot's occluded toes remaining unresolved. V004 is excluded from the comparison. This is a producer review, not an independent review or approval.
