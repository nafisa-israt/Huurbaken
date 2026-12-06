# Huurbaken

Website for **Huurbaken**, a fictional German company that buys rented homes and buildings directly from owners. Main goal: property owners leave their details so Huurbaken can contact them.

- Live site: https://huurbaken-phi.vercel.app
- API: https://huurbaken-c4x3.onrender.com

## Stack
- **Client:** Next.js 14 (App Router), Tailwind CSS, lucide-react. Hosted on Vercel.
- **Server:** Node.js, Express, MongoDB (Mongoose). Hosted on Render, database on MongoDB Atlas.
- Bilingual **Dutch / English** with a language switch (remembered in localStorage). All content is test data.
- Fully responsive. Animations are pure CSS + IntersectionObserver, and respect `prefers-reduced-motion`.
- Spam protection: honeypot field, server-side validation, rate limiting.

## Brand (`/brand`)
| Color | Hex |
|---|---|
| Ink | `#0F2A24` |
| Moss | `#1F4D3F` |
| Brick | `#C4562F` |
| Brick Dark | `#A8431F` |
| Cream | `#F6F1E7` |
| Sand | `#E8DFCC` |

Fonts: **Fraunces** (headings), **Manrope** (body).
Logo files: `brand/logo.svg`, `brand/logo-full.svg`, `brand/favicon.svg`.

## Run locally
```bash
# server
cd server && cp .env.example .env   # add your MONGODB_URI
npm install && npm run dev

# client (new terminal)
cd client && cp .env.example .env.local
npm install && npm run dev
```
Client: http://localhost:3000 · Server: http://localhost:5000

## API
- `GET /api/health`: health check
- `POST /api/leads`: create a lead (public)
- `GET /api/leads`: list leads (requires `x-admin-key` header)