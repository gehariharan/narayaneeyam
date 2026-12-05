# D079 reference map checksum reconciliation v001

The independent reviews recorded SHA-256 `f21a9415351aa9cfcd4f06f896820e5d518fbde23f6e66ac32e5768a0b433fd1` for the production copy of `content/sources/d079/reference-map.json`. The current file at that path binds to SHA-256 `53210ad20cf2b464305dd4b749d24bb6524a1d771f4841e62d5c6773482520cc` in the visual review registry.

Comparison of the parsed maps confirmed that all 12 image entries match in stanza number, role, intake path, and photo SHA-256. Both maps list stanzas 1–12 as primary references and have an empty `missing_stanzas` list. The byte difference is in the `missing_stanzas_reason` wording. The dated `facebook_file` and `posted` fields match across both copies.
