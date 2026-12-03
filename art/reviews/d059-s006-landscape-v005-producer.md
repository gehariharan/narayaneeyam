# Producer visual review: D059 S006 landscape v005

- Reviewer: producer
- Reviewed at: 2026-12-03T02:01:47Z
- Candidate: `artifacts/d059/s006/landscape/candidate-v005.png`
- SHA-256: `7ff761a66faf35a9f347ef5f8e54e1c67409567723e5ada3f3cb305f94a6bfb6`
- Native dimensions: 1672x941
- Result: **needs-fix; residual skin reading disclosed**
- Full native image and focused faces, symbolic Krishna, and forearm detail inspected. The new right forearm detail crop SHA-256 is `d10359a3bd0d9e690efef3eb85ee18dd974deb9b8d993bc7845511a106e83400`.

## Bound inputs

- Plan `art/plans/d059.json`, SHA-256 `3219f4b4754fcb04ada8d5a100ce95040b878119407127875f04f1779ef05c55`.
- Mapped photo `intake/D059/006.jpg`, SHA-256 `b07b98871d64c3a42e7cb6ad7c531b1d4815980b869104b823b3529de520cd12`.
- Prompt `artifacts/d059/s006/landscape/prompt-v005.txt`, SHA-256 `f79188698c83639df07e546ec60d0d558d7de39c30cc5f777049c12245e8461d`.
- Arguments `artifacts/d059/s006/landscape/arguments-v005.json`, SHA-256 `cbc70adc95bd60e96b568c65d37a913738d11a42a186ed4f175f6791cffc568a`.
- Native return `artifacts/d059/s006/landscape/native-return-v005.json`, SHA-256 `bb9e65cf43ae7ca5e6632aef4ef822532eb06c3bbcf9c152027e15c1db7bf276`.
- Gopikas contract `art/bible/characters/gopikas/character.json`, SHA-256 `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665`.

## Observations

Five distinct gopikas surround an oval symbol containing Krishna’s flute and crossed blue feet; no full physical Krishna appears. The symbolic hand has a thumb and four fingers, and the feet show five toes. Face R−B medians are 137, 139, 131, 127.5, and 129; sampled arms are 137, 136, 99, and 133. A clean 15×15 skin-only patch on the right woman’s forearm has median RGB [170,90,35], R−B 135. A separate prior producer patch at x=1316,y=516 measured R−B 161.5 and remains a possible skin-tone residual; no face patch exceeded 139. The independent tiebreak was needs-fix for v004, and this v005 is a new exact-checksum candidate awaiting independent review. No anatomy issue was seen.

This is producer evidence only; it does not replace the v004 tiebreak verdict or confer art approval.
