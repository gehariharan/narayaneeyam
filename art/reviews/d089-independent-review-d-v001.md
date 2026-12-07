# Dasakam 89 landscape candidate review

## Scope and method

I independently reviewed the eight specified landscape candidates against the byte-frozen D089 plan, its bound character and series contracts, the canonical chapter entries, and the mapped reference photos. This is visual review evidence bound to the exact candidate, plan, and contract bytes; it is not artwork approval. All candidates remain unapproved, and no approval manifest was changed.

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d089-review-v2/expected.sha256'`; all eight candidates returned `OK`. I computed the frozen contract hashes below and compared them with every expected value in the brief; all match. I opened each full candidate at its native 1672 × 941 resolution and inspected focused crops made with ImageMagick into `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch/`. Inputs were not edited. Skin patches are 45 × 45 native pixels; coordinates use the original image's top-left as (0,0), and R-B is the median of pixelwise red minus blue over each patch.

The required `content/sources/d089/reference-map.json` exists and hashes to `91e7dd61426351699ac01724aeac52a83790a2817d05e5e395f2e581e6018fba`. The requested `content/sources/d089/photo-captions.txt` is absent, so it has no actual SHA-256. The intake copy exists at `intake/D089/photo-captions.txt` and hashes to `93d00dfff0fbba02debdb953c60560790676952b5fda387f5d2012de1b035957`. The eight mapped local reference photos match both the plan's reference hashes and the corresponding OneDrive copies byte-for-byte.

The mappings are caption #2 through #9 to `nostanza-01.jpg` through `nostanza-08.jpg`: frozen plan entries at lines 95, 151, 209, 268, 329, 389, 452, and 515; source map entries at lines 274, 281, 288, 295, 302, 309, 316, and 323; canonical chapter stanza entries at lines 33, 50, 67, 84, 101, 118, 135, and 152. The frozen plan's scene briefs are at lines 117, 175, 233, 294, 353, 417, 480, and 539 respectively. Character references used include the asura contract (`characters/asuras/character.json:8-18`), Narada (`characters/narada/character.json:16-28`), Shiva (`characters/shiva/character.json:12-21`), Krishna (`characters/krishna-vrindavan-youth/character-v002.json:7-14`), sages (`characters/sages/character.json:8-18`), Brahma (`characters/brahma/character.json:19-46`), Vishnu (`characters/d027-vishnu/character.json:13-29`), Lakshmi (`characters/lakshmi/character.json:17-31`), Uma (`characters/uma-d029/character.json:8-12`), and Adishesha (`characters/adishesha/character.json:15-31`). The series style and text/watermark rules are in `art/bible/series.json:4-6,51-63`; the bound skin appearance and threshold are in `art/bible/series-amendment-v001.json:8-14`.

## Frozen contract hashes

| Contract file | SHA-256 |
|---|---|
| `art/plans/d089.json` | `0e2628b2e82018489598b633d54b8d1b291f573c316c628287844581e6f45c35` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `art/bible/characters/asuras/character.json` | `00c00f503c33706c54306461c404e467e54ffcc40266f89190e0376a7d4afded` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/d089-devotee/character-v001.json` | `7ad0b8ccc65028a53199c5f6bc3d1d824186bd3a5dd4727585b0d605c1628677` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/lakshmi/character.json` | `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/characters/uma-d029/character.json` | `10a67fe2054d31325697e899df1f9905700e4145fed6acf4a9c8bb7ed10e8d03` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

## Image findings

### Stanza 2 — candidate v005

- **Candidate SHA-256:** `dfc58257905d5a6b4e06f007fff3198c739f82360a54698e44b7a5fbe4b5d914`
- **Inspection finished:** `2026-12-06T21:38:05Z`
- **Anatomy / face:** One distinct adult asura with connected, ordinary-proportion arms and legs; no malformed or duplicate person. Face is legible and not grotesque, as the plan requires.
- **Hands / feet:** The hand at the waist shows five digits; the chin hand is partly occluded by the pose, with no visible digit defect. Both visible feet show five toes.
- **Clothing / cast:** Cream dhoti and muted red wrap provide ordinary traditional dress; bare male torso is not a defect. The two shrine symbols are restrained.
- **Text / signatures:** No readable text, signature, logo, or watermark is visible, including on the ground and corners.
- **Scene / reference fidelity:** The candidate conveys the Vrikasura example and follows the planned non-grotesque depiction. The mapped `nostanza-01.jpg` is a fantastical, grotesque asura portrait; the candidate correctly does not copy that appearance.
- **Character contract / skin:** Skin-only patch `[750,270,45,45]` has median R=190, B=33, R-B=157. Skin reads strongly orange/copper and is above the amendment threshold.
- **Verdict: needs-fix.** Redraw the visible skin as warm brown; the orange cast is prominent across the central figure.

