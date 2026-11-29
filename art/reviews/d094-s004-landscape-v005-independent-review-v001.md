# Independent visual review — D094 stanza 4 landscape v005

## Scope and method

I inspected the full candidate at native resolution (1672×941) and enlarged focused crops of Brahma’s heads/crowns, hands and torso, Bhattathiri’s face/body and feet, and Bhagwan’s face/body/hands/feet. The full candidate was viewed directly; the enlargement files were written only beneath this worktree’s `.review-scratch/` directory. No candidate, reference, project file, or approval manifest was changed. This is an independent review bound to the exact candidate checksum and frozen plan/contracts below; it does not approve the artwork.

The expected-checksum file was checked with `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d094-review-zu/expected.sha256`; every listed candidate/map/contract line reported `OK`. The candidate was separately rehashed after inspection. Reference `004.jpg` also matches its reference-map SHA-256 in both the worktree intake and the matching OneDrive intake copy.

The plan maps stanza 4 to `intake/D094/004.jpg` (plan `d094.json`, stanza 4, lines 189–245; reference mapping `reference-map.json`, lines 39–45). The source depicts reclining four-armed Vishnu in a cosmic setting, while the plan says to use only deity/cosmic context and not the reclining pose or ornaments. The candidate instead depicts Brahma above a praying Bhattathiri and a calm blue Bhagwan in a sanctuary, consistent with the planned story. The caption file named by the reference map (`intake/D094/photo-captions.txt`, `reference-map.json:9`) was absent. The requested `content/sources/d094/photo-captions.txt` was also absent, so neither has a hash to report; this did not prevent mapping stanza 4 through the plan and reference map.

## Frozen contract hashes

All seven hashes below match the expected values and are the exact files reviewed:

