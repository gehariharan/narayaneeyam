# Independent visual review — Dasakam 15, stanza 1

**Review time:** 2026-11-29T09:26:54Z (UTC)  
**Reviewer:** independent image review, exact-checksum bound  
**Candidate:** `artifacts/d015/s001/landscape/candidate-v009.png`  
**Verdict:** **needs-fix** for this exact candidate checksum only. The Devahuti foot visibly has four toes, and her skin reads orange rather than warm brown.

No artwork approval is inferred or conferred. All artwork remains unapproved. No project file or approval manifest was changed.

## Integrity and contract bytes

The required ready-made list was checked exactly as supplied:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d015-review-c/expected.sha256
```

Every listed line returned `OK`, including the selected candidate and all frozen contract files. The candidate was independently re-hashed after inspection:

| Input | Actual SHA-256 |
|---|---|
| Candidate v009 | `9a52cac0a2b60c2c111b83c282f8caf1da2c3991bf34cd01d2b6290c26c760ac` |
| Frozen final plan `art/plans/d015.json` | `6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e` |
| Frozen series bible | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Bhattathiri character contract | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| Devahuti character contract | `ddc44a4c9e56fe4624e154bf3ac461831573f271e8ab8b90d1ab76bd12311e4a` |
| Kapila character contract | `df7f1452ecf1f01568033bc97ec65581c1a439767176ec603a479f601363d64f` |
| D027 Vishnu character contract | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| Garuda character contract | `574f6ce4c4488129b475bf6967dd8e0219e16bb213a27212f4fd35d446755035` |
| Guruvayurappan character contract | `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456` |
| Sages character contract | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `content/sources/d015/reference-map.json` | `bbc53ab4ae5fe0523a7184cccfbf7d9610358c36d1e55935487ee239b171cbc4` |
| `intake/D015/photo-captions.txt` | `925ee4b2284be313714f15860c0fd25cfca7ed395334fdd2487abc355fed086d` |

The requested `content/sources/d015/photo-captions.txt` does not exist in this checkout. The chapter content and reference map identify the actual caption source as `intake/D015/photo-captions.txt`; that file was read and its checksum is recorded above. The OneDrive copies of `001.jpg` and `photo-captions.txt` have the same respective hashes as the local intake copies.

## Scope and inspection method

The native candidate is 1672 × 941 pixels (`identify -format '%f %wx%h %[channels]\\n' ...`), a landscape 16:9 image. I viewed the full image at native resolution, then made enlarged crops of faces, torsos, hands, feet and the cage. Crop and scratch outputs were written only under this worktree directory, outside `artifacts/` and `intake/`:

`/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/2/narayaneeyam/.review-scratch/d015-s001-v009/`

For example, the Devahuti foot was enlarged from native region `-crop 140x100+1240+815`, and the cage from `-crop 290x410+680+120`. Skin medians below were calculated from raw RGB pixels in skin-only 16×16 or 24×20 crops using channel medians; the reported R−B is red median minus blue median.

## Source and plan binding

The plan names stanza 1 as `d015-s001`, maps it to `intake/D015/001.jpg`, and calls for Kapila teaching adult Devahuti, seated opposite one another, with an uncluttered path/lotus-root symbol contrasting attachment and release (frozen plan lines 37–59). It says the source image's labeled guna tree is contextual only and generated art must contain no text (lines 43–47). The reference map independently maps `001.jpg` to stanza 1, records its source checksum and dimensions (lines 10–20). The canonical stanza/commentary in `content/daskams/d015.json` lines 16–24 covers Kapila's teaching about attachment, bondage and devotion. The reference caption `#1` says the same (local `intake/D015/photo-captions.txt`). No plan-disclosed mismatch or no-reference condition applies to stanza 1.

The frozen plan's orientation metadata still describes an earlier v004 candidate (lines 64–73); this review follows the task's explicit v009 selection and checksum above. The reviewed contract is bound to the frozen plan bytes by the hash in the table, rather than treating the plan's older candidate metadata as evidence about v009.

## Candidate findings

