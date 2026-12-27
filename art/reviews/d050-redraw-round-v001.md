# D050 redraw round: producer and independent checks

Inspected on 27 December 2026 by the Codex producer, with exact-version independent results relayed by Firstmate. Each candidate was opened at native 1672 × 941 resolution; changed areas were also inspected in close crops. The source bytes and checksums are in `visual-reviews.json`. This report records review evidence only. No candidate was selected or approved.

## S001 v028, base v027

Producer: full repaint; five people (Krishna and four boys), five heads and three calves are present. The mural has a stronger deep blue and flat fills, with gold ornaments. Counted two arms and hands per person and four legs per calf; some digits and calf legs are partly occluded. No lettering or border. One image-model output.

Independent result, report step 16: PASS (minor). The palette and flat mural read as intended. Minor notes: Krishna has no necklace; horn, bees, adult cows and Balarama are absent; a second bell is visible. No lettering or border was found.

## S003 v011, base v010

Producer: byte-identical copy of v010, with no image change. The base has one Krishna, two arms and hands, two feet, and five toes on each visible foot. No independent check; this duplicate was superseded.

## S003 v012, base v010

Producer: localized front-foot edit. The edit introduced a sixth toe. Two image-model outputs had been used on this picture by this point.

Independent result, report step 26: FAULT. Krishna's front foot has six toes.

## S003 v013, base v010

Producer: removed the sixth toe with a local pixel correction to the front foot; no other scene pixels were changed. Two image-model outputs total for the picture; the correction itself was pixel work.

Independent result, report step 37: PASS. The front foot has five toes and the unchanged rear foot has five toes. The nail rule holds for the visible angles. The checker found changes confined to the foot and adjacent grass; no whole-picture colour shift.

## S005 v026, base v025

Producer: full repaint; the demon calf is a single coherent calf, but it lies dead and the repaint adds five boys and five calves, changing the scene. One image-model output.

Independent result, report step 21: FAULT. The calf is not lifted or rearing and the scene no longer matches the base. Anatomy is clean.

## S005 v027, base v025

Producer: localized generated calf composite. It retained visible parts of the original reclining calf under the new airborne calf, creating duplicated anatomy. No independent check. Two image-model outputs total for the picture.

## S005 v028, base v025

Producer: rebuilt the calf-only composite over the union of old and new calf silhouettes while retaining Krishna and the surrounding scene. Vatsasura is thrown on its back in the air, with one head, four legs and one tail. Two image-model outputs total for the picture.

Independent result, report step 31: PASS (minor). The scene is kept and only the calf is redrawn. It reads as thrown rather than rearing and remains gentle, with a garland.

Sloka 50-5:

> निपतति महादैत्ये जात्या दुरात्मनि तत् क्षणं
> निपतनजवक्षुण्णक्षोणीरुहक्षतकानने ।
> दिवि परमिलद्बृन्दा बृन्दारकाः कुसुमोत्करैः
> शिरसि भवतो हर्षाद्वर्षन्ति नाम तदा हरे ॥ ५०-५ ॥

The stanza describes the demon's fall, the force breaking trees and ravaging the forest, and Devas showering flowers on Hari's head. The candidate shows the calf in the airborne fall.

## S007 v022, base v021

Producer: full repaint; four people (Krishna and three boys) and one huge white crane with one head, one open beak, two wings and two legs. One image-model output. No lettering or border.

Independent result, report step 17: PASS (minor). Minor notes: the right wing tip meets the top edge; the two crane feet show three toes on one and four on the other; Krishna and the boys were repainted.

## S009 v019, base v018

Producer: full repaint; Krishna and six boys return home with cows and calves. The base had one person and a distant crane; the redraw has seven people with seven heads. One image-model output.

Independent result, report step 19: PASS (minor). Devas are represented by petals only, and no boy is marked as Balarama.

## S010 v017, base v016

Producer: localized foot and ankle edits, including gold anklets. Three of the five visible Gopika feet show only three or four toes. One image-model output.

Independent result, report step 27: FAULT. Anklets and localized-change scope pass, but three visible feet do not show five toes.

## S010 v018, base v016

Producer: second localized crop edit and blend. Two front-facing Gopika feet still show four toes. Two image-model outputs total for the picture.

Independent result, report step 39: FAULT. Two of five visible Gopika feet have only four toes.

## S010 v019, base v018 (pixel retouch)

Producer: pixel-retouch worker's version, copied read-only into this worktree for exact checksum review. Three Gopikas and Krishna are present. The five visible Gopika feet have five toes each and matching anklets; Krishna's two visible feet also have five toes each. No image-model output was used for this version.

Independent result, report step 44: PASS (minor). Every visible foot has five toes and the nail rule holds. Changes are confined to feet and ankles. Minor notes: a small outline kink on Krishna's added rear-foot toe and the first Gopika's rear anklet sits slightly higher than the others.