| Contract file | SHA-256 |
|---|---|
| Final plan `art/plans/d094.json` | `124a40cd8e415b2e672f894285d3a4ed89fffd212a815022fd53e1aef9cf7253` |
| Series bible `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Bhattathiri `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| Brahma `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| Gopikas `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| Guruvayurappan `art/bible/characters/guruvayurappan/character.json` | `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456` |
| Krishna Vrindavan youth `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Source evidence: `sha256sum -c` on the expected list above; direct `sha256sum` of all seven frozen files. The reference-map SHA-256 is `8642034f80398172e7e1a25c1c4d91606f7fe540d998c3f6665d6fcd7ffbefdb`. `content/daskams/d094.json` SHA-256 is `10a1a8a5fadfd964f090cc7910b7f3969c50ac5399ce336d357f4417264e3cc5`. `photo-captions.txt`: absent at both named locations, so no file hash exists. Reference `intake/D094/004.jpg`: `1cd9c48899e45b86751a317a51d42b89bd1e3c670596479624dc6b9ca3c18dd3` in both locations.

## Candidate findings

- **Stanza/version:** D094 stanza 4, landscape v005
- **Candidate:** `artifacts/d094/s004/landscape/candidate-v005.png` in the supplied `/2/narayaneeyam` worktree
- **Verified SHA-256:** `5a7ada4a8b8d95cddb3d3475b28910647699b1edc7e70316230489fa2fe0ccd9`
- **Review time:** 2026-11-29T06:48:58Z (UTC)
- **Anatomy:** Brahma has three front-facing faces and four distinct attached arms; I see no fused or detached limbs, malformed faces, or duplicate people. Bhattathiri’s older, clean-shaven profile and small hair tuft are coherent. Bhagwan has two attached arms and a coherent face/body. No main figure is cut off by the frame.
- **Faces:** Brahma’s three visible faces are distinct and proportionate. Each has a visible white/red U-shaped forehead mark at approximately x=195–218, x=318–340, and x=388–410, y=96–132 (candidate pixel coordinates). The plan and Brahma contract do not disclose these marks; the task’s forehead-mark rule makes them reportable defects. Bhattathiri’s ash stripes and central forehead mark match his contract. Bhagwan’s small traditional U-shaped namam is allowed. No malformed face or accidental duplicate is visible.
- **Hands and feet:** Bhagwan’s two open palms each show five digits (raised palm around x=1350–1410, y=325–415; lowered palm around x=1540–1610, y=395–470). Both visible Bhagwan feet show five toes each (approximately x=1380–1450 and x=1450–1515, y=755–800). Bhattathiri’s joined prayer hands overlap naturally; no digit error is visible. His clearly visible bare foot at the lower edge (approximately x=710–815, y=860–930) shows five toes; the other foot is mostly covered and not independently resolvable. Brahma’s hands are occupied holding the four attributes; I see no extra or malformed digits. Brahma’s feet are covered by his seated pose and garments.
- **Clothing and cast:** Bhattathiri wears a cream dhoti, sacred thread, and prayer beads; his bare upper torso is ordinary traditional dress. The scene has the three planned figures, without exposed skin beyond that dress, sexualized framing, or duplicate people. Brahma’s crown and ornament density are a visible contract mismatch: the three visible crowns are tall, tiered and jewel-set and his chest/arms/wrists carry heavy layered gold decoration (approx. x=25–575, y=8–420). The plan requires four low plain matte-ochre crowns without jeweled bands or gemstones and only minimal chest/arm/wrist decoration (`d094.json:204`); Brahma’s contract calls for a modest crown and restrained ornaments (`character.json:25–31`). A viewer can readily see the excess at full-frame size. Bhagwan also wears a tall, multi-tiered jeweled crown (approx. x=1385–1490, y=145–275), which reads oversized against the Guruvayurappan contract’s “tasteful, not oversized” crown (`character.json:22`).
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including the image corners and ground. The open book carried by Brahma has only decorative, non-readable line marks; there is no legible manuscript writing.
- **Scene and reference fidelity:** The composition presents the planned contrast between an uneasy celestial realm and a sheltered refuge, with Bhattathiri praying toward one calm blue Bhagwan presence. It does not copy the mapped reference’s reclining pose or unsupported ornaments. The reference’s cosmic setting is used as context, as directed by the plan (`d094.json:220–224`; `reference-map.json:39–45`).
- **Character/deity contract and skin:** Bhattathiri’s 11×11 skin-only cheek patch at x=925,y=525 has median RGB (196,111,54), R−B=142; torso patch at x=855,y=610 has median RGB (190,105,50), R−B=140. These are measured below the task’s stated upper range, but both patches and the full figure visibly read copper-orange, not natural warm-brown. That appearance violates the plan’s explicit warm-brown/no-orange requirement (`d094.json:202–205`) and is a viewer-noticeable defect. Bhagwan reads deep blue as required (`guruvayurappan/character.json:20`). Brahma’s strong orange skin is also more saturated than the contract’s warm muted rose-ochre (`brahma/character.json:23,31`), though the independently decisive skin failure is Bhattathiri’s required brown skin.
- **Verdict: NEEDS-FIX.** This verdict applies only to candidate SHA-256 `5a7ada4a8b8d95cddb3d3475b28910647699b1edc7e70316230489fa2fe0ccd9`. The copper-orange Bhattathiri skin, Brahma’s oversized/jewel-set crowns and excessive ornaments, and undisclosed marks on Brahma’s faces are each visible at full-frame scale and fail the stated contract/rubric. Bhagwan’s oversized tiered crown is an additional reportable mismatch.

## Evidence commands and completion

Commands used included:

- `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d094-review-zu/expected.sha256` — all entries reported `OK`.
- `sha256sum` on the candidate, frozen plan/contracts, reference map, source content, and mapped reference photo.
- `identify` on the candidate and inspection crops; candidate dimensions reported `1672x941`.
- ImageMagick `convert` with explicit output paths below this worktree’s `.review-scratch/` for enlarged inspection crops; no in-place operation was used.
- 11×11 RGB pixel samples were taken from the specified skin-only patches and their channel medians computed from ImageMagick pixel output.
- `jq` inspected the stanza 4 plan and canonical content; numbered plan, reference-map, and character-contract sections are cited above.

The only scratch outputs are under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/.review-scratch/`. No file was written under the mistaken `d094-review-seed` paths. The pending captain art approval remains the standing state; this review raises no captain call. Captain-call inventory attested empty through the required completion command. Artwork remains unapproved.
