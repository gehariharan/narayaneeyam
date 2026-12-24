# D071 S002 v005 inspection

Reviewer: Codex. Inspected individually at native resolution, 1672 × 941, and compared with v003 and v002 in enlarged crops.
Candidate `artifacts/d071/s002/landscape/candidate-v005.png` SHA-256 `a7537d0783f06f179e686f5a808d3c841c1e2712cacc049e247a222adfdf42ff`.
Base v003 SHA-256 `fbad707902c6841b4b606278e4093dad2af5f47572e390a7e223b99113aec5c0`.
The candidate keeps the base dimensions; the native pixel dimensions remain short of 600 dpi at A5 size and were not upscaled.

Tool record: PIL direct pixel copy from v002 into base v003; image-generation try count: 0.
The copied rectangle was x=751..792 and y=480..506, 42 × 27 pixels.
A total of 661 pixels changed, all within that rectangle, and zero pixels changed outside it.
OneDrive already contains a distinct candidate-v004.png for this sloka, so this result uses the next free version, v005.
This is not art approval.

Record-correction inspection, 2026-12-24: the review-fix agent (Claude) opened the v002, v003 and v005 files and compared enlarged crops of the copied area. The copy-damage findings below come from that inspection. This is not an independent review.

Count: four people, Krishna and three cowherd figures, each with one head and two arms.
Eight arms and eight hands are depicted; the upper-left object grip and several distant digits are small.
Each person has two legs and two feet, though some cowherd toes overlap or are seen from the side.
One horse has one head and four legs.
Four white cattle are visible behind the fence, with some legs hidden by the fence, rock, figures or one another.
There are no tusks or serpents.

The corrected middle cowherd forward hand at about (775,495) now shows a thumb and four separated finger forms in the enlarged comparison with v002.
Krishna's two feet show five toe forms each, as in v003.
Krishna's hanging hand shows a thumb and four fingers; the other hand is closed and its count is uncertain.
The copied rectangle also covers the fingertips of the right cowherd's raised hand, which sits slightly differently in v002 and v003.
The copy joins v002 fingertips to v003 fingers, so v005 shows broken, stepped finger lines at about x 789-793, y 486-503; both earlier versions have clean lines there.
The copy also cuts a leaf above the hands flat along y 480, at about x 766-781. Both flaws are new in v005.
The middle cowherd's other hand and the right cowherd's raised hand are too small or overlapped for exact counts.
The small feet of the cowherds remain uncertain.

The scene still shows Keśī rearing before Krishna and Gokula residents retreating, as the stanza and plan require.
The ear-like form and two horn-like tips behind one cow at about (905,432) remain visible; they are also present in v002 and were not changed by this repair.
No lettering, signature, logo, watermark or border is visible.

Ghost lines, added 2026-12-24 by the test-fix agent (Claude) from enlarged crops of the exact v002, v003, v005, v006 and v007 files; not an independent review: Two leaf tops above the cowherds' hands have doubled, ghosted edge lines at about x 772-797 and x 804-814, y 468-474, and a faint striped ghost sits under a cow's hoof at about x 767-771, y 469-474. v002 is clean there; the marks came in with v003 and those pixels are identical in v005.

Outcome: needs-fix for the stepped fingertips on the right cowherd's raised hand and the clipped leaf, both caused by the copy, and for the ghosted leaf tops and hoof inherited from v003; several distant hands and toes and the unclear shape behind one cow remain uncertain.
Suggested repair: make a new version from v003 that copies only the middle cowherd's forward hand from v002 with a shaped mask, leaving the neighbouring hand and the leaf as in v003. Later versions followed a different route; for the current one see `art/reviews/d071-s002-landscape-v008-review-v001.md`.

Status: interim. Independent checker pass pending; not final.
