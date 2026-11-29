# Producer visual review: D055 S007 landscape v007 (excluded alternate)

- Reviewer role: producer; not independent.
- Reviewed at: 2026-11-28T07:20:59Z
- Candidate: `artifacts/d055/s007/landscape/candidate-v007.png`
- SHA-256: `f81cad0095ef42869caf37e47351a6782b94032f4188a3434270c7b483cd7c1c`
- Native dimensions: 1672x941 (16:9)
- Result: **needs-fix; excluded from selected comparison**. The prior v004 remains the better lead.

## Inspection

I inspected the native image and enlarged the running group, open hand and feet row. The candidate follows the caption and canonical scene: five distinct male cowherds/boys hurry beside two calves from the village toward Yamuna; there is a trembling pot and unsettled birds, no women from reference photo #7, and no Krishna. Faces and bodies are distinct. The rightmost gopa's raised hand shows one thumb and four separate fingers. The group has overlapping running legs, but I found no definite fused body or extra limb. Feet are partly occluded by crossing legs and the calves; no definite malformed foot is visible. No readable text, signature, watermark, beam or shaft was found.

Skin-only patches on the exact candidate were sampled at 15x15 pixels. The second gopa's cheek at x=360–374/y=285–299 has median RGB (151,82,35), R-B 116. The central gopa cheek at x=645–659/y=210–224 is (185,99,41), R-B 144; the boy's cheek at x=780–794/y=380–394 is (205,113,50), R-B 155; and the right gopa's cheek at x=1085–1099/y=250–264 is (184,101,45), R-B 139. Three of four are above the warm-brown target. The skin still reads orange-leaning and does not improve on the selected v004's producer range 128–138. The fuller group is busier, with more overlapping running legs. I therefore retain v004 as selected; it also remains needs-fix for skin.

Focused crops: `artifacts/d055/s007/inspection-v007/group-wide.png`, `right-open-hand-5x.png`, and `feet-row.png`. This is producer evidence only; it does not confer art approval.

## Bound production inputs and contracts

- Prompt `artifacts/d055/s007/prompts/landscape-v007.md` — SHA-256 `50903251f40b3f22288aaa83a3e6c284fe6f37f7239b0ae0af61338029b4e31b`
- Reference arguments `artifacts/d055/s007/landscape/reference-arguments-v007.json` — SHA-256 `e0aacd9bd599cb6adfea04c6f342db718ff0c60a9f20900f3008247897dd12a7`
- Native return `/home/gehariharan/.codex-b/generated_images/01a220b2-c925-7022-9e78-d301e9343689/exec-892925df-046e-481a-ad31-3d6b4c73b2a9.png`
- Candidate metadata `artifacts/d055/s007/landscape/candidate-meta-v007.json` — SHA-256 `d8222f83065e4112bd6573991feb35bbebcde82014c2694a0c97f253f9adcc27`
- Reference map `content/sources/d055/reference-map.json` — SHA-256 `1cfd3ec05360a35f81b06712321eef1502db1bcdd0fa6e449179712dbac11977`
- Plan `art/plans/d055.json` — SHA-256 `5d2ac0a992406d09f36cdbb9a0e763ae2009811aa8cd8453c3b67404f0a81e1e`
- Gopas contract `art/bible/characters/gopas/character.json` — SHA-256 `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0`
