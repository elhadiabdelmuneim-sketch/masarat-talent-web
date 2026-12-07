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
- **Page titles and descriptions** (browser tab, search results, link previews):
  `src/pageMeta.js`. The home page title is the company name followed by
  `SITE_TAGLINE` from the same file
- **Company details that search engines read** (name, city, founder, LinkedIn):
  `src/site.js`. The build writes them into the home page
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

The build has three steps, all run by that one command. It builds the site, builds a
copy of the app that the build itself can run, and then `scripts/write-pages.mjs`
writes one HTML file per page (`employers.html`, `talent.html` and so on) and a
`404.html`. Each file carries that page's own title, description and full text.

Because of these files:

- every page address opens directly on any static host;
- each page has its own link preview;
- search engines and AI assistants can read a page without running its script.

When a page opens in a browser, the app takes over the text that is already there, so
nothing is drawn twice. Page text is still written in one place only: the page's file
in `src/pages/`.

A new page needs an entry in `src/pageMeta.js`, a route in `src/App.jsx` and a line in
`public/sitemap.xml`.

## Publish it on Cloudflare

**By upload (how the site is published today):** open the site's project under
Workers & Pages, choose **New deployment**, and upload the `dist` folder or a zip of
what is inside it. `index.html` must be at the top level of what you upload.

**From GitHub:** a Cloudflare project connected to this repository can build the
site itself, with build command `npm run build` and output folder `dist`.

`public/_headers` sets security headers and `public/_redirects` sends the old
`/demo` address to `/talent` on hosts that read those files. On hosts that do not,
`demo.html` opens the site, which then moves the visitor to `/talent`.

Cloudflare's **Email Address Obfuscation** setting is on by default. It rewrites email
addresses in a page as it serves it, which would hide the address from search engines
and AI assistants. The page files wrap the page text in Cloudflare's `email_off`
comments, so the pages are served as built whatever that setting says.

## Settings

All optional. Set them before `npm run build`.

| Setting | Purpose |
| --- | --- |
| `VITE_TALENT_API_URL` | Address of the job-seeker intake service |
| `VITE_EMPLOYER_API_URL` | Address of an employer request service. Empty means "prepare an email" |

Three more settings exist only to build a private preview that runs from a
sub-folder and never sends a form: `VITE_ROUTER=memory`, `VITE_PREVIEW=1` and
`VITE_BASE=./`.
