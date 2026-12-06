# Comparison-guide futon PR clicks

Cloudflare Pages Production binding: Workers Analytics Engine, variable `PR_CLICKS`, dataset `laundry_pr_clicks`. Keep Workers on its Free plan. Do not enable Function logging or a paid plan for this feature. The only Function route is `POST /api/futon-pr-click`; preview hosts cannot record events. The browser never waits on measurement before opening the original Rakuten URL.

For the period being reviewed, query the Cloudflare Analytics Engine SQL API with an account-scoped read token (Account Analytics: Read). Do not put that token in this repository or in the website. Use an exclusive end date after the last day being reviewed; the timestamps below are UTC equivalents of 00:00 JST.

```sql
SELECT SUM(_sample_interval) AS clicks
FROM laundry_pr_clicks
WHERE index1 = 'guide_futon_pr'
  AND timestamp >= toDateTime('2026-12-06 15:00:00')
  AND timestamp < toDateTime('2027-01-03 15:00:00')
```

Start counting only from the verified production rollout. These are browser click events, not unique people, visits, Rakuten orders, or confirmed revenue. Privacy opt-outs and some browsers or blockers reduce coverage.
