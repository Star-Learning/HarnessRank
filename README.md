# HarnessRank

![HarnessRank social preview](public/og.png)

HarnessRank is an open-source discovery and intelligence platform for the DeepSeek Harness plugin ecosystem. It ranks plugins by momentum, quality, and compatibility instead of treating total GitHub stars as the whole story.

## Features

- Trending and complete ranking views with search, sorting, and filters
- Transparent 100-point Harness Score and Harness Momentum
- Category browsing and SEO-ready plugin detail pages
- Explicit compatibility states: compatible, previous version, broken, or not tested
- GitHub GraphQL crawler with pagination and incremental repository updates
- Daily snapshots for 7-day and 30-day growth calculations
- Optional DeepSeek-powered structured README summaries
- Anonymous plugin submission with GitHub validation and pending review
- Responsive interface with persistent light and dark themes
- Scheduled GitHub Actions for data synchronization and ranking updates
- Real 24-hour and 7-day star sparklines backed by hourly snapshots

## Screenshot

The social preview above reflects the product's developer-intelligence visual system. Run the project locally to explore the responsive ranking, category, detail, and submission surfaces.

## Architecture

```text
GitHub GraphQL + REST             DeepSeek API (optional)
          │                                │
          ▼                                ▼
  scripts/crawl.ts ─────────► scripts/generate-summary.ts
          │                                │
          └──────────────┬─────────────────┘
                         ▼
               Supabase PostgreSQL
          repositories / plugins / snapshots
          checks / summaries / submissions
                         │
                         ▼
                 Next.js application
        Trending / Ranking / Categories / Detail / Submit
```

The site reads Supabase through its HTTP API, which keeps the runtime compatible with edge and Cloudflare Worker deployments. When Supabase is not configured, the UI falls back to a representative local dataset. DeepSeek is optional; missing AI credentials never block the ranking.

## Getting started

Requirements: Node.js 22.13 or newer and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The site runs immediately with demo data. Add Supabase variables to use live records.

Useful checks:

```bash
npm run check
npm test
npm run build
```

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `GITHUB_TOKEN` | For data jobs | GitHub GraphQL and REST requests |
| `NEXT_PUBLIC_SUPABASE_URL` | For live data | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For public reads | Browser-safe Supabase key |
| `SUPABASE_SERVICE_ROLE_KEY` | For data jobs and submissions | Server-only write access |
| `DEEPSEEK_API_KEY` | Optional | README summary generation |
| `DEEPSEEK_BASE_URL` | Optional | Defaults to `https://api.deepseek.com` |
| `DEEPSEEK_MODEL` | Optional | Defaults to `deepseek-chat` |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical metadata origin |

Never expose the Supabase service role key or DeepSeek API key to client code.

## Database setup

1. Create a Supabase project.
2. Open the SQL editor and run [`supabase/migrations/202608230001_initial.sql`](supabase/migrations/202608230001_initial.sql).
3. Run [`supabase/migrations/202608240001_hourly_snapshots.sql`](supabase/migrations/202608240001_hourly_snapshots.sql) to enable hourly trend history.
4. Copy the project URL, anon key, and service role key into `.env.local`.
5. Run `npm run crawl` and `npm run snapshot` to populate the first repositories and trend point.

The migration creates repositories, plugins, daily snapshots, compatibility checks, AI summaries, and pending submissions. Public tables use row-level security; scheduled jobs write with the service role.

## Crawler

```bash
npm run crawl
```

The crawler searches `topic:dsh-plugin` through GitHub GraphQL, follows cursors, upserts repository metadata, fetches README and activity signals through REST, classifies plugins, and calculates an initial score. Repositories whose `pushed_at` value has not changed receive a lightweight metadata sync without reprocessing their README.

Set `CRAWLER_MAX_PAGES` to cap a development run. The default is 10 pages (up to 500 repositories).

## Snapshots and ranking

```bash
npm run snapshot
npm run ranking
```

The sync workflow stores a snapshot every hour before recalculating rankings. The interface uses these real observations for its 24-hour and 7-day sparklines; it never fabricates missing history. Two completed hourly runs are required before the first line appears. The ranking job still selects historical star counts at or before 7 and 30 days for its normalized growth rates.

Harness Score weights:

- Growth 25%
- Activity 20%
- Compatibility 20%
- Documentation 10%
- Community 10%
- Plugin completeness 10%
- Basic repository security hygiene 5%

Harness Momentum weights growth 35%, commit activity 20%, compatibility 20%, community 15%, and plugin freshness 10%.

## AI summaries

```bash
npm run summary
```

Only plugins without a summary, or whose README SHA changed, are sent to DeepSeek. Output is constrained to a structured purpose, capabilities, target users, strengths, and cautions. Without `DEEPSEEK_API_KEY`, the command exits successfully and reports that summaries are unavailable.

## Scheduled updates

- `.github/workflows/sync-github.yml` crawls GitHub, saves a snapshot, and recalculates rankings at minute 17 of every hour.
- `.github/workflows/daily-ranking.yml` refreshes changed AI summaries daily.

For a Cloudflare deployment, keep the scheduler in GitHub Actions and let the Cloudflare application read the resulting Supabase records. Add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as GitHub repository secrets. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the Cloudflare application's variables, then redeploy. GitHub provides `GITHUB_TOKEN` automatically to Actions. Scheduled Actions may start a few minutes after the exact cron minute during busy periods.

## Deployment

The repository includes the Sites/Vite deployment adapter in `vite.config.ts` and `.openai/hosting.json`. For other platforms, provide the same environment variables and run `npm run build`. Set `NEXT_PUBLIC_SITE_URL` to the production origin so canonical and social metadata are absolute.

## Contributing

Issues and pull requests are welcome. Keep scoring changes transparent and include tests showing how the revised rule affects representative plugins. Do not label the basic repository hygiene check as a security audit.

## Roadmap

- Automated compatibility smoke tests and history
- Plugin comparison and AI recommendations
- Star and growth history charts
- Similar-plugin discovery and category rankings
- Natural-language plugin discovery

## License

[MIT](LICENSE)
