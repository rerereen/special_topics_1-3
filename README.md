# Pangasinan Heritage Digital Showcase

A mobile-first, static-exportable heritage website and Atomic Design component library built with React and the Next.js 14 App Router.

> **Prototype content:** destination descriptions are drafts with user-supplied reference links. The supplied photographs' locations, original sources, credits, and permissions must be verified before publication; a reference link alone does not grant reuse rights.
>
> **Version warning:** Next.js 14 is pinned because the activity requires it. Vercel's May 2026 security notice lists all Next.js 14.x releases as affected and recommends moving to a patched Next.js 15.5.18 or 16.2.6 release. Treat this as a coursework prototype, not a production deployment, until the framework is upgraded and reviewed.

## Requirements

- Node.js 18.17 or newer (use a maintained LTS release)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Useful routes:

- `/` — Pangasinan destination showcase
- `/components/` — live component catalogue and visual previews
- `/manual/` — rendered Atomic Design System Manual
- `/report/` — rendered Framework Selection Report

To use port 8080 instead, run `npm run dev -- --port 8080` and open
[http://localhost:8080](http://localhost:8080). In VS Code, install the
dependencies first, then select **Next.js: start on port 8080** in Run and
Debug and press F5; it starts the server and opens Chrome when the server
reports its address. If Node.js was just installed, restart VS Code so it can
find `npm`. If port 8080 is already occupied, check the terminal for the
actual port Next.js selects.

## Build and static deployment

```bash
npm run lint
npm run build
```

The static site is generated in `out/`. Upload the contents of that folder to a static host. For a local production preview, serve `out/` with any static file server; for example, if Python is installed:

```bash
python -m http.server 8000 --directory out
```

Next.js 14's static export does not require a Next.js server at runtime. Static export does not remove the need to keep the build toolchain patched; follow the version warning above before any public release.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the static
export when changes are pushed to `main`, or when started manually from the
Actions tab. It uses the repository name from GitHub Actions to set Next.js's
`basePath` for project sites (for example, `/repository-name`) and leaves it
empty for an `owner.github.io` site. Next.js links and local image assets are
prefixed for the project subpath; routes are exported as folders with
`index.html`.

To enable deployment, push this project to GitHub, then select **Settings →
Pages → Build and deployment → GitHub Actions**. The first deployment can also
be started from the workflow's **Run workflow** button. The published address
is shown in the workflow's `github-pages` environment.

To check a project-site export locally, set `GITHUB_REPOSITORY` to an
`owner/repository-name` value before building, then inspect `out/` for the
repository-prefixed URLs:

```powershell
$env:GITHUB_REPOSITORY = "owner/repository-name"
npm run build
```

## Lighthouse audit

Run Lighthouse on the published GitHub Pages URL after deployment for an audit
of the production site. In Chrome, open the URL, open DevTools, select
**Lighthouse**, choose **Navigation** and the required categories, then select
**Analyze page load**. Save the generated report and submit its URL, tested
page, run date, device mode, and the actual category scores (Performance,
Accessibility, Best Practices, and SEO). For command-line output, install
Lighthouse globally or use `npx lighthouse <deployed-url> --view`; the HTML
report contains the scores and audit details. Do not substitute local-build
scores for the deployed-site audit.

## Reuse and extend components

1. Start with tokens and atoms in `components/atoms/`.
2. Combine atoms into purpose-specific molecules in `components/molecules/`.
3. Use organisms for complete page sections in `components/organisms/`.
4. Compose shared layouts in `components/templates/`; route-level compositions live in `components/pages/` and `app/`.
5. Add or edit destination records and their image/alt text in `data/heritage-sites.ts`; the supplied files are in `app/assets/`. Keep unverified text labeled until an authoritative source and image rights are recorded.
6. Add styles using the shared CSS variables in `app/globals.css`; retain visible focus indicators, semantic HTML, and the existing mobile-first breakpoints.

`/components/` renders representative examples from every level. The detailed usage, responsive behavior, and source references are in `documentation/Atomic-Design-System-Manual.html` and the `/manual/` route.

## Assignment documents

The printable source documents and generated PDFs are in `report/` and `documentation/`:

- `report/Framework-Selection-Report.html`
- `report/Framework-Selection-Report.pdf`
- `documentation/Atomic-Design-System-Manual.html`
- `documentation/Atomic-Design-System-Manual.pdf`

If you edit either HTML document, open it in a browser and use **Print → Save as PDF** to refresh its PDF. The project pages `/report/` and `/manual/` are the corresponding rendered, in-app versions.
