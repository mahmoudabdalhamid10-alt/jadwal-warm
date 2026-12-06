# jadwal-warm

Keeps the Jadwal site (https://jadwal-pnqh.onrender.com) awake during Egyptian daytime hours.
GitHub's scheduled workflow pings `/healthz` every 5 minutes from 09:00 to 23:55 Egypt time.

Why: Render's free plan sleeps a web service after 15 idle minutes and takes ~50 seconds to wake,
which loses visitors who click through from an email. The workspace gets 750 free instance-hours a
month in total, so this is deliberately not 24/7 (an always-on service alone would use ~730).
