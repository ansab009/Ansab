# Il Forno — Italian Restaurant Website

A responsive Italian restaurant storefront and WhatsApp ordering website built with React, Vite, TypeScript, and Tailwind CSS for deployment on Netlify.

## Features

- **Editorial Design**: Warm cream (`#F9F0E8`), burgundy (`#651F1D`), olive (`#657044`), and espresso (`#321B18`) palette paired with `Playfair Display` and `DM Sans`.
- **Menu & Ordering**: Showcases the five signature dishes (Spaghetti Carbonara, Cacio e Pepe, Seafood Pasta, Pizza Napoletana – Marinara, Pizza Napoletana – Margherita) with category filters (`All Items`, `Pasta`, `Pizza`).
- **Shopping Cart & Persistence**: React Context API cart with `localStorage` persistence, quantity controls, item removal, and live header count.
- **Pakistan Pricing Rules**: Configurable PKR currency formatting, 17% tax calculation, and a flat Rs. 150 delivery fee applied once per order.
- **WhatsApp Checkout**: Validates customer name, Pakistani mobile number, and delivery address, prepares a complete itemized order message, and opens WhatsApp via a direct link without falsely claiming confirmation before the restaurant replies.

## Configuration

All restaurant settings can be edited in `src/data/settings.ts`:

- `name` — Restaurant brand name (`Il Forno`)
- `whatsappNumber` — International format digits without `+` (e.g., `923001234567`)
- `taxRate` — Default `0.17` (17%)
- `deliveryFee` — Default `150` (Rs. 150 per order)
- `address`, `phone`, `email`, `hours`, `socials`

Menu items and prices can be edited in `src/data/products.ts`. Prices are editable placeholders until final menu pricing is confirmed.

## Local Development

```bash
npm install
npm run dev
```

## Build for Netlify

- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Redirects**: Configured via both `netlify.toml` and `public/_redirects` (`/* /index.html 200`).
