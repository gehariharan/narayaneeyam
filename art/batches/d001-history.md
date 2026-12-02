# D001 publication and preserved drafts

The explicit selection in `review-site/selections.mjs` is authoritative for
publication; the highest manifest version number is not a publication signal.
This note records lifecycle labels separately so checksum-bound historical JSON
files and reviewed image bytes remain unchanged.

| File | Lifecycle | Publication meaning |
| --- | --- | --- |
| `d001-comparison-v002.json` | Published selection | The review-site builder selects this exact manifest, SHA-256 `0e41ef0f695edb8391876b798711cb3a3ff76424a514b1e7171b024f61845c3a`. Artwork remains unapproved. |
| `d001-comparison-v003.json` | Superseded intermediate draft; not published | Preserved pending-review draft, SHA-256 `47faecf8773621690cf80e7c5a6a13bc19caf5c16d5995e7a30d0b107759527c`; superseded by the published v002 selection despite its higher version number. |
| `d001-candidate-status-v001.json` | Superseded intermediate draft; not published | Records earlier candidates and a former v002 checksum, `ba2deb5246c255a1f980a7afd70b97ab6b8dad29d40a1dbe665516a2d79775b6`. That checksum does not resolve to the current v002 file. This is a historical pin, not a valid contract for current publication; the former manifest bytes are not available among these checked-in files. |
| `d001-candidate-status-v002.json` | Superseded intermediate draft; not published | Pins the preserved v003 draft, not the published selection; its pending-review statements describe that intermediate state. |
| `d001-candidate-status-v003.json` | Current status snapshot; not a publication selector | Pins the published v002 checksum and records the final captain-accepted residuals. Earlier `candidate_status` observations are retained as history; each selection's `status` records the resulting disposition. |

The published rework selects S001 v005, S002 v007, S005 v007 and S006 v005.
S003, S004 and S007–S010 retain their existing image selections. All historical
candidates, manifests and status snapshots are preserved; none of these lifecycle
labels grants art approval or changes an existing checksum contract.
