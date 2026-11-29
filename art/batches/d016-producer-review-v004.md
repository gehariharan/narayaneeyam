# D016 post-review repaint producer inspection v004

This is producer observation only. It is not independent review, does not select or approve any image, and does not update the review manifest. Plan SHA-256 remains `80bd702b43a31b67ecc9ea873c0c1cd606a1353c68e4c4789a6a7d41d67a980f`. The report compares each new native output with its stanza reference and records the remaining visual defects.

## S001 — candidate v005

- Candidate: `artifacts/d016/s001/landscape/candidate-v005.png`
- SHA-256: `3833e1ddc499f1d22e007b9c0a7ae4bcbec269e4acacdcbd97d4865d09729308`; dimensions: 1672×941
- Inspected at: `2026-11-29T06:49:30Z`; reference: `intake/D016/001.jpg`
- Outcome: **needs-fix**. The family is countable as Daksha and Prasuti plus sixteen daughters; the three background motifs include sages, an ancestral lamp and a sacrificial flame. The composition has no visible text. The 24×24 skin-only chest ROI `+650+400` on Daksha has median RGB (222,121,41), pixelwise median R−B **180**; the 10×10 cheek ROI `+962+300` on Prasuti has median RGB (219,118,43), R−B **174**. Both faces and exposed skin visibly read orange/copper and exceed the task target and cap.
- Focused inspection: `data/d016-production/inspection/s001-family-v005.png` and `s001-daksha-open-hand-v005.png`. Daksha's large hand is connected; the crop does not make every digit unambiguous enough to claim a count. The small seated feet are visible but not individually resolved at the crop shown.

## S008 — candidate v004

- Candidate: `artifacts/d016/s008/landscape/candidate-v004.png`
- SHA-256: `86b536c324aca952c0f0e2e8a4fdb3692d1d4045ac140fd3cc87fbb55a8190ff`; dimensions: 1672×941
- Inspected at: `2026-11-29T06:49:37Z`; reference: `intake/D016/008.jpg`
- Outcome: **needs-fix**. Indra's 24×24 exposed torso ROI `+175+520` has median RGB (212,116,45), R−B **167**; Urvashi's 24×24 arm ROI `+1060+430` has median RGB (191,107.5,37), R−B **149.5**. Both visibly read orange/copper. The Nara cloud-shoulder ROI `+1050+150` has median RGB (223,135.5,62), R−B **98**. Krishna's face ROI `+540+290` has median RGB (70,107,167), B−R **96**, satisfying the indigo-blue threshold. The foreground Krishna forehead crop shows a small U-shaped mark; no separate stroke is visible. The cloud shows a warm-brown sage beside an indigo sage; the pair is in a cloud vision while the youthful Krishna is foregrounded, so their symbolic relation is present but visually less explicit than the plan's linked vision.
- Focused inspection: `data/d016-production/inspection/s008-cloud-v004.png`, `s008-krishna-forehead-v004.png`, `s008-main-forehead-v004.png`, and `s008-main-open-hand-v004.png`. The foreground open hand shows one thumb plus four fingers; seated feet do not show a visible error.

## S009 — candidate v005

- Candidate: `artifacts/d016/s009/landscape/candidate-v005.png`
- SHA-256: `b65e9f036bc1392f791668050d2827c353caf3ee138c98d56db9209d1d18ead4`; dimensions: 1672×941
- Inspected at: `2026-11-29T06:49:44Z`; reference: `intake/D016/009.jpg`
- Outcome: **needs-fix**. The prior tiered crown is gone; Daksha now has a gathered hair knot. The scene retains an empty place for Shiva and does not copy the reference's fire or depict injury. Daksha's 30×30 chest ROI `+320+400` has median RGB (200,103,39.5), R−B **144**; Sati's 12×12 face ROI `+1310+250` has median RGB (207,107,40), R−B **166**. Both read orange/copper, especially Sati's face.
- Focused inspection: `data/d016-production/inspection/s009-daksha-upper-v005.png`, `s009-daksha-face-v005.png`, `s009-sati-face-v005.png`, and `s009-daksha-hand-v005.png`. Daksha's extended gesture hand shows a thumb and four fingers. No fused principal figure or obvious detached limb is visible.

## S010 — candidate v003

- Candidate: `artifacts/d016/s010/landscape/candidate-v003.png`
- SHA-256: `fafe7aced43f9e4045a2eb845de4cd366b293eb72bdc20c3803b880a3c9d70d7`; dimensions: 1672×941
- Inspected at: `2026-11-29T06:49:51Z`; reference: `intake/D016/010.jpg`
- Outcome: **needs-fix**. The small shrine Krishna now has a clearly U-shaped forehead mark with a central line; this matches the permitted traditional mark. The shrine and post-restoration yajna are visible, with no readable text. A skin-only 24×24 exposed priest-arm ROI `+1450+300` has median RGB (181,93,35), R−B **146**; it reads orange/copper and exceeds the 145 ceiling. Krishna's 20×20 face ROI `+1360+640` has median RGB (71.5,89.5,112), B−R **40**, at the required blue threshold.
- Focused inspection: `data/d016-production/inspection/s010-shrine-v003.png`, `s010-krishna-forehead-v003.png`, and `s010-priest-skin-check-v003.png`. The shrine figure is seated with joined hands; no open hand requires digit counting there.

All four generated images are byte-identical copies of their native ImageGen outputs. Exact submitted prompts, ordered reference arguments and input hashes are recorded beside each candidate in `artifacts/d016/sNNN/landscape/`. Each repaint placed the specified D049 warm-brown reference first. All four remain unselected, unreviewed by an independent reviewer, and unapproved. The measured human-skin failures remain after the allowed post-review fresh generation, so these candidates are not ready for independent clearance or publication.
