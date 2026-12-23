# D029 S004 v010-codex-reblend visual review v001

- Reviewer: Codex (Firstmate-managed crewmate session)
- Inspected: 2026-12-23T06:07:27Z, at native resolution and at 5x close-ups, compared side by side with the original v003 and the previous blend v008
- Original: `artifacts/d029/s004/landscape/candidate-v003.png`, SHA-256 `48b91dbf592515b4e9c98ec72304337c7cb7f9240f1d949cea674731acb0dbf1`, 1671 x 941
- Codex full output (existing generation, unchanged): `artifacts/d029/s004/landscape/candidate-v004-codex.png`, SHA-256 `760d40ae1593f896f2467fea15a29744a5a602098bd0264e0dde87eff95486e0`
- Previous blend (superseded, not overwritten): `candidate-v008-codex-composite.png`, SHA-256 `60fa72496dd7a20ebe9a0bb8030e3280e3a64b7ae2d7e28422eb78fbdb2afff4`
- Candidate: `artifacts/d029/s004/landscape/candidate-v010-codex-reblend.png`, SHA-256 `389d3f3b5bf8dd191e07e9996233a08eda63932980d898a6f9eb9d3e2e663c90`, 1671 x 941
- Tool: Codex ImageGen output (existing generation, no new attempt) + local masked blend (Python/PIL). Codex generation count for this image stays 1. No paid key, image API or credit purchase.

## Method and mask geometry

Only the existing Codex full output was re-masked and re-blended onto the untouched v003. Nothing was generated. For each foot the blend boundary is a closed curve around the new foot chosen by dynamic programming to run where v003 and the Codex output differ least (plain cloth or ground), then feathered with a Gaussian of sigma 1.6 px (about 3 px each side of the curve). On the right foot the curve was extended to a rectangle x=1191..1245, y=806..838 so that it crosses the thin lower outline of the white dhoti lobe at x about 1191, where the two sources agree to within a pixel, instead of at x about 1220 where they are 2 px apart. Mask extent: left foot about x=196..348, y=747..867; right foot about x=1186..1373, y=747..867.

## Measurements (full frame, 1671 x 941)

- Pixels outside the nonzero mask: 1,548,275; changed among them: **0**; maximum absolute difference there: **0**. Every pixel outside the soft edge is byte-identical to v003.
- Changed pixels in total: 21,280, bounding box x=198..1371, y=750..864 (v008 changed 43,148 and reached y=706).
- Far-left Deva's knee and hand (box x=190..350, y=690..750): v010 changed pixels **0**; v008 changed 5,525 there and showed a pale seam crossing the dhoti band edge at about (297, 718). That seam is gone.

## What was inspected

- Left foot (Deva): the foot, ankle and all five toes sit inside one source (Codex). The dark outline runs unbroken under the toes and heel; the soft edge lies in plain ground below and beside the foot, and where it crosses the red-cloth outline at the left of the ankle the two sources coincide.
- Right foot (Asura): same, five toes, outline whole under the toes and sole; the lower dhoti outline is continuous with no stub or fade.
- Far-left Deva's knee: untouched, identical to v003.
- No text, signature, logo or watermark. No extra limbs.

Limits: the faces, garments and other figures were not individually re-inspected here; they are pixel-identical to v003 (measured above), whose own review is `d029-s004-landscape-v003-managed-review-v001.md`. The question of which feet the reviewer meant remains with the captain and is not answered here. This review does not approve the art; no approval manifest was touched.
