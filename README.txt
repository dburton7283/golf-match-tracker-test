Golf Match Tracker — Version 1.0 Release Candidate 1

Based on v2.2.8 Revision 1. For acceptance testing only; do not replace the live production site yet.

Back up existing data on each device. Extract all nine files into a separate test website directory served over HTTPS or localhost. Use a separate browser profile or origin to test first-time startup; existing browser storage is intentionally preserved.

New installations start with two unnamed golfer slots, zero handicap defaults, no scores, no history, no selected matches, and no imported groups. Built-in Gold Mountain courses and default wagers are retained. Enter names and actual handicap indexes before starting a round.

Existing storage key gmt-v1, backup schema 1, QR schema and scoring logic are unchanged. Cache version updated. QR-LICENSE.txt must be retained. Public application license and final release documentation remain to be decided.
