/*
 * Loads the public product catalog from Supabase. The browser only uses the
 * project's publishable/anon key; database RLS is the security boundary.
 * This file must be loaded after data.js and app.js.
 */
(async function loadSupabaseProducts() {
  const fallback = Array.isArray(PRODUCTS_LIVE) ? PRODUCTS_LIVE : [];
  const config = window.MELSIE_SUPABASE_CONFIG;

  // Optional deployment-time config. Never put a service_role/secret key here.
  // The key used by a browser is public by design and must be protected by RLS.
  if (config && typeof config.url === 'string' && typeof config.publishableKey === 'string'
      && config.url.startsWith('https://') && config.publishableKey.trim()) {
    if (window.supabase?.createClient) {
      try {
        supabaseClient = window.supabase.createClient(config.url, config.publishableKey);
      } catch (error) {
        console.error('Could not initialize Supabase; keeping bundled catalog.', error);
      }
    }
  }

  if (!supabaseClient) {
    console.warn('Supabase is not configured; using the bundled product catalog.');
    return;
  }

  try {
    const { data, error } = await supabaseClient
      .from('products')
      .select('id,name,price,old_price,category,tag,description,image_url,icon')
      .eq('is_active', true)
      .order('id', { ascending: true });

    if (error) throw error;
    if (!Array.isArray(data)) throw new Error('Supabase returned an invalid product list.');

    const products = data.map((row) => {
      const id = Number(row.id);
      const price = Number(row.price);
      const old = row.old_price == null ? price : Number(row.old_price);
      if (!Number.isSafeInteger(id) || id < 1 || !Number.isFinite(price) || price < 0 || !Number.isFinite(old) || old < 0) {
        return null;
      }

      const safeText = (value, limit, fallbackText = '') => {
        const text = String(value ?? fallbackText).slice(0, limit);
        // Existing app templates interpolate catalog values into innerHTML.
        // Encode markup so database content cannot inject executable HTML.
        return text.replace(/[&<>"']/g, (char) => ({
          '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[char]);
      };
      let image = '';
      try {
        const parsed = new URL(String(row.image_url || ''));
        if (parsed.protocol === 'https:') image = parsed.href;
      } catch (_) { /* Invalid/unsafe image URL: use the card fallback. */ }

      const icon = String(row.icon || 'fa-solid fa-shirt');
      return {
        id,
        name: safeText(row.name, 140),
        price,
        old,
        cat: safeText(row.category, 60),
        tag: safeText(row.tag, 40, 'New'),
        desc: safeText(row.description, 500),
        img: image,
        icon: /^[a-z0-9 -]{1,80}$/i.test(icon) ? icon : 'fa-solid fa-shirt'
      };
    }).filter(Boolean);

    // Treat a successful empty catalog as intentional; do not silently show stale products.
    PRODUCTS_LIVE = products;
    if (Array.isArray(cart)) {
      cart = cart.map((item) => {
        const current = products.find((product) => product.id === Number(item.id));
        return current ? { ...current, qty: Math.max(1, Math.floor(Number(item.qty) || 1)) } : item;
      }).filter((item) => products.some((product) => product.id === Number(item.id)));
      if (typeof saveCart === 'function') saveCart();
    }
    if (typeof renderPage === 'function') renderPage();
  } catch (error) {
    // Keep the bundled catalog available during migration or temporary outages.
    console.error('Supabase product load failed; using bundled catalog.', error);
    PRODUCTS_LIVE = fallback;
    if (typeof renderPage === 'function') renderPage();
  }
})();