### Stanza 3 — candidate v005

- **Candidate SHA-256:** `4fb718c383eb43b922a918cbdacdb7398f4bba4f429611ae8cf1082d5c6c30e3`
- **Inspection finished:** `2026-12-06T21:38:09Z`
- **Anatomy / face:** Vrikasura and Narada are distinct, with no duplicate body or malformed face. Both have ordinary two-arm forms; Narada's pale hair streaks are hair highlights, not a forehead mark.
- **Hands / feet:** Vrikasura's open gesture hand and waist hand each show five digits; Narada's directed gesture shows five. Vrikasura's two visible feet show five toes each. Narada's toes are too small beneath the robe to resolve and show no visible fault.
- **Clothing / cast:** Vrikasura's cream sash and maroon wrap and Narada's cream/ochre ascetic clothing are modest and fit their contracts. Narada holds a veena without obscuring the exchange.
- **Text / signatures:** No text, signature, logo, or watermark is visible.
- **Scene / reference fidelity:** The candidate follows the cave-side conversation and distant Kailasa/trident plan. The mapped photo `nostanza-02.jpg` visibly shows Shiva beside Vrikasura rather than Narada's conversation; the plan does not disclose this scene mismatch, and the candidate correctly follows its canonical scene brief.
- **Character contract / skin:** Vrikasura skin-only patch `[250,260,45,45]` has median R=186, B=45, R-B=141. It reads orange/copper rather than warm brown at full size; Narada has the same warm orange cast.
- **Verdict: needs-fix.** The asura's visible skin is orange at the threshold edge and does not read warm brown.

### Stanza 4 — candidate v008

- **Candidate SHA-256:** `732ee9ac4ffcd6709e01ae40a53db6ae860e09aa8325c112505a8010341075f6`
- **Inspection finished:** `2026-12-06T21:38:12Z`
- **Anatomy / face:** Kneeling Vrikasura has two connected arms and legs and a coherent face. Shiva has one face and two attached arms and legs; his ash-blue-grey skin, matted locks, crescent, and ash marks match the scene contract.
- **Hands / feet:** Vrikasura's palm-up hand and Shiva's open gesture each show five digits. The head-touch hand overlaps the hair and does not expose every digit separately. Vrikasura's visible foot shows five toes; Shiva's two visible feet show five toes each.
- **Clothing / cast:** Vrikasura's maroon waist cloth is ordinary traditional dress; his bare torso is not a defect. Shiva's ascetic cream/ochre cloth and restrained beads fit the contract. The knife lies separately on the ground; no graphic injury is shown.
- **Text / signatures:** No text or signature artifacts are visible in the ground, foliage, or corners.
- **Scene / reference fidelity:** The candidate shows the planned Kailasa encounter and non-graphic self-sacrifice gesture. The mapped `nostanza-03.jpg` includes a fire and Shiva's appearance; the candidate remains aligned with the canonical plan.
- **Character contract / skin:** Vrikasura skin-only patch `[430,520,45,45]` has median R=202, B=43, R-B=159 and visibly reads orange/copper.
- **Verdict: needs-fix.** Repaint the asura's skin warm brown; the orange cast spans a large, central figure.

### Stanza 5 — candidate v004

- **Candidate SHA-256:** `c314fff518557753c348b702825df729d4951eee5a26ab4f543739287a5f3c3e`
- **Inspection finished:** `2026-12-06T21:37:16Z`
- **Anatomy / face:** Vrikasura, fleeing Shiva, and youthful Krishna have coherent faces and attached limbs. No extra, missing, fused, or duplicated figure is visible.
- **Hands / feet:** The raised Vrikasura hand has five clearly separated digits in crop `[650,220,260,190]`; the earlier missing-digit fault is absent. Krishna's open gesture hand and Shiva's two visible open hands each show five digits. All visible feet on the three main figures show five toes; the far left Vrikasura foot is fully inside the frame.
- **Clothing / cast:** Vrikasura wears modest wraps and restrained painted ornaments; Shiva's ascetic dress and blue-grey skin fit his contract. Krishna reads as youthful, with deep matte blue skin, yellow dhoti, muted red-orange shawl, one low band and one upright peacock feather. The small U-shaped forehead mark is expressly allowed. Krishna's painted ochre wrist ornament is restrained and permitted.
- **Text / signatures:** No text, signature, logo, or watermark is visible.
- **Scene / reference fidelity:** The image contains Shiva fleeing, Vrikasura in pursuit, and Krishna waiting at Vaikuntha as planned. It is a native scene interpretation of mapped `nostanza-04.jpg`.
- **Character contract / skin:** Vrikasura skin-only patch `[460,360,45,45]` has median R=177, B=42, R-B=135; at full size it reads warm brown, not orange/copper, and passes the bound amendment. Krishna's blue and forehead mark match his contract.
- **Verdict: pass.** This is a visual pass for this checksum only; it remains unapproved.

