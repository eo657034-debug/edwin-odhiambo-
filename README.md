# Edwin Odhiambo — Portfolio

A responsive engineering portfolio built with Next.js App Router, React, TypeScript and CSS. The welcome section uses Edwin's supplied photograph. Project case studies remain available under `/projects/`; Matatu OS is at `/projects/matatu-os`, with the former `/projects/matatu-monitoring` path redirecting to it. Visitors can send a direct WhatsApp message from the contact section; the existing email API remains available.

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

The homepage opens with the supplied portrait from `public/images/edwin-hero.jpg`. The Adhis Beauty Inn walkthrough is on `/featured`; other project walkthroughs and case studies are linked from the work index. Videos are served from `public/videos/`, with native controls and poster images. Project images are in `public/images/`. The app generates `robots.txt` and `sitemap.xml` from the public routes and project index.

## Launch checklist

1. The `edwin-odhiambo` Render web service is connected to this repository's `main` branch. Merging a change to `main` triggers its configured `npm ci && npm run build` build and `npm run start` start command.
2. Set `RESEND_API_KEY`, `CONTACT_EMAIL`, `CONTACT_FROM_EMAIL`, `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in the Render service's environment settings to enable email delivery and rate limiting. Use a sender address verified with Resend for production, and get the Upstash values from the Redis database's REST API credentials. Do not put secrets in GitHub or source files.
3. Confirm the homepage, hero photograph, project pages and videos load over HTTPS after deployment.
4. Submit a real contact message and confirm it arrives at `CONTACT_EMAIL`.
5. Check the navigation, videos, project cards and contact form at desktop and mobile widths.
6. Add live project links only after confirming the public URLs.

The `Keep Render warm` GitHub Actions workflow pings the Render homepage every 10 minutes and retries failed requests. This can reduce free-tier cold starts, but GitHub may delay scheduled runs, so it cannot guarantee an instant first load.

The public Render URL is used for canonical metadata, social sharing previews and the sitemap. Project routes and portfolio descriptions are not a substitute for source access to the separately deployed project applications; implementation details and live links should only be expanded when those systems can be verified.
