Golf Match Tracker — Version 1.0 Release Candidate 8 (RC8)
January 1, 2027 — UAT only.

GMT-028 — Clarify the Round Setup actions.
The gold button now reads "Enter Scores →" whether a round is active
or not. The gray "Start New Round" button still warns before clearing
existing scores and imported groups. Cancel keeps the existing outing.
Saved History, golfers, handicap inputs, tees, wagers, and course data
are retained by Start New Round. No scoring or match calculation changes.

Upload all nine extracted files to dburton7283/golf-match-tracker-test
(main branch/root). Keep LICENSE and any earlier icon files. Do not
upload to production. Use Check for Updates, then Update Application.
Verify the RC8 footer. On Round Setup, observe both button labels.
With disposable current scores, Enter Scores must preserve them.
Cancel Start New Round; verify no change. Confirm Start New Round only
when safe to clear current test scores and imports. Verify History.
No full UAT rerun is required unless a problem is discovered.

Automated: 35 app scenarios, 4 worker scenarios and 5 update scenarios
passed, including the RC7-to-RC8 update and current data persistence.
Manual approval remains pending. Production 1.0 remains deployed.
