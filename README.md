# SHEIN by Melsie

A mobile-friendly SHEIN shopping and pre-order web app for customers in Zimbabwe, with product browsing, cart management, account authentication, payment tracking, order tracking, and WhatsApp checkout.

## Live features

- Browse and search the product catalog
- Filter products by Ladies, Men, Kids, Shoes & Bags, and Gadgets
- Add items to a cart and calculate the order total
- Submit standard orders or custom SHEIN pre-orders
- Create or log in to a customer account
- Track order status, deposits, and balances
- Contact Melsie directly through WhatsApp
- Use an admin dashboard to manage products, orders, statuses, and payments
- Store app data and products through Supabase

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Supabase Auth and database
- PostgreSQL / PLpgSQL migrations
- GitHub Pages compatible static hosting

## Getting started

1. Clone the repository:

   ```bash
   git clone https://github.com/ShadreckShaddy/Shein-by-Melsie.git
   cd Shein-by-Melsie
   ```

2. Serve the project locally:

   ```bash
   python3 -m http.server 8080
   ```

3. Open `http://localhost:8080` in a browser.

The app can also be opened through any static web server. Supabase is required for live products, authentication, and server-backed orders.

## Supabase setup

Follow [SUPABASE_MIGRATION.md](SUPABASE_MIGRATION.md) to configure the database, authentication, row-level security, products, and administrator access.

Key files:

- `index.html` — application layout
- `style.css` — responsive styling
- `app.js` — storefront and application interactions
- `js/secure-runtime.js` — Supabase-backed authentication and order integration
- `supabase-products.js` — live product catalog loader
- `supabase/migrations/20261128000000_secure_store.sql` — database schema and security migration

## Project structure

```text
.
├── index.html
├── style.css
├── app.js
├── data.js
├── supabase-products.js
├── js/
├── supabase/
│   └── migrations/
├── SUPABASE_MIGRATION.md
├── SECURITY.md
└── LICENSE
```

## Security

- Do not commit Supabase service-role or secret keys.
- Use only the Supabase publishable or anon key in browser code.
- Apply the included row-level security migration before production use.
- Promote administrator accounts using a trusted server or SQL session.

See [SECURITY.md](SECURITY.md) for security reporting details.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
