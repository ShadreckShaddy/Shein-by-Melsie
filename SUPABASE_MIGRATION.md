# Supabase migration

## Apply schema

1. Apply `supabase/schema.sql` first for products and public read policies.
2. Apply `supabase/production.sql` for profiles, carts, orders, payments, and admins.
3. In Supabase Authentication, create the initial administrator account.
4. Add that account's UUID to `public.admin_users` using the Supabase SQL editor or a trusted SQL session:

```sql
insert into public.admin_users (user_id)
values ('00000000-0000-0000-0000-000000000000');
```

Replace the UUID with the real authenticated user's UUID. Do not expose service-role credentials in the browser.

## Security model

- Admin status is read from `public.admin_users` and is also enforced by RLS.
- There is no PIN, localStorage admin flag, or client-side-only authorization.
- Customers may read and modify only their own profile and cart.
- Customers may create orders only as their authenticated user.
- Order totals are calculated in the `create_order` RPC from server-owned active product prices.
- Only admins may update/delete orders and add payment records.
- The browser may use only the Supabase publishable/anon key. Never add a service-role or secret key.

## Migration note

Old localStorage profile, cart, admin PIN, and order data will not be treated as authority. Existing users must authenticate and their data may be migrated through a one-time trusted server script.
