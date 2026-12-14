# Cictehro — Marketplace v2.0

A complete, e-commerce platform. 

## Quick Start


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

## Product Data 


The app is designed to work with or without a backend:

**Without backend:** Everything works with local product data. Cart and auth use localStorage.

**With backend:** `VITE_API_URL` 
- `GET /api/products` — product listings
- `GET /api/products/:slug` — single product
- `GET /api/search/products` — search results
- `POST /api/auth/sign-in` — authentication
- `POST /api/auth/sign-up` — registration
- `GET /api/orders` — user orders

The local data layer in `src/data/products.js` provides identical shape to what a real API should return.

## Admin & Seller Dashboards

## Demo Credentials

Sign In with: `alex@demo.com` / `Demo1234`

## Customization

- **Colors:**  `tailwind.config.js` → `brand` and `accent`
- **Products:**  `src/data/products.js`
- **Hero slides:**  `HERO_SLIDES` in `src/data/products.js`
- **Categories:**  `CATEGORIES` in `src/data/products.js`
- **Footer links:**  `src/components/layout/Footer.jsx`
- **Nav categories:**  `CATEGORIES` in `src/data/products.js`

---
© 2025 Cictehro Inc. Built with React + Vite + Tailwind CSS.
