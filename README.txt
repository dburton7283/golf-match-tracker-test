Golf Match Tracker — Version 1.0 Release Candidate 2

For acceptance testing only. Deploy all nine files to golf-match-tracker-test, not the existing personal repository. Back up existing data on each device first. Keep the repository LICENSE and QR-LICENSE.txt.

RC2 uses gmt-test-v1 on the golf-match-tracker-test path and retains gmt-v1 elsewhere. It does not migrate or delete existing data. Offline caches use separate namespaces, and the RC2 worker only reads its own cache and removes obsolete caches in its own namespace. The older production worker may still remove unrelated caches; offline coexistence must be tested. Use a separate browser profile if necessary. RC2 has a distinct installation label; final production naming will be restored at release.

New installations retain the RC1 clean defaults. Scoring, QR and backup formats are unchanged. Refresh or close and reopen the test site after deployment and verify RC2 before entering data. Do not clear shared site storage. Browser/device acceptance testing remains required.
