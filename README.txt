Golf Match Tracker — Version 1.0 Release Candidate 6 (RC6)
January 1, 2027 — UAT package; not approved for production.

DEPLOYMENT / RC5 -> RC6 UPGRADE
1. Keep RC5 ZIP as recovery baseline. Make a Full Backup on both test
   devices (Administration > Backup & Restore). Record current scores,
   imported groups, and History. Leave the phone running RC5 online.
2. Extract this ZIP. Upload all nine individual files to the root of
   dburton7283/golf-match-tracker-test and commit to main.
   Retain the repository's Apache LICENSE and QR-LICENSE.txt.
   The two new UAT icon names are intentional; leave the existing icon
   files in the repository for older home-screen installations.
   Do not deploy this UAT package to DEV or production.
3. Wait for GitHub Pages deployment. Check that PC header and footer show
   RC6 at https://dburton7283.github.io/golf-match-tracker-test/
4. On the phone still running RC5, select Check for Updates. RC5 still
   has Reload to Update at the top; use that existing button to upgrade.
   Alternatively, close and reopen after recording the notification.
5. Verify the header UAT · RC6 and footer RC6 / TEST ENVIRONMENT.
   Verify all current scores, imported scores, History, view and settings.
   Do not clear browser/site storage or uninstall either application.
6. Use the focused RC6 UAT checklist. The new Update Application button
   becomes visible only when an actual newer release is ready; it will
   not appear after a successful check when RC6 is already current.

CHANGES FROM RC5
GMT-023 — Update Application wording and direct action from footer.
  Both the top banner and footer use the same Update Application action.
  The footer button appears alongside Check for Updates only when a newer
  controlling service worker is ready. Neither background checking nor
  notification forces a reload. Explicit user selection blurs any active
  input, captures scorecard scroll position, saves, and reloads.
  Ready status remains visible if an update check completes asynchronously
  or the connection goes offline after a newer version is ready.
  The new button can be verified end-to-end on the next UAT deployment;
  the RC5-to-RC6 upgrade uses RC5's previous button.
GMT-024 — Distinct test application icon.
  Permanent short name Golf UAT; the icon has a conspicuous gold UAT
  label. New filenames: golf-uat-icon-192.png and golf-uat-icon-512.png.
  Both manifest and apple-touch-icon reference the new assets. Launcher
  metadata may stay cached in an existing Android installation, including
  the old Golf RC2 name. This does not mean RC6 is not installed.
  Keep the installed app and data intact; check the in-app release.
  A new installation can verify the new icon; do not uninstall the
  existing app for this test. DEV's icon and environment are unchanged.
GMT-025 — Provisional leaderboard clarification.
  Missing scores — winnings include only completed 9-hole and 18-hole
  results. A nine-hole round instead references completed 9-hole results.
  No changes to match completion, handicap or payout calculations.

RC5 FEATURES RETAINED
Compact match summary, separate Scorecard horizontal scroll positions,
amber provisional warning, consolidated Administration navigation,
strict score validation, date/course safeguards, History, full backup
and restore, QR/file sharing and group consolidation, offline operation.
UAT/DEV storage keys (gmt-test-v1 / gmt-v1), UAT URL, manifest id, scope,
start_url, group and backup schema 1 remain unchanged. No personal
scores or test rounds are embedded.

DEVELOPMENT VERIFICATION
30 simulated app logic scenarios, 4 service worker scenarios and
4 update notification/action scenarios passed. These include migration
from actual RC5 serialized state and local/imported scores and History,
provisional wording for both formats, and no forced reload.
Icon images at the required dimensions, ZIP integrity and syntax checked.
Actual mobile layout, Android launcher metadata, and RC6-to-newer update
interaction require phone UAT. No deployment has been performed here.
