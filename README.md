# WhatsApp Commerce

A React + TypeScript office furniture storefront with a WhatsApp order and payment flow.

## Run locally
1. Install Node.js 20 LTS or newer.
2. Copy `.env.example` to `.env`.
3. Set `VITE_WHATSAPP_NUMBER` to the store's WhatsApp number with country code, digits only (India example: `919876543210`).
4. Run:

```bash
npm install
npm run dev
```

## Production build
```bash
npm run typecheck
npm run build
npm run preview
```
Deploy the `dist/` directory to Vercel, Netlify, Cloudflare Pages, or another static host. Add the same `VITE_*` variables in the hosting provider's build environment.

## Customize before launch
- Replace the demo brand name, logo, copy, product catalogue, images, prices, and contact details.
- Update `src/data/products.ts` with your full product information and prices. Brochure images are in `public/product-images/`.
- Product prices in `src/data/products.ts` are treated as the final payable prices. Edit each amount to include any discount before checkout.
- The provided payment QR is stored at `public/payment-qr.jpeg`; the app defaults to this image and the configured UPI ID if Vercel environment variables are missing. Optional `VITE_PAYMENT_QR_IMAGE` and `VITE_PAYMENT_UPI_ID` values can override these defaults. The payment step uses the final prices in the catalog; apply discounts to those prices before launch.
- Customers must attach their payment screenshot manually after WhatsApp opens; Click-to-Chat cannot attach local files automatically.
- Configure `VITE_WHATSAPP_NUMBER`, `VITE_STORE_NAME`, and `VITE_CURRENCY`.
- The WhatsApp number defaults to the current store number if `VITE_WHATSAPP_NUMBER` is missing from the deployment environment; set the variable in Vercel to override it.
- Set actual shipping charges, tax rules, return policy, privacy policy, terms, and store pickup address.
- Test the complete flow on iOS, Android, and desktop WhatsApp.

## Important order-flow note
This starter opens a prefilled WhatsApp message. The customer must press **Send** in WhatsApp. A website cannot silently send a WhatsApp message using Click-to-Chat. The site does not verify delivery, reserve inventory, collect payments, or persist confirmed orders on a server. For those production requirements, add a backend/database and, if desired, the official WhatsApp Business Platform API.

## Security and reliability
- No secrets or API credentials are shipped to the browser.
- Validate and normalize customer input before creating the message.
- The cart is stored locally in the customer's browser and is not an authoritative order record.
- Product prices in a frontend-only catalogue can be modified by a user; confirm final price and availability with the customer before accepting the order.
