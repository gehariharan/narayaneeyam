# D026 S001 landscape producer review

- Candidate: `artifacts/d026/s001/landscape/candidate-v005.png`
- Version: `v005`
- Candidate SHA-256: `9b3386be75c026dd58a9ea0145cbf44e0fa9a5fbf8b7da8eff2a2799fdf3890b`
- Native dimensions: `1672x941`
- Inspection time: `2026-12-01T02:19:14Z` (individual native-resolution inspection)
- Outcome: **producer needs-fix**; independent exact-checksum review pending; art unapproved.
- Method: inspected the full candidate at native resolution, compared it with both mapped source photos and the frozen stanza plan, and checked focused forehead, raised-hand and foot crops.

## Source photos inspected

- `intake/D026/001.jpg` SHA-256 `97f436429996b78dd20a3d6a87b62c8fc010a35970684db20a9f47d14c9701e3`
- `intake/D026/001-2.jpg` SHA-256 `3a0a48411362e9f7b6f139fbd5a786ca53763a3a493039488195b311a077f02e`

## Exact generation record

- Prompt: `artifacts/d026/s001/landscape/prompt-v005.txt` SHA-256 `81a2a6dc9dc4b88dc572f387040cb9b4b359857cfc6b555b074b8173100e5034`
- Arguments: `artifacts/d026/s001/landscape/reference-args-v005.json` SHA-256 `88f69f70ced7225692f0a1f58cf5d132cf5f6d16e928c4eaf6d6a400b669ecf1`

## Applicable contracts

- `art/bible/series.json` SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- `art/plans/d026.json` SHA-256 `4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6`
- `art/bible/characters/d026-indradyumna/character.json` SHA-256 `4a05a8ee2855c1549fe0159bf2b53cefb924c4f3f0ca73a9a947a0f470f600b2`
- `art/bible/characters/agastya/character.json` SHA-256 `cddbcf389e760f25358eb8183b8ffbadb1709c8e6095b83b311b0ab15b6eaef7`

## Findings

The localized v005 edit removes the white markings from both visible foreheads; the enlarged views show clean foreheads. Agastya's raised hand shows a thumb and four fingers. The king's two visible feet each show four distinct toe ends, still short of the expected five; this remains the specific content defect after the authorized final touch-up. Skin-only medians on v005 are King RGB `(172, 91, 40)`, R−B `132`, and Agastya RGB `(184, 104, 47)`, R−B `137`; both read warm brown and remain below the 145 ceiling, though Agastya is above the 110–130 aim. No duplicate person, text, signature, logo or watermark is visible.

Focused crop evidence:
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s001-king-feet-v005.png` SHA-256 `2202b5c98f22ada7c0c4287f74fd2323358e7ee37b1825266d0e1c0ab1389128`
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s001-king-forehead-v005.png` SHA-256 `0301f33bd417c110809d9d3f52ef9cdf193a2aeff9ca5889162c92382545bf53`
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s001-foreheads-v005.png` SHA-256 `d8270a146a7810d83b39662ec7eb9343392f6b60a38e30505fe8c92ae0b43ca7`
- `/home/gehariharan/firstmate-narayaneeyam-mate/data/d026-production/crops/s001-agastya-hand-v005.png` SHA-256 `68610fa6f540c14206752d842fa5c6ee68855e0a086bb7a4d953037490b84974`
