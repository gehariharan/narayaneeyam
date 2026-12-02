# D026 S009 landscape producer review

- Candidate: `artifacts/d026/s009/landscape/candidate-v006.png`
- Version: `v006`
- Candidate SHA-256: `dcc3a03e3b490a7270e266eecc7fa484af180107466050bebfc67ed50157940f`
- Native dimensions: `1672x941`
- Inspection time: `2026-12-01T20:24:09Z` (individual native-resolution inspection)
- Outcome: **producer needs-fix**; independent exact-checksum review pending; art unapproved.
- Method: inspected the full native image, the elephant/crocodile rescue and contact, Vishnu's four-arm arrangement and forehead, and compared the changed scene with both mapped source photos, the frozen plan and shared contracts.

## Source photos inspected

- `intake/D026/009.jpg` SHA-256 `0c6e012d496ee56e55798d29c8aeab7b18d9268b710dbae2d1ac050b42f17fb1`
- `intake/D026/009-2.jpg` SHA-256 `fb0a60fcd554c927990b659d864f79ec822e9318aea36323a73f7689f8202315`

## Exact generation record

- Prompt: `artifacts/d026/s009/landscape/prompt-v006.txt` SHA-256 `11f856be53a119213bfaa03c50cbd1eaf18ef84b791094df0af3462f11caa905`
- Arguments: `artifacts/d026/s009/landscape/reference-args-v006.json` SHA-256 `6d4f589be81f7f1125b00a5f755036ae1386661e88d0d6007e1161fb8d71d74a`

## Applicable contracts

- `art/bible/series.json` SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- `art/plans/d026.json` SHA-256 `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- `art/bible/characters/d027-vishnu/character.json` SHA-256 `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24`
- `art/bible/characters/d026-indradyumna/character.json` SHA-256 `4a05a8ee2855c1549fe0159bf2b53cefb924c4f3f0ca73a9a947a0f470f600b2`
- `art/bible/characters/d026-huhu/character.json` SHA-256 `49c294f6a79a347f49d2e186cf72b6167f9a37fc42c0e56e6fb2f17440d06245`
- `art/bible/characters/d026-elephant-herd/character.json` SHA-256 `58d5e2093a33b0cedac25b420304583db0c559885e5a30af52660f7a19cb2d49`

## Findings

The final localized edit adds direct contact from below: Vishnu's extended lower lotus-bearing hand visibly cradles the elephant's raised foot at the crocodile-gripped point. The crocodile's open jaws remain at the foot; the contact crop shows the sole resting on the palm. Vishnu still has one face and four attached arms, and all expected beings remain distinct. The support palm is partly covered by the elephant's sole, so not every finger contour is independently countable in the crop. The required content contact is now visible.

The unchanged forehead has a distinct white U-shaped mark. Vishnu's blue remains vivid royal blue; a 20×20 torso sample at x=1415,y=355 has median RGB `(68,109,193)` and B−R `124`, rather than muted indigo. Human skin remains near the upper warm-brown range: Huhu at x=118,y=330, 45×45 has median RGB `(198,116,59)`, R−B `139`; Gajendra at x=1055,y=475, 45×45 has median RGB `(199,115,59)`, R−B `140`. These are under the 145 ceiling but above the 110–130 aim. The edit intentionally did not chase skin or forehead findings per Firstmate direction. No extra/missing limbs, duplicate figures, text, signature, logo or watermark are visible.

Focused crop evidence:
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s009-rescue-contact-v006.png` SHA-256 `95a463296433118fc7ddee051eb48e060be42eb7d935854ee1b9fed94119f54f`
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s009-vishnu-arms-v006.png` SHA-256 `cbad9701a5b3a36507e6ae76b589bd52074c9063b54fb46be61aaf6d6cb37af0`
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s009-vishnu-forehead-v006.png` SHA-256 `4fcef1eeb5d76704450bd1e2c28ac3ca392595e42aa224f38f85b191a88c342d`
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s009-elephant-crocodile-v006.png` SHA-256 `356b598f68673f178bb706fb56ebb4a8bc8cc0d7d0e629eb87bd6795dd6a1c3b`
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s009-vishnu-skin-sample-v006.png` SHA-256 `2da624f0cebf556e866b4e4f00dff81e1b2818221b785983801d61087d099f40`
