# Nicolás Girón — Engineering Portfolio

[English](README.md) · [Español](README.es.md)

A data-driven, bilingual portfolio for a Systems Engineer and Software / AI Product Engineer based in Buenos Aires, Argentina. Built independently from the application repositories with React, TypeScript, Vite and Tailwind CSS.

## Run locally

Requires Node.js 22.12+ (validated with Node 24.18.0) and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Production output is a static `dist/` directory; no backend, database, API key or environment secret is required.

## Maintain the content

- `src/data/profile.ts`: identity, bilingual UI copy, experience, education, toolkit, ComercioPedidos stages, gallery and engineering metrics.
- `src/data/projects.ts`: typed project cards, categories, descriptions, stacks and verified links.
- `src/components/`: reusable project cards, external links and printable resume.
- `src/lib/assets.ts`: assets resolved against the Vite deployment base path.
- `public/projects/`: real application screenshots reused from the local project repositories.

English is the default. The EN/ES switch translates the interface, updates the document language/description and persists preference locally. No tracking or third-party font requests are used. The design respects reduced-motion preferences.

### Contact and resume

Professional contact: **nicolaseduardogiron@gmail.com**. The email is shown in the contact section and both resumes. UTN qualifications are listed in both languages: Data Networks Technician (2014) and PC Repair Technician (2013).

The downloadable English and Spanish PDFs are generated from the same TypeScript content as the website. `/?view=resume` opens the print layout in the saved language. Regenerate both PDFs after changing the content:

```sh
# Terminal 1
npm run dev -- --host 127.0.0.1 --port 4180 --strictPort
# Terminal 2 (Chrome must be installed)
npm run test:browser
```

Rebuild afterward so the PDFs in `dist/` are current. If Chrome is not installed, install it or adapt `channel` in the browser script to an installed Playwright Chromium browser.

## Engineering evidence

ComercioPedidos covers six stages: secure API contracts; resilient React/Expo clients; transactional inventory; AI drafting with deterministic validation; operational reporting; and Checkout Pro/payment evidence, followed by reproducible Docker Compose deployment, health probes, correlation IDs and rate limiting. The **189 backend tests** and **25 client-core tests** describe that application, not this portfolio's test suite. They are documented evidence from the source repository, not an assertion that those suites were re-run here.

Public demos are interactive showcases with sample data. Payment demonstrations are simulated and receipts are non-fiscal. The source repository contains the full implementation. RBAC/ITGC is an in-memory access-request API; actual account provisioning is not implemented. [`incident-triage-agent`](https://github.com/HiroNk11/incident-triage-agent) is publicly available, with 28 tests passing in CI across Python 3.11–3.13. Its deterministic offline evaluation verifies the agent/baseline pipeline; it does not measure LLM repair performance. RentaEquipos is labeled .NET 10 / EF Core 10 to match its current project files.

## Quality checks

```sh
npm run lint
npx tsc --noEmit
npm test
npm run build
npm run format:check
```

Vitest + React Testing Library cover section rendering, EN/ES translation and persistence, unsupported/storage-blocked preferences, project filtering, gallery selection, navigation, stage expansion, contact links and printable resume.

With the local server running on port 4180:

```sh
npm run test:browser
```

The Playwright/Chrome script checks both **1440×1080** and **375×812**, device scale factor 1. It tests project filters, mobile navigation, local images/anchors, PDF responses, console errors/warnings and axe WCAG A/AA rules in both languages. It writes `docs/browser-validation.json` and screenshots under `docs/screenshots/`. Automated axe checks supplement manual keyboard/layout review; they do not replace a full accessibility audit.

The script also regenerates the two one-page A4 resumes. Set `PORTFOLIO_URL` to use a different server URL. Stop the local Vite process with Ctrl+C when done.

## Deploy

### Vercel

Import this project, choose Vite, use `npm run build` and output directory `dist`. No environment variables are necessary for a root deployment.

### GitHub Pages — automatic deployment

Live site: [hironk11.github.io/portfolio-nicolas-giron](https://hironk11.github.io/portfolio-nicolas-giron/).

`.github/workflows/deploy.yml` builds and deploys the site on every push to `main`; it also supports a manual `workflow_dispatch` run. GitHub Pages uses **GitHub Actions** as its build source.

The workflow installs the lockfile with `npm ci`, builds on Node 20 (20.19+), sets `VITE_BASE_PATH=/portfolio-nicolas-giron/`, uploads `dist/` as the Pages artifact and deploys it with the official Pages actions. The deployment job has `pages: write` and `id-token: write`; source checkout uses read-only repository access. Deployments are serialized.

Vite imports Vitest configuration types without loading its runtime during builds. The local test/browser dependencies require newer Node versions, so continue using Node 24.18+ for the full local quality suite. Node 20 deployments install these dev dependencies with npm engine warnings, but do not execute the incompatible test tools. They run the TypeScript check and production build.

For a local build of the same project path:

```powershell
$env:VITE_BASE_PATH='/portfolio-nicolas-giron/'
npm run build
Remove-Item Env:VITE_BASE_PATH
```

On POSIX shells: `VITE_BASE_PATH=/portfolio-nicolas-giron/ npm run build`.

All local images, fonts, PDF links and Vite chunks use the configured base. No client-side router or server rewrite is required. The default base remains `/` for local development and root deployments such as Vercel.

Source repository: [HiroNk11/portfolio-nicolas-giron](https://github.com/HiroNk11/portfolio-nicolas-giron). Check the repository’s Actions tab for deployment status; no deployment secret is required.

## Visual evidence

- [Desktop — 1440×1080](docs/screenshots/portfolio-1440x1080.png)
- [Mobile — 375×812](docs/screenshots/portfolio-375x812.png)
- [Desktop case study](docs/screenshots/case-study-desktop.png)
- [Full desktop page](docs/screenshots/portfolio-1440-full.png)
- [Full mobile page](docs/screenshots/portfolio-375-full.png)

See [PROFILE_PUBLICATION_REPORT.md](PROFILE_PUBLICATION_REPORT.md) for the profile update and source publication. See [NIGHT_RUN_REPORT.md](NIGHT_RUN_REPORT.md) for checkpoint results, source decisions and recommended follow-up.

## FinOps / Costos

[Default-safe external services, offline operation and hosting limits / Proveedores externos, ejecución offline y límites de hosting](FINOPS.md).
