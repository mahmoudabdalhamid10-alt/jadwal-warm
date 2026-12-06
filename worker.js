// Keeps the Jadwal site warm during Egyptian daytime hours.
// Render's free plan sleeps a web service after 15 idle minutes and takes ~50s to
// wake, which loses visitors arriving from email. The cron in wrangler.toml pings
// /healthz every 5 minutes from 07:00 to 21:55 UTC (09:00-23:55 Egypt time), so the
// workspace's 750 free Render instance-hours are not spent on 24/7 uptime.
const TARGET = "https://jadwal-pnqh.onrender.com/healthz";

export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(
      fetch(TARGET, { cf: { cacheTtl: 0 } })
        .then((r) => console.log("ping", r.status))
        .catch((e) => console.log("ping failed", String(e)))
    );
  },
  async fetch() {
    const r = await fetch(TARGET);
    return new Response("warm target status: " + r.status + "\n", {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
