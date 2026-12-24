# D071 S002 v007 inspection

Reviewer: Claude (no-mistakes review fix round, claude-opus-5-6), which also made the corrected v007 pixels; this is not an independent review. Opened v007 individually at native resolution (1672 × 941), then compared enlarged crops against v005 and v003.

Candidate `artifacts/d071/s002/landscape/candidate-v007.png` SHA-256: `1dc0c3ed89c0831a0de549c1e540c7381766b3fe5dbc8491b3fa000f2035fe4a`.
The output-folder copy `out/d071/s002/candidate-v007.png` is byte-identical.
This version replaces v006 (SHA-256 `49824383c4a4c59968514789805eb8734e6c86d9bb963aec732295ea1b5de4e5`), a rejected try whose mask spilled onto the middle cowherd's fingertips. v006 is kept unchanged beside it, with its own record.
Base v005 SHA-256: `a7537d0783f06f179e686f5a808d3c841c1e2712cacc049e247a222adfdf42ff`.
Copy-back source v003 SHA-256: `fbad707902c6841b4b606278e4093dad2af5f47572e390a7e223b99113aec5c0`.
Site-shown v002 SHA-256: `70a2eec1758134140b7feb50da4d987116d20760e14c705cf9ed89d6301380aa`.

Tool: PIL pixel copy through two separate shaped soft masks, from v003 onto base v005. No image-model output was used for v007.

Mask coordinates are inclusive. Alpha is 255 except where 128 is stated, and zero everywhere else. Each channel is `(v003 * alpha + v005 * (255 - alpha) + 127) // 255`.

- Leaf mask, 134 pixels: y 480-482, x 766-792, with x 765 at 128; y 483, x 786-792, with x 766-785 at 128; y 484-488, x 787-789, with x 786 at 128; y 489, x 787-789.
- Right-hand mask, 80 pixels: y 484-489, x 790-792; y 490-503, x 789-792, with x 788 at 128 on y 490 and y 499-503.

Comparing v007 with v005 and counting a pixel when any RGB channel differs gives 213 changed pixels, all inside the 214-pixel mask support (x 765-792, y 480-503). Zero pixels changed outside it. The mask is zero over the middle cowherd's hand, so that hand is identical to v005.

This is inspection evidence, not art approval. At native size, v007 preserves its 16:9 shape and 1672 × 941 pixels. That source size is short of 600 dpi at A5 and was not upscaled.

Count: four people (Krishna and three cowherds), four heads, eight arms and eight hands. Krishna's hanging hand shows a thumb and four fingers; his other hand is closed. The middle cowherd's repaired forward hand shows a thumb and four finger forms. The right cowherd's restored raised hand shows five digit forms at enlargement; other small hands remain difficult to count. Each person has two legs and two feet. Krishna's feet show five toe forms each; the cowherds' small or side-facing toes remain uncertain. One horse has one head and four legs. Four cattle are visible behind the fence, with some legs hidden. No tusks or serpents are visible.

In the enlarged crop, the right cowherd's finger lines are clean and match v003. The middle cowherd's second fingertip is not clipped and the third fingertip keeps its full outline. The leaf above the hands is no longer cut flat, and the doubled leaf edge beside the right hand is gone. The two hands' outlines meet at about x 786-789, y 491-498, as in v005. The existing ear-like form and two horn-like tips behind one cow are still visible and were present in v002 and v003. The scene remains Keśī rearing before Krishna while Gokula residents retreat, matching the stanza and plan. No lettering, signature, logo, watermark or border is visible.

Ghost lines, added 2026-12-24 by the test-fix agent (Claude) from enlarged crops of the exact v002, v003, v005, v006 and v007 files; not an independent review: Two leaf tops above the cowherds' hands have doubled, ghosted edge lines at about x 772-797 and x 804-814, y 468-474, and a faint striped ghost sits under a cow's hoof at about x 767-771, y 469-474. v002 is clean there; the marks came in with v003 and those pixels are identical in v007. v008 removes these marks, confirmed on 2026-12-24 in enlarged crops of v002, v007 and v008.

Outcome: needs-fix for the ghosted leaf tops and hoof inherited from v003; uncertain for small cowherd hand/toe counts and the inherited unclear shape behind one cow. The v005 copy-damage finding is resolved in v007.

Status: interim. Independent checker pass pending; not final.
