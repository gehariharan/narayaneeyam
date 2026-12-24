# Visual review — D034 S003 landscape v004

**Outcome:** pass, unapproved. Review of revision prepared for owner before/after inspection (not an art approval; selection/batch files unchanged).

- Candidate: `artifacts/d034/s003/landscape/candidate-v004.png`
- SHA-256: `37db51027a3f2e54873c7383fd7d92cd2c97e69f05cdf83bc80944f085e2b144`
- Native dimensions: `1672x941` (16:9)
- Supersedes for comparison only: `candidate-v003.png` (preserved intact)
- Tool: Nano Banana (Antigravity image-generator, two localized native-aspect crop edits blended into untouched v003)
- Blend / fidelity: Combined masks cover 5.36% of frame (Maricha figure in upper-right clouds + four bare feet of Lakshmana and Rama); 0/1,489,017 pixels outside masks differ from v003.
- Reviewer: Firstmate fix worker (fm/nara-fix-d, visual inspection)
- Inspected at: `2026-12-24T16:59:50Z`
- Method: `individual-native-resolution` (full frame and close crops inspected by eye)

## Bound contracts

- `art/bible/series.json`: `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- `art/plans/d034.json`: `9cc7089e6b48d6b5678acef8b6ac2c5c76079aed05c820962bec3e712ec3b4bb`
- `content/daskams/d034.json`: `d23ee7a909fcd223e52e3765901e22ca3b48ef0e4803e84ac08cbb777c96440e`
- `content/sources/d034/intake-manifest.json`: `f9564eb914e22898bc4d2564235a592db0f58e4cac2060aa2e44dc49e5160ef5`
- `art/bible/characters/rama/character.json`: `6cddaa94cec95d18971ae728ec1dce2a77e99f5b673d1e17353d4df030912063`
- `art/bible/characters/lakshmana/character.json`: `51f7a4f47deb0affa85d261ab4e60fcd39d733f80dd6724a739f033a6f20ae54`
- `art/bible/characters/vishvamitra/character.json`: `9328c762a55bc9a70a4b47b21d8888ff98f8af9649587f7aa69398b90900f21f`
- `art/bible/characters/maricha/character.json`: `1c578d52fbc6cc50f346fb76021cc6ec1780135a47dbe9f84c297c5d25c023a5`

## Checks

- **limbs_hands_feet** (`pass`): By eye at full size and close crops: 7 people, 7 heads, all inside the frame, 0 extra limbs; Maricha has 2 small curved white tusks. Hands: 14 visible, 0 occluded (Lakshmana 2, Rama 2, Vishvamitra 2, three seated sages 6 resting together in their laps, flying Maricha 2 with 5 fingers each). Feet: 8 visible (Lakshmana 2, Rama 2, Vishvamitra 2 at small scale, Maricha 2 with 5 toes each) and 6 occluded (the three cross-legged sages' feet beneath their robes). Legs were tallied through their feet (8 visible, 6 occluded); no separate leg total was recorded. Lakshmana far-left foot shows 5 visible toes; Lakshmana right foot (three-quarter/side profile) shows 4 visible tapering toes with the 5th tucked behind the profile edge, replacing the 2-toe stub. Rama foreground-left foot shows 5 visible toes; Rama foreground-right foot (lunge side profile) shows 4 visible tapering toes with the 5th occluded on the far/inner side, replacing the 2-toe mitten. Limits: the seated sages' fingers (hand span about 25 px or less) are below individual counting resolution.
- **attachment_proportions** (`pass`): Maricha limbs and garments align cleanly in the swirling clouds ahead of the arrow; all four repaired feet join ankles smoothly with 0 outline doubling.
- **faces** (`pass`): Maricha now has an unmistakable fierce rakshasa face with wild streaming dark hair, angry eyes, moustache, and small curved white tusks; all other 6 faces bit-for-bit unchanged from v003.
- **duplication_fusion** (`pass`): No duplicated or fused figures; Vishvamitra, seated sages, fire altar, bows, arrow, trees, and hut are bit-for-bit identical to v003.
- **text_artifacts** (`pass`): No text, captions, signatures, logos, watermarks, or outer border.
- **scene_style_continuity** (`pass`): Answers both demon-redraw and Rama/Lakshmana-feet notes cleanly in D034 flat matte ochre mural style; non-gory; 0 pixels outside masks changed.
