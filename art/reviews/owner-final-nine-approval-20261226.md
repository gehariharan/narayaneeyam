# Owner final-nine approval, 26 Dec 2026

Decision id: `owner-final-nine-approval-20261226`.

On 26 Dec 2026 the owner chose the final versions of the nine pictures that the picture-board approval (`art/reviews/owner-picture-board-approval-20261226.md`) had left open. Firstmate relayed the choice (message 189): "The owner has chosen all nine. Final versions: 27-8 B v030; 30-4 v015; 30-5 v023; 30-6 v024; 32-2 v008; 32-3 v011; 34-4 v012."

For 34-10 and 36-10 the owner said, verbatim: "34-10 and 36-10 keep the old one with nails since the feet is visible from front.." and "keep the earlier one ... we keep the older before one and nails hould be visible here". So 34-10 is v004 and 36-10 is v007: the earlier versions, with toenails, that he saw as "before". The later toenail retouches, 34-10 v007 (SHA-256 `875fb893513a55378b269ade10739d8861ecc40adb37eb8f41c6bb4b1c70a87b`, `art/reviews/d034-s010-landscape-v007-review-v001.md`) and 36-10 v009 (SHA-256 `8aaeeb5522ccf24c6d4a91d8d68d9449b99df1f9a1589cd66d5c081c7955558c`, `art/reviews/d036-s010-landscape-v009-review-v001.md`), passed the independent check of 26 Dec 2026 but were not chosen. They stay unselected history.

This is an owner selection of comparison pictures. It is not art approval: `art/approved/` is unchanged and no master was written. Each picture keeps its own latest recorded review state, shown in the last column. Where that state is not a clean full pass, an exact-checksum entry in `captainAcceptedResiduals` (`review-site/image-review.mjs`) carries the selection. The entry is bound to the file, version, SHA-256 and the batch plan hash, and the published label discloses the open review outcome. 36-10 v007 has a full native-resolution producer pass on its exact bytes (`art/reviews/d036-s010-landscape-v007-producer-review-v001.md`), not an independent review, and needs no entry. 30-5 v023 passed only a focused check of its bindi repair, so it has an entry, and its label says the full rubric is incomplete.

One review record was changed, the 27-8 v030 record, on firstmate's instructions (task inbox messages 001, 002 and 003, 26 Dec 2026). Finding `D027-S008-v030-VISHNU-PRESENCE` in `art/reviews/visual-reviews.json` asked the owner to confirm or reject the four-armed Vishnu on the exact candidate. The owner chose v030, Vishnu included, as final ("Use B"; message 189: "27-8 B v030"). That pick is recorded as his confirmation, and the finding is now resolved. The owner was also told about the snake, the turtle's leg and the four asuras before he chose v030, so the pick accepts `D027-S008-v030-SNAKE-TRACE`, `D027-S008-v030-TURTLE-LEG` and `D027-S008-v030-ASURA-COUNT` too (firstmate message 193, item 10). `D027-S008-v030-DRY-SHELL` and `D027-S008-v030-INDEPENDENT-CHECK` are resolved by the independent check of v030, "Step 13: 27-8 B re-check" of the external report `/home/gehariharan/firstmate-nara/data/nara-brahma-check/report.md`: PASS (with minor notes). No finding of the v030 record is open.

The record's exact-checksum review outcome is now pass: the owner's pick accepted the four-armed Vishnu, the snake trace, the turtle's hidden far rear leg and the four-versus-five puller count, and the independent Step 13 check passed the shell, with minor notes (a faint comb of dark ticks on the neck outline at 15x and a slightly blunt tip on the last scute at the tail end). The full native-resolution rubric checks remain as recorded and were not re-done, so the picture stays labelled historical and is not cleared for final publication. No new inspection was made, and no other review record was touched.

Selection files: `d027-comparison-v003.json` (superseded for 27-7 and 27-10 by `d027-comparison-v004.json`), `d030-comparison-v019.json`, `d032-comparison-v003.json`, `d034-comparison-v003.json`, `d036-comparison-v002.json`. Earlier batch files are kept as they were. Native dimensions are recorded in each batch row. The SHA-256 values below were computed on 26 Dec 2026 from the final files under `data/nara-fixes/out/` (34-10 and 36-10 from `d034/s010/` and `d036/s010/`). Each value matches its record in `art/reviews/visual-reviews.json`.

D030 S006 v015 was selected under the one-image publication exception of captain decision `d030-s006-leave-as-is-s009-priority` (`art/reviews/d030-captain-decisions.json`). The owner's choice of v024 replaces it, so batch v019 carries no publication exception. The exception stays bound to batch v018 only.

Unchanged by this approval: every other picture. (27-7 and 27-10 were changed later, on 27 Dec 2026: `art/reviews/owner-tortoise-pictures-20261227.md`.)

| Dasakam | Sloka | Selected | Replaces | SHA-256 | Latest recorded review of these bytes |
|---|---|---|---|---|---|
| 027 | 8 | v030 (version B) | v005 | `98b0be285accba65a4933a4b7bc82372ba77c2d876af86a48b21f853bca52dcd` | pass: all findings resolved by the owner's pick and the independent Step 13 check (with minor notes); full native-resolution rubric checks remain as recorded, not re-done, so still labelled historical |
| 030 | 4 | v015 | v010 | `e3e44c85cff0a553009f3d444705287cb81651a7975406ee4f04413da2b7b235` | uncertain (toenail retouch; independent check passed the retouched toes only) |
| 030 | 5 | v023 | v019 | `3876872256b5ab52fe3ab9035b3ec7dbdba8270e806188c081d8e3a315919dcd` | pass on a focused check of the bindi repair only; full rubric not complete |
| 030 | 6 | v024 | v015 | `9021782c8c36cec8b29819758fd277d238fb577a6eaa2d0a57f2c105c3064646` | needs-human-review |
| 032 | 2 | v008 | v001 | `15e4dbcc7854fa2d510f7167f66a01fc162a8184db9275106593d400de022099` | uncertain (toenail retouch; independent check passed the retouched toes only) |
| 032 | 3 | v011 | v004 | `744d143b1619cf5b507ee7f75ba389998e04038aeba27f5e29f4c5f1caf159fc` | uncertain (toenail retouch; independent check passed the retouched toes only) |
| 034 | 4 | v012 | v001 | `47ae942b051ee210062aefb086d27787a3b4a0d7fde4afee7c09817cad8ca644` | uncertain (independent check passed the repaired toes only) |
| 034 | 10 | v004 | v002 | `cf8658dbc2bc5602197394b08937c9a2df725da9210f6aa524239b70a04028f1` | uncertain (independent hand and foot check passed; faces, text and wider scene not covered) |
| 036 | 10 | v007 | v002 | `b889c79c29216d99a23c730f030e3281ba26f92673830ad742845af194acc067` | pass (producer review only; no independent review) |

## Standing rule: toenails

The owner's rule for all later pictures, as relayed by firstmate (message 189, 26 Dec 2026): "nails show when the foot is seen from the front or top; no nails when we see it from behind or underneath."

The project has no separate file of standing picture rules. Series-wide picture rules that change contract bytes go in versioned series amendments under `art/bible/`, which each plan binds on its own (`STUDIO.md`, Review gates). This record holds the rule until such an amendment is made.
