# DiabolicalBench Landing Page

Static Vite, React, and TypeScript implementation of the DiabolicalBench public landing page.

The benchmark is represented as 13 languages with 40 questions per language, for 520 total questions. The included trace
tables preserve trace shape but substitute Lord of the Rings references for the original benchmark datapoints.

## Requirements

Install Node.js first. Use the current LTS line, preferably Node.js 20 or newer. npm is included with the standard Node.js installer.

## Local Development

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## Production Check

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

This project is configured for GitHub Pages through `.github/workflows/deploy.yml`.

1. Create a GitHub repository.
2. Push this repo to GitHub on the `main` branch.
3. In the GitHub repo, open `Settings` -> `Pages`.
4. Under `Build and deployment`, set `Source` to `GitHub Actions`.
5. The deploy workflow will run on every push to `main`.

## Updating Content

- Leaderboard rows: `src/data/leaderboard.ts`
- Benchmark summary, scoring, difficulty, and failure modes: `src/data/benchmarkSummary.ts`
- Featured trace explorer data: `src/data/featuredTrace.ts`
- Trace catalog: `src/data/traceCatalog.ts`
- Public substituted examples: `src/data/questionExamples.ts`

The app intentionally renders substituted display data only. Do not import or expose raw trace text, raw trace JSON, or original benchmark datapoints in page components.
