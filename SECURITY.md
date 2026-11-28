# Security and production-readiness notes

## Implemented in this change

- The storefront now attempts to load active catalog rows from `public.products` in Supabase after startup. If Supabase is unavailable or not configured, the existing bundled catalog remains as a fallback.
- Product values are validated and HTML-escaped before they reach the app's existing HTML templates; only HTTPS product image URLs are accepted.
- `supabase/schema.sql` defines the catalog and row-level security (RLS): public clients can read active products, while writes require a trusted Supabase JWT `app_metadata.role` claim of `admin`.

## Keys and Supabase setup

- A Supabase publishable/anon key is not a secret: browsers must send it. Security depends on RLS, least-privilege grants, and correctly scoped policies.
- Never place a Supabase `service_role` key, secret key, database password, or other privileged credential in `data.js`, HTML, JavaScript, GitHub Pages, or any client bundle. If one was ever committed, rotate/revoke it immediately; deleting it from the latest commit is not sufficient.
- The current `data.js` contains a publishable key. It is expected to be visible, but confirm in Supabase that it is the publishable/anon key and not a service-role/secret key. Configure trusted deployment values with `window.MELSIE_SUPABASE_CONFIG = { url: 'https://…supabase.co', publishableKey: 'sb_publishable_…' }` before `supabase-products.js` if you need to use a different project/key. Do not include that config in source if avoiding source control; inject it via the hosting provider. A browser-injected publishable key is still public.
- Apply `supabase/schema.sql`, populate `products`, enable email confirmation as appropriate, and set trusted staff's `app_metadata.role` using a server-side/admin mechanism. Never use user-editable `user_metadata` for authorization.

## Important blockers before real production use

The existing app has security-sensitive behavior outside the product catalog that this change does not make server-secure:

1. Admin authentication is a localStorage PIN check (default `1234`), so any visitor can bypass it with browser tools. Do not use it to protect real admin data/actions. Replace it with Supabase Auth plus server-enforced RLS or Edge Functions; remove the default PIN and client-side authorization.
2. Orders, payments, profiles, and carts are stored in localStorage. Users can read/change them, and guest tracking currently reads all local orders. Move orders and payment records to Supabase with RLS policies that enforce `auth.uid()` ownership; never trust client-provided totals, payment amounts, status, or user IDs. Create orders and calculate totals server-side (e.g. an Edge Function/database RPC).
3. The client must not make privileged changes based on `isAdmin()` or a hidden UI control. UI hiding is not authorization.
4. Review all uses of `innerHTML` for escaping, validate form input server-side, use HTTPS, add a restrictive Content Security Policy and security headers at the hosting layer, pin/monitor third-party dependencies, and add automated tests and backups/monitoring.

This change is a catalog integration and RLS baseline, not a security certification or a claim that the current order/admin flows are production-safe.
