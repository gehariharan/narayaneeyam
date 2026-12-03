# Producer visual review: D059 S010 landscape v005

- Reviewer: producer
- Reviewed at: 2026-12-03T02:02:10Z
- Candidate: `artifacts/d059/s010/landscape/candidate-v005.png`
- SHA-256: `ebff0f7b29a9c4eea92bf2394299b29e92588a44a9cebe450d90c64936d966b3`
- Native dimensions: 1672x941
- Result: **needs-fix; skin residual disclosed**
- Full native image and focused Bhattathiri face, joined prayer hands, foot, Krishna face/flute hands, and shrine feet inspected. Bhattathiri foot detail crop SHA-256 `cc685dbfaebea5f642165d52c864d1d44b674b1279b7e9dada2712d5213ddd0b`; joined hands `e932941a202018f910ec8f9095f58ba6648d9c6eb48b584e11d317a0e9afc9ff`; shrine feet `daca76edff35387a99efc85b02d36bbf6538705dc92914a49eba3f241bf4bbd3`; Krishna/flute detail `f478a48f2742658c2858a39c87a50d5a825bb3364d4275a29345d21d01ce9bbf`.

## Bound inputs

- Plan `art/plans/d059.json`, SHA-256 `3219f4b4754fcb04ada8d5a100ce95040b878119407127875f04f1779ef05c55`.
- Mapped photo `intake/D059/010.jpg`, SHA-256 `d390ea6396665dd06fe2ca7636b2dab425f3307201e40d59230d0482de55c7a4`.
- Prompt `artifacts/d059/s010/landscape/prompt-v005.txt`, SHA-256 `304c08b730bc96421d7797b54ff6b925c622fd243b1149028d49f49269a63469`.
- Arguments `artifacts/d059/s010/landscape/arguments-v005.json`, SHA-256 `3e7e0b8d715f492b0b2b1b6287cd0fa8989c426764f7fa4615d662e9292f7bd3`.
- Native return `artifacts/d059/s010/landscape/native-return-v005.json`, SHA-256 `5c45646d1083f9391c000023907f5947eeee9e792cb68374f1689dfc69f644a6`.
- Contracts: Krishna youth v002 SHA-256 `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`; gopikas SHA-256 `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665`; Bhattathiri SHA-256 `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535`.

## Observations

Bhattathiri’s folded hands are joined and show no extra fingers in the enlarged view; his foot shows a large toe and four smaller toes. Krishna’s shrine feet each show five toes; his flute-playing hands remain attached, and his forehead U is permitted. Skin-only median R−B samples after the targeted repair: Bhattathiri cheek 148 and arm 149; three vignette gopika cheeks 161, 157, and 172. The exposed human skin still reads orange/copper. No duplicated or malformed face was apparent. The independent tiebreak needs-fix applies to v004; this v005 remains a new exact-checksum candidate awaiting independent review.

This is producer evidence only; it does not replace the v004 tiebreak verdict or confer art approval.
