# D053 S006 follow-up review and local repair

- Reviewer: Codex (visual inspection)
- Inspected at: 2026-12-24T23:02:00Z
- Source shown candidate: `artifacts/d053/s006/landscape/candidate-v005.png`, 1672x941, SHA-256 `4ac647df42451a948831b35db41d372e7ba8a9020a1363621b558afa542b4cb0`
- Repair base: v008, SHA-256 `8bf3bcda26a21ea3a0bcca9d4d18a5b9fc4e2e69e8ff4a37d5d8da05f6a92d97`
- Last local repair in this report: v040, SHA-256 `683f2dcb255cfb50ffa0d0a6ec6d2857a6fa983290fce9966e517963d3b10202`, 1672x941.
- Method: local pixel removal of one jackal and its detached tail from v008, using a mirrored clean-sky tile, 6 px silhouette margin and 1 px feather. Difference mask bbox `(238,201)-(535,385)`; 35,667 pixels changed; zero changed pixels outside the mask. No image model was used for v039 or v040.

## Review

The owner note asks for more jackals and for them to show pain and fear; it specifies no number. The team's working range was five to six. The stanza and commentary describe the jackal-form friends attacking the brothers and being thrown like jambu fruits. v040 shows five distinct jackals, all airborne with frightened expressions, in the existing daytime palm grove. The plan's exact-two wording predates the owner note and remains unchanged. Plan change pending: firstmate decided to change sloka 6 in d053.json to more, frightened jackals (five). It is held because the site still selects v005 (two jackals), whose pass is bound to the current plan hash 1876e552..., also pinned in art/batches/d053-comparison-v015.json:274 and in the D053 S003 and S010 accepted exceptions (review-site/image-review.mjs:80, :89). The plan moves together with the selection of a passing new sloka 6 picture. Five jackals is that pending plan change; the bound plan d053.json still says two. This applies to v039 and v040.

At full size, Krishna and Balarama each have one head and two attached arms. Their lower bodies extend beyond the frame, so feet/toes cannot be inspected. Five separate jackals are visible, but not all are complete; see the recount below. No tusks or serpents appear. No lettering, signature, logo, watermark or border is visible. The request for more, frightened jackals is answered in number and expression, but not with complete animals. The small dark foliage mark beneath the rightmost jackal reads as part of the existing foliage at this view; no separate animal fragment is apparent.

Firstmate's 3x recount of the five jackals in v041:

1. Top-left: head, open frightened mouth and eye, tail, two forelegs and two hind legs. Complete.
2. Middle left, upside down: head with open mouth and eye, and tail. Only two raised paws and one folded limb are clearly visible, so two or three legs. Leg count open.
3. Top-right, running: head, mouth, eye, tail and four legs. Complete.
4. Lower-left, on its back: head, mouth, eye and tail. Only the two raised forelegs are clearly visible; the hind legs are not readable. Leg count open.
5. Far-right, lower: head, mouth and eye. Three paws are visible and there is no visible tail. Tail missing and leg count open.

v039 and v040 come from the same v008 base and were not recounted separately, so the same defects are carried into both. The open leg counts and the missing tail carry forward D053-S006-v008-JACKAL-ANATOMY. They stay as known faults; Firstmate chose v041 with them and no repaint is made.

Recorded image-model outputs for this picture: six (v006, v008, v020, v021, v022 and v023). Six is over the four-try limit; a separate four-try allowance for small crop repairs is recorded in `d053-contract-followup-review-v001.md`, and v020-v023 used it. v007 and v009-v015 have no generation entries in the retained logs, and v024-v038 have no review record. How those versions were made is not established here, so the true total may be higher. Pixel-only edits v039 and v040 do not count as model outputs. v039 retained dark fragments from the removed animal and is recorded needs-fix. v040 is also needs-fix. The later v041 inspection (`d053-s006-v041-pixel-repair-review-v001.md`) found smeared cut edges: the top-left jackal's belly and tail edge, about x 385-470, y 232-248; the bush top, about x 340-510, y 375-392; a blunt palm leaf stub near (275,310); and a flat sky patch. Both remain unapproved. Firstmate's final choice for D053 S006 is v041 (data/nara-fixes/review-18-last-decisions.md, 2026-12-25 02:02Z), and work on this picture stops. Its far-right jackal shows no tail. v008 was Firstmate's earlier accepted candidate; the review site still selects v005, and nothing is replaced until the owner decides. v042 is rejected because its new jackal is a twin of the running one, its muzzle touches a palm frond, and a pale cut rim shows around it. See `d053-s006-v042-pixel-repair-review-v001.md`.
