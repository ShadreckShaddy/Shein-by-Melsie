
/* Secure Supabase repository: admins, profiles, carts, and orders. */
(function () {
  const adminKey = 'melsie_admin';

  function getSupabase() {
    return window.supabaseClient || (typeof supabaseClient !== 'undefined' ? supabaseClient : null);
  }

  async function getSessionUser() {
    const client = getSupabase();
    if (!client) return null;
    const { data, error } = await client.auth.getUser();
    if (error) return null;
    return data.user;
  }

  window.isAdmin = async function isAdmin() {
    const client = getSupabase();
    const user = await getSessionUser();
    if (!client || !user) return false;
    const { data, error } = await client
      .from('admin_users')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle();
    return !error && !!data;
  };

  // Transitional UI functions: never grant authority based on these functions.
  window.setAdmin = function setAdmin(value) { localStorage.removeItem(adminKey); };

  window.loadProfile = async function loadProfile() {
    const client = getSupabase();
    const user = await getSessionUser();
    if (!client || !user) return null;
    const { data, error } = await client
      .from('profiles')
      .select('id,name,phone,city,email')
      .eq('id', user.id)
      .maybeSingle();
    if (error) return null;
    return data;
  };

  window.saveProfile = async function saveProfile(profile) {
    const client = getSupabase();
    const user = await getSessionUser();
    if (!client || !user) return { error: 'Login required' };
    const payload = {
      id: user.id,
      name: String(profile.name || '').trim().slice(0, 140),
      phone: String(profile.phone || '').trim().slice(0, 40),
      city: String(profile.city || '').trim().slice(0, 100),
      email: String(profile.email || user.email || '').trim().slice(0, 254),
      updated_at: new Date().toISOString()
    };
    const { error } = await client.from('profiles').upsert(payload, { onConflict: 'id' });
    return error ? { error: error.message } : { ok: true };
  };

  window.loadServerCart = async function loadServerCart() {
    const client = getSupabase();
    const user = await getSessionUser();
    if (!client || !user) return [];
    const { data, error } = await client
      .from('carts')
      .select('quantity, products(id,name,price,old_price,category,tag,description,image_url,icon)')
      .eq('user_id', user.id);
    if (error) throw error;
    return (data || []).map((row) => ({
      id: row.products.id,
      name: row.products.name,
      price: Number(row.products.price),
      old: Number(row.products.old_price || row.products.price),
      cat: row.products.category,
      tag: row.products.tag,
      desc: row.products.description,
      img: row.products.image_url,
      icon: row.products.icon,
      qty: row.quantity
    }));
  };

  window.saveServerCart = async function saveServerCart(cartItems) {
    const client = getSupabase();
    const user = await getSessionUser();
    if (!client || !user) return { error: 'Login required' };

    const { error: deleteError } = await client.from('carts').delete().eq('user_id', user.id);
    if (deleteError) return { error: deleteError.message };

    const rows = cartItems.map((item) => ({
      user_id: user.id,
      product_id: Number(item.id),
      quantity: Math.max(1, Math.min(99, Math.floor(Number(item.qty) || 1)))
    }));
    if (!rows.length) return { ok: true };
    const { error } = await client.from('carts').insert(rows);
    return error ? { error: error.message } : { ok: true };
  };

  window.createServerOrder = async function createServerOrder(profile, items) {
    const client = getSupabase();
    const user = await getSessionUser();
    if (!client || !user) return { error: 'Login required' };

    const rpcItems = items.map((item) => ({
      product_id: Number(item.id),
      quantity: Math.max(1, Math.min(99, Math.floor(Number(item.qty) || 1)))
    }));
    const { data, error } = await client.rpc('create_order', {
      p_name: String(profile.name || '').trim().slice(0, 140),
      p_phone: String(profile.phone || '').trim().slice(0, 40),
      p_city: String(profile.city || '').trim().slice(0, 100),
      p_email: String(profile.email || user.email || '').trim().slice(0, 254),
      p_items: rpcItems
    });
    return error ? { error: error.message } : { order: data };
  };

  window.loadServerOrders = async function loadServerOrders() {
    const client = getSupabase();
    const user = await getSessionUser();
    if (!client || !user) return [];
    const { data, error } = await client
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  };

  window.updateServerOrder = async function updateServerOrder(orderId, patch) {
    const client = getSupabase();
    if (!client) return { error: 'Supabase unavailable' };
    if (!(await isAdmin())) return { error: 'Admin access required' };

    const allowed = {};
    if (typeof patch.status === 'string') allowed.status = patch.status;
    if (patch.total !== undefined) allowed.total = Math.max(0, Number(patch.total) || 0);
    if (patch.paid !== undefined) allowed.paid = Math.max(0, Number(patch.paid) || 0);
    const { error } = await client.from('orders').update(allowed).eq('id', orderId);
    return error ? { error: error.message } : { ok: true };
  };

  window.deleteServerOrder = async function deleteServerOrder(orderId) {
    const client = getSupabase();
    if (!client) return { error: 'Supabase unavailable' };
    if (!(await isAdmin())) return { error: 'Admin access required' };
    const { error } = await client.from('orders').delete().eq('id', orderId);
    return error ? { error: error.message } : { ok: true };
  };
})();
