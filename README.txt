Golf Match Tracker — Version 1.0 Release Candidate 7 (RC7)
January 1, 2027 — UAT only; not approved for production.

DEPLOYMENT AND REAL UPDATE TEST
1. Keep the RC6 ZIP as recovery baseline. Full Backup both devices.
   Leave UAT phone OPEN on RC6 online. Retain the incomplete group
   (Steve hole 1 missing) from the RC6 provisional leaderboard test if
   possible; record data, settings and current position.
2. Extract this ZIP. Upload all nine files to the root of
   dburton7283/golf-match-tracker-test and commit to main. Retain Apache
   LICENSE, QR-LICENSE.txt and previously installed icon files.
   Do not upload this package to DEV or production.
3. Wait for GitHub Pages deployment; verify PC RC7:
   https://dburton7283.github.io/golf-match-tracker-test/
4. On the phone still running RC6, tap Check for Updates at the footer.
   Wait until "New version available. Update when ready." appears.
   A gold Update Application button should appear beside/below the check
   button, with the same action at the top. Do NOT scroll to the top;
   tap the footer action. No forced reload before user choice.
5. Verify RC7 header/footer, retained local/imported scores, History and
   settings. Check for Updates again; expect "Your application is up to
   date." No Update Application button when there is no new release.
6. If Pages has not propagated, wait/retry online. Record notification
   behavior before closing and reopening as a fallback. Never clear
   browser/site storage or uninstall either application. Run the
   focused RC7 UAT checklist.

CHANGES FROM RC6
GMT-026 — Incomplete golfer indicator (local and combined leaderboards).
  An emphasized amber asterisk appears next to the golfer's name if
  that golfer has any missing hole score in the selected round format.
  A legend immediately below the table explains it:
  "* Missing one or more hole scores."
  An opponent with all scores entered is not marked, even when that
  match is provisional. Multiple incomplete golfers are marked
  independently by unique ID, including duplicate names. Blank unnamed
  local setup slots are not marked. The asterisk and legend disappear
  automatically as scores are corrected. No change to calculations,
  sorting, match completion, archive rules, or underlying data.
GMT-027 — Explicit update status.
  Checking for updates…
  Your application is up to date.
  New version available. Update when ready.
  No internet connection. Unable to check for updates.
  Unable to check for updates. Please try again.
  Downloading status retained; a ready update notification takes priority.
  Joining a background check with a manual request shows the outcome.
  Updates still require the user's choice to reload an open application.

RETAINED
RC6's UAT-specific icon and permanent Golf UAT name, two update controls,
provisional results wording, RC5 compact match tables and scroll retention,
Administration, History, strict validation, sharing/backup and offline
operation. Existing launcher metadata may stay cached; in-app release
header/footer are authoritative for testing. Do not uninstall to force
an icon change. Storage keys, UAT URL, manifest id and icons, QR/backup
schema 1, course data and scoring algorithms remain unchanged. No personal
scores or test records are embedded in this package.

VALIDATION
34 app logic scenarios, 4 service worker simulations, 5 update
notification/action scenarios passed. Included RC6-to-RC7 data migration,
local and imported missing-score indicators, duplicate names, nine-hole
and repeated-nine modes, completion, status success/failure and no forced
reload. Syntax, data/scoring source parity, manifest, icons, and ZIP
integrity verified. Physical phone UAT is still required. No production
deployment has been performed.
