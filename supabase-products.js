/* Load the secure adapter after legacy globals exist, then load the live catalog. */
(async function bootSupabaseApp() {
  const fallback = Array.isArray(PRODUCTS_LIVE) ? PRODUCTS_LIVE : [];
  const client = typeof supabaseClient !== 'undefined' ? supabaseClient : null;
  if (client) window.supabaseClient = client;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Unable to load ${src}`));
      document.body.appendChild(script);
    });
  }

  try {
    await loadScript('js/secure-runtime.js');
  } catch (error) {
    console.error('Secure runtime failed to load; admin/order actions should not be used.', error);
  }

  if (!client) {
    console.warn('Supabase is unavailable. Product catalog cannot be refreshed.');
    return;
  }

  window.loadSupabaseProducts = async function loadSupabaseProducts() {
    const { data, error } = await client.from('products')
      .select('id,name,price,old_price,category,tag,description,image_url,icon')
      .eq('is_active', true).order('id', { ascending: true });
    if (error) throw error;
    if (!Array.isArray(data)) throw new Error('Invalid product catalog response');
    const safeText = (value, limit) => String(value ?? '').slice(0, limit).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
    PRODUCTS_LIVE = data.map(row => {
      const id = Number(row.id), price = Number(row.price), old = Number(row.old_price ?? row.price);
      if (!Number.isSafeInteger(id) || id < 1 || !Number.isFinite(price) || price < 0 || !Number.isFinite(old) || old < 0) return null;
      let image = '';
      try { const url = new URL(String(row.image_url || '')); if (url.protocol === 'https:') image = url.href; } catch (_) {}
      return { id, name: safeText(row.name, 140), price, old, cat: safeText(row.category, 60),
        tag: safeText(row.tag || 'New', 40), desc: safeText(row.description, 500), img: image,
        icon: /^[a-z0-9 -]{1,80}$/i.test(row.icon || '') ? row.icon : 'fa-solid fa-shirt' };
    }).filter(Boolean);
    if (Array.isArray(cart)) {
      cart = cart.map(item => {
        const product = PRODUCTS_LIVE.find(p => p.id === Number(item.id));
        return product ? { ...product, qty: Math.max(1, Math.min(99, Math.floor(Number(item.qty) || 1))) } : null;
      }).filter(Boolean);
    }
    if (typeof renderPage === 'function') renderPage();
    return PRODUCTS_LIVE;
  };

  try {
    await window.loadSupabaseProducts();
  } catch (error) {
    console.error('Supabase product load failed; retaining bundled catalog.', error);
    PRODUCTS_LIVE = fallback;
    if (typeof renderPage === 'function') renderPage();
  }
})();
