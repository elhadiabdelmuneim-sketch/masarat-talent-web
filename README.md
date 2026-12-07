# Masarat Talent website

The public website for Masarat Talent Limited, [masaratalent.com](https://masaratalent.com).
Built with React and Vite. It is a static site: there is no server to run.

## Pages

| Address | Page | Notes |
| --- | --- | --- |
| `/` | Home | Positioning, example shortlist, how it works, pilot offer |
| `/employers` | For employers | Pilot terms and the talent request form |
| `/talent` | For job seekers | How it works and the sign-up form |
| `/about` | About | Founder story, values, timeline |
| `/contact` | Contact | Email, LinkedIn, common questions |
| `/privacy` | Privacy notice | Draft. Have it reviewed before relying on it |
| `/demo` | (old address) | Sends visitors to `/talent` |

## Where to change things

- **Company facts** (email, LinkedIn, registration number, form addresses): `src/site.js`
- **Page text**: one file per page in `src/pages/`
- **Colours, fonts and shared building blocks**: `src/index.css`
- **Styles of one page or component**: the `.css` file next to it, such as
  `src/pages/Home.css` or `src/components/Navbar.css`
- **Logo, favicon, link-preview image**: `src/assets/` and `public/`

## The two forms

**Job seekers (`/talent`)** posts the profile as JSON to the AWS intake service.
The address is set in `src/site.js` and can be replaced with the
`VITE_TALENT_API_URL` setting. The form shows a confirmation only when the service
accepts the profile. If the service fails or does not answer, the visitor is told
that the profile could not be confirmed and is given the email address.

**Employers (`/employers`)** has no service behind it yet. The form prepares an
email to `hello@masaratalent.com` for the visitor to send, with a copy button as a
fallback. To send requests directly instead, build a service that accepts a JSON
`POST` and set `VITE_EMPLOYER_API_URL` to its address. Nothing else needs to change.

Neither form stores a record of the visitor's consent. If you need that record,
add it to the intake service.

## Run it on your computer

```bash
npm install
npm run dev
```

## Build it

```bash
npm run build
```

The finished site is written to the `dist` folder.

## Publish it on Cloudflare Pages

**By upload (how the site is published today):** open the Pages project, choose
**Create a new deployment**, pick the production environment, and upload the
`dist` folder or a zip of what is inside it. `index.html` must be at the top level
of what you upload.

**From GitHub:** a project connected to this repository builds on every push with
build command `npm run build` and output folder `dist`. A project created by
upload cannot be switched to GitHub later, so this needs a new Pages project.

`public/_headers` sets security headers and `public/_redirects` handles the old
`/demo` address. Do not add a `404.html` file: without one, Cloudflare Pages
serves the site for every address, which the page links rely on.

## Settings

All optional. Set them before `npm run build`.

| Setting | Purpose |
| --- | --- |
| `VITE_TALENT_API_URL` | Address of the job-seeker intake service |
| `VITE_EMPLOYER_API_URL` | Address of an employer request service. Empty means "prepare an email" |

Three more settings exist only to build a private preview that runs from a
sub-folder and never sends a form: `VITE_ROUTER=memory`, `VITE_PREVIEW=1` and
`VITE_BASE=./`.
