# Narayaneeyam public review site

The user explicitly authorised a public Cloudflare review site at
`https://gehariharan.com/narayaneeyam`, with a dedicated R2 bucket and D1 feedback.
This supersedes the earlier prohibition on remote stores for this review-site
scope only. Local source content, image candidates and approvals remain authoritative.
No image generation runs in the website. No artwork is approved by publishing it.

## Build and publish

Production deployment may run through the manual GitHub Actions workflow
`.github/workflows/deploy-review.yml`. It requires the repository or
`review-production` environment secret `CLOUDFLARE_API_TOKEN`, scoped to account
`d9967c9f63e9aa7685c005a62a00443c` with access to write objects in the
`narayaneeyam` R2 bucket and Editor access to the existing `narayaneeyam-review`
Worker, plus Edit access to the `narayaneeyam-feedback` D1 database. Its routes are
already attached; Actions uploads review WebPs to R2, applies pending D1 migrations
(`wrangler d1 migrations apply narayaneeyam-feedback --remote`; the deploy stops if
this fails) and deploys a Worker version without changing those routes. Before
deploying the Worker, the workflow uploads review media from the checksum-pinned
review-only release bundle (see "Delta media uploads" below). Actions then verifies anonymously,
without the passphrase, that the live index, the replies page, every chapter page, a media path,
feedback, reviewer decisions, comment replies, sign-off, captain confirmation and the captain key all return the locked 401 response (`review-site/scripts/verify-live-pages.mjs`).
Page content is checked before deployment by `review-site/scripts/test.mjs`. Raw intake, masters, candidates, prompts, and
feedback exports must never be included in that bundle.

For local deployment:
```sh
node review-site/scripts/build.mjs
node review-site/scripts/test.mjs
python review-site/scripts/test-migrations.py
node review-site/scripts/upload.mjs
wrangler d1 migrations apply narayaneeyam-feedback --remote --config review-site/wrangler.jsonc  # before the Worker deploy
wrangler deploy --dry-run --config review-site/wrangler.jsonc
wrangler deploy --config review-site/wrangler.jsonc
```

The local upload can use an R2-only token. The separate GitHub Actions secret
`CLOUDFLARE_API_TOKEN` belongs in the `review-production` environment and needs
Editor access to the existing Worker. Changing the route configuration later
also requires Zone > Workers Routes > Write for `gehariharan.com`. The personal
blog repository is a separate
Worker and is not part of this deployment path.

For a GitHub Actions deployment, validate and ship the source through no-mistakes,
then build and package the exact commit. Then release the bundle and dispatch the workflow:

```sh
node review-site/scripts/build.mjs
node review-site/scripts/upload.mjs
node review-site/scripts/package-release.mjs
sha=$(git rev-parse HEAD)
gh release create "review-bundle-$sha" \
  "artifacts/review-releases/$sha/review-site-bundle.zip" \
  "artifacts/review-releases/$sha/review-site-bundle.zip.sha256" \
  --target "$sha" --title "Review bundle $sha"
gh workflow run deploy-review.yml --ref "review-bundle-$sha"
```

The release bundle contains only rendered review HTML, the review data and
provenance manifests, and WebP derivatives. The Worker deployment uses a separate
GitHub environment secret.

### Delta media uploads

The workflow has one R2 upload step, `Upload new or changed review media to R2`,
using the `CLOUDFLARE_API_TOKEN` environment secret. It downloads the release bundle
of the last successful deploy run, verifies its checksum, and runs
`node review-site/scripts/upload.mjs --delta-from=<that bundle>`, which uploads only
media keys that are absent from that bundle's `data.json` or whose `sha256` or byte
size differ. It trusts a baseline only when its `data.json` carries the
`media_upload_strategy: "delta-v1"` marker.
Media keys are content-addressed, so keys a delta deploy already uploaded stay in R2;
existing bucket objects are never deleted. With no earlier successful deploy it
uploads every asset. A new dasakam needs no workflow edit: its keys are new, so
they are in the delta.

Transition: a baseline without the marker triggers one full upload, restoring derivatives omitted by the old per-chapter workflow.

If R2 is missing objects (for example after a failed or manual bucket change), or
the last deploy's `review-bundle-<sha>` release has been deleted (the baseline
download then fails), dispatch the workflow with the `full_upload` input to upload
every asset: `gh workflow run deploy-review.yml --ref "review-bundle-$sha" -f full_upload=true`.

