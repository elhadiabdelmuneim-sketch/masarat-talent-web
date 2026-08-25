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

## Environments
- **Production**: main branch → masaratalent.com (AWS Amplify)
- **Staging**: staging branch → staging.d34v8vppa5bc99.amplifyapp.com (separate Amplify
  environment)
- **Rule**: always branch off staging, open PRs into staging, never commit or push
  directly to main. Production deploys only happen by deliberately merging staging → main.

## Common Development Commands
npm install       - install deps
npm run dev       - vite dev server
npm run build     - production build -> dist/
npm run preview   - preview the production build locally

Deploy is automatic via Amplify (amplify.yml): on push, Amplify runs npm install then
npm run build and serves dist/. There is no manual deploy step — pushing to the
connected branch IS the deploy.

## Project Structure
src/
  main.jsx        - entry point
  App.jsx         - router — 4 routes: / (Home), /demo (Demo), /about (About), /contact (Contact)
  components/     - shared layout: Navbar, Footer
  pages/          - Home, Demo, About, Contact — each page pairs a .jsx with its own .css
  assets/         - images

## External Integrations
- **Candidate intake (Demo.jsx)**: POSTs the candidate intake form (full name, email,
  skills, location, work authorization, salary expectation, years of experience, English
  level A2–C2, CV link) directly to API Gateway:
  https://88fovdccta.execute-api.us-east-1.amazonaws.com/intake. No env var indirection
  currently — the URL is hardcoded in Demo.jsx.
- **Current fallback behavior**: if the /intake request fails, the UI still shows a
  success message to the candidate (masking the failure) rather than an error state. This
  looks intentional (protects UX on a live intake form) — confirm with the founder before
  changing it, don't silently "fix" it into an error state.
- The Lambda functions, Bedrock Agent (MERQ5SCE8X), and the rest of the AWS backend are
  NOT in this repository. Do not create backend files here assuming they belong in this
  repo.

## Coding Conventions
- Functional components + hooks only (no class components)
- Keep the intake form's required-field list (isValid() in Demo.jsx) in sync with
  whatever the /intake Lambda actually validates — these can silently drift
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
