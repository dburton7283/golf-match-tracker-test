Golf Match Tracker — Version 1.0 Release Candidate 5 (RC5)
January 1, 2027 — UAT package, not approved for production.

DEPLOYMENT / FIRST RC4 -> RC5 UPDATE TEST
1. Keep the validated RC4 ZIP as the rollback/recovery baseline. Use
   Administration > Backup & Restore > Full Backup on both UAT devices.
   Keep the UAT phone app OPEN on RC4 with the existing test outing.
2. Extract this ZIP. Upload all nine individual files to the root of
   dburton7283/golf-match-tracker-test and commit to main.
   Retain the repository's Apache LICENSE and the included QR-LICENSE.txt.
   Do not upload to the DEV repository or a production release.
3. Wait for GitHub Pages deployment to succeed. Verify RC5 on the PC:
   https://dburton7283.github.io/golf-match-tracker-test/
4. While the RC4 phone app is still open and online, tap Check for Updates.
   Wait for the new worker to install. If the app is scrolled to its
   footer, scroll to the top to see:
     "A newer version is ready. Your saved scores will be kept."
   The application must remain on RC4 until the user reloads or reopens.
   Choose Reload to Update only when ready. Verify header UAT · RC5
   and footer Version 1.0 • RC5 • Scores saved on this device • TEST ENVIRONMENT.
5. Verify current scores, imported groups, History, settings and backups.
   If the update check finishes without discovering a new version, give
   GitHub Pages time to propagate and retry online. If necessary, close
   and reopen the app after recording the notification test result.
   Never clear site storage or reinstall DEV to update UAT.
6. Run the focused RC5 UAT checklist; explicit approval is required before
   promoting any release to production.

CHANGES FROM RC4
GMT-020 — Scorecard horizontal scroll position retention.
  Remembers separate horizontal positions for First 9, Second 9 and All 18,
  across navigation, refresh, and normal app close/reopen. The combined
  read-only Scorecard has its own position and retains open/closed state.
  A new round or a destructive course/format change resets positions;
  RC4 data upgrades without a scroll preference and begins at the left.
  Positions are stored as scroll offsets scoped to the current round;
  a major change in screen orientation/font size or table width may
  adjust which hole is visible. The browser clamps the saved offset to
  the available content.
GMT-021 — Compact match-result tables.
  Individual and combined summaries label the first column Match, with
  1st 9, 2nd 9 and Total (9 Holes for a nine-hole round).
  On mobile the five columns share the available width; name cells can
  wrap, cell padding is reduced and existing font size and status arrows
  are maintained. Very narrow screens can still scroll if necessary.
  Detailed hole-by-hole handicap tables remain unchanged.
GMT-022 — Prominent provisional-results warning.
  Individual and combined leaderboards display an amber warning with
  PROVISIONAL RESULTS and explanatory text until results are complete;
  existing completed status, match counts and calculation rules remain.

RC4 FEATURES RETAINED
Administration consolidation; strict score validation; session resume;
date/course safeguards; History and full backup/restore; original group
QR/file import/export, duplicate prevention and incomplete-score warnings;
cross-group matches; online updates and offline operation.
The UAT URL, manifest identity, storage keys (gmt-test-v1 / gmt-v1), QR and
backup schema 1, built-in course settings and all scoring algorithms are
unchanged. Only optional view preferences have been added. No test rounds
or personal data are embedded.

VALIDATION
23 carried-forward and 5 new app logic scenarios passed (28 total).
Four simulated service worker scenarios and a simulated RC4-to-RC5 update
notification scenario passed. Syntax and ZIP integrity checks passed.
Actual phone layout, scrolling and migration notification must be tested;
the Chromium binary is not available in the development workspace.
RC4 is the tested recovery baseline. RC5 is not yet a production release.
