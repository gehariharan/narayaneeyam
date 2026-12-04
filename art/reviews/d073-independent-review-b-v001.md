# D073 independent landscape candidate review

## Scope and binding

I independently inspected the five specified landscape candidates against the byte-frozen final plan, its bound character and series contracts, the chapter source, and each mapped numbered reference photo. Each verdict applies only to the candidate SHA-256 printed below. This is an independent visual review; it is not producer commentary and does not approve any artwork. All candidates remain unapproved.

Candidate bytes live in `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/artifacts/d073/`. The final plan and contract copies live under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d073-production/review-contract-b/`.

### Actual SHA-256 of contract files read

All actual values below matched the expected values in the task brief.

| Contract file | Actual SHA-256 |
|---|---|
| `art/plans/d073.json` (final byte-frozen plan) | `e24dbdb9b33b8edf07ed6486802896919a11d03ba1e3a0e49126f66260b76916` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/d072-akrura/character.json` | `87842eebf4afd622f33f2002063e478737b79627ecdf5daab7003ce57f638e16` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/nandagopan/character.json` | `56c05bed530c956487d19773766dee57e2e1365511e99f084143491cb1241c36` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The chapter reference map SHA-256 is `eb05f910dd0b67223fd7bc4df606c12c202504c52a1bb6f16347e7f29e1539df`. The requested `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/content/sources/d073/photo-captions.txt` does not exist in that checkout, so it has no hash to report. Reference mapping was taken from the plan and `content/sources/d073/reference-map.json`; photo hashes below match that map. Numbered references were present in both the checkout and the listed OneDrive directory; the inspected files were the checkout copies.

| Stanza / reference | SHA-256 |
|---|---|
| 6 / `intake/D073/006.jpg` | `84d7b2955eb3bdd699fe187d949f7e6c4662a542340b03b9860ea96d165a7403` |
| 7 / `intake/D073/007.jpg` | `0a09b7bf31b6fb878eaadc359cc2ffa4f64aa7a8e963ce6e24f1c597685e5865` |
| 8 / `intake/D073/008.jpg` | `0b3393c3f32dd32c21ca832a34d58b6b738d3631b6389968507c94d65f6bb577` |
| 9 / `intake/D073/009.jpg` | `57285b5a85a26eb003a4b075dd425a3a47e618b3007e3223fd8c22dbaab84cea` |
| 10 / `intake/D073/010.jpg` | `4aa5853391862659cc50af4243fef96b3c485a2cc423651dc890a6f73e4964b4` |

## Review method and evidence

- Ran `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d073-review-b/expected.sha256`; all five selected candidate lines returned `OK` before inspection.
- `magick identify` reported `1672x941` for each candidate. I viewed every full candidate at native resolution, then used focused face, hands, feet, torso, animal, and scene crops in `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/2/narayaneeyam/.review-scratch/`. Every crop output path was checked to remain outside `artifacts/` and `intake/`; no input image was modified.
- Skin samples were selected from skin-only areas and measured from sRGB pixels exported by ImageMagick; the reported value is the median of per-pixel `R-B`. The plan's amendment accepts about 140 when the skin still reads brown; the captain rule supplied for this review fails skin above about 145 or skin that reads orange/copper. Krishna skin was also sampled for the plan's minimum `B-R` of 40.
- Plan stanza entries are at `art/plans/d073.json:307` (s006), `:354` (s007), `:401` (s008), `:450` (s009), and `:497` (s010); their `reference_assessment` entries are at `:338`, `:385`, `:434`, `:481`, and `:528`. Reference-map stanza-to-photo entries are at `content/sources/d073/reference-map.json:67-113`. Chapter canonical stanza/commentary entries are at `content/daskams/d073.json:101-173`.
- Relevant bound rules: human-skin amendment `art/bible/series-amendment-v001.json:8-13`; young Krishna skin, forehead, crown and anatomy `art/bible/characters/krishna-vrindavan-youth/character-v002.json:7-14`; Akrura warm-brown skin and ordinary anatomy `art/bible/characters/d072-akrura/character.json:13-22`; Vishnu muted indigo skin, restrained crown/ornament and four-arm rule `art/bible/characters/d027-vishnu/character.json:13-25`; Adishesha continuous body and hood rule `art/bible/characters/adishesha/character.json:14-26`.
- `date -u '+%Y-%m-%dT%H:%M:%SZ'` was run separately after the final inspection of each candidate; each image has its own distinct completion time below.

## Candidate findings

### Stanza 6 — landscape candidate v004

- **Checksum:** `62b7f0cd13d9c6169b727339edd3a426858b64f2e1e26c6ba4dd8cc7201999f2` (verified)
- **Inspection finished:** `2026-12-04T01:00:51Z`
- **Anatomy:** Krishna is one youthful figure with ordinary two-arm anatomy. The two harnessed horses have distinguishable heads and naturally attached legs; two following carts are separate. No fused or duplicated bodies were visible. Gopa hands and digits are too small to resolve in this composition; that is a miniature-scale observation, not a defect. Krishna's hands hold the reins; no open hand or foot is visible for digit counting.
- **Faces:** Krishna and the small Gopa faces are recognizable and not malformed. No duplicate person is visible.
- **Hands/feet:** Krishna's reins grip remains legible as two attached hands. The figures' feet are not visible at a useful scale; horse legs and hooves are visible and plausible. Tiny Gopa digits are unresolved, not visibly wrong.
- **Clothing and cast:** Krishna wears yellow dhoti, muted red-orange shawl, low headband and one upright peacock feather. The Gopas are a small distinct group in simple muted dress. No Gopika is physically placed in the scene.
- **Text/signature artifacts:** None seen, including in the corners, foliage, road or water.
- **Scene and reference fidelity:** The candidate shows Krishna's chariot reaching the Yamuna, two separate following carts, subdued deer and drooping forest trees. Photo #6's disclosed deviation is present: it centers a departure chariot and physically reaching Gopikas, omitting the convoy, grieving forest and Yamuna arrival. The candidate follows the stanza 6 plan rather than importing those photo details.
- **Character/deity contract and skin:** Krishna's measured skin patch at `(950,330)` (20×20 px) has median RGB `(77.5,121,158)`, `B-R=80`, meeting the blue-skin minimum. A 4×6 px skin-only patch on a visible Gopa face at `(516,232)` has median RGB `(195,113.5,33)`, `R-B=163`; the Gopa skin reads orange/copper in the enlarged crop and exceeds the supplied ceiling. This is visible on the small but distinct cart rider in the full image.
- **Verdict: needs-fix.** Redraw the human skin treatment to read warm brown and bring the measured Gopa skin below the allowed range.

### Stanza 7 — landscape candidate v004

- **Checksum:** `c405d65d24b46b845f5af7a7f1909091718fbadc0cf451198e9c3937c7136698` (verified)
- **Inspection finished:** `2026-12-04T01:00:54Z`
- **Anatomy:** Akrura has one face and two attached arms; both visible open hands have five digits each. His lower body is naturally submerged, with no visible limb attachment error. Krishna is a single figure in the chariot and in a continuous water reflection; the reflection reads as a reflection, not a second physical Krishna.
- **Faces:** Akrura's mature face is expressive and coherent; Krishna's youthful face is clear. No malformed or duplicated person is visible.
- **Hands/feet:** Akrura's two open hands each show five fingers. Krishna's visible relaxed hand on his lap shows five digits; his feet are covered by the dhoti and chariot. No ambiguous visible extremity.
- **Clothing and cast:** Akrura wears a simple cream dhoti and muted shawl; his bare upper torso is ordinary traditional dress. Krishna's yellow dhoti, red-orange shawl, dark curls and low feather band follow the youth contract. No extra cast member is introduced.
- **Text/signature artifacts:** None seen in the water, trees, corners or chariot.
- **Scene and reference fidelity:** Akrura bathes in the foreground and looks toward Krishna on the far-bank chariot; the reflection is directly beneath it. Photo #7's disclosed Shesha/Narayana vision is present in the reference and belongs to stanza 8; the candidate correctly omits it and shows only Krishna and his reflection.
- **Character/deity contract and skin:** Akrura's skin-only torso patch at `(320,600)` (24×24 px) has median RGB `(167,91,37)`, `R-B=130`, and reads warm brown. Krishna's skin patch at `(1330,205)` has median RGB `(71,110,167)`, `B-R=97`. His forehead bears a small U-shaped namam, allowed by the bound youth contract.
- **Verdict: pass.**

### Stanza 8 — landscape candidate v002

- **Checksum:** `34fe2829686deb28e00b7c4306383f3c8e5c7e27177698d33344b193ffdf6079` (verified)
- **Inspection finished:** `2026-12-04T01:00:58Z`
- **Anatomy:** Narayana has one face and exactly four attached arms; the hands carry discus, conch, mace and lotus. One coherent Adishesha body forms the couch and a seven-hood canopy. The visible Narayana foot shows five toes. Akrura has a coherent kneeling body; his visible foot shows five toes. The small witness group is distinct; their digits are too small to resolve at native size and nothing visible is malformed.
- **Faces:** Narayana's face, Akrura's face and the witness faces are visible and coherent. No duplicated person or deity is apparent.
- **Hands/feet:** Narayana's four hands hold the four specified attributes; no unaccounted hand is visible. Akrura's joined prayer hands are attached; his one visible foot has five toes. No visible open hand has an apparent digit error.
- **Clothing and cast:** Akrura is simply dressed, with bare upper torso in ordinary traditional dress. The devas and sages appear as a small distinct witness group. No extra narrative Krishna is present.
- **Text/signature artifacts:** None seen in the water, ground, foliage or corners.
- **Scene and reference fidelity:** The candidate composes one coherent river vision with Akrura at the bank and a smaller witness arc. Photo #8's disclosed stacked chariot/vision collage is present in the reference; the candidate follows the planned single vision.
- **Character/deity contract and skin:** Akrura's skin-only patch at `(245,620)` (24×24 px) has median RGB `(174.5,95,38)`, `R-B=137`; enlarged skin still reads brown. Narayana's skin remains in the established indigo-blue family. The visible crown at about `(720,180)-(850,300)` is high and jeweled, and the chest area about `(710,320)-(960,430)` carries several large layered necklaces and substantial arm ornaments. Together these read as elaborate regalia rather than the bound Vishnu contract's restrained crown and sacred ornament (`d027-vishnu/character.json:16-20`). The gold is painted ochre, not reflective metal; the issue is its amount and elaborateness.
- **Verdict: needs-fix.** Reduce the crown height/detail and the layered jewelry to restrained sacred ornament while retaining the four-arm iconography.

### Stanza 9 — landscape candidate v005

- **Checksum:** `6e360e6eccbeaa9f207d2d9ec43382874e710db3d61807c2639e44c39f25c42e` (verified)
- **Inspection finished:** `2026-12-04T01:01:03Z`
- **Anatomy:** Akrura and Krishna each have ordinary two-arm anatomy and remain distinct. Krishna's two visible hands each show five digits; both visible Krishna feet show five toes, and Akrura's two visible feet each show five toes. No fused or duplicate body is visible.
- **Faces:** Both faces are clear and proportionate. Akrura's expression conveys reverence. Krishna has a small red-orange vertical forehead stroke between the headband and brows; it is not U-shaped and is not allowed by the bound contract.
- **Hands/feet:** The visible hands and feet are attached and proportionate; digit/toe counts are five on each inspected visible hand or foot. Akrura's joined prayer hands do not show a separate digit defect.
- **Clothing and cast:** Krishna wears the prescribed dhoti, shawl, curls and low feather band. Akrura wears simple cream and olive clothing; subtle goosebumps are visible. No Narayana, Shesha or witness group remains in the scene.
- **Text/signature artifacts:** None seen on the chariot, river, foliage or corners.
- **Scene and reference fidelity:** Akrura has returned to Krishna on the chariot, the vision is absent, and the river behind is empty. Photo #9's disclosed repeat Shesha vision is present in the reference; the candidate correctly depicts the planned aftermath instead.
- **Character/deity contract and skin:** Akrura's skin-only cheek patch at `(440,260)` (12×12 px) has median RGB `(199,107,44)`, `R-B=155`; it reads copper/orange and exceeds the supplied approximately 145 ceiling. Krishna's sampled skin patch at `(1240,340)` has median RGB `(61,102,171)`, `B-R=110`. The central forehead stroke around `(1190,180)` is not the permitted small U-shaped namam.
- **Verdict: needs-fix.** Repaint Akrura's skin to warm brown within the measured limit and remove Krishna's undisclosed non-U forehead mark.

### Stanza 10 — landscape candidate v003

- **Checksum:** `521d133ce90b814c8f641ae8bf9409ce9ecedb7b2e313dfb68e0aa7b38e5be90` (verified)
- **Inspection finished:** `2026-12-04T01:01:07Z`
- **Anatomy:** Krishna and Akrura are distinct seated figures with ordinary attached limbs; neither has a malformed or duplicated body. Krishna's gesturing open hand has five digits. Akrura's hands are joined in prayer. Feet are outside this close seated crop; none is visibly cut at the frame.
- **Faces:** Both faces are clear and expressive; Krishna's turn toward Akrura reads as a question, and Akrura's expression reads as speechless joy. No malformed or duplicated face.
- **Hands/feet:** Krishna's open hand shows five digits; his other visible hand remains attached. Akrura's joined hands are naturally posed. No feet are visible at this framing, and no open hand has an extra or missing digit.
- **Clothing and cast:** Krishna wears yellow dhoti, muted red-orange shawl, dark curls and a low headband with one feather; the U-shaped forehead mark is allowed. Akrura's bare upper torso is ordinary traditional dress; simple cream and olive clothing and subtle goosebumps fit the plan. No Balarama, Gopikas or extra poet figure appears.
- **Text/signature artifacts:** None seen on the chariot, water, foliage or corners.
- **Scene and reference fidelity:** The close two-person chariot scene at the Yamuna depicts Krishna questioning Akrura after the bath while Akrura remains overcome with joy. Photo #10's disclosed departure scene is present in the reference; the candidate follows stanza 10 instead.
- **Character/deity contract and skin:** Akrura's skin-only patch at `(360,440)` (20×20 px) has median RGB `(167,90,40)`, `R-B=127`, and reads warm brown. Krishna's sampled skin patch at `(1030,350)` has median RGB `(43,79,143)`, `B-R=100`. Headband, single upright feather, modest ochre ornaments and small U-shaped namam conform to the bound youth contract.
- **Verdict: pass.**

## Recommendation and inventory

Revise stanzas 6, 8 and 9 for the specific skin/ornament/forehead defects above, then obtain a fresh exact-checksum review for each new candidate. Stanzas 7 and 10 pass this independent review at their stated checksums. No verdict confers artwork approval; all five remain unapproved.

Captain-call inventory for this review is empty. The pending captain art approval remains the standing state; this review raises no new captain decision.
