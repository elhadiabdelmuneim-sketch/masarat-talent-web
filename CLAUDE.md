# CLAUDE.md — masarat-talent-web

## Identity & Context
Masarat Talent Limited is an AI-powered talent marketplace connecting displaced African
professionals (nursing, engineering, IT, finance, admin — all fields) with remote-first
roles in the GCC, USA, and Europe, via a **Prepare → Match → Place** model. Registered in
Kigali, Rwanda (REG-2026-757135). Solo-founder operated. This repository is the **public
marketing/demo frontend** at masaratalent.com — it is not the whole platform.

**Brand rule (non-negotiable):** never use "BridgeWork Africa" anywhere in code, copy,
comments, or commit messages. Use "Masarat Talent" or "Masarat Talent Limited" exclusively.

## Business Domain — read before touching matching/scoring logic
This app's copy and forms reference platform concepts that live server-side, not in this
repo. Do not invent or alter these values without explicit instruction:
- **TRI gate**: candidate readiness threshold, ≥75.0
- **MCF**: match scoring for candidate–employer fit
- **P-Risk**: placement risk, target ≤0.15
- **SLA targets**: <30 days time-to-hire; 90-day candidate replacement guarantee

## Tech Stack (confirmed from this repo)
- React 18.2 + Vite 5.1, react-router-dom 6.22 for client-side routing
- No TypeScript, no test framework, no lint config currently set up — do not assume
  Jest/Vitest/ESLint exist; ask before adding tooling
- Plain CSS per component/page (co-located .css files), no CSS framework
- Shared styles (fonts, colours, buttons, steps, label-and-value rows) live in
  src/index.css; anything that belongs to one page or component stays in its own .css file
- Font: Overpass, self-hosted through the @fontsource-variable/overpass package — no
  outside font service

## Environments
- **Production**: main branch → masaratalent.com (AWS Amplify)
- **Staging**: staging branch → staging.d34v8vppa5bc99.amplifyapp.com (separate Amplify
  environment)
- **Rule**: always branch off staging, open PRs into staging, never commit or push
  directly to main. Production deploys only happen by deliberately merging staging → main.
- **Hosting note (December 2026)**: masaratalent.com is currently served from Cloudflare
  (a static-files project under Workers & Pages) by uploading the built dist/ folder
  (see README.md). Check with the founder whether the two Amplify environments above
  are still active before relying on them.

## Common Development Commands
npm install       - install deps
npm run dev       - vite dev server
npm run build     - production build -> dist/ (builds the site, then writes one HTML file
                    per page with that page's title, description and full text)
npm run preview   - preview the production build locally

Deploy is automatic via Amplify (amplify.yml): on push, Amplify runs npm install then
npm run build and serves dist/. There is no manual deploy step — pushing to the
connected branch IS the deploy.

## Project Structure
src/
  main.jsx        - entry point (loads index.css first, chooses the router, then takes over
                    the page text written by the build, or draws the app when there is none)
  App.jsx         - routes — 6 pages: / (Home), /employers (Employers), /talent (Talent),
                    /about (About), /contact (Contact), /privacy (Privacy); /demo redirects
                    to /talent; any other address shows NotFound
  render-pages.jsx - used only by the build: draws one page to HTML
  site.js         - company facts and form addresses used across the site
  structuredData.js - company facts in the schema.org format, built from site.js; the
                    build writes them into the home page for search engines
  pageMeta.js     - title and description of every page; read by the pages and by the build
  index.css       - shared styles: fonts, colours, base text, buttons, steps, rows
  components/     - Navbar, Footer, PageHead, Arrow, Chip, EmployerRequestForm,
                    TalentSignupForm (the two forms share Forms.css)
  hooks/          - usePageMeta: tab title, description and canonical address per page
  pages/          - Home, Employers, Talent, About, Contact, Privacy, NotFound — a page
                    with styles of its own pairs its .jsx with a .css file
  assets/         - images
public/           - favicon, link-preview image, robots.txt, sitemap.xml, _headers, _redirects
scripts/
  write-pages.mjs - last step of npm run build: writes one HTML file per page
                    (employers.html, talent.html, ...) and 404.html into dist/, each with
                    the page's own title, description and full text. Every page address
                    then opens directly on a static host, and search engines and AI
                    assistants can read the page without running its script. A new page
                    needs an entry in src/pageMeta.js, a route in App.jsx and a line in
                    public/sitemap.xml.
vite.config.js    - the usual Vite settings; nothing page-specific

## External Integrations
- **Candidate intake (components/TalentSignupForm.jsx, shown on /talent)**: POSTs the
  candidate intake form (full name, email, skills, location, work authorization, salary
  expectation, years of experience, English level A2–C2, CV link — same field names as
  before) directly to API Gateway:
  https://88fovdccta.execute-api.us-east-1.amazonaws.com/intake. The address is set in
  src/site.js and can be replaced at build time with VITE_TALENT_API_URL.
- **Failure behavior (changed in version 2, December 2026)**: if the /intake request
  fails or does not answer, the form tells the candidate that the profile could not be
  confirmed and gives the email address. Before version 2 the UI showed a success message
  even when the request failed. The founder confirmed this change on 6 December 2026.
  Confirm with the founder before changing it in either direction.
- **Employer requests (components/EmployerRequestForm.jsx, shown on /employers)**: no
  backend yet. The form prepares an email to hello@masaratalent.com for the visitor to
  send. Setting VITE_EMPLOYER_API_URL makes it POST the request as JSON instead; that
  service belongs on the AWS side, not in this repo.
- The Lambda functions, Bedrock Agent (MERQ5SCE8X), and the rest of the AWS backend are
  NOT in this repository. Do not create backend files here assuming they belong in this
  repo.

## Coding Conventions
- Functional components + hooks only (no class components)
- Keep the intake form's required-field list (the `required` fields in
  components/TalentSignupForm.jsx) in sync with whatever the /intake Lambda actually
  validates — these can silently drift
- Match the existing styling approach (co-located component CSS) rather than introducing a
  new pattern (Tailwind, CSS-in-JS, etc.) without discussion

## Cognitive Workflow
1. Read before writing. This repo is small — check App.jsx, the relevant page, and
   its .css before assuming structure.
2. Staging first, always. Confirm which branch you're on before any change that touches
   build output or deploy.
3. Don't guess business logic. TRI/MCF/P-Risk formulas, SLA numbers, and fee structures
   live in the founder's operational docs, not this repo — ask rather than approximate.
4. Don't reintroduce removed cost. No OpenSearch Serverless, no backend infra additions
   from this repo — infra changes go through the AWS/CDK side, not the frontend repo.
