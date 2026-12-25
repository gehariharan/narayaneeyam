# D053 S006 v041 pixel repair review

- Reviewer: Claude (visual inspection of enlarged crops)
- Inspected at: 2026-12-24T23:30:00Z
- Repair base: v008, SHA-256 `8bf3bcda26a21ea3a0bcca9d4d18a5b9fc4e2e69e8ff4a37d5d8da05f6a92d97`; the failed attempt it replaces is v040 (SHA-256 `683f2dcb255cfb50ffa0d0a6ec6d2857a6fa983290fce9966e517963d3b10202`).
- Result: `artifacts/d053/s006/landscape/candidate-v041.png`, SHA-256 `985b72bd59f09e82f39bb666c70d0d6a7486d170ab62d0aab1886d7b87db21cc`, 1672x941.
- Method: plain pixel work, no image model. Starting again from v008, the extra middle jackal and the floating tail were replaced by sky made of the same picture's own clean sky: a smooth base colour plus the fine paper texture and faint pattern taken from clean sky patches elsewhere in the picture (random 32 px patches, Hann-blended). The top-left jackal's belly and tail edge, the bush top, and the palm leaves and leaf tip on the left are copied unchanged from v008, so they keep their drawn edges.
- Measured difference against v008: 31,562 pixels, all inside x 253-537, y 199-369. Against v040: 36,017 pixels inside x 238-537, y 199-384.

## Review

At 3x, 8x and 10x the top-left jackal has its full outlined belly and tail again; the bush top has its leaf tips; the palm leaf keeps its pointed tip; the sky patch carries the paper texture and the faint scroll pattern like the sky around it. A small dark leftover of the removed jackal's paw, found at 14x near (395,257), was removed.

Krishna and Balarama each have one head and two attached arms with five-fingered raised hands. Five jackals remain, all airborne with open frightened mouths in the existing daytime grove, but only two are complete. No tusks or serpents. No lettering, signature or border. Krishna's and Balarama's lower bodies run off the frame, so feet cannot be inspected.

Firstmate's 3x recount of the five jackals in v041:

1. Top-left: head, open frightened mouth and eye, tail, two forelegs and two hind legs. Complete.
2. Middle left, upside down: head with open mouth and eye, and tail. Only two raised paws and one folded limb are clearly visible, so two or three legs. Leg count open.
3. Top-right, running: head, mouth, eye, tail and four legs. Complete.
4. Lower-left, on its back: head, mouth, eye and tail. Only the two raised forelegs are clearly visible; the hind legs are not readable. Leg count open.
5. Far-right, lower: head, mouth and eye. Three paws are visible and there is no visible tail. Tail missing and leg count open.

The open leg counts and the missing tail carry forward D053-S006-v008-JACKAL-ANATOMY. They are unresolved and listed for firstmate; no repaint is made now. The v008 report could not read an eye, mouth or attached tail on the lower-left jackal; this recount does, so that part of the v008 finding is no longer seen in v041.

The edges this repair replaced were defects in v040: the top-left jackal's smeared belly and tail edge, about x 385-470, y 232-248; the smeared bush top, about x 340-510, y 375-392; a blunt palm leaf stub near (275,310); and a flat sky patch.

The owner's note asked for more jackals in pain and fear; five is the team's working number. art/plans/d053.json, the plan the tools read, still requires exactly two jackals. The proposed sloka 6 text in art/plans/d053-v002.json asks for more jackals, frightened and in pain: five jackals (the candidate pictures from v040 on show five; the accepted v008 still shows six until a candidate passes the independent check). Moving that text into d053.json is on hold; see below.

Recorded image-model outputs for this picture: six (v006, v008, v020, v021, v022 and v023). Six is over the four-try limit; a separate four-try allowance for small crop repairs is recorded in `d053-contract-followup-review-v001.md`, and v020-v023 used it. v007 and v009-v015 have no generation entries in the retained logs, and v024-v038 have no review record. How those versions were made is not established here, so the true total may be higher. v039-v041 are pixel edits and do not count. Candidate v041 is needs-fix and unapproved. Firstmate keeps v008 as the accepted version of D053 S006 until the independent check passes a candidate. v041 is an interim candidate awaiting that check.

## Plan move on hold

Firstmate decided to move the new sloka 6 text into `art/plans/d053.json` and delete `art/plans/d053-v002.json`. That is not done yet, for this reason:

- The review site still selects v005 for sloka 6 (`art/batches/d053-comparison-v015.json`), not v008. v005 shows exactly two jackals, and its pass record is bound to the present plan text.
- Under the new text v005 cannot pass, so re-binding its pass record would be a false clearance. Marking it needs-fix makes `npm run art:review:validate` and the site build refuse the selection, because v005 has no recorded publication exception.
- A real review of the picture against the new text needs the image files, which are not in the repository.

Firstmate or the owner needs to choose: record an accepted exception for v005, or make the plan move together with the selection of a passing new picture. The plan text, the re-binding of the other slokas and the deletion of `d053-v002.json` should then go in as one change.
