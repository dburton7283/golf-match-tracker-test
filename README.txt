Golf Match Tracker — Version 1.0 Release Candidate 3 (RC3)
UAT package — not approved for production.

DEPLOYMENT
1. Back up UAT and DEV data on PC and phone before updating.
2. Extract this ZIP. Upload all nine individual files to the root of
   dburton7283/golf-match-tracker-test and commit to main.
   Retain the repository's Apache LICENSE and the included QR-LICENSE.txt.
   Do not upload this candidate to the DEV repository or a public production release.
3. GitHub Pages deploys automatically at the existing UAT URL:
   https://dburton7283.github.io/golf-match-tracker-test/
4. After deployment, refresh (Ctrl+F5 on PC); close and reopen the UAT app
   on mobile. A second reload may be necessary for the offline worker update.
   Verify the footer: Version 1.0 • RC3 • Scores saved on this device • TEST ENVIRONMENT.
   Do not clear shared site storage or uninstall DEV if an old version appears.

APPROVED CHANGES (17 UAT items)
GMT-001/002/003/004/005/006: Stable setup fields, focus new golfer name,
Player tees when available (otherwise first tee), prominent course handicap,
one-click Add Golfer, Handicap Index validation (54.0 max, one decimal;
plus handicap +2.3 is stored as -2.3 for calculations).
GMT-007/008: Invalid scores show a message and retain the prior score;
restore last screen, hole and scorecard side. Scores are saved on leaving
the score field or tapping +/-; start a new round explicitly to clear them.
GMT-009/010/011: Save Round to History from Scorecard or Leaderboard;
distinguish autosave from history, warn on incomplete rounds, label incomplete
records and update an existing saved round instead of duplicating it.
GMT-012: Full Backup / Restore Backup; full state export, UAT/DEV filename
label, backup preview and replacement warning. No new file-management features.
GMT-015: Changing date when there are scores offers Start New Round, Update
Current Round or Cancel. When imported groups exist, date correction requires
starting a new outing or canceling to avoid mismatched imports. Existing
course-change protection retained. Explicit Start New Round clears scores and
imports, retains setup and history, and uses today's date.
GMT-016/017/018/019: Only participating local golfers join consolidated
results; simplified configuration mismatch dialogs; warn/list missing scores
before QR/file sharing (review or share anyway); clear pasted text and status
after an import succeeds, fails, is a duplicate or is cancelled.

DATA AND LIMITATIONS
Storage key gmt-test-v1 and manifest identity remain unchanged on UAT.
The production/DEV storage key gmt-v1 is not modified by the UAT build.
Backup and QR schemas remain 1. Built-in courses and scoring formulas are
unchanged. RC3 introduces a stable round ID for History; legacy saved rounds
without IDs are matched by identical snapshots only, to avoid merging separate
rounds played on the same date. Older personal service workers may remove
unrelated offline caches; coexistence still requires device testing.
No personal data or test rounds are embedded. RC2's initial two blank slots,
zero handicaps, Player tees, default match and wagers are retained.

VALIDATION
JavaScript syntax checks and automated JavaScript-level regression scenarios
passed. Full browser/device regression remains required (the headless browser
executable was not available in the development workspace). Independent
handicap and wager verification, live QR scanning, offline operation,
upgrade/migration, documentation and soft release approval are still pending.