Build creates a standalone index and chapter HTML reviews under `artifacts/review-site/`
and WebP derivatives from an explicit list of local images. Originals remain
unchanged. Each chapter compares a source reference with one traditional matte mural
candidate; the build manifest records the exact versions. Every generated lead
and visible alternate is checked against the version-bound
visual review evidence before building, packaging or uploading. See
[the inspection procedure](../art/reviews/README.md). The exact frozen historical
collection remains visible as historical review material, including unresolved
defects and uncertainties; it is not a cleared final set. All new/revised
selections must have passing inspection evidence, except the exact-checksum
captain exceptions bound in [`image-review.mjs`](image-review.mjs), the authoritative
inventory for the D030 S006 exception and captain-accepted residuals. Each pins
the file, version, source SHA-256 and batch-declared plan SHA-256. For D079
residuals, the current `art/plans/d079.json` must also be readable and match
the pinned SHA-256. An unreadable plan stops validation of an otherwise matching
D079 residual. A checksum mismatch sends the selection through the normal checks.
Matching exceptions carry a historical label with the decision id and disclosed
flaw. The owner's picture-board approval of 26 Dec 2026 (decision
`owner-picture-board-approval-20261226`) selected 33 final pictures in D025, D027, D030, D032, D034 and
D057 this way, 31 of them still selected, each carrying its own latest recorded review outcome as the disclosed flaw; pictures whose
exact bytes pass review need no entry. It is not art approval. The owner's final-nine approval of the same day
(decision `owner-final-nine-approval-20261226`, `art/reviews/owner-final-nine-approval-20261226.md`) selects the nine
pictures that approval left open (27-8, 30-4, 30-5, 30-6, 32-2, 32-3, 34-4, 34-10 and 36-10) the same way; only 36-10
v007 needs no entry, because it has a full pass on its exact bytes, from a producer review rather than an independent one. The owner's
tortoise-picture selection of 27 Dec 2026 (decision `owner-tortoise-pictures-20261227`,
`art/reviews/owner-tortoise-pictures-20261227.md`) selects 27-7 v011 and 27-10 v015 the same way, in place of the
picture-board approval's 27-7 v007 and 27-10 v012. On the card these 42 pictures read "Approved by the
owner", but only the selected painting at its exact approved version and checksum
(`ownerApprovedPictures` in `image-review.mjs`, kept equal to the three records' tables by a test). Each one's
latest recorded review and any open fault stay in its batch candidate status, shown under Studio details.
Every other picture keeps its label. Final art approval requires separate passing evidence. Run `npm test`,
`npm run art:review:validate`, and (after building)
`npm run art:review:validate -- --bundle` before publication.

Detailed/glossy candidates are retained only as historical files unless covered
by the exact-checksum publication exceptions described above. Each stanza card's
heading in a painted chapter uses the selected comparison row's `title` when
truthy. Otherwise, and for awaiting-painting chapters, it uses the optional
`review_title` in `content/daskams/dNNN.json`, trimmed of surrounding whitespace;
an absent or blank content override falls back to the visual plan's stanza `alt`
(or no title if neither is available). Edit a batch-specific heading in its
selected comparison row, or a content heading in the content file, without
changing visual plans pinned by image-review evidence. The site says
"sloka", never "stanza": `visibleText` in `review-site/views.mjs` swaps the word when
a page shows repository prose (headings, commentary, our replies, Studio details),
leaving the records, the API, reviewer comments and quoted `dNNN-...` record ids
unchanged. Commentary
is copied verbatim from content JSON into the site data only when its source is an allowlisted Facebook
photo-caption file, the numbered `#N` captions of a Facebook post kept in
`content/sources/dNNN/facebook-commentary.json` (source `...#captions.N`), or a
user-supplied Google Drive commentary file. Each stanza is
one card, top to bottom: the selected painting (tap to open full size), any
alternates, the smaller reference photo, then the text: Commentary, then the
stanza (Sanskrit, then transliteration) from `content/daskams/dNNN.json`, with
a small note where either is missing. On screens 900px and wider the card
splits in two: the painting and its alternates (and any before/after toggle) on
the left, sized to fit the window, and everything else in that same order in a
scrolling column on the right; narrower screens keep the single column. A reference photo the batch marks as
excluded from scene derivation stays in the bundle but is not shown. The review
notice, image versions, inspection labels, selected row's `candidate_status`
(when present), media keys and commentary sources sit
in collapsed "Studio details" sections per chapter and per card. Below the text,
each card shows its status chip (Not reviewed, Approved, Redraw requested, Small edit
requested, Text issue, or Note (legacy) for feedback from before decisions) and four
decision buttons: Approve, Redraw, Small edit and Text issue. Approve saves at once;
the other three open a note box. The page asks for the reviewer's name once per
device and remembers it in the browser. Approve is the reviewer's decision only, not
final art approval; the card says so in a tooltip and in Studio details.

Only the `/narayaneeyam` route family is attached. The existing blog Worker and
its media bucket and database are not modified. R2 remains private; the review
Worker serves only image keys explicitly present in its bundled data manifest.
It does not expose raw intake folders, provenance files or generated masters.

## Passphrase lock

Every request under `/narayaneeyam` (index, chapter pages, `/replies`, `/media/*` images,
`HEAD` requests, `POST /api/feedback`, `GET /api/decisions`, `GET /api/replies`, `POST /api/signoff`,
`POST /api/confirm` and `POST /api/captain-key`) requires one shared
passphrase. Locked visitors get a small passphrase page (HTTP 401, `Cache-Control: no-store`,
`noindex`); images, feedback, decisions, replies, sign-off and confirmation return an empty 401. The passphrase form posts to
`/narayaneeyam/unlock`, which accepts same-origin requests only, rate-limits
attempts per IP through the `FEEDBACK_LIMIT` binding (key `unlock:<ip>`) and
compares SHA-256 digests in constant time. A correct passphrase sets an
`HttpOnly; Secure; SameSite=Lax` cookie scoped to `/narayaneeyam` for 90 days, then
returns the visitor to the page they asked for (relative `/narayaneeyam` paths only).
The cookie holds an expiry and an HMAC of it keyed by the passphrase, so it cannot be
forged and contains no passphrase. Pages and images are served `private` and every
response carries `X-Robots-Tag: noindex, nofollow`.

The passphrase exists only as the Worker secret `NARAYANEEYAM_PASSPHRASE`. It is
never stored in this repository, the workflow or chat. Until it is set, or if it is
empty, the site stays closed and offers no passphrase form. The owner sets or changes
it once, from this repository's `review-site` directory, on a machine logged in to
Cloudflare (`npx wrangler login`):

```sh
npx wrangler secret put NARAYANEEYAM_PASSPHRASE
```

Wrangler prompts for the value, so it is not saved in shell history. Setting a new
value signs every visitor out immediately; they must enter the new passphrase.
Deployments do not change the secret.

## Feedback

Feedback accepts same-origin JSON requests with strict size, field and revision
validation, prepared SQL statements, a honeypot and a 60/minute per-IP edge rate
limit through the `DECISION_LIMIT` binding, so one-click Approve works through a
whole Dasakam. Unlock attempts keep their own 10/minute limit. IP addresses are used transiently for the rate limiter, not saved in D1.
The rate limiter is regional, not a global hard quota. There is no
browser administration panel; the only listings are the latest decision per stanza
and the comments with our replies (`/replies`), both described below. Feedback, like every other
route, requires the passphrase unlock described above.

Each Dasakam has its own revision, a hash of that chapter's bundled data. A
submission is checked against its own Dasakam's revision, so republishing one
chapter does not reject feedback forms already open on another.

Each submission is a reviewer decision: `approve`, `redraw`, `small-edit` or
`text-issue`, with the reviewer's name (1–60 characters, required). Approve takes no
note; the other three need a 3–2,000 character note. A page from before decisions
existed sends no decision and is asked to reload. Each record stores the Dasakam,
sloka, decision, reviewer name, note, time, Dasakam revision and the exact
generated-image version/key snapshot shown on the card; reference images are
excluded. Target is `text` for a text issue and `generated` otherwise; category is
`other`. Status is `open` for Redraw, Small edit and Text issue (work for the studio)
and `closed` for Approve. A reviewer's Approve never writes `art/approved/` and is
not art approval; only explicit user approval changes approvals.

Migration `0003_feedback_decisions.sql` adds the `decision` column and keeps every
existing row as decision `note`, shown on its card as "Note (legacy)". The deploy
workflow applies pending D1 migrations before uploading the Worker version; for a
local deployment, apply them first as shown above. Until 0003 is applied, new
decisions fail with the temporary-unavailable response.

`GET /api/decisions?daskam=N` (unlocked visitors only) returns the latest decision
per stanza for the paintings currently shown, with reviewer name, note and time.
Decisions on an earlier painting version stay stored but are not returned once a new
version is published. The read is not rate-limited, and it refuses cross-site
requests.

The front page `/narayaneeyam/` is a progress board of all 100 Dasakams, one
numbered tile each, rendered by the Worker behind the passphrase lock from two D1
queries (decisions and sign-offs). A tile links to its chapter when the chapter is on the site. Its colour and
label show: Art not made yet (no chapter), Awaiting painting (content but no selected
batch; see "Awaiting painting" below), Ready for review (no decisions), In review
(decided/total stanzas), Fixed, re-check (a fix answering a note awaits the reviewer),
Waiting for fixes (any Redraw, Small edit or Text issue still open), Reviewed - awaiting
sign-off (every stanza approved), Signed off - awaiting captain confirmation, or Captain
confirmed. Like
`/api/decisions`, each stanza counts only its latest decision on the painting shown
now; decisions on an earlier version, legacy notes, and a Redraw, Small edit or
Text issue closed on the current painting leave it undecided. A legend
and a line such as "51 of 100 dasakams have paintings · 49 awaiting painting · 120 of 526 slokas
reviewed" (the awaiting count appears only when there are any)
sit above the tiles. If the database cannot be read, the tiles still link every
chapter and the page says progress is unavailable. The static preview `index.html`
shows painted chapters without progress. Reviewed, Signed off and Captain confirmed on
the board are review records only; final art approval is recorded by the studio, as below.

## Fixes, sign-off and captain confirmation

Reviewer notes come back to the reviewer as tracked fixes, and a dasakam is approved
only after the reviewer signs it off and the captain confirms it with one click.

**Studio pull.** The studio, never the site, pulls new notes, sign-offs and
confirmations from D1 into the committed work list `art/feedback/dNNN.json`, one per
dasakam:

```sh
npm run review:pull                      # read-only SELECTs through wrangler, as in "Retrieve open feedback" below
npm run review:pull -- --daskam=49       # one dasakam
npm run review:pull -- --from=export.json  # a saved export {"feedback":[...],"signoffs":[...]}
```

It uses the same wrangler login or `CLOUDFLARE_API_TOKEN` as the D1 commands below and
only runs `SELECT`. The work list is append-only: entries are added after the existing
ones and never edited or removed (the command refuses to write if an earlier entry
changed), and running it again adds nothing. Commit the file after each pull. Entries:

- `note`: a Redraw, Small edit, Text issue or legacy note, with its D1 id, stanza,
  type, note, reviewer, time, page revision and the exact paintings it was made on
  (role, version, served key, source `file` and `sha256`, from the build's
  `asset-provenance.json` or the batch that records that version; an unresolvable
  version is recorded as `unresolved` with a warning, never guessed). It starts
  `open`. A note made on a fix links back to it with `reopens`.
- `status`: a later step for one note: `being-fixed`, `fixed` (with `fix: "image"` and
  the new version, file, checksum and batch, or `fix: "text"`), then `confirmed` (the
  reviewer's approval of what the fix shows, with its decision id).
- `signoff` and `captain-confirmed`: the reviewer's sign-off and the captain's
  confirmation, each with the exact per-stanza paintings and checksums.

The studio records its own steps with `npm run review:mark -- --daskam=49 --note=<id>
--status=being-fixed`, and a text-only correction with `--status=fixed --fix=text`.
A new painting answers a note through its batch entry instead, so the fix is bound
to that exact version: the selected batch row's `matte` may carry the optional field
`"answers_notes": ["<note id>", ...]` (existing batches stay valid; image-review
validation is unchanged). The next pull records the note as fixed in that version,
and a pull after the reviewer approves that version records it confirmed.

**Fixed, re-check.** The build reads `art/feedback/dNNN.json`. When the selected
painting answers an open note, its card shows "Fixed, re-check" with a "Show before"
toggle between the earlier painting the note was about (built from the note's exact
file and checksum, as `media/dNNN-sNNN-previous-vNNN-*.webp`) and the new one. A
text-only fix shows "Fixed, re-check" without a new painting. The reviewer then
approves, or asks again with a new note. The data bundle carries a note's id, never its
text, which is read behind the lock from D1.

**Replies under comments.** `art/feedback/replies.json` holds the studio's reply to
each reviewer comment, matched by the comment's D1 id: the dasakam and stanza, the
date, our reply in one or two plain sentences, and a state. The states are
`fixed` ("Fixed, please check", with `kind` image or text), `answered` ("Answered,
no change", with the reason) and `open` ("Still open"). The file keeps no reviewer
name or comment text. On the live card the comment is read by id from D1
(`GET /api/decisions` returns it under `comments`), shown exactly as stored with its
name and date, and our reply follows it, marked "Our reply". These threads sit
below the card's decision buttons. A comment row is
returned only when its dasakam and stanza are the reply's. A fixed image reply
names the painting the comment was made on (file, version and checksum, built as
the `previous` derivative) and the new version. The reply then shows the two small,
side by side, tap to enlarge. An open or answered reply shows no pictures. A fixed
reply's comment counts toward the card's "Fixed, re-check" like a work-list note
only while the painting it was written for is still the one shown, and not once the
work list records that the reviewer confirmed it. For a text fix that painting is
`shown`, the version selected when the reply was written. After a new painting the
card reads "Not reviewed" and the reply stays under its comment. Nothing here
closes, approves or changes a reviewer's comment. That stays the reviewer's decision
on the card.

When the reviewer asks again and a later version replaces the fixed one, add
`after.file` and `after.sha256` to the older reply. It keeps its own two pictures,
marked "since replaced", and no longer counts toward "Fixed, re-check". The build
refuses a fixed image reply whose new version is neither the one the card shows nor
pinned this way. The card's before/after button uses the most recent earlier
painting among the fixes it shows.

`/replies`, linked from the front page and from each card with replies, lists every reviewer comment (approvals excluded) on the site's slokas,
with our reply and its state, or "No reply yet", which is not a state of ours. It can
be filtered by dasakam and state (`?d=25` links straight to a dasakam). The Worker
finds the comments with no reply when it serves the page, so the counts cover all of
them; the words come from `GET /api/replies`. Both use one read-only SELECT and are
behind the lock. The static preview has no database and says that it shows only the
comments we have replied to.

**Content corrections after a review.** A picture review may pin the dasakam
content file it was checked against. When the commentary changes later,
`art/reviews/book-wording-on-site-20261226.json` records the earlier commentary of
each changed stanza and the two checksums. The pinned binding stays valid only if
putting that commentary back into the current file rebuilds the reviewed bytes
exactly. Any other change to the file breaks it.

**Sign-off.** When every stanza is approved on its current painting, the panel at
the end of the dasakam page enables "Sign off this dasakam" (`POST /api/signoff`,
stored in D1 table `signoffs` with the reviewer's name, time and the exact
per-stanza snapshot). A sign-off stays current only while that snapshot holds: any
later decision or republished painting reopens the dasakam.

**Captain confirmation.** After a sign-off, the panel shows "Confirm approval"
(`POST /api/confirm`, one click). The site cannot tell people apart behind the one
passphrase, so confirming needs a second, separate secret, the Worker secret
`CAPTAIN_CONFIRM_KEY`. The captain enters it once per device (`POST /api/captain-key`,
same-origin, rate-limited per IP with key `captain:<ip>`, constant-time compared);
it is remembered in an `HttpOnly; Secure; SameSite=Strict` cookie holding an expiry
and an HMAC keyed by the captain key, for 90 days. Without the secret, confirmation
is closed and the panel says so. The owner sets or rotates it (rotating signs the
captain out) with:

```sh
npx wrangler secret put CAPTAIN_CONFIRM_KEY --name narayaneeyam-review
```

A confirmation is only a D1 record. The site never writes `art/approved/` or any
studio file. The studio pulls it into `art/feedback/dNNN.json` as a
`captain-confirmed` entry, and the pull prints, for each stanza, the exact version,
source file, recorded sha256 and whether the local file still matches it, with the
`npm run art:approve -- --daskam=N --sloka=S --orientation=landscape --file=<file>`
step. If the export holds any reviewer decision for that dasakam made after the
confirmation, the pull warns that the confirmation may be superseded; re-check the site
before approving. The studio's existing `art:approve` step consumes that confirmation: run it
with exactly those files after checking the checksums; it re-validates visual
clearance for the exact bytes. Only explicit user approval may update
`art/approved/`: the studio runs `art:approve` only for a pulled captain
confirmation (or other explicit user approval), never from a reviewer sign-off alone.

Migration `0004_signoffs.sql` adds the `signoffs` table only; every feedback row is
kept unchanged. The deploy workflow applies it before uploading the Worker version.

Retrieve open feedback with:

```sh
wrangler d1 execute narayaneeyam-feedback --remote --config review-site/wrangler.jsonc --command "SELECT * FROM feedback WHERE status='open' ORDER BY created_at" --json
```

Export durable local backups (choose a new versioned filename each time):

```sh
wrangler d1 export narayaneeyam-feedback --remote --config review-site/wrangler.jsonc --output artifacts/review-site/feedback-backup-v001.sql
```

To withdraw the review site, remove only its two Worker routes or deploy a
maintenance response. Do not delete the R2 bucket or feedback database.

## Awaiting painting

A dasakam with content (`content/daskams/dNNN.json`) but no selected batch in
`review-site/selections.mjs` is built as an awaiting-painting chapter
(`review-site/awaiting.mjs`), listed under `awaiting` in `data.json`. Its page has one
card per stanza in the usual order: a plain "Awaiting painting" slot where the painting
goes, the reference photos mapped to that stanza, then Commentary and the stanza. On
desktop the card uses the same side-by-side layout, with the placeholder in the
painting's place on the left (16:9, sized to the window) and the rest on the right. Only
Text issue is offered; the Worker refuses Approve, Redraw and Small edit for it, and
sign-off stays closed. On the front page its tile is "Awaiting painting", distinct
from "Art not made yet", which stays for dasakams with no content.

Reference photos come from `content/sources/dNNN/reference-map.json`, a `references`
(or `images`) list of `{ stanza, path, sha256 }` pointing at that dasakam's own
`intake/DNNN/` photos; entries without a stanza are unmapped extras and are not shown.
Each mapped photo is checksum-checked and goes through the same review-derivative path
as painted chapters (a WebP derivative recorded in `asset-provenance.json`); raw intake
never reaches the site. Gaps in the content are shown plainly instead of failing the
build, so a dasakam with only its sloka text (no reference map, no commentary) still gets
cards: a stanza without commentary shows "Commentary not yet available"; one without a
mapped reference photo shows "No reference photo yet"; commentary flagged in
`content/sources/dNNN/source.json` as `commentary_cleanup["N"]` containing
`"facebook-truncated"` is followed by "Commentary cut off - full text pending"; and
commentary with no source, or a source outside the allowlist, is followed by
"Commentary source not yet checked". The allowlist stays strict for painted chapters:
the build refuses a selected dasakam whose commentary is not vetted, except a stanza
recorded in `content/sources/dNNN/source.json` as `stanza_gaps["N"].commentary` =
`"missing"` with no commentary text or source, which shows "Commentary not yet
available" (the build refuses the gap once commentary is present). Reference photos
still must match their checksum and come from `intake/DNNN/`. `validateAwaiting` checks
the exact bundle: the awaiting list is exactly the content dasakams without a selected
batch, every stanza is shown, and every image is a mapped reference photo's current
derivative. The build, `review-site/scripts/test.mjs`, `package-release.mjs`,
`upload.mjs` and `npm run art:review:validate -- --bundle` all run it next to
`validateBundle`. The deploy workflow uploads these derivatives with the rest of the
media delta (see "Delta media uploads"); locally,
`node review-site/scripts/upload.mjs --awaiting` uploads only them.

When the dasakam's batch is selected, the next build shows it as a normal painted
chapter; nothing else changes. A Text issue saved on an awaiting card stays in the
feedback database and is pulled by `npm run review:pull` as usual.

## Add a newly painted dasakam

Once a dasakam's batch is in `art/batches/` and meets the
[publication requirements](#build-and-publish), run in an asset-bearing checkout
(intake and artifacts present):

```sh
npm run review:add-dasakam -- --daskam=15
npm run review:add-dasakam -- --daskam=15 --batch=d015-comparison-v002.json   # a specific batch
```

It does the local part in one step:

1. selects the batch in `review-site/selections.mjs` (by default the highest
   `art/batches/dNNN-comparison-vNNN.json`; a newer batch replaces the selected one);
2. runs `node review-site/scripts/build.mjs`, `node review-site/scripts/test.mjs` and
   `node scripts/validate-image-reviews.mjs --bundle`. The build checks every selected
   image's visual review evidence and checksums, as for any selection. If any step
   fails, the selection is undone.

Then, as for any review change:

3. commit `review-site/selections.mjs` (with the batch and its review evidence) and ship them
   through no-mistakes;
4. on the landed commit, in an asset-bearing checkout:
   `node review-site/scripts/build.mjs`, `node review-site/scripts/test.mjs`,
   `node review-site/scripts/package-release.mjs`;
5. release the bundle and dispatch the deploy workflow (`gh release create
   "review-bundle-$sha" …` and `gh workflow run deploy-review.yml --ref
   "review-bundle-$sha"`, as in "Build and publish" above).

## Dasakam 1

See the [D001 publication and preserved draft history](../art/batches/d001-history.md)
for the published selection, revised stanzas, superseded drafts and historical
checksum pins. The review page retains the exact captain-accepted residual
labels; all artwork stays unapproved, and `art/approved/d001.json` is unchanged.
Earlier candidate versions remain in `artifacts/d001/` with history pinned in
the batch. Portraits remain paused.

## Dasakam 2

D002 uses the corrected English commentary stored in `content/daskams/d002.json`
with source pointers to `content/sources/d002/COMMENTRY.txt#N`. The selection is
the temple-mural rework batch `art/batches/d002-comparison-v011.json` (S001 v009,
S002 v009, S003 v009, S004 v008, S005 v009, S006 v012, S007 v011, S008 v010,
S009 v010, S010 v012), published per the captain's decision to publish the whole
new set; earlier batches stay on disk. The ten selected
landscape comparisons remain unapproved; portrait production is paused. S002 v009, S003 v009, S004 v008,
S005 v009, S006 v012, S009 v010 and S010 v012 are captain-accepted residuals,
labelled historical with their disclosed flaws. Publishing the review page does
not approve artwork.

## Dasakam 3

D003 contains exactly ten cleaned Facebook photo-caption rows and ten new
traditional matte, full-bleed landscape candidates. Exact selected versions and
checksums are in `art/batches/d003-traditional-v001.json`. All remain
`needs-review`; publishing does not approve them, and no portrait companions were
created.

## Dasakam 4

D004 has 15 rows. Commentary is copied verbatim from
`intake/D004/photo-captions.txt`; `content/daskams/d004.json` stores the same text
with a source pointer for each row. The chosen landscape candidates and source
checksums are pinned in `art/batches/d004-comparison-v001.json`. All remain
`needs-review`, and portraits are paused. For a local deployment, upload only
its new WebP derivatives with `node review-site/scripts/upload.mjs --daskam=4`
before deploying the Worker.

## Dasakam 5

D005 has ten landscape review rows and thirteen candidate images. The comparison
is pinned in `art/batches/d005-comparison-v001.json`; S001, S007, and S010 show
both their v001 and v002 candidates. All generated art remains `needs-review`.
The page explicitly marks the D005 Sanskrit transcription for source review and
notes that romanization and English translation are not yet available. Upload its
WebP derivatives with `node review-site/scripts/upload.mjs --daskam=5` before
deploying the Worker.

## Dasakam 6

D006 has ten landscape review rows with thirteen unapproved candidates. S001
shows v004 as the lead candidate and preserves v001 and v002 for comparison.
S007 shows v002 with v001 as an alternate; v002 adds the missing Adharma/back
mapping. The supplied commentary is shown verbatim; Sanskrit, romanization, and
commentary remain editorial review material, and English translations are not
yet available. Portraits remain paused. Upload its WebP derivatives with
`node review-site/scripts/upload.mjs --daskam=6` before deploying the Worker.

## Dasakam 35

D035 contains ten stanza-specific landscape candidates selected from mapped intake photos and exact version hashes: S001 v002, S002 v002, S003 v001, S004 v004, S005 v004, S006 v003, S007 v004, S008 v001, S009 v005, and S010 v003.
Superseded attempts remain preserved with their findings and are excluded from the comparison.
Fresh independent exact-checksum review of all ten selected candidates passes against the final plan and character contracts, with one record per exact image identity in `art/reviews/visual-reviews.json`. Reports l, m and n remain separate evidence files; earlier reports are history. The S005 v003 review found clipped Garuda wing tips; one authorized repair produced v004, now selected with both wing tips inside the frame, two connected arms on each brother, and visible binding coils. Tie-break review confirms S008 shows Valmiki rather than an extra Rama and S009 includes Valmiki at the far left. The batch is unapproved; captain art approval is pending. S009’s trench-like ground opening remains disclosed.
Supplied captions are shown as commentary; no sourced English translation was found.
Portrait production remains paused.
For an authorized deployment, upload only D035 review derivatives with `node review-site/scripts/upload.mjs --daskam=35`.

## Dasakam 38

D038 is imported from Jarvis with its original sourced content, plans, and
references. The traditional matte style was independently recomposed as borderless
landscapes for all ten slokas and visually reviewed. Exact selected versions and
checksums are in `art/batches/d038-comparison-v002.json`; findings are in
`art/batches/d038-review-v002.md`. These remain candidates. The comparison has
ten rows, two images per row, and the same mobile stack and feedback form.


`node review-site/scripts/upload.mjs --daskam=38` uploads only D038 derivatives.
Chapter links and Worker routing use three-digit slugs (`d038`, not `d0038`).

## Dasakam 37

D037 has ten landscape comparison rows mapped to the numbered intake photographs
and their supplied commentary. Exact candidate versions and SHA-256 values are
pinned in `art/batches/d037-comparison-v006.json`; the source mapping is recorded
in `content/sources/d037/`. S005 v003 corrects Hari's skin to deep blue. S010 v006
is the better candidate after the authorized final repair, with its softly
feathered, slightly luminous blue path disclosed as a remaining deviation.
Fresh independent exact-checksum review is recorded for all ten selected images
in `art/reviews/visual-reviews.json`, bound to reports k and l and the frozen
plan and batch checksums. All ten selected candidates pass that review; this is
review clearance only, not art approval.
The selected candidates remain unapproved, portraits are paused, and no sourced
English translation is available.
Upload only D037's review WebP derivatives with
`node review-site/scripts/upload.mjs --daskam=37` before deploying the review
Worker.

D1 migration `0002_feedback_all_dasakams.sql` is applied in production. It
preserves existing rows and replaces the original D001/D002-only database
constraint. The Worker still accepts feedback only for bundled chapter/sloka
pairs. A private pre-migration SQL backup is preserved under `artifacts/review-site/`.

D096 matte review now uses `art/batches/d096-comparison-v003.json`: the
traditional style was independently recomposed as borderless landscapes for all ten rows.
The selected candidates are documented in `art/batches/d096-review-v003.md`.
Upload its derivatives using

`node review-site/scripts/upload.mjs --daskam=96`. Palette/border findings are
recorded in `art/batches/series-color-border-review-v001.md`.

## Dasakam 39

D039 contains ten source-mapped landscape comparison rows. Intake images 008 and
009 are both captioned for stanza 8; 008 is the displayed lead source and 009 is
retained as a same-stanza source alternate, not an artwork alternate. Exact
candidate versions and source hashes are pinned in
`art/batches/d039-comparison-v001.json`. S007v003 removes the detached gray
hand at the far-left edge; its exact-version producer self-review is recorded,
while independent managed review remains pending. S007v001 duplication and
S007v002 edge-hand findings remain in version history. S008v003 has a producer
exact-version pass after repairing the previously uncertain Yashoda far-arm
attachment; managed review remains pending for the selected set. All art
remains unapproved and portraits are paused. The deployment workflow uploads
D039 derivatives to R2 before Worker traffic.

## Dasakam 7

D007 contains ten landscape review candidates matched to its ten supplied collages and verbatim Google Drive commentary entries. Brahma’s approved continuity shows four heads total, with three visible faces in a front view and the fourth facing behind. Each scene remains unapproved; portraits are paused. Upload its WebP derivatives with `node review-site/scripts/upload.mjs --daskam=7` before deploying the Worker.

## Dasakam 8

D008 contains thirteen landscape comparison rows, each matched to its numbered
intake reference and supplied caption. The selected leads are independently
composed candidates in `art/batches/d008-comparison-v001.json`; all thirteen
have checksum-bound individual visual inspection records. Superseded trials
remain in local artifacts and the internal review inventory, but are not part
of the published comparison. The candidates remain unapproved, translations
are absent, and portrait compositions are paused. Upload only D008's WebP
derivatives with `node review-site/scripts/upload.mjs --daskam=8` before the
serialized public deployment.

## Dasakam 9

D009 contains ten landscape comparison rows, each matched to its numbered
intake reference and supplied commentary section. The selected leads are
independently composed candidates in `art/batches/d009-comparison-v001.json`;
all ten have checksum-bound individual visual inspection records. Superseded
and defective trials remain in local artifacts and the review inventory, but
are not part of the published comparison. The candidates remain unapproved,
translations are absent, and portrait compositions are paused. Upload only
D009's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=9`
before the serialized public deployment.

## Dasakam 10

D010 contains ten landscape comparison rows, each matched to its numbered
intake reference and supplied commentary section. The selected leads are
independently composed candidates in `art/batches/d010-comparison-v001.json`;
all ten have checksum-bound individual visual inspection records. The
candidates remain unapproved, translations are absent, and portrait
compositions are paused. Upload only D010's WebP derivatives with
`node review-site/scripts/upload.mjs --daskam=10` before the serialized public
deployment.

## Dasakam 11

D011 contains ten landscape comparison rows matched to the ten numbered intake
references. Each selected lead has an individual checksum-bound visual review;
failed earlier versions remain preserved locally and are not comparison
alternates. The Sanskrit and supplied commentary are source-mapped, English
translations remain absent, the candidates remain unapproved, and portraits
are paused. Upload only D011's WebP derivatives with
`node review-site/scripts/upload.mjs --daskam=11` before any serialized Worker
deployment.

## Dasakam 12

D012 contains ten landscape comparison rows matched to the ten numbered intake
references. Each selected lead has an exact checksum-bound managed visual
review. Failed earlier versions, including the needs-fix S002 v003, S007 v004
and v005, S008 v004 and S009 v003, remain preserved and are not comparison
alternates.
The Sanskrit source and supplied commentary are source-mapped; unattributed
draft English translations are present for editorial review only and are not
shown on the review site, the candidates remain unapproved, and portraits are
paused.
Upload only D012's WebP derivatives with
`node review-site/scripts/upload.mjs --daskam=12` before the serialized Worker
deployment.

## Dasakam 13

D013 contains ten landscape comparison rows matched to the ten numbered intake
references. Each selected lead in `art/batches/d013-comparison-v001.json` has
an individual checksum-bound visual review, and
`art/reviews/d013-landscape-final-coverage-v003.md` records the all-ten
full-frame pass and its limits. Superseded versions, including the needs-fix
S001 v003, S003 v005, v006 and v007, S004 v002 and S008 v002, remain preserved
locally and are not comparison alternates. The Sanskrit and supplied
commentary are source-mapped, English translations remain absent, the
candidates remain unapproved, and portraits are paused. Upload only D013's
WebP derivatives with `node review-site/scripts/upload.mjs --daskam=13` before
any serialized Worker deployment.

## Dasakam 14

D014 contains ten landscape comparison rows matched to the ten captioned
intake references and supplied commentary sections. Selected leads are pinned
in `art/batches/d014-comparison-v001.json`; they remain unapproved, English
translations are absent, and portrait compositions are paused. Upload only
D014's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=14`
before any serialized Worker deployment.

## Dasakam 15

D015 contains ten native landscape comparison rows, one per canonical stanza,
each paired with its Facebook group reference picture and the unpadded caption
key in `intake/D015/photo-captions.txt`; photo `006.jpg` is shared by S006–S008.
The selected versions are pinned in `art/batches/d015-comparison-v005.json`, with
attempt history in `art/batches/d015-candidate-versions-v006.json`. Independent
review A (`art/reviews/d015-independent-review-a.md`) passes S006 v004 and S007
v004 at their exact checksums. S002–S005 and S008–S010 are captain-accepted
residuals with independent needs-fix findings, and S001 v010 is captain-accepted
after review D found orange/copper Devahuti skin; all eight are labelled
historical with their disclosed flaws. All candidates remain unapproved,
portraits are paused, and publishing is not art approval. Upload only D015's
WebP derivatives with `node review-site/scripts/upload.mjs --daskam=15` before
any serialized Worker deployment.

## Dasakam 16

D016 contains ten landscape comparison rows mapped to the ten numbered Facebook
reference photos and unpadded caption keys. The selected versions are pinned in
`art/batches/d016-comparison-v005.json`; independent review A passes S002–S007
at their exact checksums. S001 v005, S008 v004, S009 v005 and S010 v003 are
captain-accepted producer needs-fix residuals, labelled historical with their
measured findings. S007 v004 remains in candidate history and is not shown as
an alternate because it has no exact-checksum independent review. All candidates
remain unapproved, portraits are paused, and publication is not art approval.
Upload only D016's WebP derivatives with
`node review-site/scripts/upload.mjs --daskam=16` before any serialized Worker
deployment.

## Dasakam 17

D017 contains eleven landscape comparison rows, one per canonical stanza, in `art/batches/d017-comparison-v003.json`; candidate attempts and exact native checksums remain in `art/batches/d017-candidate-versions-v001.json`. The rows follow the caption map: `005-2.jpg` is shown for both S005 and S006, and `010-2.jpg` is included as S010's contextual second reference. The four `nostanza-*.jpg` pictures remain unmapped. S003 v004 and S004 v004 passed independent exact-checksum review C; S009 v007 passed review D, and S011 v005 passed review A. S008 v005 remains a captain-accepted forehead-stroke residual after its review found a non-U forehead mark; it is labelled historical. S001, S002, S005, S006, S007 and S010 remain selected under the captain's best-existing-version decision with exact residuals disclosed and shown as historical review material. The chapter remains unapproved; publishing is not art approval. Canonical Sanskrit and IAST come from Stotra Nidhi; the supplied captions remain attributed commentary, with no sourced English verse translation. Portraits are paused. Upload only D017's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=17` before any serialized Worker deployment.

## Dasakam 18

D018 contains ten landscape comparison rows, one per canonical stanza, in `art/batches/d018-comparison-v001.json`, mapped to the numbered Facebook reference photos (with second photos `004-2`, `005-2`, `007-2` and `008-2`) and unpadded caption keys from `intake/D018/photo-captions.txt`. The batch owns the selected versions, exact checksums, review notice and disclosed residuals. Independent exact-checksum review B passed S001–S004, S006 and S007, and review C passed S010 v006. S005 v006, S008 v003 and S009 v004 are captain-accepted residuals, labelled historical with their disclosed flaws. The chapter remains unapproved; publishing is not art approval. Portraits are paused. Upload only D018's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=18` before any serialized Worker deployment.

## Dasakam 19

D019 contains ten native landscape comparison rows, one per canonical stanza, in `art/batches/d019-comparison-v003.json`, mapped to the numbered Facebook reference photos (with second photos `003-2` and `009-2`) and unpadded caption keys from `intake/D019/photo-captions.txt` and pinned to the plan `art/plans/d019.json`. The batch owns the selected versions, exact checksums, review notice and disclosed residuals; independent exact-checksum reports are in `art/reviews/d019-independent-review-*-v001.md`. Review A passed S001–S004, review B passed S006 v005, and review C passed S008 v006. S005 v006, S007 v004, S009 v005 and S010 v004 are captain-accepted residuals, labelled historical with their disclosed flaws. The chapter remains unapproved; publishing is not art approval. Portraits are paused. Upload only D019's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=19` before any serialized Worker deployment.

## Dasakam 20

D020 contains ten native landscape comparison rows, one per canonical stanza, in `art/batches/d020-comparison-v006.json`, each paired by SHA-256 with numbered source photo 001–010 and its unpadded caption key from `intake/D020/photo-captions.txt` and pinned to the plan `art/plans/d020.json`. The batch owns the selected versions, exact checksums, review notice and disclosed residuals; independent exact-checksum reports are in `art/reviews/d020-review-*-independent-report-v001.md`. S001 v005 and S004 v006 are captain-accepted residuals, labelled historical with their disclosed flaws; the other eight pass. The chapter remains unapproved; publishing is not art approval. Portraits are paused. Upload only D020's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=20` before any serialized Worker deployment.

## Dasakam 21

D021 contains twelve native landscape comparison candidates in `art/batches/d021-comparison-v006.json`, one per canonical stanza, each paired by SHA-256 with numbered source photo 001–012 and its caption from `intake/D021/photo-captions.txt` and pinned to the plan `art/plans/d021.json`. Each stanza shows only its selected candidate; earlier attempts are not displayed as alternates. Independent exact-checksum reviews are in `art/reviews/d021-independent-review-*.md`, with one record per image in `art/reviews/visual-reviews.json`. S005 v004 and S012 v004 keep their needs-fix verdicts as captain-accepted residuals and are labelled historical; the other ten pass. Candidates remain unapproved; publishing is not art approval, and portraits are paused. Upload only D021's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=21` before a serialized Worker deployment.

## Dasakam 22

D022 contains eleven native landscape comparison candidates in `art/batches/d022-comparison-v005.json`, one per canonical stanza, pinned by SHA-256 to the plan `art/plans/d022.json` and paired with the Facebook group reference pictures and captions in `intake/D022` where they exist. The batch owns the selected versions, exact checksums, reference labels, review notice and disclosed residuals. S003, S008 and S011 show mismatched context photos and S006, S007 and S009 have no applicable photo; canonical verses govern those scenes. Independent exact-checksum reviews A and B (`art/reviews/d022-independent-review-v001.md`, `art/reviews/d022-independent-review-b-v001.md`) are recorded per image in `art/reviews/visual-reviews.json`: S001, S003, S005, S008, S010 and S011 pass; S002 v004, S004 v005, S006 v002, S007 v003 and S009 v004 are captain-accepted residuals, labelled historical with their disclosed flaws. Candidates remain unapproved; publishing is not art approval, and portraits are paused. Upload only D022's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=22` before a serialized Worker deployment.

## Dasakam 26

The D026 comparison selection, mapped Facebook references, review status and
disclosed residuals are owned by
[`d026-comparison-v001.json`](../art/batches/d026-comparison-v001.json).
Candidate generation history is recorded in
[`d026-candidate-versions-v001.json`](../art/batches/d026-candidate-versions-v001.json).
The publication and approval rules above apply to this chapter.

## Dasakam 27

D027 contains eleven caption-mapped landscape candidates in `art/batches/d027-comparison-v004.json`, linked to the eleven canonical stanzas and the selected lead reference for each. The eighteen supplied photos include alternates and text/UI extras, preserved in intake with their mapping and checksums; photo number is not stanza number. S001 v009 and S005 v008 are the owner's picture-board selections of 26 Dec 2026, labelled historical with their open review outcomes (`art/reviews/owner-picture-board-approval-20261226.md`). S007 v011 and S010 v015, the new tortoise pictures, are the owner's selection of 27 Dec 2026 ("for tortoisep ictures use new"), also labelled historical with their open review outcomes (`art/reviews/owner-tortoise-pictures-20261227.md`). S008 v030 (version B) is the owner's final-nine selection of 26 Dec 2026 (`art/reviews/owner-final-nine-approval-20261226.md`), labelled historical. Its exact-checksum review outcome is now pass: the owner's pick accepted the four-armed Vishnu, the snake trace, the turtle's hidden far rear leg and the four-versus-five puller count, and the independent Step 13 check passed the shell, with minor notes (a faint comb of dark ticks on the neck outline at 15x and a slightly blunt tip on the last scute at the tail end). The full native-resolution rubric checks remain as recorded and were not re-done, so the picture stays labelled historical and is not cleared for final publication. The comparison remains unapproved review material, and publication does not change the approval manifest. Upload only D027's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=27` before any serialized Worker deployment. With D027 added, the union holds 29 chapters, 300 stanza rows, 613 review media inputs and 306 selected generated images.

## Dasakam 29

D029 contains ten source-mapped landscape candidates in
`art/batches/d029-comparison-v003.json`: S001 v003, S002, S006 and S008 v002,
S003 and S007 v004, and native repairs v003 for S004, S005, S009 and S010. The
exact candidate versions and checksums are pinned there; S003 and S004 are
native 1671 × 941 frames. Every candidate remains unapproved. Independent,
checksum-bound full-frame and detail reviews in
`art/reviews/d029-s*-managed-review-v001.md` and `visual-reviews.json` pass all
ten selected frames; failed earlier versions keep their reports and findings.
Supplied commentary is preserved verbatim, a sourced English translation is
unavailable, and portraits are paused. Upload only D029's WebP derivatives with
`node review-site/scripts/upload.mjs --daskam=29` before any serialized Worker
deployment. With D029 added alongside D031 and D034, the union holds 23
chapters, 239 stanza rows, 485 review media inputs and 245 selected generated
images (69 historical, 176 individually inspected).

## Dasakam 30

D030 contains ten checksum-pinned landscape candidates paired with their mapped reference photos in `art/batches/d030-comparison-v019.json`, which preserves every v013 image selection except S009 and the S001, S003, S007, S008 and S010 pictures the owner approved on 26 Dec 2026 (`art/reviews/owner-picture-board-approval-20261226.md`) and the S004 v015, S005 v023 and S006 v024 pictures of the owner's final-nine approval of the same day (`art/reviews/owner-final-nine-approval-20261226.md`). Those three are labelled historical: S004 v015 is uncertain after its toenail retouch, S005 v023 passed only a focused check of its bindi repair, and S006 v024 is needs-human-review. S006 v024 replaces v015, so the one-image publication exception below applies to batch v018 only. Photos 005 and 006 both map to stanza 5; photo 005 depicts the birth rather than stanza 5, photo 007 depicts Bali's later foot-washing welcome rather than stanza 6, and photo 009 depicts the later cosmic stride rather than stanza 8, so canonical Sanskrit controls each scene. Stanza 10 has no supplied photo, and photo 010 stays mapped to stanza 9. S010 was generated from canonical stanza 10 alone under the pinned plan, before caption #10 was located; caption #10, which follows #9 in the raw 010.jpg section, is shown as stanza 10 commentary only and is consistent with the image. The replaced S004 v010 retained one short infant neck strand; the replaced S006 v015 reduced Brahma's necklace to one fine strand beneath three plain matching crowns. The replaced S008 v007 corrected Shukra and the seated elders to sampled deep muted brown skin below R−B 100 while retaining two-armed blue Vamana, the sacrificial hall, horse and altar. S009 v014, a middle-ground revision of v010 under revised plan SHA-256 `a09c8cfeea11a0e75df67ee527b8d5c08fa7da5e9600c57e73708e94a58f6041`, shows Bali pouring water downward from a vessel onto Vamana's foot and into the basin while his separate wet hand touches his crown, with no upward or airborne stream. The replaced S010 v008 showed Vamana's two visible arms and the water path to Bali and Shiva. Of the owner-approved pictures, S010 v009 has an exact-checksum pass; S001 v007, S007 v019 and S008 v009 are needs-human-review; S003 v017 has no checksum-bound record, and `art/reviews/d030-fix-review-v001.md` rejects its background composite for visible seams or fragments.

These reviews cover the versions selected before 26 Dec 2026, of which S002 v003 and S009 v014 are still selected. Independent review k preserved nine passes and the S008 v006 needs-fix for orange skin, and independent review l passed the earlier v013 selections; those reports remain as history. A fresh exact-checksum review under the revised plan (`art/reviews/d030-independent-review-ma-v001.md`, `-mb-v001.md`, `-na-v001.md`) passed S001–S005 and S007–S010 and found S006 v015 needs-fix for its central crown inset and plaque. S009 v014 passed with disclosed Bali face R−B 101, arm R−B 100 and vessel-hand patch R−B 119. Per captain decision `d030-s006-leave-as-is-s009-priority` in `art/reviews/d030-captain-decisions.json`, S006 v015 stayed selected in batch v018 under a one-image historical publication exception and was labelled historical, not inspected; batch v019 selects S006 v024 and carries no publication exception; whether Brahma should appear in S006 remains an open captain question. The S006 v017 and v019 regeneration attempts (batches v015 and v016) are paused, unselected history. No candidate is approved. Portraits are paused.

Upload only D030 WebP review derivatives with `node review-site/scripts/upload.mjs --daskam=30` before any serialized Worker deployment.
## Dasakam 33

D033 contains ten source-mapped landscape comparison candidates in
`art/batches/d033-comparison-v001.json`. Captions and numbered source photos are
mapped through `content/sources/d033/reference-map.json`; uncaptioned documentary
extras remain in intake and are excluded from stanza attribution. The Sanskrit
and IAST are sourced, but the cited source does not provide English
translations. The independent managed review in `art/reviews/visual-reviews.json`
and `art/reviews/d033-*-managed-review-v001.md` passes all ten selected leads.
Native repairs S002 v003, S006 v005, S008 v003, S009 v003 and S010 v002 replace
versions recorded as needs-fix: S002 and S008 for Vishnu or king arms that
shared an elbow or armlet or added a third hand, S006, S009 and S010 for a
beardless or peacock-crowned king, and S006 also for an undispersed Kṛtyā. The
needs-fix reports stay as history, and superseded and rejected attempts stay
preserved locally and are not published. Candidates remain unapproved and
portraits are paused. Upload only D033's review derivatives with
`node review-site/scripts/upload.mjs --daskam=33` before the serialized Worker
deployment. With D033 added alongside D029, the union holds 24 chapters, 249
stanza rows, 505 review media inputs and 255 selected generated images (69
historical, 186 individually inspected).

## Dasakam 34

D034 contains ten landscape comparison rows mapped from the accepted readiness
record to the stanza references and supplied captions. Canonical Sanskrit and
IAST are source-mapped; no English translation was supplied. Exact selected
versions and source checksums are pinned in
`art/batches/d034-comparison-v003.json`. Candidates remain unapproved and
portrait compositions are paused. S001, S002, S006 and S008 carry passing
checksum-bound managed visual reviews; the S001 replacement supersedes an earlier
version whose review found defects, which remains recorded as history. The owner's picture-board selections of 26 Dec 2026
(`art/reviews/owner-picture-board-approval-20261226.md`) are labelled
historical: S003 v005, S005 v002 and S007 v003 are needs-human-review, and S009
v011 is needs-fix. The owner's final-nine selections of the same day
(`art/reviews/owner-final-nine-approval-20261226.md`), S004 v012 and S010 v004, are
labelled historical and uncertain; S010 v004 is the earlier version with toenails, kept
by the owner instead of the later retouch v007. Upload only D034's WebP
derivatives with `node review-site/scripts/upload.mjs --daskam=34` before any
serialized Worker deployment.

## Dasakam 42

D042 contains eleven landscape comparison rows matched to the eleven numbered
intake references and supplied captions. Its selected candidates are pinned in
`art/batches/d042-comparison-v001.json`; they remain unapproved, English
translations are absent, and portrait compositions are paused. The infant
Krishna v004 image is a provisional shared identity anchor that passed exact
version review; the common D043 S009 image supplies Nandagopan/Yashoda identity
cues only. Stanza image reviews are version-bound and independent. Upload only
D042's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=42`
before the serialized Worker deployment.

## Dasakam 48

D048 contains ten source-mapped landscape candidates in `art/batches/d048-comparison-v005.json`. Photos 001–010 map to stanzas 1–10; 011–012 are preserved Tamil text extras. The selected versions are S001 v002, S002–S003 v001, S004 v002, S005 v001, S006 v003, S007 v002, S008 v004, S009 v001 and S010 v002. After one native S008 repair, its far foot remains in frame and visibly resolves as four separate toe tips, one short of five; this disclosed deviation is pinned in the final plan. Fresh independent exact-checksum reviews by reports J, K and L pass all ten selected images against the frozen plan and character contracts. Report K’s S008 one-trunk finding remains as dissent evidence; report L’s final tiebreak confirms two distinct fallen trees, and its passing verdict is bound to the S008 record. The far-foot four-toe deviation remains disclosed. The comparison is unapproved, portrait work is paused, and the complete asset-bearing review build and exact-byte bundle validation are performed at publication.

With D048 added to current main, the selection union contains 36 chapters, 371 stanza rows, 764 review media inputs and 377 generated selections (69 historical and 308 individually inspected).

## Dasakam 49

D049 contains ten stanza-mapped, checksum-pinned native landscape comparisons in `art/batches/d049-comparison-v014.json`, paired with the ten numbered source photos and pinned to final plan SHA-256 `6e6d7afd2f736b7ce4fa00aebc47ed0edd20f65386d9d799f6b38d68f1ed66b5`. Selected versions are S001 v006, S002 v005, S003 v020, S004 v006, S005 v009, S006 v012, S007 v016, S008 v010, S009 v009, S010 v018. Byte, prompt, argument and metadata provenance is in `art/batches/d049-candidate-versions-v013.json`, with every native attempt in `art/batches/d049-generation-attempts-v013.json`. All ten selected versions passed independent exact-checksum visual review: stanzas 1–5 are in `art/reviews/d049-independent-review-la-v013.md` and stanzas 6–10 in `art/reviews/d049-independent-review-lb-v013.md`; each image has an individual producer review and independent record in `art/reviews/visual-reviews.json`. S001 v006 has five clear toe forms plus a tiny toe-like nub the independent reviewer judged not noticeable at full native size. S003 v020’s adult skin readings (Yashoda R-B 117, Nandagopan R-B 127) remain disclosed; both read natural warm brown. S005 v009 has five digits on each open hand, five toe forms on both feet and a bare forehead; Krishna cheek/chest B-R medians are 68/61. S008 v010 has no hand-to-rock contact; both knee hands show five digits, both visible feet show five toe forms, and cheek/chest B-R medians are 52/50. S010 v018’s Balarama R-B 131 and gopa samples R-B 121–131 remain disclosed; they read warm brown, not orange. `art/batches/d049-comparison-v014.json` relabels only the reference cards of the review-pinned v013 batch (same ten candidate files and checksums): photos 001, 003, 004 and 006 are shown as mismatched context photos excluded from scene derivation, 002 and 005 as broad environment context, and 007–010 as thematic references. The per-photo mapping is owned by `content/sources/d049/reference-map.json`. No photo captions or vetted English verse translation are supplied; numbered source commentary remains attributed commentary. Candidates remain unapproved and portraits are paused. Upload only D049 review derivatives with `node review-site/scripts/upload.mjs --daskam=49` before the serialized Worker deployment.

With D049 added to current main alongside D030, D045, and D097, the selection union contains 51 chapters, 526 stanza rows, 1,071 review media inputs, and 532 generated selections (69 historical and 463 individually inspected).

## Dasakam 54

D054 contains ten native landscape comparison candidates in `art/batches/d054-comparison-v017.json`, one per canonical stanza, each paired with numbered intake photo 001–010 and its caption from `intake/D054/photo-captions.txt` and pinned by SHA-256 to the plan `art/plans/d054.json`. Selected versions are S001 v008, S002 v013, S003 v005, S004 v010, S005 v004, S006 v012, S007 v018, S008 v009, S009 v008 and S010 v012; the candidate history up to that batch is in `art/batches/d054-candidate-versions-v018.json`. Later unselected redraws of S006, S007, S009 and S010 are recorded in `art/reviews/d052-s003-d054-s006-s007-s009-s010-producer-review-v001.md`, with later toe-count corrections and retouches in `art/reviews/d052-d054-followup-producer-review-v001.md` and the S007 leg-join repair in `art/reviews/d052-d054-crown-leg-followup-producer-v001.md`. Producer inspections are in `art/reviews/d054-s*-producer-review-*.md`. Independent review I (`art/reviews/d054-independent-review-i-v001.md`) passed S003, S004, S005, S006 and S009, review H (`art/reviews/d054-targeted-independent-review-h-v001.md`) passed S008, and review J (`art/reviews/d054-independent-review-j-v001.md`) passed S001, S002 and S010, each as an exact-checksum pass recorded in `art/reviews/visual-reviews.json`. S007 v018 is published as the captain-accepted exact-image exception `forehead-marks-call` (`art/reviews/d054-forehead-marks-call-a-v001.md`) with its residual faint orange forehead stroke disclosed; it has no independent exact-checksum pass and is labelled historical, not a clean pass. Other disclosed observations are kept in the batch review notice. Candidates remain unapproved and portraits are paused. Upload only D054 review derivatives with `node review-site/scripts/upload.mjs --daskam=54` before the serialized Worker deployment.

## Dasakam 44

D044 contains ten landscape comparison rows matched to its ten numbered source
references. The selected versions are checksum-pinned in
`art/batches/d044-comparison-v001.json`; the managed review passed all ten
selected leads (S001–S009 v001 and S010 v002) as checksum-bound visual
inspections, while all artwork remains unapproved. S010 v002 replaces the preserved split
composition in v001. English translations and portrait compositions are absent.
Upload only D044's WebP derivatives with
`node review-site/scripts/upload.mjs --daskam=44` before any serialized Worker
deployment.

Reconciled with main `84a214f310008155ad22dd8a80e1ed8afd786ab4` (D014, D012 and the
D001/D002/D003 audit cleanup) and D013, the union contains 16 chapters, 168 stanza
rows, 342 review media inputs, and 174 selected generated images (69 historical and
not cleared, 105 individually inspected). With D042 and D044 it contains 18 chapters,
189 rows, 384 review media inputs, and 195 generated selections (69 historical and
not cleared, 126 individually inspected).
The managed D014 review passed all ten leads, including the S005 v003, S008 v008
and S010 v003 repairs; earlier failed versions remain recorded as history. These
totals must be recalculated if the base advances.

## Dasakam 45

D045 contains twelve landscape comparison rows in
`art/batches/d045-comparison-v010.json`, one for each canonical stanza and
numbered reference. The selected candidates are S001 v007, S002 v004, S003
v012, S004 v018, S005 v009, S006 v004, S007 v004, S008 v008, S009 v005, S010
v006, S011 v014 and S012 v005. Producer and independent inspections are bound
to final plan SHA-256 `5888750d4fe733ce7815ba5a896629a4f6dec232089ffa895013b7398692ebb5`.
All twelve exact candidate hashes passed independent review. S008's initial
reviewer concern about a separate singing cue was resolved by a targeted
independent pass: the planned dance posture while drinking satisfies the
coherent-gathering wording. Both reports remain recorded.
The photo 003 stanza-3/stanza-4 visual conflict, near-duplicate nursing
references and broad mood-only references remain disclosed. S004 v018's mud
repair and measured skin/occlusion notes remain with the chapter. It is
unapproved, and portraits remain paused.

## Dasakam 36

D036 adds eleven native landscape candidates in `art/batches/d036-comparison-v002.json`. Each stanza may show more than one mapped source photograph; the selection pins all twenty accepted source photos across the eleven rows. The batch pins the selected versions and checksums. The frozen scene plan `art/plans/d036.json` pins the same versions except S010, where it keeps the replaced v002 because review records bind the plan's exact bytes. Producer inspections and final independent exact-checksum records are preserved under `art/reviews/`; ten of the eleven selected candidates (S001–S009 and S011) pass independent review, and S010 v007 has only a producer pass on its exact bytes (`art/reviews/d036-s010-landscape-v007-producer-review-v001.md`). All eleven remain unapproved. S009 v002’s earlier needs-fix was superseded by a tiebreak pass; both reports remain evidence. S010 v007, the owner's final-nine selection of 26 Dec 2026 (`art/reviews/owner-final-nine-approval-20261226.md`), replaces v002; it is the earlier version with toenails, kept by the owner instead of the later retouch v009. The replaced S010 v002 had a disclosed repeated-face deviation in the background ancestor row. The supplied captions are shown as commentary; an English verse translation was not sourced. Portrait production remains paused. Upload only D036's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=36` before any serialized Worker deployment. With D036 added, the union holds 31 chapters, 321 stanza rows, 664 review media inputs and 327 selected generated images.

The comparison builder supports one or more mapped source images per stanza. Every source image is included in bundle hash validation and rendered before the selected candidate. Feedback snapshots include generated candidates only.

## Dasakam 43

D043 contains ten source-mapped landscape candidates in `art/batches/d043-comparison-v001.json`. Each row binds its numbered intake reference and selected native candidate version by SHA-256. The independent managed review in `art/reviews/visual-reviews.json` and `art/reviews/d043-*-final-managed-review-v001.md` passes all ten selected leads, and `art/plans/d043.json` pins the same versions. S005 v003 supersedes S005 v002 and S005 v001, which was uncertain because Trinavarta neither read as falling nor matched S004. S006 v003 (native 1671 × 941) supersedes S006 v001, which needed a fix because the fallen Trinavarta's legs were too short, and S006 v002, whose pass was invalidated because the demon was brown and tidy-haired, unlike S004/S005. Those records stay as history. After the plan pins changed, every selected image was re-opened and its review re-bound (`art/reviews/d043-plan-pin-recheck-managed-review-v001.md`). The same was done after the stanza 8 and 10 source descriptions in `content/sources/d043/reference-map.json` were corrected (`art/reviews/d043-reference-map-context-recheck-managed-review-v001.md`). Upload only D043's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=43` before any serialized Worker deployment. With D042, D043 and D044 selected, the union holds 19 chapters, 199 stanza rows, 404 review media inputs and 205 selected generated images (69 historical, 136 individually inspected). Binding the yashoda, gopikas, nandagopan and gopas contracts in the plan led to a re-inspection (`art/reviews/d043-supporting-cast-contract-recheck-managed-review-v001.md`). It found S003 v001 (Yashoda's heavy jewellery) and S005 v002 (Yashoda's maroon sari) failed that contract. Native repairs S003 v002 and S005 v003 (1671 × 941) now pass managed review and are selected, and the other eight frames were re-opened against the final plan (`art/reviews/d043-native-repair-context-recheck-managed-review-v001.md`). Candidates remain unapproved, portraits are paused, and English translations are absent.

## Dasakam 67

D067 contains ten native landscape comparison candidates in
`art/batches/d067-comparison-v001.json`, matched to the ten numbered source
photos and verbatim captions. Photos 011–012 remain unmapped text extras.
Canonical Sanskrit and IAST are sourced from Stotra Nidhi; no English stanza
translation was supplied. The selected versions are S001 v004, S002 v003,
S003 v002, S004 v002, S005 v002, S006 v003, S007 v001, S008 v003, S009 v003
and S010 v002. All ten passed final independent exact-checksum review
(`art/reviews/d067-independent-review-r.md` and `-s.md`) bound to the final
plan and character contracts, with one record per image in
`art/reviews/visual-reviews.json`. Krishna keeps disclosed deviations from the
current series reference: a forehead mark and raised crown in S003 and S010, and
a faint forehead mark in S009. Earlier independent reports (scouts a–q) and
producer reports stay as evidence; dissenting findings on the selected images
are cited in each record's notes. Captain art approval remains pending. Earlier image versions and their
localized framing findings remain in candidate history. Candidates are
unapproved, portraits are paused, and translation/editorial review is pending.
Upload only D067's WebP derivatives with
`node review-site/scripts/upload.mjs --daskam=67` before a serialized Worker
deployment.

## Dasakam 68

D068 contains ten native landscape comparison candidates in `art/batches/d068-comparison-v001.json`, one per canonical stanza, each paired with its Facebook group reference picture and numbered caption from `intake/D068/photo-captions.txt` (provenance in `content/sources/d068/intake-provenance-v001.json`), pinned by SHA-256 to the plan `art/plans/d068.json`. Stanza 8 maps to `intake/D068/010.jpg` by the Facebook read-back caption `#8` in `content/sources/d068/photo-captions.txt`; the intake caption's `#10` label for that photo is preserved, and stanza 10 maps to `010-2.jpg`. Selected versions are S001–S002 v004, S003 v003, S004 v003, S005–S006 v004, S007–S008 v003 and S009–S010 v004; candidate history is kept in the batch `candidate_history`. Independent exact-checksum reviews are in `art/reviews/d068-independent-review-b-v001.md` and `-c-v001.md`, with one record per image in `art/reviews/visual-reviews.json`; producer reports are kept separately as `art/reviews/d068-s*-producer-review-v*.md`. S001–S008 pass; S009 and S010 are published as captain-accepted skin-only residuals labelled historical, as disclosed in the batch `review_notice`. Publishing is not art approval: candidates remain unapproved and portraits are paused. Upload only D068 review derivatives with `node review-site/scripts/upload.mjs --daskam=68` before serialized Worker deployment.

## Dasakam 69

D069 replaces its awaiting-painting page with a reference-versus-candidate
comparison chapter. The [selected batch](../art/batches/d069-comparison-v004.json)
owns the stanza mappings, selected versions, checksums, review status and residual
disclosures; consult its `review_notice` and each row's `candidate_status` before
reviewing. Publication follows the review-only inspection rules above and does
not grant art approval.

## Dasakam 71

D071 replaces its awaiting-painting page with a reference-versus-candidate
comparison chapter. The [selected batch](../art/batches/d071-comparison-v006.json)
owns the stanza mappings, selected versions, checksums and review disclosures.
On the chapter page, open Studio details for the review notice and each stanza’s
Studio details for its candidate label and inspection status. For the full
residual disclosures, see `review_notice` and `matte.label` in the selected
batch. Follow the review-only inspection rules above when publishing. The
candidates remain unapproved.

## Dasakam 76

D076 replaces its awaiting-painting card with a landscape reference-versus-candidate
comparison chapter. The selected files, exact hashes, approval state, portrait
status, and image-specific findings and decisions are owned by
[the comparison batch](../art/batches/d076-comparison-v004.json); attempt history
is in [the candidate inventory](../art/batches/d076-candidate-versions-v004.json).
See [the source map](../content/sources/d076/reference-map.json) for caption
mapping and scene deviations, and [the frozen plan](../art/plans/d076.json)
for the canonical verse-led compositions. The batch links the preserved independent
reports; [the S003 producer sampling correction](../art/reviews/d076-s003-sampling-correction-v001.md)
explains the invalid skin sample without amending the original report or verdict.
Follow the [review-only publication rules](#build-and-publish); publishing is not
art approval.

## Dasakam 70

D070 is an unapproved reference-versus-candidate landscape comparison chapter.
The [comparison batch](../art/batches/d070-comparison-v003.json) owns the selected
versions, checksums, review status and residual disclosures; consult its
`review_notice` and each row's `candidate_status` before reviewing. The
[reference map](../content/sources/d070/reference-map.json) owns the photo-to-stanza
mapping and stanza 9 correction. The
[visual plan](../art/plans/d070.json) owns scene and character requirements.
The [comparison-copy provenance](../content/sources/d070/comparison-copy-provenance-v001.json)
records the initial v001 batch's intake copies, not the current selection.
Follow [Build and publish](#build-and-publish) for publication. Publishing does
not grant art approval.

## Dasakam 40

D040 contains ten source-mapped landscape candidates in `art/batches/d040-comparison-v001.json`. Each row binds its numbered intake reference and selected native candidate version by SHA-256, and `art/plans/d040.json` pins the same versions with their native 1672 × 941 dimensions. The visible cast binds to the vasudeva, nandagopan, infant-krishna, gopikas and gopas contracts and to a new provisional, chapter-scoped `putana` contract. That contract keeps one recognizable Putana across her flower-adorned disguise (S004–S007) and her fallen giant true form (S008–S009). The independent managed review in `art/reviews/visual-reviews.json` and `art/reviews/d040-*-managed-review-v001.md` passes all ten selected leads. Native repairs S008 v003 and S009 v002 supersede S008 v002 and S009 v001, both recorded as needs-fix because the giant's far arm rooted mid-torso instead of at the shoulder. Their earlier pass reports stay as history. After each repair, every other selected frame was re-opened against the final plan. Superseded trials S002 v001, S008 v001, S008 v002 and S009 v001 stay preserved locally and are not published. Upload only D040's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=40` before any serialized Worker deployment. With D040 added, the union holds 20 chapters, 209 stanza rows, 424 review media inputs and 215 selected generated images (69 historical, 146 individually inspected). Candidates remain unapproved, portraits are paused, and English translations are absent.

## Dasakam 31

D031 contains ten native landscape candidates paired with mapped intake photographs in `art/batches/d031-comparison-v001.json`. S009 is mapped to both source images, and the comparison keeps both references visible. The independent managed review in `art/reviews/visual-reviews.json` and `art/reviews/d031-*-managed-review-v001.md` passed S001–S003 v001 and recorded S004 v001, S005 v001, S006 v004, S007 v002, S008 v001, S009 v002 and S010 v001 as needs-fix (Bali identity break, broken pour path, inconsistent Trivikrama skin and cloned Devas, a forbidden peacock feather, cloned Deva soldiers, a youthful Prahlada resembling Vamana, and a duplicated inset with a modern-map globe). Native repairs S004 v002, S005 v002, S006 v005, S007 v004, S008 v002, S009 v003 and S010 v002 supersede them, and each passed a fresh full-frame and native-detail inspection. The earlier needs-fix reports stay as history, the superseded attempts stay preserved locally and are not published, and the rejected S007 v003 repair attempt was never selected. Images remain unapproved, portraits are paused, and no sourced English translation was available. Upload only D031's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=31` before any serialized Worker deployment. With D031 and D034 added, the union holds 22 chapters, 229 stanza rows, 465 review media inputs and 235 selected generated images (69 historical, 166 individually inspected).

## Dasakam 28

D028 contains ten reference-mapped landscape candidates in
`art/batches/d028-comparison-v001.json`. Stanza 2 shows all five mapped source
photos (002–006); photos 015–017 are preserved extras, not stanza references.
The selected S001 v003 corrects the prior v002 frame, where Shiva’s bare foot
met the bottom edge; both feet are now fully inside the native 1672 × 941 frame.
The selected S005 v003 is the one authorized repair for the tray-bearing deva’s
missing second arm; both hands now support the ornament tray. Selected S003 v003
and S004 v002 follow the documented Lakshmi and Indra scene direction. S004’s
tall multi-banded crown and Lakshmi’s thick bead-collar necklace remain disclosed
ornament observations. Dhanvantari S010 v002 is selected without the peacock
feather present in v001. Independent exact-checksum reports f (S001–S005) and h
(S006–S010) pass all ten selected images; the reports and one-per-image records
are in `art/reviews/`. Images remain unapproved, and the S004 observation does
not imply art approval. Sanskrit and IAST excerpts and caption provenance remain
under `content/sources/d028/`; caption commentary is separate from the absent
sourced English translations. Portraits are paused. Upload only D028's review
WebPs with `node review-site/scripts/upload.mjs --daskam=28` before serialized
Worker deployment.

## Dasakam 32

D032 contains ten native landscape candidates matched to the accepted stanza map
and the numbered captions preserved in `intake/D032/photo-captions.txt`. Stanzas
3 and 10 retain both mapped source photographs; photos 013–014 are preserved as
documentary extras and are not attributed to a stanza. Selected versions are
pinned in `art/batches/d032-comparison-v003.json`. The frozen plan
`art/plans/d032.json` keeps its earlier pins for all ten replaced versions,
because review records bind the plan's exact bytes.
S002 v008 and S003 v011 are the owner's final-nine selections of 26 Dec 2026
(`art/reviews/owner-final-nine-approval-20261226.md`), labelled historical and
uncertain after their toenail retouches; the other eight are the owner's
picture-board selections of 26 Dec 2026
(`art/reviews/owner-picture-board-approval-20261226.md`): S001 v007, S004
v003, S005 v008, S006 v006, S007 v006, S008 v006, S009 v006 and S010 v015. None
of those eight has a checksum-bound inspection record, so they are labelled
historical. `art/reviews/nara-repair-b-interim-v001.md` records open hand faults
in S008 v006 and S010 v015. The reviews below cover the versions selected before
that approval. Producer full-frame and detail inspections are
in `art/reviews/d032-s*-producer-review-v002.md` for S001 v005, S002 v001,
S003 v004, S004 v002, S005 v004, S006 v004, S007 v004 and S008 v003, and in
`art/reviews/d032-s009-landscape-v005-producer-review-v001.md` and
`art/reviews/d032-s010-landscape-v009-producer-review-v001.md` for S009 v005
and S010 v009. Independent exact-checksum reviews
`art/reviews/d032-independent-review-f.md`, `-g.md` and `-h.md` pass those ten
earlier selections against the final plan and contracts; their non-failing observations
(the disclosed S003 v004 gold floral patch, S009 v005 Matsya scale and gill band,
S010 v009 ornament) are recorded in the batch review notice. D032 remains
unapproved, portraits are paused, and sourced English translations are absent.
Upload only D032's WebP derivatives with
`node review-site/scripts/upload.mjs --daskam=32` before any serialized Worker
deployment. With D028 and D032 added, the union holds 28 chapters, 289 stanza rows, 591
review media inputs and 295 selected generated images.

## Dasakam 41

D041 contains ten source-mapped landscape candidates in `art/batches/d041-comparison-v001.json`, bound to the canonical Stotra Nidhi Sanskrit/IAST, accepted numbered photo map, and exact candidate checksums. Candidate history is listed in `art/batches/d041-candidate-versions-v001.json`; unselected needs-fix attempts remain local and are not visible alternates. Independent exact-checksum visual review must pass all ten selected images before publication. The candidates remain unapproved and portraits are paused. No sourced English verse translation is included; supplied captions remain separately attributed, and unrelated trailing text in caption #10 is preserved in raw intake but excluded from stanza commentary. Upload only D041's review WebP derivatives with `node review-site/scripts/upload.mjs --daskam=41` after the selected images have passing checksum-bound review evidence and the release bundle has been validated.

## Dasakam 46

D046 has ten landscape candidates mapped sequentially to captioned photos 001–010; photos 011–012 are preserved as extras and excluded from the scene mapping. The selected versions are S001 v009, S002 v011, S003 v006, S004 v008, S005 v006, S006 v007, S007 v008, S008 v008, S009 v004 and S010 v004, pinned in `art/batches/d046-comparison-v001.json`; the complete retained candidate history is in `art/batches/d046-candidate-versions-v001.json`. Producer inspections and measured skin patches are in `art/reviews/d046-s*-producer-review-v001.md`. S007 v008 discloses the measured tiny-witness skin readings after three repair attempts; Firstmate accepted the remaining warm-tan deviation for those miniature figures. S008 v008 changes the contained Hari skin from cyan-teal to deep matte blue. All ten current selections have independent exact-checksum passes recorded in `art/reviews/visual-reviews.json`. S001 v009's earlier needs-fix finding about Yashoda's hair touching the upper edge remains preserved verbatim; the fresh tiebreak passed the same exact candidate and treated the edge contact as ordinary full-bleed cropping because face and limbs remain inside. S007's independent reviewer c measured an asura arm patch R−B 136 and judged the tiny figures warm tan-brown at full and moderate enlargement. The comparison remains unapproved, portraits are paused, and no art approval is implied. Canonical Sanskrit and IAST are sourced from Stotra Nidhi; the supplied numbered captions are separately attributed commentary and preserved verbatim. Upload only D046's review WebP derivatives with `node review-site/scripts/upload.mjs --daskam=46` after independent review, release-bundle validation and deployment checks are complete.

## Dasakam 59

D059 contains ten native landscape comparison candidates in `art/batches/d059-comparison-v002.json`, one per canonical stanza, each paired with its Facebook group reference picture and the caption keyed `#1`–`#10` in `intake/D059/photo-captions.txt` (checksums in `content/sources/d059/intake-sha256.txt`), pinned by SHA-256 to the plan `art/plans/d059.json`. Selected versions are S001 v006, S002 v005, S003 v003, S004 v003, S005 v003, S006 v005, S007 v005, S008 v003, S009 v002 and S010 v005; `d059-comparison-v001.json` is superseded and candidate history is in `art/batches/d059-candidate-versions-v002.json`. Independent exact-checksum reviews are in `art/reviews/d059-independent-review-a.md`, `-b.md` and `-c.md`, with one record per image in `art/reviews/visual-reviews.json`. S003, S004, S006, S008 and S009 pass; S001, S002, S005, S007 and S010 are published as captain-accepted skin/forehead-only residuals labelled historical, as disclosed in the batch `review_notice`. Canonical Sanskrit and IAST are sourced from Stotra Nidhi; no English verse translation was supplied. Publishing is not art approval: candidates remain unapproved and portraits are paused. Upload only D059 review derivatives with `node review-site/scripts/upload.mjs --daskam=59` before serialized Worker deployment.

## Dasakam 60

D060 contains eleven native landscape comparison candidates in `art/batches/d060-comparison-v002.json`, one per canonical stanza, each paired with its Facebook group reference picture and the caption keyed `#1`–`#11` in `intake/D060/photo-captions.txt` (copied per `content/sources/d060/intake-copy-manifest.json`), pinned by SHA-256 to the plan `art/plans/d060.json`. Selected versions are S003 v005, S005 v003, S006 v004, S011 v003 and v002 for every other stanza; `d060-comparison-v001.json` is superseded. Independent exact-checksum reviews are in `art/reviews/d060-independent-review-a-v001.md` and `-b-v001.md`, with one record per image in `art/reviews/visual-reviews.json`. S003 and S006 (copper-orange gopika skin) and S011 (four visible toes on the raised foot) have independent needs-fix findings and are published as captain-accepted residuals labelled historical, as disclosed in the batch `review_notice`. Canonical Sanskrit and IAST are sourced from Stotra Nidhi; no English verse translation was supplied. Publishing is not art approval: candidates remain unapproved and portraits are paused. Upload only D060 review derivatives with `node review-site/scripts/upload.mjs --daskam=60` before serialized Worker deployment.

## Dasakam 61

D061 contains ten native landscape comparison candidates in `art/batches/d061-comparison-v001.json`, one per canonical stanza, each paired with its Facebook group reference picture and the caption keyed `#1`–`#10` in `intake/D061/photo-captions.txt` (copied per `content/sources/d061/intake-copy-manifest.json`), pinned by SHA-256 to the plan `art/plans/d061.json`. Selected versions are S001 v004, S002 v002, S003 v003, S004 v002, S005 v002, S006 v004, S007 v004, S008 v005, S009 v002 and S010 v002; candidate history is in `art/batches/d061-candidate-versions-v001.json`. Independent exact-checksum reviews are in `art/reviews/d061-independent-review-*-v001.md`, with one record per image in `art/reviews/visual-reviews.json`. S002, S004, S007, S009 and S010 pass; S001, S003, S005, S006 and S008 are published as captain-accepted skin-only or forehead-only residuals labelled historical, as disclosed in the batch `review_notice`. Publishing is not art approval: candidates remain unapproved and portraits are paused. Upload only D061 review derivatives with `node review-site/scripts/upload.mjs --daskam=61` before serialized Worker deployment.

## Dasakam 62

D062 contains ten stanza-specific landscape comparisons mapped to the accepted captioned references. Selected candidate versions are checksum-pinned in `art/batches/d062-comparison-v001.json`; superseded candidates and native provenance remain in the local version inventory. Fresh independent exact-checksum reviews of all ten selected candidates are recorded in `art/reviews/visual-reviews.json` against the frozen plan and character contracts; producer reviews remain separate. S005 scout a raised an extra-elder concern, and scout c’s tie-break review confirmed exactly two seated Brahmin elders. S006 v003 visibly retains a pale orange U-shaped forehead mark on youthful Krishna; this known deviation is disclosed in the frozen plan and candidate notice. S005’s mountain visage is a symbolic face integrated into Govardhana, not a second bodily Krishna. Canonical Sanskrit and IAST are sourced from Stotra Nidhi. The supplied numbered captions are attributed commentary, and no sourced English verse translation was supplied. Candidates remain unapproved; portrait production is paused. Upload only D062 review derivatives with `node review-site/scripts/upload.mjs --daskam=62` before serialized Worker deployment.

## Dasakam 55

D055 contains ten native landscape comparison candidates in `art/batches/d055-comparison-v016.json`, one per canonical stanza, each paired with its Facebook group reference picture and the caption keyed `#1`–`#10` in `intake/D055/photo-captions.txt`, pinned by SHA-256 to the plan `art/plans/d055.json`. Selected versions are S001 v008, S002 v005, S003 v005, S004 v005, S005 v004, S006 v002, S007 v008, S008 v009, S009 v006 and S010 v011; attempt history is in `art/batches/d055-candidate-versions-v019.json`. Independent review F (`art/reviews/d055-independent-review-f-v001.md`) passed S001, S002 and S004–S008, and review K (`art/reviews/d055-independent-review-k-v001.md`) passed S009, each as an exact-checksum pass recorded in `art/reviews/visual-reviews.json`. S003 v005 (captain decision `d055-final-call`, side-view-foot residual) and S010 v011 (captain decision `d055-s10-final-call`, orange-leaning witness skin) are published as captain-accepted residuals and labelled historical, not clean passes. Publishing is not art approval: candidates remain unapproved and portraits are paused. Upload only D055 review derivatives with `node review-site/scripts/upload.mjs --daskam=55` before the Worker deployment.

## Dasakam 56

D056 contains ten native landscape comparison candidates in `art/batches/d056-comparison-v001.json`, one per canonical stanza, each paired with its caption-mapped numbered Facebook group photo from `intake/D056/` and pinned by SHA-256 to the plan `art/plans/d056.json`. Selected versions are S001 v012, S002 v012, S003 v011, S004 v005, S005 v006, S006 v007, S007 v003, S008 v003, S009 v008 and S010 v002; candidate history is in `art/batches/d056-candidate-versions-v001.json`. Independent reviews E and G (`art/reviews/d056-independent-review-e.md`, `art/reviews/d056-independent-review-g.md`) passed nine selected exact checksums, with per-image records in `art/reviews/visual-reviews.json`. S002 v012 has an independent needs-fix for a visible palm gap (`art/reviews/d056-independent-review-j.md`); captain decision d056-s2-call A publishes it as a clap in motion with the gap disclosed in the batch `review_notice`. Publishing is not art approval: candidates remain unapproved and portraits are paused. Upload only D056 review derivatives with `node review-site/scripts/upload.mjs --daskam=56` before serialized Worker deployment.

## Dasakam 57

D057 replaces its awaiting-painting card with eleven stanza-mapped landscape comparisons in `art/batches/d057-comparison-v006.json`; selected versions and exact hashes are pinned there. Attempt history up to the earlier v005 batch is in `art/batches/d057-candidate-versions-v005.json`. S001 v007, S002 v004, S004 v005, S007 v004, S009 v004 and S011 v007 are the owner's picture-board selections of 26 Dec 2026 (`art/reviews/owner-picture-board-approval-20261226.md`): S002, S004 and S009 have exact-checksum passes, while S001 (pass with a clearance blocker for a four-toed raised foot), S007 (needs-human-review) and S011 (no record committed) are labelled historical. Independent Review E passed the eleven exact checksums selected before that approval, of which S003, S005, S006, S008 and S010 are still selected, against the final frozen plan; the report and per-image records are `art/reviews/d057-independent-review-e-v001.md` and `art/reviews/visual-reviews.json`. Producer measurements and candidate histories remain versioned in `art/batches/` and `art/reviews/`. Photo #4 depicts tug-of-war while S004 uses paired carries within the same playful game episode; photo #6 is ambiguous about the back-carry and S006 follows the verse-led plan. The staged caption file is `intake/D057/photo-captions-2026-11-27.txt`; its #4 and #6 entries agree with the reference map. Photo/stanza mismatches for #2, #6, #7, #10 and #11 remain disclosed. S009’s fist contacts the crown/top of Pralamba’s head, while the Sanskrit-led plan leaves the impact location open; this non-gory choice is disclosed. Canonical Sanskrit and IAST remain separate from the verbatim numbered Facebook captions. Candidates remain unapproved and portraits are paused. Upload only D057 review derivatives after exact-byte release-bundle validation.

## Dasakam 50

D050 contains ten native landscape comparison candidates in `art/batches/d050-comparison-v001.json`, one per canonical stanza, pinned by SHA-256 to the plan `art/plans/d050.json` and the reference map `content/sources/d050/reference-map.json`. Stanzas 1–4 and 6–9 are paired with their stanza-mapped Facebook group reference pictures (S008 shows two) and attributed captions from `intake/D050/photo-captions.txt`; S005 and S010 have no mapped photo or caption, use the canonical Sanskrit alone, and display “Commentary not yet available.” Selected versions are S001 v027, S002 v010, S003 v010, S004 v012, S005 v025, S006 v015, S007 v021, S008 v022, S009 v018 and S010 v016; attempt history is in `art/batches/d050-selection-v001.json` through `-v020.json`. Independent reviews H, I and L (`art/reviews/d050-independent-review-*-v001.md`) passed all ten selected exact checksums, recorded in `art/reviews/visual-reviews.json`. Candidates remain unapproved and portraits are paused. Upload only D050 review derivatives with `node review-site/scripts/upload.mjs --daskam=50` before the Worker deployment.

## Dasakam 51

D051 contains ten native landscape comparison candidates in `art/batches/d051-comparison-v018.json`, one per canonical stanza, each paired with its numbered Facebook group reference picture and caption from `intake/D051/photo-captions.txt` and pinned by SHA-256 to the plan `art/plans/d051.json`. Selected versions are S001 v006, S002 v009, S003 v003, S004 v014, S005 v004, S006 v016, S007 v005, S008 v003, S009 v004 and S010 v007; attempt history up to that batch is in `art/batches/d051-candidate-versions-v023.json`. Later unselected redraws of S002–S010 are recorded in `art/reviews/d051-vol4-redraw-set-v001.md`. Independent review G (`art/reviews/d051-independent-review-g-v001.md`) passed S001–S004 and S007–S010, and review H (`art/reviews/d051-independent-review-h-v001.md`) passed S005 v004. S006 v016 is published as the captain-accepted residual `d051-s6-call` (a small ochre forehead stroke on Krishna) and is labelled historical, not a clean pass. Candidates remain unapproved and portraits are paused. Upload only D051 review derivatives with `node review-site/scripts/upload.mjs --daskam=51` before the Worker deployment.

## Dasakam 53

D053 contains ten native landscape comparison candidates in `art/batches/d053-comparison-v015.json`, one per canonical stanza, each paired with its numbered Facebook group reference picture and caption from `intake/D053/photo-captions.txt` and pinned by SHA-256 to the plan `art/plans/d053.json`. Selected versions are S001 v008, S002 v007, S003 v020, S004 v016, S005 v008, S006 v005, S007 v012, S008 v011, S009 v007 and S010 v013; attempt history up to that batch is in `art/batches/d053-candidate-versions-v015.json`. Later unselected S006 redraws are recorded in `art/reviews/d053-s006-*.md`, with the latest tries, v043 and v044 in `art/reviews/d052-d054-followup-producer-review-v001.md`. Independent review E (`art/reviews/d053-independent-review-e-v001.md`) passed S001, S002 and S004–S009 as exact-checksum passes recorded in `art/reviews/visual-reviews.json`. S003 v020 (captain decision `forehead-marks-call`, faint companion forehead mark) and S010 v013 (captain decision `d053-s10-last-call`, one four-toed foot on each brother and warm-orange skin, needs-fix in independent review G) are published as captain-accepted residuals and labelled historical, not clean passes. Unselected S010 v015 and its review H findings stay as history. Other disclosed observations are kept in the batch review notice. Candidates remain unapproved and portraits are paused. Upload only D053 review derivatives with `node review-site/scripts/upload.mjs --daskam=53` before the Worker deployment.

## Dasakam 63

D063 contains ten native landscape comparison candidates in `art/batches/d063-comparison-v008.json`, matched to the ten numbered source photos and captions and pinned by SHA-256 to the final plan `art/plans/d063.json`. The selected versions are S001–S003 v005, S004–S005 v006, S006–S007 v004, S008–S009 v005 and S010 v004. Final independent exact-checksum reviews are in `art/reviews/d063-independent-review-*.md`, with one record per image in `art/reviews/visual-reviews.json`; producer observations are indexed in `art/reviews/d063-producer-review-index-v008.md`. Known deviations are disclosed in the plan and the batch `review_notice`. Canonical Sanskrit and IAST are sourced from Stotra Nidhi; no English verse translation was supplied. Candidates remain unapproved and portraits are paused. Upload only D063's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=63` before a serialized Worker deployment. With D063 added, the selection union contains 37 chapters, 381 stanza rows, 784 review media inputs and 387 generated selections (69 historical and 318 individually inspected). Recalculate these totals if main advances.

## Dasakam 64

D064 contains ten native landscape comparison candidates in `art/batches/d064-comparison-v001.json`, matched by SHA-256 to numbered source photos and captions 1–10 and pinned to the plan `art/plans/d064.json`. Numbered files 011–013 are uncaptioned reference extras and are not assigned to stanzas. The selected versions are S001–S002 v003, S003–S004 v004, S005–S007 v003, S008 v004 and S009–S010 v003; candidate history is listed in `art/batches/d064-candidate-versions-v001.json`. Final independent exact-checksum reviews k/l (`art/reviews/d064-independent-review-k.md` and `-l.md`) pass all ten selections, with one record per image in `art/reviews/visual-reviews.json`; producer reports are kept separately as `art/reviews/d064-s*-producer-review-v001.md`. Known deviations are disclosed in the plan and the batch `review_notice`. Canonical Sanskrit and IAST are sourced from Stotra Nidhi; no English verse translation was supplied. Candidates remain unapproved and portraits are paused. Upload only D064's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=64` before a serialized Worker deployment.

## Dasakam 65

D065 contains nine native landscape comparison candidates in `art/batches/d065-comparison-v001.json`, matched by SHA-256 to numbered source photos and captions 1–9 and pinned to the plan `art/plans/d065.json`. Numbered files 010–011 are unmapped text extras, so the chapter has nine stanza rows. The selected versions are S001–S002 v002, S003 v001, S004–S005 v002, S006 v001, S007–S008 v002 and S009 v003; candidate history is listed in `art/batches/d065-candidate-versions-v001.json`. Independent exact-checksum reviews are in `art/reviews/d065-independent-review-*.md`, with one record per image in `art/reviews/visual-reviews.json`; producer reports are kept separately as `art/reviews/d065-s*-producer-*.md`. Known deviations are disclosed in the batch `candidate_status`. Canonical Sanskrit and IAST are sourced from Stotra Nidhi; no English verse translation was supplied. Candidates remain unapproved and portraits are paused. Upload only D065's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=65` before a serialized Worker deployment. With D065 added, the selection union contains 38 chapters, 390 stanza rows, 802 review media inputs and 396 generated selections (69 historical and 327 individually inspected). Recalculate these totals if main advances.

## Dasakam 72

D072 contains twelve native landscape comparison candidates in `art/batches/d072-comparison-v001.json`, matched by SHA-256 to numbered source photos and captions 1–12 and pinned to the plan `art/plans/d072.json`. Photos 013–014 are unmapped extras. The selected versions are S001 v004, S002 v003, S003 v005, S004 v003, S005 v006, S006–S007 v007, S008 v003, S009–S010 v002, S011 v004 and S012 v003; candidate history is kept in the batch `candidate_history`. Independent exact-checksum reviews are in `art/reviews/d072-independent-review-stanzas-001-006-v001.md` and `-007-012-v001.md`, with one record per image in `art/reviews/visual-reviews.json`; producer reports are kept separately as `art/reviews/d072-s*-producer-review-v001.md`. Known S006–S008 uncertainties are disclosed in the batch `review_notice`. Canonical Sanskrit and IAST are sourced from Stotra Nidhi; no English verse translation was supplied. Candidates remain unapproved and portraits are paused. Upload only D072's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=72` before a serialized Worker deployment. With D072 added, the selection union contains 40 chapters, 412 stanza rows, 846 review media inputs and 418 generated selections (69 historical and 349 individually inspected). Recalculate these totals if main advances.

## Dasakam 73

D073 contains ten native landscape comparison candidates in `art/batches/d073-comparison-v006.json`, matched by SHA-256 to numbered source photos and captions 1–10 and pinned to the plan `art/plans/d073.json`. Four unnumbered text or lyric images are unmapped extras. The selected versions are S001–S003 v003, S004 v006, S005–S006 v005, S007–S008 v004, S009 v006 and S010 v003; candidate history is listed in `art/batches/d073-candidate-versions-v010.json`, and earlier comparison and inventory versions are kept as history. Independent exact-checksum reviews are in `art/reviews/d073-independent-review-{a,b,c}-v001.md`, with one record per image in `art/reviews/visual-reviews.json`; producer reports are kept separately as `art/reviews/d073-s*-producer*.md`. The active comparison cites `art/reviews/d073-plan-recheck-v001.md`, which carries those verdicts across a path-only plan correction for the warm-brown anchor; historical records keep the originally reviewed plan hash. S004, S005, S008 and S009 are captain-accepted skin residuals, disclosed in the batch `review_notice` and on their candidate cards. Canonical Sanskrit and IAST are sourced from Stotra Nidhi; no English verse translation was supplied. Candidates remain unapproved and portraits are paused. Upload only D073's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=73` before a serialized Worker deployment.

## Dasakam 74

D074 is an unapproved reference-versus-candidate landscape comparison chapter.
The [comparison batch](../art/batches/d074-comparison-v003.json) owns the stanza
mappings, selected versions, checksums, review status, source mismatches and
residual disclosures; consult its `review_notice` and each row's
`candidate_status` before reviewing. The [visual plan](../art/plans/d074.json)
owns scene and character requirements, and
[the intake-copy manifest](../content/sources/d074/intake-copy-manifest.json)
records the reference copies. Follow [Build and publish](#build-and-publish) for
publication. Publishing does not grant art approval.

## Dasakam 75

D075 is an unapproved reference-versus-candidate landscape comparison chapter.
The [comparison batch](../art/batches/d075-comparison-v001.json) owns the stanza
mappings, selected versions, checksums, review status, source mismatches and
residual disclosures; consult its `review_notice` and each row's
`candidate_status` before reviewing. The [visual plan](../art/plans/d075.json)
owns scene and character requirements, and
[the reference map](../content/sources/d075/reference-map.json) records the
photo-to-stanza mapping. Follow [Build and publish](#build-and-publish) for
publication. Publishing does not grant art approval.

## Dasakam 78

For D078's unapproved comparison chapter, consult the
[comparison batch](../art/batches/d078-comparison-v001.json) for selected versions,
checksums, `review_notice` and per-row `candidate_status`. The
[reference map](../content/sources/d078/reference-map.json) owns photo-to-stanza
mapping, and the [visual plan](../art/plans/d078.json) owns scene and character
requirements, subject to the versioned
[S010 correction](../art/reviews/d078-s010-correction-v001.md).
The [S002/S003 ruling](../art/reviews/d078-s002-s003-forehead-ruling-v001.md)
records Firstmate's forehead determinations without replacing the original
reports. Follow [Build and publish](#build-and-publish) for publication;
publishing does not grant art approval.

## Dasakam 81

For D081's unapproved comparison chapter, consult the
[comparison batch](../art/batches/d081-comparison-v001.json) for selected versions,
checksums, `review_notice` and per-row `candidate_status`. The
[reference map](../content/sources/d081/reference-map.json) owns photo-to-stanza
mapping, and the [visual plan](../art/plans/d081.json) owns scene and character
requirements, subject to the versioned `d081-sNNN-canonical-alignment-v001.md`
clarifications in [art/reviews/](../art/reviews/). Editorial heading overrides
live in [the chapter content](../content/daskams/d081.json); see the heading
rules in [Build and publish](#build-and-publish) for their precedence and the
publication procedure. Publishing does not grant art approval.

## Dasakam 82

For D082's unapproved comparison chapter, consult the
[comparison batch](../art/batches/d082-comparison-v001.json) for selected versions,
checksums, `review_notice` and per-row `candidate_status`. The
[reference map](../content/sources/d082/reference-map.json) owns photo-to-stanza
mapping, and the [visual plan](../art/plans/d082.json) owns scene and character
requirements, with an [S006 composition clarification](../art/reviews/d082-s006-composition-clarification-v001.md).
The [residual manifest](../art/reviews/d082-residual-manifest-v005.json) records
image-specific accepted findings; exact-image inspection evidence is indexed in
[the review registry](../art/reviews/visual-reviews.json). Follow
[Build and publish](#build-and-publish) for publication; publishing does not grant
art approval.

## Dasakam 83

See [comparison batch v003](../art/batches/d083-comparison-v003.json) for
the selected D083 landscapes, their unapproved status, disclosed residuals,
portrait status, and linked candidate-version inventory. The
[reference map](../content/sources/d083/reference-map.json) owns the stanza
mappings and unmapped source photos. Exact-image inspection outcomes and
supporting report paths are recorded in
[`visual-reviews.json`](../art/reviews/visual-reviews.json); match the selected
file and checksum, since earlier reports also cover superseded candidates.
See [Build and publish](#build-and-publish) for publication rules; publishing
does not grant art approval.

## Dasakam 85

D085 is an artwork comparison chapter. The active batch in the
[selection registry](selections.mjs) records the unapproved landscape candidates
and the disclosures shown in each card's Studio details. The
[D085 reference map](../content/sources/d085/reference-map.json) records the
Facebook photo and caption mappings.


## Dasakam 87

D087's reference-versus-candidate selection, review notice, and per-stanza disclosures are owned by [`art/batches/d087-comparison-v001.json`](../art/batches/d087-comparison-v001.json). That batch links the version inventory and exact-checksum review reports; its `candidate_status` fields supply each card's Studio details. See those disclosures for accepted residuals and disputed producer observations. All candidates remain unapproved; publishing does not grant art approval.

## Dasakam 90

D090 is an unapproved reference-versus-candidate landscape comparison chapter. The
[comparison batch](../art/batches/d090-comparison-v003.json) pins one candidate per
canonical stanza, the photo-to-stanza mapping, exact checksums, producer findings and
residual disclosures. The [version inventory](../art/batches/d090-candidate-versions-v002.json)
retains earlier attempts, while the [visual plan](../art/plans/d090.json) remains frozen.
Independent exact-checksum review v2 (`art/reviews/d090-independent-review-v2-v001.md`)
passes S003, S004, S009, S010 and S011; S001, S002, S005, S006, S007 and S008 keep
orange/copper skin after the repair round and are captain-accepted residuals under
`skin-forehead-standing-rule-20261129`, labelled historical rather than cleared.
S011 passed review, but the frozen plan omits its Krishna contract from `character_bible_bindings`;
the captain accepted that plan-binding gap on 2026-12-07, so S011 is a captain-accepted residual
labelled historical under `plan-binding-gap-d090-s011-20261207`.
The chapter keeps both unmapped Tamil text-page photos out of the scene rows. Portraits
remain paused; publishing does not grant art approval.

## Dasakam 92

D092 is an unapproved reference-versus-candidate landscape comparison chapter. The
[comparison batch](../art/batches/d092-comparison-v003.json) pins one candidate per
canonical stanza against numbered photos 001–010, with exact checksums and residual
disclosures. The [version inventory](../art/batches/d092-candidate-versions-v003.json)
lists the ten selected versions with their checksums, prompts and producer reviews; the
round-one leads are in `art/batches/d092-candidate-versions-v001.json` and
`art/batches/d092-candidate-versions-v002.json`. The [visual plan](../art/plans/d092.json)
remains frozen. Only S002, S005 and S008 are clean passes: independent exact-checksum
review v2 (`art/reviews/d092-independent-review-v2-v001.md`) passes S002 and S005, and
review C (`art/reviews/d092-independent-review-c-v001.md`) passes S008. Review C also
passes S010, but its R-B 143 is above the bound amendment's ~140 limit, so S010 is
disclosed as a captain-accepted skin residual. S001, S003, S004, S006, S007 and S009 keep
orange/copper skin after the repair round. All seven residuals are captain-accepted under
`skin-forehead-standing-rule-20261129` and labelled historical rather than cleared.
Captions #7 (Vaigai) and #8 (discernment assigned to Kali) differ from the Sanskrit, which
controls the scenes. Portraits remain paused; publishing does not grant art approval.

## Dasakam 93

D093 is an unapproved reference-versus-candidate landscape comparison chapter. The
[comparison batch](../art/batches/d093-comparison-v004.json) pins one candidate per
canonical stanza against numbered photos 001–010, with exact checksums and residual
disclosures. The [version inventory](../art/batches/d093-candidate-versions-v004.json)
lists every generated version with its checksum, prompt, reference arguments and producer
review; earlier inventories `art/batches/d093-candidate-versions-v001.json` to
`-v003.json` and batches `art/batches/d093-comparison-v001.json` to `-v003.json` stay as
history. The [visual plan](../art/plans/d093.json) remains frozen. Independent
exact-checksum reviews (`art/reviews/d093-independent-review-a-v001.md`,
`art/reviews/d093-independent-review-v002.md`) pass S001, S002, S004 and S005–S008.
S006 and S007 are nevertheless captain-accepted residuals under
`plan-binding-gap-d093-s006-s007-20261207` (captain decision 2026-12-07): the frozen plan
lists the `d093-pingala` and `d093-child` character-v001 contracts in `character_bible_refs`
but omits them from `character_bible_bindings`.
S003 v007 (`art/reviews/d093-independent-review-v003.md`) gains its breeze cue but
Bhattathiri's skin still reads orange/copper; S009 and S010 keep undisclosed forehead marks
on Narayana, and S010's raised palm is coral-pink rather than matte indigo-blue. These three
are captain-accepted residuals under `skin-forehead-standing-rule-20261129`. All five
residuals are labelled historical rather than cleared. Pictures 003, 004, 005 and 007 are Krishna collages or
scenes that do not show the stanza's teachers; their own captions map them, and the
canonical Sanskrit controls the scenes. Portraits remain paused; publishing does not grant
art approval.

## Dasakam 94

D094 contains ten native landscape comparison candidates in `art/batches/d094-comparison-v016.json`, matched by SHA-256 to numbered source photos and captions 1–10 and pinned to the final plan `art/plans/d094.json`. Photos 011–014 are unmapped extras. Selected versions are S001 v001, S002 v004, S003 v016, S004 v005, S005 v017, S006 v014, S007 v004, S008 v010, S009 v010 and S010 v006; full candidate history is in `art/batches/d094-candidate-versions-v016.json`. S004 v005 is the captain's pick (decision `d094-s4-captain-pick`); its independent exact-checksum review (`art/reviews/d094-s004-landscape-v005-independent-review-v001.md`) is needs-fix for copper-orange Bhattathiri skin, Brahma's jewel-set crowns, heavy ornaments and forehead marks, and Bhagwan's oversized crown, so it is published as a captain-accepted residual and labelled historical, not a clean pass. Unselected S004 v034 and its reviews stay as history. The other nine selected images passed fresh independent exact-checksum review under request d094-independent-review-v022m; the versioned reports and per-image records are in `art/reviews/`. S009 v010's compact medallion is approximately 16% of width by 42% of height; the independent reviewer could not confidently count every small deity toe tip at full size but observed no missing-toe defect and passed the candidate. Producer measurements and accepted deviations remain disclosed in candidate status, including S003 v016 samples up to R-B 120, S005 v017 up to R-B 138, S006 v014 and S008 v010 continuous blue deity palms, and S009 v010 Bhattathiri skin samples R-B 110–129. Art remains unapproved and portraits paused. Upload only D094's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=94` before a serialized Worker deployment.

## Dasakam 95

D095 contains ten native landscape comparison candidates in `art/batches/d095-comparison-v006.json`, matched by SHA-256 to numbered source photos and captions 1–10 and pinned to the plan `art/plans/d095.json`. Photos 011–014 are unmapped extras. The selected versions are S001 v007, S002 v002, S003 v006, S004 v003, S005 v007, S006 v004, S007 v003, S008 v005, S009 v003 and S010 v007; candidate history is listed in `art/batches/d095-candidate-versions-v006.json`. Independent exact-checksum reviews are in `art/reviews/d095-s*-independent-review-v001.md`, with one record per image in `art/reviews/visual-reviews.json`; producer reports are kept separately as `art/reviews/d095-s*-producer-review-*.md`. Known deviations are disclosed in the batch `candidate_status`. Canonical Sanskrit and IAST are sourced from Stotra Nidhi; no English verse translation was supplied. Candidates remain unapproved and portraits are paused. Upload only D095's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=95` before a serialized Worker deployment. With D095 added, the selection union contains 41 chapters, 422 stanza rows, 866 review media inputs and 428 generated selections (69 historical and 359 individually inspected). Recalculate these totals if main advances.

## Dasakam 99

D099 contains ten native landscape comparison candidates in `art/batches/d099-comparison-v001.json`, matched by SHA-256 to numbered source photos and captions 1–10 and pinned to the plan `art/plans/d099.json`. Selected versions and candidate history are listed in the batch and `art/batches/d099-candidate-versions-v001.json`. Independent exact-checksum reviews are in `art/reviews/d099-independent-review-*.md`, with one record per image in `art/reviews/visual-reviews.json`; producer reports are kept beside them as `art/reviews/d099-s*-producer-review-*.md`. The review status and known deviations are stated in the batch `review_notice`. Candidates remain unapproved; publishing is not art approval. Upload only D099's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=99` before a serialized Worker deployment.

## Dasakam 97

D097 contains ten native landscape comparison candidates in `art/batches/d097-comparison-v013.json`, one per canonical stanza, pinned by SHA-256 to the plan `art/plans/d097.json`. Photos 001, 002 and 006–010 pair with stanzas 1, 2 and 6–10; stanzas 3–5 have no mapped photo, and photos 003–005 and 011–014 remain unmapped extras. All supplied captions are empty, so English commentary is a studio paraphrase in `content/sources/d097/COMMENTRY.txt`. Selected versions and candidate history are listed in the batch and `art/batches/d097-candidate-versions-v013.json`. Independent exact-checksum review passed all ten selected versions under request d097-independent-review-v010 (`art/reviews/d097-independent-review-v010-*.md`), with one record per image in `art/reviews/visual-reviews.json` and earlier verdicts in `art/reviews/d097-visual-review-history-v001.json`; the S004 follow-up and known deviations are disclosed in the batch `review_notice`. Candidates remain unapproved; publishing is not art approval, and portraits are paused. Upload only D097's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=97` before a serialized Worker deployment.

## Dasakam 98

D098 contains eleven native 16:9 landscape comparison rows in `art/batches/d098-comparison-v004.json`, each mapped to its numbered source photograph and caption from `intake/D098/photo-captions.txt`, with image hashes pinned by SHA-256 and the batch bound to the plan `art/plans/d098.json` as recorded in its `review_notice`. Uncaptioned photos 012–017 remain preserved and unmapped. The chapter is an unapproved reference-versus-candidate comparison: publishing it is not art approval, no `art/approved/` entry exists for D098, and review status is recorded in the batch and `art/reviews/`. Upload only D098's WebP derivatives with `node review-site/scripts/upload.mjs --daskam=98` before a serialized Worker deployment.

## Dasakam 100

D100 contains eleven native landscape candidates in `art/batches/d100-comparison-v001.json`, paired to numbered source photos and captions 1–11 by SHA-256; photos 012–015 remain unmapped extras. Selected versions are S001 v012, S002 v003, S003–S004 v002, S005 v010, S006 v002, S007 v004, S008 v003, S009 v005, S010 v006 and S011 v014. All generated attempts, submitted prompts, reference arguments and checksums are inventoried in `art/batches/d100-candidate-versions-v001.json`. Producer reviews are recorded in versioned files under `art/reviews/`; selected S005 v010 and S010 v006 repair-review records are preserved as `producer_reviews` beside the matching exact-checksum rows in `art/reviews/visual-reviews.json`. Independent exact-checksum review passed all eleven selected versions: nine in `art/reviews/d100-independent-review-v007.md`, plus S007 v004 and S011 v014 in `art/reviews/d100-independent-review-v006.md`; the reviewer accepted S005’s paired halo-side curves as musical ornament. S001, S010 and S011 skin measurements are disclosed in their plans and producer reports; S011’s warm-brown face, neck, torso and arm patches measure R−B 124–131 and were judged natural brown by the independent reviewer. Canonical Sanskrit and IAST are sourced from Stotra Nidhi; no English verse translation was supplied. Candidates remain unapproved and portraits are paused. Upload only D100 review derivatives with `node review-site/scripts/upload.mjs --daskam=100` after exact-byte bundle validation.


## Dasakam 89

D089 contains ten 16:9 landscape candidates in `art/batches/d089-comparison-v003.json`, one for each canonical stanza, pinned by SHA-256 to `art/plans/d089.json` and the mapped source image hashes in `content/sources/d089/reference-map.json`. Reference pictures 1–10 are caption-confirmed to stanzas 1–10 by the numbered captions in `content/sources/d089/facebook-commentary.json`; the local references remain `intake/D089/001.jpg` for stanza 1 and `nostanza-01.jpg` to `nostanza-09.jpg` for stanzas 2–10. Selected versions are S001 v003, S002 v005, S003 v005, S004 v008, S005 v004, S006 v005, S007 v006, S008 v005, S009 v004 and S010 v005. All generated attempts are inventoried in `art/batches/d089-candidate-versions-v002.json`, and per-stanza status is in `art/batches/d089-candidate-status-v003.json`; producer reviews are versioned files under `art/reviews/`. Exact-checksum independent reviews A, C and D (`art/reviews/d089-independent-review-a-v001.md`, `-c-v001.md` and `-d-v001.md`) cover all ten selected images under request d089-independent-review-v003, with one record per image in `art/reviews/visual-reviews.json`. S001, S005, S009 and S010 pass. S002, S003, S004, S006, S007 and S008 retain image-specific skin or forehead residuals that the captain accepted under skin-forehead-standing-rule-20261129 after the repair round; those six are not cleared for final publication. The S003 review notes that the mapped Shiva-with-devotee reference differs from the planned Narada conversation; the candidate follows the canonical verse. An image-specific tiebreak is pending on a producer concern about two similar-looking right-side sages in S008. The comparison chapter replaces the awaiting-painting cards. All ten candidates remain unapproved; publishing is not art approval, and portrait production remains paused.
