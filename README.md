# Edwin Odhiambo — Portfolio

A responsive portfolio built with Next.js App Router, React, TypeScript and CSS. Visitors can send a direct WhatsApp message from the contact section; the existing email API remains available.

## Run locally

Use Node.js 18.18 or newer.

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

The homepage opens with the beauty project image. The Adhis Beauty Inn walkthrough is on `/featured`, and the Wangui Beauty Bar recording remains in its project card. Both videos are served from `public/videos/`, with muted inline autoplay, looping, and native controls. Project image assets are in `public/images/`; each project card links to a detail page under `/projects/`. These source MP4s are about 130 MB combined, so consider compressing them before deploying to hosts with build or bandwidth limits.

## Launch checklist

1. Create a private GitHub repository, then initialize and push this project:

   ```powershell
   git init -b main
   git add .
   git status --short
   git commit -m "Prepare portfolio for launch"
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

   Review `git status --short` before committing. `.env` files and the nested archived copy under `src/app/src/` are ignored; do not force-add them.
2. Import the GitHub repository into Vercel. Keep the detected Next.js framework and default build settings.
3. Add `RESEND_API_KEY`, `CONTACT_EMAIL`, `CONTACT_FROM_EMAIL`, `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in the Vercel project’s environment variables. Use a sender address verified with Resend for production, and get the Upstash values from the Redis database’s REST API credentials. Do not put secrets in GitHub or source files.
4. Deploy and confirm the homepage loads over HTTPS.
5. Submit a real contact message and confirm it arrives at `CONTACT_EMAIL`.
6. Check the navigation, videos, project cards and contact form at desktop and mobile widths.
7. Add live project links only after confirming the public URLs.

No production domain is hard-coded in the app. Once a domain is selected, configure it with the host and add it to the site's metadata configuration if canonical URLs or generated social images are introduced.

The two served videos total about 130 MB. They can be deployed with the app, but compress them or move them to a video/CDN service if deployment size, bandwidth, or playback performance is a concern.
