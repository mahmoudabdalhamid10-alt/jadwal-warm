# jadwal-warm

Keeps the Jadwal site (https://jadwal-pnqh.onrender.com) awake during Egyptian daytime hours.

A Cloudflare Worker with a cron trigger pings `/healthz` every 5 minutes from 07:00 to 21:55 UTC
(09:00 to 23:55 Egypt time). Deployed by connecting this repo in the Cloudflare dashboard, so a push
here redeploys the Worker and its schedule.

Why: Render's free plan sleeps a web service after 15 idle minutes and takes ~50 seconds to wake,
which loses visitors who click through from an email. The workspace gets 750 free Render
instance-hours a month in total, so this is deliberately not 24/7 (an always-on service alone would
use ~730); the daytime window uses roughly 450.

Files:
- `worker.js` - the scheduled handler (one fetch of /healthz) plus a plain GET that reports the
  target's status, used for manual checks.
- `wrangler.toml` - worker name, entry point and the cron expression.
