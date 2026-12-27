# D052 and D054 follow-up producer record v001

**Review type:** follow-up record of four locally retouched D054 candidates, the later D052 S003 recount fault, and the stopped D053 S006 attempts.
**Date:** 2026-12-27, UTC.
**Scope:** this records candidate history and checks only. No picture is selected, no approval manifest is changed, and nothing is deployed.

## D054 S006 v017, from v016

Candidate: `artifacts/d054/s006/landscape/candidate-v017.png`  
SHA-256: `67a33550422b50cdefed4e00a020112757e96aad6ef164b8d287e4f05a17f3c7`.

Plain pixel retouch; zero new image-model outputs. The front left foot's inner side-view toe row was changed from the big toe plus three stacked toes to the big toe plus four. The big toe, its nail, outline, heel and ground are unchanged. The new small toe is side-facing, so no nail was added. 301 pixels changed in `(418,782)-(438,805)`. Figure counts remain 4 people and heads, 8 arms and hands, and 8 legs and feet.

Independent recount: **CLEAN**. Four dividing lines show five toes; the other visible feet also count five. Hands count a thumb and four fingers. The cows each have one head, four legs and one tail; one standing-cow leg is hidden behind a boy's head.

## D054 S007 v021, from v020

Candidate: `artifacts/d054/s007/landscape/candidate-v021.png`  
SHA-256: `6232e15f3374b4a92094d77a79cd292a95c322c3b65b66c2f0e9f3bf0d6639d7`.

Plain pixel retouch; zero new image-model outputs. Krishna's front foot changed from four toes to five by adding one small toe along the existing diagonal toe row. The matching nail was added because the other toes in this foot carry nail ovals. 985 pixels changed in `(834,878)-(882,915)`. Other figure and limb counts are unchanged.

Independent recount: **CLEAN**. All eight feet show five toes or are side views with the remainder hidden. Each visible hand has a thumb and four fingers, or four fingers with the thumb behind; the background cows each have four legs.

## D054 S009 v012, from v011

Candidate: `artifacts/d054/s009/landscape/candidate-v012.png`  
SHA-256: `d0a14fc777351bc07608816270cf245570c7ece7a82fa1978f59b19f48b8436f`.

Plain pixel retouch; zero new image-model outputs. Three sole-view feet changed from four toes to five: the front sole of the green-dhoti man, the seen sole of the prostrating man, and the near sole of the red-dhoti man. No toenails were added because the feet are seen from underneath. 2,957 pixels changed in `(20,649)-(453,900)`. The curved toe seams on the red-dhoti man's near sole follow the existing arcs into their tip notches; one slightly darker notch remains between the new toe and its neighbour. Figure counts are unchanged.

Independent recount: **CLEAN**. All three changed feet show four dividing lines and five toes. Krishna's visible foot has five toes; hand counts are correct, and the cow and calf are intact.

## D054 S010 v019, from v013

Candidate: `artifacts/d054/s010/landscape/candidate-v019.png`  
SHA-256: `0748a2f2eb29974acfd0782cc09f31510f4af084e06761ce5ed58574313a0683`.

Plain pixel retouch; zero new image-model outputs. Three feet changed from four toes to five: the seen foot of the seated red-dhoti man and both feet of the reclining man. The toes are seen from above, so each added toe has a small nail like its neighbours. Big toes and their nails are unchanged. 2,649 pixels changed in `(811,618)-(970,913)`. The other counts and the v013 plan-default depiction remain unchanged.

Independent recount: **CLEAN**. All three changed feet show five toes. Krishna's feet and hands, the visible hands of the gopas, and the cow and calf count correctly. The standing man's feet remain hidden behind the reclining man.

## D052 S003 v013 follow-up recount

Candidate: `artifacts/d052/s003/landscape/candidate-v013.png`  
SHA-256: `5cf78bf114f2d260c9401d9cb3367a7e308f6748067df460657c3347ea6031e0`.

A later independent recount found **11 four-toed feet** in v013: b1, b6, b11, Krishna C's two feet, b13, b14, Krishna D's two feet, and b16's two feet (recount tiles A-K). This contradicts the earlier count statement that visible front/top-facing feet showed five toes. The v013 candidate now has an open toe-count fault.

A hand retouch was prepared in scratch space to add one toe to each of the 11 feet, but the permission check refused saving it as v014. No v014 candidate or sheet was written, and no replacement is recorded. The unsaved scratch work is not a candidate. The fix remains pending a decision.

## D053 S006 stopped follow-up

No candidate was made from the two extra Codex ImageGen outputs. Six outputs had already been recorded (v006, v008, v020-v023); the owner then authorized two more with “Yeah try it” on 2026-12-27. Total recorded outputs: **eight**. The two new outputs are not clean: try 1 has five heads and five tails, but the legs are not all separately readable; try 2 has five heads and five tails, four distinct legs on jackals 1-4, and only three clearly readable legs on jackal 5. Both fail the six-times anatomy count. No independent check is claimed for either raw output. v041 remains unchanged with its existing faults labelled; no v043 candidate or sheet was made.

The two raw output checksums and numbered boxes are kept in the external task hand-over under `data/nara-vol4-d052-54/tries/`. They are not project candidates.

No art was selected for the book or site. No master or approval manifest was changed.
