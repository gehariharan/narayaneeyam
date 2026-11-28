# Producer visual review — D051 stanza 6 landscape candidate v019

**Inspected at:** 2026-11-28T21:14:46Z  
**Candidate SHA-256:** `54831b938da6ef916bad563d67637368df2b1b0d5b9bf0ca88266c628f72fa02`  
**Dimensions:** 1672 × 941  
**Prompt SHA-256:** `5c4043ae3b1871f4af0a4b85cdb6ee898dd5d6a459f9e9077efc7f0a1caba3d8`  
**Reference-arguments SHA-256:** `756bb1467e7fbb4a77c091467b7ee670585ae1f135687bbb3b1325d8b2f63b64`  
**Plan SHA-256:** `da4f1ee31e99156c8638f1774f74bd83213a8cb39942b77235c57ea4d2d855ca`  
**Contract SHA-256:** `art/bible/characters/krishna-vrindavan-youth/character-v002.json` `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454`; `art/bible/characters/d046-cowherd-boys/character.json` `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496`.

**Method:** I opened the exact PNG at native resolution, then inspected enlarged crops of Krishna’s face and forehead, both hands, both feet, the cowherd group, calves, and serpent neck. I compared the candidate with the mapped source photo `intake/D051/006.jpg` and the frozen stanza 6 plan. Scratch crops are preserved under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d051-production/producer-review-v019/`. This is producer evidence, not an independent review or artwork approval.

## Findings

- **Forehead — needs-fix:** A small ochre tapered stroke is visible between Krishna’s low headband and eyebrows. In the enlarged face crop it is a single short vertical/teardrop mark, not a bare forehead and not a clearly U-shaped namam. It fails the bound Krishna contract and the latest captain clarification that this particular non-U mark is a defect.
- **Human skin — needs-fix:** I sampled four 16 × 16 skin-only patches, one on each visible boy, from the native image using ImageMagick pixel data and per-channel medians. Coordinates and RGB medians: `(875,550)` `(188,107,46)`, R−B **142**; `(1058,590)` `(149,106,42)`, R−B **107**; `(1288,560)` `(119,87,31)`, R−B **88**; `(1490,620)` `(109,63,30)`, R−B **79**. The first sampled patch reads copper-orange and exceeds the current warm-brown target of about 120; the other three sampled patches are below it. Krishna’s sampled patch `(430,390)` has median RGB `(68,102,180)`, B−R **112**, consistent with deep indigo-blue. These measurements describe the listed local patches, not every pixel of each figure.
- **Scene and source comparison:** The source photo shows Krishna outside the serpent mouth and does not show the throat expansion or the herd’s safe emergence. The candidate instead follows the frozen plan: Krishna braces within the open throat, the neck visibly strains, and four distinct boys and two calves emerge unharmed. This is the plan’s disclosed source-scene difference.
- **Serpent:** One continuous serpent is shown with a single head and a cracked, strained neck. Its scales use brown, umber, and muted ochre earth tones, with a separate cream underside and red mouth lining. The neck break is non-graphic.
- **Anatomy:** Krishna has one face, two attached arms, and two legs. In enlarged crops, both open hands show a thumb and four fingers, and both visible feet show five toe tips. The four boys have distinct faces and attached visible limbs. The two calves are separate animals; no fused or accidentally duplicated person or animal was visible.
- **Other checks:** The candidate contains no readable text, caption, signature, logo, watermark, or border. No beam, ray, or shaft is visible. The forest and ground remain coherent. The strongly outlined, dimensional shading departs from the flat matte mural style, though it does not change the two concrete needs-fix findings above.

**Verdict: NEEDS-FIX.** The ochre forehead stroke is not an allowed U-shaped mark, and the measured boy patch at R−B 142 exceeds the current approximately 120 warm-brown target. Candidate v019 remains preserved and unapproved. No pixels were edited, no new image was generated, and no approval manifest was changed.
