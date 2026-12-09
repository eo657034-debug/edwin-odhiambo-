# Edwin Odhiambo — Portfolio

A responsive portfolio built with Next.js App Router, React, TypeScript and CSS. Visitors can send a direct WhatsApp message from the contact section; the existing email API remains available.

## Run locally

Use Node.js 20.9 or newer.

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To enable contact form delivery, add a Resend API key to `.env.local`:

```dotenv
RESEND_API_KEY=re_your_key
CONTACT_EMAIL=eo657034@gmail.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
```

For production, configure a sender address on a domain verified with Resend and set `CONTACT_FROM_EMAIL` to that address. Keep `.env.local` private and never commit API keys.

The contact endpoint also uses Upstash Redis to limit each visitor to five submissions per hour. Create a Redis database in Upstash and add its REST URL and token to `.env.local` as `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. A GitHub connection alone does not configure these runtime credentials.

## Checks

```powershell
npm run typecheck
npm run build
```

The homepage opens with the beauty project image. The Adhis Beauty Inn walkthrough is on `/featured`; the Wangui Beauty Bar, Allan Paints and Matatu OS walkthroughs are on their project pages. Videos are served from `public/videos/`, with native controls and lightweight poster images. Project image assets are in `public/images/`; each project card links to a detail page under `/projects/`. The four optimized videos total about 24 MB.

## Launch checklist

1. The `edwin-odhiambo` Render web service is connected to this repository's `main` branch. Merging a change to `main` triggers its configured `npm ci && npm run build` build and `npm run start` start command.
2. Set `RESEND_API_KEY`, `CONTACT_EMAIL`, `CONTACT_FROM_EMAIL`, `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in the Render service's environment settings to enable email delivery and rate limiting. Use a sender address verified with Resend for production, and get the Upstash values from the Redis database's REST API credentials. Do not put secrets in GitHub or source files.
3. Confirm the homepage and project videos load over HTTPS after deployment.
4. Submit a real contact message and confirm it arrives at `CONTACT_EMAIL`.
5. Check the navigation, videos, project cards and contact form at desktop and mobile widths.
6. Add live project links only after confirming the public URLs.

The `Keep Render warm` GitHub Actions workflow pings the homepage every 10 minutes and retries failed requests. This can reduce free-tier cold starts, but GitHub may delay scheduled runs, so it cannot guarantee an instant first load.

No production domain is hard-coded in the app. Once a domain is selected, configure it with Render and add it to the site's metadata configuration if canonical URLs or generated social images are introduced.
