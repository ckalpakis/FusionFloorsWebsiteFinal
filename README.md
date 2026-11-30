# Local Service Site Starter

A config-driven Next.js template for local-trade business sites (concrete,
roofing, landscaping, junk removal, etc.) — the pattern agencies like
SiteRabbits use to produce many client sites fast from one component set.

## How it's structured

- `config/site.config.ts` — every piece of business-specific content: name,
  phone, services, FAQ, gallery, form options. **This is the only file you
  should need to edit to stand up a new client.**
- `components/` — the reusable sections (Hero, About, ServicesGrid,
  VideoGallery, WorkGallery, FAQAccordion, QuoteForm, Header, Footer). They
  read from `site.config.ts`, never hardcode copy.
- `app/` — thin pages (`/`, `/about`, `/services`, `/work`, `/contact`) that
  assemble the components. Add real routing/anchors as the site grows.
- `app/api/quote/route.ts` — quote form handler. Validates the submission,
  drops honeypot hits, rate-limits, and emails the lead. See "Lead email"
  below.
- `lib/lead-mailer.ts` — server-only `LeadMailer` class. Builds the message
  and sends it over SMTP with nodemailer. Never imported into client
  components — `server-only` enforces that at build time.
- `lib/attribution.ts` + `components/AttributionCapture.tsx` — captures
  UTM params and Google/Meta click IDs on landing, persists them through
  the visit, and includes them in the lead email.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in SMTP credentials, see below
npm run dev
```

Then drop real assets into `public/images` and `public/videos`, and fill in
`config/site.config.ts` with the client's actual content.

## Lead email

Every quote form posts to `/api/quote`. The handler validates the fields,
silently drops the honeypot, and emails the request over SMTP
(`lib/lead-mailer.ts`). Mail is sent with nodemailer so a normal Gmail
account and an app password are enough — the domain's DNS does not have
to be changed, and nothing is sent to a CRM.

The message includes the form name, the page URL, every field, and any
campaign attribution captured on landing. Reply-To is the visitor's email.
The From address is `SMTP_USER`. The form does not show a success message
unless the email was accepted.

| Variable | Required | Default |
| --- | --- | --- |
| `SMTP_HOST` | No | `smtp.gmail.com` |
| `SMTP_PORT` | No | `465` (implicit TLS). Set `587` for STARTTLS. |
| `SMTP_USER` | Yes | The sending mailbox, and the From address. |
| `SMTP_PASS` | Yes | App password for `SMTP_USER`. |
| `LEAD_EMAIL_TO` | No | Business email in `config/site.config.ts` (`fusionfloorsff@gmail.com`). Comma-separated addresses are all delivered. |

Gmail setup:

1. Turn on 2-Step Verification for the sending Google account.
2. Create an app password (Google Account → Security → App passwords).
3. Set `SMTP_USER` to that account's address and `SMTP_PASS` to the app
   password. Leave host and port at the defaults.
4. Put the same variables in the Vercel project settings. `LEAD_EMAIL_TO`
   can stay empty to deliver to `fusionfloorsff@gmail.com`.

Image uploads on the quote form are attached when they are images, at most
5 files, and at most 5 MB each. Anything else is named in the email and
left off, so a bad attachment does not drop the lead.

## Using this with Claude Code

1. **Clone this folder per client.** Point Claude Code at it and say
   "update site.config.ts for [business name], a [trade] in [city], with
   these services: ...". That alone gets you 80% of a working site.
2. **Do a real design pass — don't ship the placeholder look.** Ask Claude
   Code to pick a palette and typeface pairing specific to this trade and
   region — a roofer in Phoenix and a landscaper in Maine shouldn't end up
   with the same accent color. Otherwise every site you make will look
   like a reskin of the last one, which is the exact trap agencies like
   this fall into.

   This copy of the template has already had that pass done for Fusion
   Floors: `accent: #00B8FF` (fixed brand cyan), cool concrete neutrals
   built to sit under it, and Barlow Condensed / IBM Plex Sans in place
   of the stock Anton / Inter. See the comments in `tailwind.config.ts`.

   One rule that came out of it and should carry to any client whose
   accent is a bright mid-tone: **a bright accent is not a text color on
   light backgrounds.** `#00B8FF` on the light section background is
   ~2.1:1 — well under WCAG AA. So there's a second token,
   `accent-ink`, that's the same hue driven dark enough to read as copy
   (~6:1). Accent on dark sections, `accent-ink` on light ones, and text
   sitting on a solid accent fill is `ink`, not `paper`.
3. **Ask for real photo/video assets** or generate/source placeholders —
   the layout is built assuming a hero video and 3–8 jobsite photos.
4. **Set the SMTP variables** — walk through "Lead email" above. The form
   stays dark until `SMTP_USER` and `SMTP_PASS` are set; it will not pretend
   a request was delivered.
5. **Deploy** — `vercel deploy` or connect the repo to Cloudflare Pages.
   Set the same env vars from `.env.local` in your hosting provider's
   dashboard — they won't come along automatically.

## What's deliberately NOT included

- A CMS. For a handful of client sites, editing `site.config.ts` directly
  is faster than standing up a headless CMS. Add one only once you're
  managing dozens of these and need non-developers editing content.
- Real design tokens. See point 2 above — that's the one step you
  shouldn't skip per client.
