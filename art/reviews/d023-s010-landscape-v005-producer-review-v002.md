# D023 S010 landscape candidate v005 — producer review

- Reviewer: producer; not independent or managed.
- Inspected at: 2026-11-30T12:07:06.490Z.
- Candidate: `artifacts/d023/s010/landscape/candidate-v005.png`; SHA-256 `5029ee738054f1b490371945a1c9334f53083effb2774fb17f5969938c16e0d9`; native dimensions 1672 x 941 (16:9).
- Plan SHA-256: `c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28`.
- Contract SHA-256: `art/bible/characters/d023-vritrasura/character.json` `97895729b21c6e57c54b9f1b5c080ca771adf5aed238f725e17a12db0d2a6d8f`; `art/bible/characters/indra/character.json` `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195`; `art/bible/characters/asuras/character.json` `00c00f503c33706c54306461c404e467e54ffcc40266f89190e0376a7d4afded`; `art/bible/characters/devas/character.json` `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138`.
- Prompt SHA-256: `8e6b6c4ed756ed30a1e6a10dde11c1cda53b6f66486c07fa7fb7817cd2de2d91`; reference arguments SHA-256: `64456a9de30010e9293bdb606de55f97fd3d5816ef4bbcad3d125fdd3a3c96be`.
- Native ImageGen output: `/home/gehariharan/.codex/generated_images/01a22b49-f184-7603-a43e-1a62103888c2/exec-5a239e2f-a143-4a7a-a9c5-a2ee055da06f.png`; candidate copied byte-exact.
- Inspected the full image, both principal faces and crowns, Vritrasura's open hand, Indra's joined hands and Indra's exposed foot in `artifacts/d023/s010/landscape/review-crops-v005-inspection-v001/`. Vritrasura's open hand shows thumb plus four fingers; Indra's joined hands are connected and coherent; the exposed foot shows five toes. The figures and poses are distinct, with no malformed limbs or duplicate people observed. The directed candidate simplifies both crowns and Vritrasura's armor. No readable text or watermark observed.
- 25 x 25 skin-only medians: Vritrasura upper arm (470,180) RGB (195,104,44), R-B 151; Indra cheek (1240,240) RGB (175,96,41), R-B 134. Vritrasura reads orange/copper and exceeds the standing 145 limit; Indra's measured patch is within numeric tolerance but visually copper-toned in context.
- Verdict: **needs-fix, skin-only residual**. This is the final directed fresh generation; no approval implied.