| Area | Finding for candidate v009 |
|---|---|
| Anatomy | Kapila and Devahuti each read as one adult figure with connected limbs and ordinary proportions. No malformed face, fused body, accidental full-size duplicate, or frame-cut main extremity is visible. The small symbolic person inside the cage is too small for digits/toes to resolve at native size; no visible limb error is apparent at that scale. |
| Faces | Kapila's face is serene and youthful adult; Devahuti reads as a mature adult woman with a clear, dignified face. Neither has a malformed feature. No undisclosed forehead mark is visible on either main figure. |
| Hands and feet | Kapila's raised teaching hand has a thumb and four fingers (5 digits). His resting hand shows four fingers; the thumb is occluded by the pose. His one visible foot has five toes. Devahuti's visible resting hand shows five fingers. Her one visible foot, native region approximately x=1275–1385, y=840–900, has **four distinct toes**; the foot ends after the fourth toe, so a viewer can see the missing fifth toe. Her other foot is covered by the sari. |
| Clothing and cast | Clothing is modest traditional dress. Kapila's bare upper torso is ordinary traditional dress. Devahuti wears a cream sari with maroon edging and simple earrings. The extra small person is contained inside the cage as a bondage symbol, not a duplicated main character. No exposed skin beyond ordinary dress or sexualized framing. |
| Text/signature artifacts | No readable text, label, signature, logo or watermark is visible. I checked the ground, foliage and image corners in the full-resolution view. |
| Scene and reference fidelity | The hermitage setting, seated teacher and listener, path and lotus communicate the planned lesson and follow canonical stanza content. The reference `001.jpg` is a labeled guna-tree illustration; the plan expressly treats its labels/depic­tion as source context and instructs a no-text mural, so not reproducing its diagram is not a mismatch. The caged figure is fully **inside** the cage boundaries, and the vertical bars visibly cross in front of the figure. The path/lotus provide the contrasting release motif. |
| Character/deity contract | Kapila's measured blue skin-only medians were RGB (68,105,183), R−B −115 (blue−red 115), and (71,109,193), R−B −122 (blue−red 122); both satisfy the Kapila contract's blue−red minimum of 40. No crown, weapon or peacock-feather ornament appears on Kapila. Devahuti's cheek samples were RGB (214,118,53), R−B 161 (24×20 patch), and RGB (212,116,51), R−B 161 (16×16 patch); her neck sample was RGB (196,108,49), R−B 147, and exposed arm sample RGB (170,141,23), R−B 147. Her skin visibly reads orange, not natural warm brown, and exceeds the stated below-145 contract ceiling in the cheek and neck/arm samples. |

### Needs-fix regions

1. **Devahuti's visible foot, native pixels approximately x=1275–1385, y=840–900:** four separately outlined toes/nails are visible. This is a main-figure foot at a scale where the toe count is legible; the absent fifth toe is noticeable in the full composition and confirmed in the enlarged crop.
2. **Devahuti's face, native cheek patch x=1310–1334, y=305–325 (and nearby neck):** cheek median RGB is (214,118,53), R−B 161; a second cheek patch is (212,116,51), R−B 161. The face visibly reads orange. The warm-brown contract requires brown rather than orange and R−B below 145.

**Verdict: needs-fix.** The judgment is bound only to candidate SHA-256 `9a52cac0a2b60c2c111b83c282f8caf1da2c3991bf34cd01d2b6290c26c760ac` and the frozen plan/contract hashes listed above. This is an independent visual review, not approval. The repair recommendation is to correct Devahuti's visible toe count and skin rendering, then submit a new candidate version for a fresh exact-checksum review. The caged figure placement and bars pass the requested check; no peacock-feather ornament is present on Kapila.

## Evidence commands and source line references

Commands used included the required exact-list verification, direct `sha256sum` rechecks, `identify` for native dimensions, read-only `cat`/`nl -ba` of the frozen plan, chapter content, reference map and character contracts, and ImageMagick `magick ... -crop ... -resize ...` into the scratch directory above. Key references: frozen plan lines 37–59 and 64–78; reference map lines 10–20; chapter content lines 16–24; Devahuti contract `visual_bible.skin` and `never` entries; Kapila contract `visual_bible.skin`, `build`, `clothing` and `continuity_markers` entries.

## Captain-call inventory

Empty. This review identifies visible correction work, but raises no unresolved captain choice. The pending captain art approval remains the standing state; this review neither requests nor grants it. No other review inventory was found or consulted.
