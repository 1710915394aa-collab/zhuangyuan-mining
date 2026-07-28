# Zhongyuan Technology

Production-ready independent website for **Zhongyuan Technology**, a professional ASIC miner supplier and mining hosting service.

## Stack

- Next.js App Router with SSR and SEO metadata
- Tailwind CSS black and gold premium UI
- Framer Motion page animations
- Lucide React icons
- CN/EN locale routes: `/en` and `/zh`
- Supabase-ready inquiry storage
- Vercel deployment ready

## Pages

- Home
- Products
- Hosting
- Mining Calculator
- About Us
- Blog
- Contact
- Privacy Policy
- Terms & Conditions
- Shipping Policy
- Warranty & After-sales Policy
- Payment Security

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy `.env.example` to `.env.local` and set:

```bash
NEXT_PUBLIC_SITE_URL=https://www.zhongyuan-tech.shop
NEXT_PUBLIC_WHATSAPP_NUMBER=8613674067667
NEXT_PUBLIC_SALES_EMAIL=1710915394@qq.com
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your_google_verification_token
NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-XXXXXXXXXX
NEXT_PUBLIC_META_PIXEL_ID=your_meta_pixel_id
NEXT_PUBLIC_TIKTOK_PIXEL_ID=your_tiktok_pixel_id
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_server_only_service_role_key
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id
INQUIRY_NOTIFICATION_WEBHOOK_URL=
INQUIRY_NOTIFICATION_WEBHOOK_TOKEN=
```

`SUPABASE_SERVICE_ROLE_KEY` must only be configured in Vercel environment variables or a secure local `.env.local` file. It is used by `/api/inquiries` on the server side.

## Supabase

Run `supabase/schema.sql` in the Supabase SQL editor. It creates:

- `products`
- `blog_posts`
- `inquiries`

The current frontend uses local structured content for speed and SEO. The schema is ready for a future admin system to manage products, inventory status, blog posts and inquiries.

After running the schema, submit one inquiry from `/en/contact` and confirm that a new row appears in `public.inquiries`. A successful browser message is only shown when the API confirms database storage.

Successful submissions return a short inquiry reference number. Optional Telegram or webhook notifications are sent after the database insert; a notification failure does not discard the stored lead.

You can also test the inquiry storage from the command line after the site is running:

```bash
npm run dev
npm run test:inquiry
```

For the deployed Vercel site:

```powershell
$env:INQUIRY_TEST_URL="https://www.zhongyuan-tech.shop"
npm run test:inquiry
```

The health check endpoint is `/api/inquiries`. It returns whether Supabase storage is configured without exposing any secret keys.

## Google Search Console

1. Add `https://www.zhongyuan-tech.shop` in Google Search Console.
2. Choose the HTML tag verification method.
3. Copy only the verification token into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel. Do not paste the full meta tag.
4. Redeploy and verify ownership.
5. Submit `https://www.zhongyuan-tech.shop/sitemap.xml`.

The verification meta tag is injected at the root layout and page metadata level, so it is available across the public site after redeploy.

## Tracking Pixels

The site supports optional advertising and analytics pixels through Vercel environment variables:

- `NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID`: Google Analytics 4 ID, for example `G-XXXXXXXXXX`.
- `NEXT_PUBLIC_GOOGLE_ADS_ID`: Google Ads tag ID, for example `AW-XXXXXXXXXX`.
- `NEXT_PUBLIC_META_PIXEL_ID`: Meta/Facebook Pixel ID.
- `NEXT_PUBLIC_TIKTOK_PIXEL_ID`: TikTok Pixel ID.

When configured, page views are tracked across the site. Successful inquiry submissions trigger lead conversion events:

- Meta: `Lead`
- TikTok: `SubmitForm`
- Google: `generate_lead`

Tracking scripts load only after the visitor accepts the cookie banner. Visitors can reopen the choice from the footer. Do not hard-code pixel IDs into source files. Configure them in Vercel Production environment variables, redeploy, then verify with each platform's browser helper or event testing tool.

## Performance Notes

- Homepage facility videos are compressed and served from `public/videos/stock`.
- Mobile visitors see optimized poster images instead of downloading video files.
- Desktop video loading is lazy and only starts when the video cards are near the viewport.
- Public images and videos use CDN cache headers.
- Reveal animations never hide core page content when browser animation support fails.
- Keep `.next`, `node_modules`, log files, temporary encoding folders and old zip archives out of GitHub uploads.

## Production Checklist

- Run `supabase/schema.sql` in the Supabase SQL editor.
- Configure all environment variables in Vercel for Production.
- Create and configure a domain email before changing `NEXT_PUBLIC_SALES_EMAIL` from the current verified address.
- Test one inquiry and confirm the row in `public.inquiries`.
- Confirm the Telegram or webhook alert arrives for the same inquiry.
- Verify Google Search Console ownership and submit the sitemap.
- Configure pixel IDs, accept the cookie banner and verify page-view and lead events.
- Confirm `/robots.txt`, `/sitemap.xml`, `/favicon.ico` and `/manifest.webmanifest` return HTTP 200.
- Review current prices, stock status, payment instructions and warranty terms before publishing them.

## Deploy To Vercel

1. Push this project to GitHub.
2. Import it in Vercel.
3. Add the environment variables above.
4. Deploy.

The project includes `robots.ts`, `sitemap.ts`, Open Graph metadata and locale alternates for SEO.
