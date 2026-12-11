This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## SEO and indexing

Vercel production builds are indexable. Set `NEXT_PUBLIC_SITE_URL` to the preferred production HTTPS origin in the Vercel Production environment. If it is unset, the build uses Vercel's `VERCEL_PROJECT_PRODUCTION_URL`; the build rejects a missing or invalid production origin. This origin supplies the canonical URL, absolute social-image URLs, and sitemap URL. Enable Vercel system environment variables if using the automatic fallback.

Development and Preview deployments emit `noindex, nofollow`, block crawling in `robots.txt`, and do not list URLs in the sitemap. Production `robots.txt` allows crawling and lists only the homepage. `/admin/` and `/private/` receive an `X-Robots-Tag: noindex, nofollow` header; add the same explicit policy to any additional private route when it is introduced.

LocalBusiness structured data includes only the confirmed Darlington locality and ZIP code, with no placeholder phone number, street address, reviews, or unconfirmed service boundaries.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
