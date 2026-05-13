# Cictehro — Premium Electronics Marketplace v2.0

A complete, production-ready electronics e-commerce platform. 458+ products, 19 pages, fully functional.

## Quick Start

```bash
# 1. Clone your repo
git clone https://github.com/yourusername/cictehro.git && cd cictehro

# 2. Install
npm install

# 3. Environment
cp .env.example .env
# Edit VITE_API_URL if connecting a real backend

# 4. Run
npm run dev          # → http://localhost:5173

# 5. Build
npm run build        # → dist/ folder
npm run preview      # preview production build
```

## Deploy to Vercel (5 minutes)

1. Push to GitHub
2. vercel.com → New Project → Import repo
3. Framework: **Vite** (auto-detected)
4. Add env var: `VITE_API_URL` = your backend URL
5. Deploy → Add your domain

`vercel.json` handles SPA routing automatically.

## Stack

| | |
|---|---|
| **Build** | Vite 6 |
| **UI** | React 19 + Tailwind CSS 3 |
| **Routing** | React Router v7 |
| **Icons** | Lucide React |
| **Fonts** | DM Sans + Syne (Google Fonts) |
| **State** | React Context (Cart + Auth) |
| **Storage** | localStorage (cart, wishlist, auth) |

## Pages (19 total)

| Page | Route | Description |
|---|---|---|
| Home | `/` | Full homepage with hero, categories, product rows |
| Search | `/search` | Full-text search, filters, sort, pagination |
| Product | `/product/:slug` | Image gallery, specs, reviews, add to cart |
| Category | `/category/:id` | Category-filtered product grid |
| Cart | `/cart` | Item management, promo codes, totals |
| Checkout | `/checkout` | 3-step: Shipping → Payment → Review |
| Sign In | `/sign-in` | Auth with demo credentials |
| Sign Up | `/sign-up` | Registration with password strength |
| Account | `/account` | Profile, orders, addresses, security |
| Orders | `/orders` | Order history with tracking |
| Wishlist | `/wishlist` | Saved products |
| Deals | `/deals` | Flash deals, all discounted products |
| Track Order | `/track` | Order tracking by ID |
| Help | `/help` | FAQ accordion, contact channels |
| About | `/about` | Story, team, values |
| Blog | `/blog` | Tech articles |
| Compare | `/compare` | Side-by-side product comparison |
| Sell | `/sell` | Seller registration + pricing plans |
| 404 | `*` | Not found |

## Product Data (458 products)

All products are in `src/data/products.js`. Categories:
- 📱 Smartphones (80+ — Apple, Samsung, Google, OnePlus, Xiaomi, Infinix, Tecno...)
- 💻 Laptops (50+ — Apple, Dell, HP, Lenovo, Asus, Razer, MSI...)
- 🎧 Audio (55+ — Sony, Apple, Bose, JBL, Sennheiser, B&O...)
- 📲 Tablets (30 — Apple, Samsung, Microsoft, Lenovo...)
- 📺 TVs & Monitors (30 — Samsung, LG, Sony, Hisense...)
- 📷 Cameras (25 — Sony, Canon, Nikon, Fujifilm, GoPro, DJI...)
- 🎮 Gaming (40 — PlayStation, Xbox, Nintendo, Razer, Logitech...)
- ⌚ Wearables (25 — Apple, Samsung, Garmin, Fitbit...)
- 🏠 Smart Home (30 — Amazon, Google, Philips, Ring, iRobot...)
- 🔌 Accessories (40 — Apple, Anker, Belkin, Logitech...)
- 📡 Networking (15 — ASUS, TP-Link, Netgear, Ubiquiti...)

All images from Unsplash (real, stable URLs, no API key needed).

## Connecting a Backend (Plug & Play)

The app is designed to work with or without a backend:

**Without backend:** Everything works with local product data. Cart and auth use localStorage.

**With backend:** Set `VITE_API_URL` and the app will call your API for:
- `GET /api/products` — product listings
- `GET /api/products/:slug` — single product
- `GET /api/search/products` — search results
- `POST /api/auth/sign-in` — authentication
- `POST /api/auth/sign-up` — registration
- `GET /api/orders` — user orders

The local data layer in `src/data/products.js` provides identical shape to what a real API should return.

## Admin & Seller Dashboards

This is the **customer-facing** app. Connect it to:
- **admin.cictehro.com** — your admin dashboard (inventory, orders, analytics)
- **seller.cictehro.com** — your seller portal (listings, payouts, reports)

Both dashboards should call the same backend API. The product data shape in `products.js` is the schema to match.

## Demo Credentials

Sign In with: `alex@demo.com` / `Demo1234`

## Customization

- **Colors:** Edit `tailwind.config.js` → `brand` and `accent`
- **Products:** Edit `src/data/products.js`
- **Hero slides:** Edit `HERO_SLIDES` in `src/data/products.js`
- **Categories:** Edit `CATEGORIES` in `src/data/products.js`
- **Footer links:** Edit `src/components/layout/Footer.jsx`
- **Nav categories:** Edit `CATEGORIES` in `src/data/products.js`

---
© 2025 Cictehro Inc. Built with React + Vite + Tailwind CSS.
