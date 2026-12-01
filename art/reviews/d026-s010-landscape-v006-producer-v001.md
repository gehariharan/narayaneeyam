# D026 S010 landscape producer review

- Candidate: `artifacts/d026/s010/landscape/candidate-v006.png`
- Version: `v006`
- Candidate SHA-256: `8e1448d159fca6c0929a75f81655d231a2d160a473817564d1256b5e3690b0fd`
- Native dimensions: `1672x941`
- Inspection time: `2026-12-01T20:25:33Z` (individual native-resolution inspection)
- Outcome: **producer needs-fix**; independent exact-checksum review pending; art unapproved.
- Method: inspected the full native frame and enlarged Vishnu's face, blessing palm, crown and feet; compared against the mapped #10 source image and frozen plan.

## Source photo inspected

- `intake/D026/010.jpg` SHA-256 `5ae388fa22aa1c800c94b43be611a6709a684023cade8f7c87cc52b8590d22db`

## Exact generation record

- Prompt: `artifacts/d026/s010/landscape/prompt-v006.txt` SHA-256 `31474a15dae2ded316cde0a9727cbfdc19e997e49be40f6c769ae8a23b5f0ced`
- Arguments: `artifacts/d026/s010/landscape/reference-args-v006.json` SHA-256 `912268a430a2b945b237b39c28943432a8c64c4bda0f6b5f90b9b3c7c75b8106`

## Applicable contracts

- `art/bible/series.json` SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- `art/plans/d026.json` SHA-256 `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- `art/bible/characters/d027-vishnu/character.json` SHA-256 `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24`
- `art/bible/characters/d026-indradyumna/character.json` SHA-256 `4a05a8ee2855c1549fe0159bf2b53cefb924c4f3f0ca73a9a947a0f470f600b2`

## Findings

The localized edit changes the blessing palm from peach/pink to blue that matches the attached forearm: the palm 24×24 median is RGB `(99,105,126)` and the adjacent forearm 24×24 median is `(101,105,124)`. The hand retains a visible thumb and four fingers. The former tall tiered crown is now a modest low single-band diadem with a small central ornament. Vishnu has one face and four attached arms; the upper hands hold discus and conch, the blessing palm is attached, and the other lower hand rests at his side. Gajendra remains a complete elephant with four legs, trunk and two ears; one foot has five visible toe ends. The other foot is partly overlapped by the elephant's near foreleg, so its toe count remains uncertain in the enlarged view.

The white U-shaped forehead mark remains, as directed; it is the known forehead residual awaiting independent review and Firstmate's labelled disposition. No other new defect is apparent. No text, signature, logo, watermark or rays are visible.

Focused crop evidence:
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s010-vishnu-face-v006.png` SHA-256 `5c800d32829ff4d2ced4efba745017a12e17fc95a0a79149c63f72dcea5434b5`
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s010-vishnu-palm-v006.png` SHA-256 `fa690ef82d41865da6d0b5d16eee306ad2551679ac03d0e11d35a89d97ae10d2`
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s010-vishnu-crown-v006.png` SHA-256 `ae0b4b13739272ad0c852b6c660b95e9299d5136c7884223bca6072dad639a55`
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s010-vishnu-feet-v006.png` SHA-256 `c5f9a5b22570064892d367a681a87a7ee5fa4347a02d3c39641c2218df4fc6ae`
