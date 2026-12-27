# D051 S004 lower-lip follow-up — review v001

Recorded 2026-12-27 for `artifacts/d051/s004/landscape/candidate-v021.png`, based on the producer note and independent Step 69 check and recount. This closes the lower-lip residue in v020. The record remains `needs-fix` because v020's path tone edge and composition departure stay open. No art is selected.

## Candidate and producer evidence

- Base: v020, SHA-256 `3eb020b8e0a1f1d98ca2e5c632cfdef2c8ef1b397c87f44a4666ca93a8a4738c`.
- Candidate: v021, SHA-256 `672f3c113a243e8a8f0e3979f6f175f71c67ac7457e54d98f5240281d43e2268`; 1672 × 941.
- Method: plain pixel retouch from v020; zero image-model outputs. The brown, speckled lower-lip residue was restored from v018 pixels through a ring-fitted colour map to retain v019's grade.
- Zero-threshold diff: 1,602 changed pixels in the producer box `(1146,795)-(1251,846)`. This includes 41 leaf-edge pixels just below the lip where the residue had spilled. Everything else is identical to v020. The producer compared the remaining lips, mouth, and boy 4's white dhoti against v018 and left areas showing only the whole-picture regrade unchanged.

## Independent check and recount

- Independent check: PASS. At 7×–8×, the brown patches and speckled grey edges are gone; pale scales, curved outlines, and grain continue without a seam or tint. The independent checker also swept the upper lip, snout, fangs, lower-right and lower-left lip, mouth lining, throat, and python head at 1×, 3×, and 6× and found no brown or speckled residue. The full picture at 1× and 3× had no new issue. The checker found 1,602 changed pixels in its expanded inspection region `x1136-1262, y785-857`, with zero changes elsewhere.
- Checker note: a very faint ochre smudge, about 8 px wide near `(1161,824)`, where the left patch was; the checker reported it as visible only at 8×. The rest of the lower lip is clean.
- Correction to the smudge note (separate records-review observation by the AI agent in the local test step, 2026-12-27; not from the checker or recounter): the mark near `(1161,824)` is visible at 3× and is present in v015 and v018 with the same shape. It reads as original scale detail, not leftover residue.
- Recount: CLEAN. Since only the lower lip changed, all anatomy counts carry over from v020: five humans (Krishna and four boys), two calves, one python head, and ten feet. Krishna and boys 1–3 each have a five-toed foot; the other feet are side views with the remainder hidden, except boy 4's raised front foot on the python's lip, which shows one toe tip and has the rest hidden. The recounter carried over boy 4's raised hand as four fingertips with the thumb marked hidden, a borderline item, and the plain calf as two front legs with hidden hind legs; both are corrected below. The spotted calf shows four legs. No lettering or border was reported.
- Calf correction (separate records-review observation by the AI agent in the local test step, 2026-12-27, viewing v021 at native size, 3× and 8×; not a recounter result and not rechecked by the recounter): the plain calf shows two front legs and the upper part of one hind leg; the rest is hidden behind the spotted calf. The visible hind-leg part is near `(183-220,690-752)`. The picture shows no anatomy fault here.
- Hand correction (separate records-review observation by the AI agent in the local test step, 2026-12-27, viewing v021 at 20×; not a recounter result and not rechecked by the recounter): boy 4's raised hand shows five digits, with tips near `(1450,470)`, `(1457,468)`, `(1462,470)`, `(1464,474)` and `(1464,480)`. The recount's v019 table listed four fingertips. No digit is missing, and the picture shows no anatomy fault here.
- Recount note: a slightly darker tan trace of the former patch remains near `(1155-1168,818-830)` under an 8× contrast stretch, not visible at 1×–4×. An older hard-edged darker-red block in the left mouth lining near `(885-905,660-685)` predates v021 (present since at least v019); it is red rather than brown and was not part of this lower-lip repair.
- Mouth-floor note (separate records-review observation by the AI agent in the local test step, 2026-12-27; not from the checker or recounter): two darker-red patches sit on the mouth floor near `(1120-1157,779-793)` and `(1212-1240,763-773)`. They are absent in v015, present since v018, and unchanged by this repair.

## Open findings

- Resolved: `D051-S004-v020-LIP-SCALE-RESIDUE`. The lower lip near `(1150-1240,795-830)` is repaired in v021 and passed its independent check and recount. On the lip, the v020 check and recount looked only at the upper place.
- Open: `D051-S004-v020-TONE-EDGE`, the path tone edge near `(630-660,780-850)`.
- Open: `D051-S004-v020-PLAN-DEVIATION-CALVES`, because the calves remain outside the mouth while the plan composition shows boys and calves at the threshold.
- Open owner note (minor): the two darker-red mouth-floor patches near `(1120-1157,779-793)` and `(1212-1240,763-773)`. They are not faults in the lower-lip repair.

Evidence source paths: `/home/gehariharan/firstmate-nara/data/nara-vol4-pixel/report.md` (section 28), `/home/gehariharan/firstmate-nara/data/nara-brahma-check/report.md` (step 69), and `/home/gehariharan/firstmate-nara/data/nara-vol4-recount-c/report.md` (51-4 v021).