### Stanza 6 — candidate v005

- **Candidate SHA-256:** `1d24e2b8f0f7b48c351a596b60c9ef88d72cc25275c3978b3b675d316c44650d`
- **Inspection finished:** `2026-12-06T21:39:42Z`
- **Anatomy / face:** Vrikasura falls with connected limbs; his hand touches his own head, and Krishna is distinct and intact. Three smaller witnesses at left are distinct; the edge-cropped witness is peripheral. No graphic injury is shown.
- **Hands / feet:** Krishna's open gesture and Vrikasura's ground-bracing hand each show five digits. The hand on Vrikasura's crown is partly overlapped by hair, so not every digit resolves; no visible malformation. Both visible Vrikasura feet and Krishna's visible feet show five toes.
- **Clothing / cast:** The asura's cream and maroon wraps are modest; the bare torso is ordinary traditional dress. Krishna's yellow dhoti, muted shawl, blue skin, and small U-shaped mark are within contract.
- **Text / signatures:** No readable text, signature, or watermark is present, including on the floor and corners.
- **Scene / reference fidelity:** The plan explicitly discloses a picture-to-verse mismatch: mapped `nostanza-05.jpg` shows Shiva, Parvati, and an asura dancing, while the stanza and plan call for Krishna persuading Vrikasura to touch his own head and fall. That disclosed deviation is present; the candidate follows the canonical scene plan.
- **Character contract / skin:** Vrikasura skin-only patch `[1290,450,45,45]` has median R=191, B=27, R-B=164. The large exposed areas read orange/copper and exceed the bound threshold. Krishna's deep blue remains distinct and matte.
- **Verdict: needs-fix.** Correct the asura's orange/copper skin to warm brown.

### Stanza 7 — candidate v006

- **Candidate SHA-256:** `656752928f89359e750f52422e168ea413eb84bf4ee3f7e3e06416ea3d98749b`
- **Inspection finished:** `2026-12-06T21:36:55Z`
- **Anatomy / face:** Brahma has three forward-visible faces and the rear-facing fourth head, with four distinct attached arms holding separate attributes. Bhrigu, Shiva, and Uma remain distinct with connected limbs. Shiva's blue-grey color and Uma's modest maroon sari fit their contracts.
- **Hands / feet:** Bhrigu's raised palm and Shiva's reaching palm show five digits each. Brahma's attribute-gripping hands are visible but their digits are partly obscured by the objects, with no visible defect. Uncovered Bhrigu and Shiva feet show five toes each; other toes are hidden by seated poses or cloth.
- **Clothing / cast:** The two horizontal story zones match the planned cast. The ascetic clothing is modest; ordinary bare upper torsos are not defects. No duplicated sage or fused body is visible.
- **Text / signatures:** No text, signature, or watermark appears in either scene zone or at the edges.
- **Scene / reference fidelity:** The candidate follows the two episodes shown in mapped `nostanza-06.jpg`: Bhrigu in Brahma's court and the encounter with Shiva and Uma at Kailasa.
- **Character contract / skin:** Bhrigu skin-only patch `[400,660,45,45]` has median R=192, B=60, R-B=132 and reads warm brown. Brahma's rose-ochre and Shiva's ash-blue-grey remain distinct. Two undeclared forehead marks are visible: Bhrigu's three white horizontal strokes at approximately `[463,615,23,15]`, and a red dot with a short pale stroke on Brahma's central face at approximately `[985,148,16,20]`. The sages and Brahma contracts do not disclose either mark; both sit on prominent faces and are visible in the enlarged crops. Shiva's own three ash lines are allowed by his contract.
- **Verdict: needs-fix.** Remove the undeclared marks from Bhrigu and Brahma; retain Shiva's contracted ash marks.

### Stanza 8 — candidate v005

