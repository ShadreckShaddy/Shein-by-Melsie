# Supabase setup: auth, admin, products, checkout, orders

1. Back up the project and run `supabase/migrations/20261128000000_secure_store.sql` in the Supabase SQL editor.
2. Populate `public.products` with products. The storefront reads only active rows.
3. Create the administrator as a normal Supabase Auth user. Promote the account using a trusted SQL session (never from browser code):

   ```sql
   insert into public.admin_users(user_id)
   values ('AUTH_USER_UUID');
   ```

4. Confirm the current browser key is only Supabase's publishable/anon key. Never deploy a `service_role` or secret key in JavaScript. Keep the existing public key's RLS restrictions in place.
5. Deploy the site over HTTPS. On the first admin login, verify that `is_admin()` returns true and unauthorized accounts are signed back out.

The runtime adapter in `js/secure-runtime.js` replaces the PIN flow, stores authenticated profiles/carts/orders/payments in Supabase, calculates checkout totals in a database function using current product prices, and loads the admin dashboard from Supabase. RLS is the enforcement layer; the client-side admin flag is only for rendering.

Legacy browser localStorage is no longer authoritative for admin, profile, cart, or order access. Existing localStorage data is deliberately not copied to the server automatically. Migrate any records only with a reviewed one-time trusted script, because browser values are user-editable.

`index.html` already loads `app.js` followed by `supabase-products.js`; that bootstrap loads the secure runtime after the legacy globals. Review the migration SQL in a staging Supabase project first. This prototype's order creation requires a signed-in user and a profile name + WhatsApp number. Existing pre-order free-text checkout is not yet migrated to a dedicated RPC and should remain disabled for production until a server-validated preorder workflow is added.
