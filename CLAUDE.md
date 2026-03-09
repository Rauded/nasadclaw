# NasadClaw Project

## Overview

NasadClaw is a Czech/Slovak marketing website for professional AI assistant deployment services. We help businesses install and manage OpenClaw AI agents on their own hardware.

## Tech Stack

- Next.js 14.2.0 with App Router
- Static export (`output: 'export'` in next.config.js)
- TypeScript
- Tailwind CSS + shadcn/ui components
- Stripe for payments
- Google Sheets API for waitlist
- PostHog for analytics
- Nodemailer for email notifications

## Project Structure

```
/app                 # Next.js App Router pages
  /api/checkout      # Stripe checkout endpoint
  /api/waitlist      # Waitlist submission endpoint
  /clanky            # Articles pages
  /ochrana-udaju     # Privacy policy
  /podminky          # Terms of service
  /dekujeme          # Thank you page
/components          # React components
/lib                 # Utilities (analytics, stripe, google-sheets)
/public              # Static assets (copied to /out)
/out                 # Static export output
```

## Key Pages

- `/` - Homepage (Hero, Services, FAQ, Testimonials, Waitlist)
- `/clanky` - Articles index
- `/clanky/[slug]` - Individual articles (5 defined)
- `/podminky` - Terms of Service
- `/ochrana-udaju` - Privacy Policy
- `/dekujeme` - Post-checkout confirmation


## Important Notes

- Static export means no runtime server in production
- API routes work in dev and deploy as Vercel Serverless Functions
- Primary language is Czech (cs_CZ locale)
- Target audience: Czech and Slovak businesses (4-50+ employees)
- Services section has two tabs: "Zacit" (Getting Started) and "Rizena pece" (Managed Care)

## Deployment

Deployed on Vercel. Static pages served from CDN, API routes run as serverless functions.