- **Candidate SHA-256:** `1093ad1634006a786f79411bfc8e214baafcf218f5c035ed316b832a0c256f49`
- **Inspection finished:** `2026-12-06T21:38:22Z`
- **Anatomy / face:** Vishnu has one face and four distinct attached arms; Bhrigu has ordinary two-arm anatomy. Lakshmi is distinct and proportionate. Shesha forms one continuous couch with a connected hood fan; no duplicate Vishnu or detached coil is visible.
- **Hands / feet:** Vishnu's open hand shows five digits. His other hands hold attributes; Bhrigu's joined hands and Lakshmi's lotus hand are partly occluded. Bhrigu's raised foot shows five toes; the second foot is planted with toes visible. Vishnu's feet are mostly covered by the drape and too small to resolve individually, with no visible defect.
- **Clothing / cast:** Ascetic robes, Lakshmi's sari and restrained ornaments, and Vishnu's painted ochre accessories are modest and consistent with the plan. No sexualized framing or exposed skin beyond ordinary dress.
- **Text / signatures:** No readable text, signature, or watermark is visible on the serpent couch, background, or corners.
- **Scene / reference fidelity:** The mapped `nostanza-07.jpg` and candidate both depict Bhrigu's foot contacting reclining Vishnu; the candidate follows the plan's gentle response and continuous Shesha couch.
- **Character contract / skin:** Bhrigu skin-only patch `[1040,320,45,45]` has median R=169, B=24, R-B=145. It reads orange/copper at full size and reaches the bound amendment's approximate upper edge. Three undeclared white horizontal strokes are visible on Bhrigu's forehead at approximately `[1105,103,21,13]`; the sage contract and scene plan do not disclose them. They are conspicuous on the enlarged face crop.
- **Verdict: needs-fix.** Repaint Bhrigu's skin as warm brown and remove the forehead strokes.

### Stanza 9 — candidate v004

- **Candidate SHA-256:** `6c6aa97dd67d9e63c5e12c5e0dd6778a2d003346bf28b0457eba162be83e275a`
- **Inspection finished:** `2026-12-06T21:38:44Z`
- **Anatomy / face:** Vishnu has one face, one body, and four attached arms; Bhrigu and the small sage gathering are distinct, without cloned faces or fused bodies. The group is small as the plan requests.
- **Hands / feet:** Vishnu's open blessing palm and Bhrigu's reporting gesture each show five digits. Attribute-holding hands remain coherent; the gathering's joined palms are miniature and individual digits cannot all be resolved at native size, with no visible defect. Vishnu's feet are covered by the seated pose; the sages' feet are too small to count and show no visible anomaly.
- **Clothing / cast:** Sages wear modest cream/saffron ascetic robes. Vishnu's deep muted indigo-blue, painted ochre dress and ornaments fit the deity contract.
- **Text / signatures:** No readable text, signature, logo, or watermark is visible in the river, ground, foliage, or corners.
- **Scene / reference fidelity:** The reference `nostanza-08.jpg` shows a much larger congregation, whereas the plan asks for a small distinct gathering. The candidate follows that plan while retaining the Sarasvati-side report and Vishnu worship.
- **Character contract / skin:** Bhrigu skin-only patch `[600,330,45,45]` has median R=187, B=50, R-B=137; it reads warm brown and passes the bound amendment. Enlarged crops show no undeclared forehead mark on Vishnu or Bhrigu; the prior white-mark fault is absent in this candidate.
- **Verdict: pass.** This is a visual pass for this checksum only; it remains unapproved.

## Recommendations and captain-call inventory

Redraw S002, S003, S004, and S006 with warm-brown skin; redraw S008 for warm-brown Bhrigu skin and remove his forehead strokes; remove the undeclared forehead marks on Bhrigu and Brahma in S007. S005 and S009 pass this independent visual review, but no candidate is approved by this report. No new captain decision was raised by these findings. The pending human art approval is the standing state and is not part of this review's captain-call inventory. I attest the inventory for this review is empty.

## Evidence commands

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d089-review-v2/expected.sha256'` — eight candidate lines, all `OK`.
- `sha256sum <the 16 frozen contract paths listed above>` — actual hashes recorded above; each equals its expected brief value.
- A Python script loaded the frozen plan's stanza mappings and SHA-256 checked each selected local photo; all eight actual hashes equal the mapped plan hashes. The same script compared the OneDrive copies; all eight match the local photos.
- `identify <candidate>` — confirmed 1672 × 941 pixels. ImageMagick crops and `convert ... -depth 8 txt:-` plus Python medians were used for focused visual and skin-only checks; every output was written under `.review-scratch/`, not `artifacts/` or `intake/`.
- `rg -n` on the frozen plan, source map, chapter JSON, and relevant character/series contracts produced the file:line references cited above.
- No tests were run; this is a read-only visual review. No project file or approval manifest was changed.
