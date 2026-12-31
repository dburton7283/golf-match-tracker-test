Golf Match Tracker — Version 1.0 Release Candidate 4 (RC4)
UAT package — not approved for production.

DEPLOYMENT / MIGRATION
1. Back up UAT and DEV data on PC and phone before updating. RC3: Backup tab.
2. Extract this ZIP. Upload all nine individual files to the root of
   dburton7283/golf-match-tracker-test and commit to main.
   Retain the repository's Apache LICENSE and the included QR-LICENSE.txt.
   Do not upload this candidate to the DEV repository or a production release.
3. Wait for the GitHub Pages deployment to succeed. Open the UAT URL:
   https://dburton7283.github.io/golf-match-tracker-test/
4. PC: refresh. Phone: open the UAT URL while connected; close and reopen
   the UAT shortcut. Verify header UAT · RC4 and footer:
   Version 1.0 • RC4 • Scores saved on this device • TEST ENVIRONMENT.
   If an RC3 worker is still controlling the phone on this first transition,
   open https://dburton7283.github.io/golf-match-tracker-test/?refresh=RC4
   in its usual browser, then close and reopen the installed app.
   Do not clear site storage, uninstall DEV, or start a new round merely
   to refresh the release. Stop and investigate if RC3 remains.
5. Once RC4 is loaded, use Check for Updates at the footer if needed.
   An online launch requests the deployed page rather than always serving
   the cached page. The worker also checks for updates on launch, on return
   to the app and on reconnection. If a newer worker is ready during use,
   choose Reload to Update when ready. Reload preserves saved data.
   Offline, the worker serves the last successfully installed release.
   The installed shortcut's label may take time to refresh to Golf UAT.

CHANGES FROM RC3
- Seven main tabs: Round Setup, Enter Scores, Scorecard, Matches,
  Leaderboard, Group Sharing, Administration.
  Administration contains Courses, History, Backup & Restore.
  Saves to History still navigate to History; existing views and data persist.
- Score validation: both entry screens accept whole numbers 1–20.
  Invalid text, negative numbers, decimals and values outside the range
  display an error and retain the prior score; intentionally blank clears
  a score. Numeric keyboard on supported devices. Enter commits once.
- Repeat-nine active hole and scorecard selection: preserve saved session
  across reload (including Front Nine Twice hole 12 / 3 B).
- Partial sharing: order Cancel, Review Scorecard, Share Anyway.
  Recipient sees missing golfer/hole details for both initial imports and
  replacements and can cancel or explicitly Import Anyway.
  Existing provisional accounting and group replacement rules remain.
- Explicit UAT marker in the header and stable Golf UAT manifest name.
  Versioned offline cache, network-first online navigation, cache-bypassing
  update check, complete-shell verification, scoped cache cleanup, manual
  Check for Updates and non-disruptive reload prompt.

CARRIED FORWARD
RC3 setup/handicap validation, autosave, History, date/course protection,
backup/restore, group mismatch/duplicates/cleanup, cross-group matches,
and provisional results. Scoring formulas and course data unchanged.
Storage keys gmt-test-v1 and gmt-v1, existing UAT URL, manifest identity,
backup and QR schema 1 retained. No personal data embedded.
An online version check cannot force GitHub Pages to deploy new files or
force an older worker to update while offline. Device UAT is required.

VALIDATION
23 automated app logic scenarios and 4 simulated service worker scenarios
passed, including RC3 regression. JavaScript syntax checks passed.
The development workspace's Chromium executable is unavailable, so no
real-browser, Android, installed shortcut, camera, or offline device test
was performed. Complete the accompanying RC4 UAT checklist before soft
production release. Independent scoring/handicap verification remains a
release gate if not already completed.
