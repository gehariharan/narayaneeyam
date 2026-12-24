# D071 S002 v006 inspection

Reviewer: Codex. Opened v006 individually at native resolution (1672 × 941), then compared enlarged crops against v005 and v003. Also reopened the site-shown v002 for the before/after sheet.

Candidate `artifacts/d071/s002/landscape/candidate-v006.png` SHA-256: `49824383c4a4c59968514789805eb8734e6c86d9bb963aec732295ea1b5de4e5`.
Base v005 SHA-256: `a7537d0783f06f179e686f5a808d3c841c1e2712cacc049e247a222adfdf42ff`.
Copy-back source v003 SHA-256: `fbad707902c6841b4b606278e4093dad2af5f47572e390a7e223b99113aec5c0`.
Site-shown v002 SHA-256: `70a2eec1758134140b7feb50da4d987116d20760e14c705cf9ed89d6301380aa`.

Tool: PIL direct pixel copy and soft-mask composite. No image-model output was used for v006. The copy-back takes pixels from v003 to restore the right cowherd's raised hand and the leaf cut by v005. Its soft mask was not kept away from the middle cowherd's hand.

Comparing v006 with v005 and counting a pixel when any RGB channel differs gives 291 changed pixels, within x 762-792, y 480-503. Of these, 59 are on the middle cowherd's side, x 783-787, y 487-503, and include his fingertips.

Record-correction inspection, 2026-12-24: the review-fix agent (Claude) opened the v003, v005 and v006 files and compared enlarged crops of the two hands. The fingertip and leaf-edge findings below come from that inspection. This is not an independent review.

This is inspection evidence, not art approval. At native size, v006 preserves its 16:9 shape and 1672 × 941 pixels. That source size is short of 600 dpi at A5 and was not upscaled.

Count: four people (Krishna and three cowherds), four heads, eight arms and eight hands. Krishna's hanging hand shows a thumb and four fingers; his other hand is closed. The middle cowherd's repaired forward hand shows a thumb and four finger forms, but its second fingertip is clipped. The right cowherd's restored raised hand shows five digit forms at enlargement; other small hands remain difficult to count. Each person has two legs and two feet. Krishna's feet show five toe forms each; the cowherds' small or side-facing toes remain uncertain. One horse has one head and four legs. Four cattle are visible behind the fence, with some legs hidden. No tusks or serpents are visible.

The right cowherd's raised hand matches the clean v003 finger lines, and the leaf above the hands is no longer cut flat. The mask damaged the middle cowherd's repaired hand: the second finger is cut short and ends in a blurred reddish edge with no dark outline, and the third fingertip's outline is thinned. A faint second leaf edge from v005 also remains at about x 789-791, y 480-488, beside the restored leaf. The existing ear-like form and two horn-like tips behind one cow are still visible and were present in v002 and v003. The scene remains Keśī rearing before Krishna while Gokula residents retreat, matching the stanza and plan. No lettering, signature, logo, watermark or border is visible.

Ghost lines, added 2026-12-24 by the test-fix agent (Claude) from enlarged crops of the exact v002, v003, v005, v006 and v007 files; not an independent review: Two leaf tops above the cowherds' hands have doubled, ghosted edge lines at about x 772-797 and x 804-814, y 468-474, and a faint striped ghost sits under a cow's hoof at about x 767-771, y 469-474. v002 is clean there; the marks came in with v003 and those pixels are identical in v006.

Outcome: needs-fix for the middle cowherd's clipped fingertips, the doubled leaf edge, and the ghosted leaf tops and hoof inherited from v003. Small cowherd hand/toe counts and the inherited unclear shape behind one cow remain uncertain. v006 is a rejected try, kept unchanged; v007 is the corrected version, recorded in `art/reviews/d071-s002-landscape-v007-review-v001.md`.

Status: interim. Independent checker pass pending; not final.
