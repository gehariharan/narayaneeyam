# D015 S001 landscape v010 producer review

- Reviewed at: 2026-11-29T10:35:10Z
- Candidate: `artifacts/d015/s001/landscape/candidate-v010.png`
- Candidate SHA-256: `8102bec4089873b15966a8a7eb13292d756fec5ed0a4466ce730d50713fd604d`
- Frozen plan SHA-256: `6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e`
- Review type: producer visual review; not independent review or art approval.
- Contract files and SHA-256:
  - `art/bible/characters/d015-kapila/character.json` — `df7f1452ecf1f01568033bc97ec65581c1a439767176ec603a479f601363d64f`
  - `art/bible/characters/d015-devahuti/character.json` — `ddc44a4c9e56fe4624e154bf3ac461831573f271e8ab8b90d1ab76bd12311e4a`
- Prompt: `artifacts/d015/s001/prompts/landscape-v008.md` — `f7e84c179c24be658f84aa88de8c643058a0cc0e6e8cb3e78fe5626c62ee563e`
- Arguments: `artifacts/d015/s001/prompts/reference-arguments-v008.json` — `141fa24e4bd263414811838ba28186fa2d0a48aa94f5a27d109462a92ec146bc`

## Findings

I inspected the 1672×941 candidate at native resolution and in enlarged crops of Devahuti’s hem and hands, Kapila’s head, teaching hand, resting hand and visible foot, and the cage. Devahuti’s sari hem now covers her foot completely; no toes are visible. Kapila’s peacock feather and headband remain absent, and the cage still encloses the figure with bars in front. Kapila’s open teaching hand shows one thumb and four fingers; his visible foot shows five toes. The other enlarged hand views showed no evident extra digits. The small caged figure’s anatomy is partly occluded at native scale; I did not assert a complete digit count for it.

The accepted warm-brown skin residual remains orange by pixel sampling: Devahuti skin-only 9×9 medians were RGB (211,117,54) and (221,119,52), R−B 157 and 169; the caged figure face/arm samples were R−B 163–178. Kapila’s cheek samples were indigo-blue, B−R 128–129. Kapila’s existing forehead marks remain. The orange skin and forehead marks are captain-accepted residuals; they are disclosed rather than treated as independently cleared.

The v010 raster was compared with v009. The ImageGen return changed 1,568,323 of 1,573,352 pixels; 1,340,096 changed pixels fall outside a broad lower-right hem region (x=1000–1671, y=600–940). Full-image and focused visual comparisons showed no apparent semantic regression to the cage, figure placement, Kapila, faces, poses, background or palette, but the broad pixel difference means the requested “changing nothing else” was not achieved pixel-for-pixel. This limitation is disclosed for independent review.

Producer result: the requested foot concealment is visible and no semantic regression was observed in the inspected comparison; accepted orange-skin and forehead residuals remain. No art approval is implied. Independent exact-checksum review is requested for this exact version.
