# TES Trading International — website prototype

Clickable, high-fidelity prototype for client review. A China–Africa trade company with a warehouse and product showroom in Kigali, Rwanda.

Next.js 14 (App Router) · TypeScript · Tailwind CSS · no backend.

> Every figure, address, photo block, product, manufacturer and testimonial is **placeholder content**. Sample data is tagged "Sample" or "Estimate" in the UI.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Other scripts: `npm run build`, `npm run start`, `npm run typecheck`.

Requires Node 18.17 or newer.

## Deploy to Vercel

No configuration is needed.

1. Push this folder to a Git repository (GitHub, GitLab or Bitbucket).
2. In Vercel choose **Add New → Project**, import the repository and click **Deploy**. Vercel detects Next.js automatically.

Or from the terminal: `npx vercel` for a preview URL, `npx vercel --prod` for production.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home: two-path hero, stats, how it works, services, gallery, expansion map, testimonials, FAQ |
| `/manufacturers` | Market opportunity, services, partnership model comparison, settlement and logistics explainers |
| `/apply` | Five-step manufacturer application with uploads, review and status tracker |
| `/portal` | Fake login, then dashboard: inventory, sales chart, payouts, insights, demonstrations |
| `/buyers` | Catalogue with filters, showroom visit form, wholesale enquiry form |
| `/buyers/[id]` | Product detail with enquiry form |
| `/showroom` | Location, hours, what you can do there |
| `/about` | Mission, two-founder structure, vision |
| `/contact` | WeChat QR placeholder, WhatsApp, email, offices, contact form |

## Where things live

```
app/                 Routes. Each page.tsx sets metadata and renders a view.
components/views/    One client component per page
components/layout/   Header, footer, language toggle, floating contact button
components/ui/       Form, file upload, accordion, placeholders
components/diagrams/ East Africa map (SVG) and portal sales chart
data/                Sample data: site.ts, home.ts, products.ts, portal.ts, map.ts
i18n/                en.ts and zh.ts dictionaries, provider and useI18n() hook
lib/                 In-memory submission store and fake portal session
```

## Changing content

- **Brand name, contact details:** `data/site.ts`
- **Page copy:** `i18n/en.ts` and `i18n/zh.ts`. Both files must have the same shape; TypeScript reports any missing key.
- **Products:** `data/products.ts`
- **Portal figures:** `data/portal.ts`
- **Photos:** files in `public/images`, listed in `data/images.ts`. They are stock placeholders from Wikimedia Commons; licences and authors are in `CREDITS.md`.
- **Colours and fonts:** `tailwind.config.ts` and `app/layout.tsx`

## Language toggle

English / 简体中文, client-side, no i18n library. The choice is saved in `localStorage`; first-time visitors with a Chinese browser get Chinese. A link can force a language with `?lang=zh` or `?lang=en`, which is useful when sharing on WeChat.

Buyer pages (`/buyers`) are English-only for now, with a placeholder for French.

The Chinese copy was machine-drafted and needs a review by a native business-Chinese speaker before it is shown to manufacturers.

## What is faked

- **Forms** validate and show a success state. Submissions go to an in-memory array in `lib/submissions.ts` and are lost on refresh. Replace `saveSubmission()` with a server action or API call.
- **Uploads** preview in the browser only. Nothing is sent anywhere.
- **Portal login** accepts any valid-looking email and any password. The session lives in React state (`lib/auth.tsx`) and ends on refresh.
- **Photos** are stock images, not the real site or products. The **map and WeChat QR** are placeholder blocks. The QR code is a pattern and does not scan.
- **WhatsApp link** points at a placeholder number.
