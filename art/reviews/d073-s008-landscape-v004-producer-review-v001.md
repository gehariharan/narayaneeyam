# D073 S008 landscape candidate v004 producer review

- Reviewer: Codex producer self-review
- Inspected at: 2026-12-04T01:36:08Z
- Candidate: `artifacts/d073/s008/landscape/candidate-v004.png`
- Candidate SHA-256: `42a4d6d60ae2262b1f9cdea3bde768d7520b05af8a92b20dfcb8f3b2abbbcc3e`
- Native dimensions: 1672x941
- Mapped reference: `intake/D073/008.jpg` (SHA-256 `0b3393c3f32dd32c21ca832a34d58b6b738d3631b6389968507c94d65f6bb577`)
- Plan: `art/plans/d073.json` (SHA-256 `e24dbdb9b33b8edf07ed6486802896919a11d03ba1e3a0e49126f66260b76916`)
- Method: opened this exact native candidate individually, compared it with its mapped reference, and inspected the focused views below.

## Contract hashes

- `art/bible/characters/d027-vishnu/character.json` — SHA-256 `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24`
- `art/bible/characters/adishesha/character.json` — SHA-256 `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c`
- `art/bible/characters/d072-akrura/character.json` — SHA-256 `87842eebf4afd622f33f2002063e478737b79627ecdf5daab7003ce57f638e16`
- `art/bible/characters/devas/character.json` — SHA-256 `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138`
- `art/bible/characters/sages/character.json` — SHA-256 `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c`

## Focused detail views

- `artifacts/d073/s008/review-crops/s008-v004-narayana-arms-2x.png` — SHA-256 `04f38524c02a3bcb6aa5fff23bc8117ecfbaaeca4581726b3d3e5d67dec856aa`
- `artifacts/d073/s008/review-crops/s008-v004-akrura-2x.png` — SHA-256 `9d1b8af02916f287ef374acb561be73d32efa56d83910ca14767fd7bd1aeedc4`
- `artifacts/d073/s008/review-crops/s008-v004-left-witnesses-2x.png` — SHA-256 `ff80590f4708af41a3d318a0885d5fbc867f009768397bee802074071715bd9e`
- `artifacts/d073/s008/review-crops/s008-v004-right-witnesses-2x.png` — SHA-256 `06aa5cb3ea7878936c97502165e190d10feef50857483e4f43586545443f0e7d`

## Findings

The candidate changes the #8 source collage into one continuous Shesha vision. Narayana has one face and exactly four attached arms holding the four attributes; Adishesha has seven distinct hoods and one continuous couch body. The prior peacock feather and elaborate Narayana crown/jewelry are removed; the witnesses have modest crowns and remain distinct. The remaining producer issue is the above-ceiling Akrura/deva skin patches.

Skin-only 16×16 medians: Akrura face RGB (188,101,37), R-B 151 and arm (186,101,39), R-B 147; left deva faces RGB (189,103,39), R-B 150 and (188,104,39), R-B 149; right witness faces RGB (141,87,36), R-B 105 and (177,106,38), R-B 139. The Akrura and two deva patches exceed the approximate 145 ceiling.

## Outcome

Needs-fix (skin residual after two localized edits and a fresh generation; not art approval). This is a producer review only, not an independent review or art approval.
