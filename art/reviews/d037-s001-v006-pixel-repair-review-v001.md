# D037 S001 v006 pixel repair review

- Reviewer: Claude (visual inspection of enlarged crops)
- Inspected at: 2026-12-24T23:30:00Z
- Repair base: `artifacts/d037/s001/landscape/candidate-v005.png`, SHA-256 `2e59bb2fe1bc207de308fc7a84fb79fb09ee575458a10088bddf26a3b5f51310`, 1672x941.
- Result: `artifacts/d037/s001/landscape/candidate-v006.png`, SHA-256 `460e466172a5dbb33977185c9230dfd35c622f5202585f7926f1ef5ec8006c53`, 1672x941.
- Method: plain pixel work, no image model. The torn back outline of Vayu's shoulder (far-left deva) was redrawn as a 2.8 px dark line, supersampled 8x, following the centre line of the clean outline just below it, from the neck join near (450,304) to (440,326). The band was first filled with the wall texture on the left of the line and the torso tone on the right. A faint grey shadow left of the outline at y 383-393 and a 2-pixel dark speck on the wall near (436,406) were also covered with neighbouring wall pixels.
- Measured difference against v005: 420 pixels, all inside x 433-454, y 304-408; zero changed pixels outside the box (430,300)-(462,412).

## Review

At 7x and 14x the back outline of the shoulder now runs unbroken from the hair and neck down past the armlet. The dark smudge at about (444,310) and the faded outline beneath it are gone, and the wall pattern beside it is continuous. The arm removal from v005 is unchanged: Vayu keeps two arms with joined hands.

Six people: Brahma with four arms, four hands and four heads (three visible); Bhudevi and four devas, each with two arms and one head. Small digits and toes of the far figures were not individually counted; Brahma's foot shows five toes. No lettering, signature or border. The earlier petal-edge finding near (1384,690) was not touched in this version.

Recorded image-model outputs for this picture: v002, v003 and v004. v005 and v006 are pixel edits and do not count. Candidate v006 is needs-fix and unapproved; see `d037-s001-v006-followup-v001.md` for the two findings still open. Firstmate keeps v003 as the accepted version of D037 S001 until the independent check passes a candidate. v006 is an interim candidate awaiting that check.
