/* Secure runtime adapter. Keep this isolated from the legacy UI during migration. */
(function () {
  'use strict';

  const STATUS_LABELS = {
    received: 'Order Received', deposit: 'Deposit Confirmed', ordered: 'Ordered from Supplier',
    shipped: 'Shipped / On The Way', harare: 'Arrived Harare', ready: 'Ready for Collection / Delivery',
    delivered: 'Delivered / Collected'
  };
  let profile = null;
  let sessionUser = null;
  let admin = false;
  let serverCart = [];
  let serverOrders = [];

  const client = () => window.supabaseClient || (typeof supabaseClient !== 'undefined' ? supabaseClient : null);
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
  const money = (value) => (Number(value) || 0).toFixed(2);
  const notify = (text) => { if (typeof showToast === 'function') showToast(text); };

  async function checkAdmin() {
    const db = client();
    if (!db || !sessionUser) return false;
    const { data, error } = await db.rpc('is_admin');
    admin = !error && data === true;
    return admin;
  }
  async function fetchProfile() {
    const db = client();
    if (!db || !sessionUser) { profile = null; return null; }
    const { data, error } = await db.from('profiles').select('id,name,phone,city,email').eq('id', sessionUser.id).maybeSingle();
    if (error) throw error;
    profile = data || { id: sessionUser.id, name: '', phone: '', city: '', email: sessionUser.email || '' };
    return profile;
  }
  async function refreshOrders() {
    const db = client();
    if (!db || !sessionUser) { serverOrders = []; return serverOrders; }
    const { data, error } = await db.from('orders')
      .select('id,user_id,name,phone,city,email,status,subtotal,fee,total,paid,created_at,order_items(id,product_id,product_name,quantity,unit_price),payments(id,amount,note,created_at)')
      .order('created_at', { ascending: false });
    if (error) throw error;
    serverOrders = data || [];
    return serverOrders;
  }
  async function refreshCart() {
    const db = client();
    if (!db || !sessionUser) { serverCart = []; cart = []; return []; }
    const { data, error } = await db.from('carts')
      .select('quantity,product_id,products(id,name,price,old_price,category,tag,description,image_url,icon)')
      .eq('user_id', sessionUser.id);
    if (error) throw error;
    serverCart = (data || []).filter(r => r.products).map(r => ({
      id: r.products.id, name: r.products.name, price: Number(r.products.price),
      old: Number(r.products.old_price || r.products.price), cat: r.products.category,
      tag: r.products.tag, desc: r.products.description, img: r.products.image_url,
      icon: r.products.icon, qty: Number(r.quantity)
    }));
    cart = serverCart.slice();
    return cart;
  }
  async function saveCartRemote() {
    const db = client();
    if (!db || !sessionUser) return;
    const items = (cart || []).map(i => ({ user_id: sessionUser.id, product_id: Number(i.id), quantity: Math.max(1, Math.min(99, Math.floor(Number(i.qty) || 1))) }));
    // Use upsert+delete reconciliation to keep one authoritative row per user/product.
    if (items.length) {
      const { error } = await db.from('carts').upsert(items, { onConflict: 'user_id,product_id' });
      if (error) throw error;
      const ids = items.map(i => i.product_id);
      const { error: pruneError } = await db.from('carts').delete().eq('user_id', sessionUser.id).not('product_id', 'in', `(${ids.join(',')})`);
      if (pruneError) throw pruneError;
    } else {
      const { error } = await db.from('carts').delete().eq('user_id', sessionUser.id);
      if (error) throw error;
    }
    serverCart = cart.slice();
  }

  // Synchronous UI predicates only mirror state fetched from Supabase; RLS is the real boundary.
  window.isAdmin = () => admin;
  window.isLoggedIn = () => !!sessionUser;
  window.getUser = () => profile;
  window.getOrders = () => serverOrders;
  window.getMyOrders = () => sessionUser ? serverOrders.filter(o => o.user_id === sessionUser.id) : [];
  window.saveOrders = () => { throw new Error('Orders must be changed through authorized Supabase RPCs.'); };
  window.createOrder = () => { throw new Error('Orders must be created through the Supabase checkout RPC.'); };
  window.updateOrder = () => { throw new Error('Orders must be changed through authorized Supabase RPCs.'); };
  window.setAdmin = () => { admin = false; };
  window.getAdminPIN = () => null;
  window.setAdminPIN = () => { throw new Error('PIN administration has been removed.'); };
  window.loadCartForUser = () => serverCart.slice();
  window.saveCartForUser = () => { saveCartRemote().catch(e => { console.error(e); notify('Could not save your cart. Check your connection.'); }); };
  window.saveUser = () => { notify('Profile changes must be saved to your authenticated account.'); };
  window.userLogout = () => { client()?.auth.signOut(); };

  window.realSignUp = async function (name, phone, city, email, password) {
    const db = client();
    if (!db) return { error: 'Supabase is not configured.' };
    const { data, error } = await db.auth.signUp({ email, password, options: { data: { name, phone, city } } });
    if (error) return { error: error.message };
    sessionUser = data.user || null;
    if (sessionUser && data.session) {
      try { await fetchProfile(); } catch (e) { return { error: e.message }; }
    }
    return { user: profile, confirmationRequired: !data.session };
  };
  window.realLogin = async function (email, password) {
    const db = client();
    if (!db) return { error: 'Supabase is not configured.' };
    const { data, error } = await db.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    sessionUser = data.user;
    try { await fetchProfile(); await checkAdmin(); await refreshOrders(); await refreshCart(); }
    catch (e) { return { error: e.message }; }
    return { user: profile || { name: email.split('@')[0] } };
  };
  window.realLogout = async function () {
    const db = client();
    if (db) await db.auth.signOut();
    sessionUser = null; profile = null; admin = false; serverOrders = []; serverCart = []; cart = [];
  };
  window.saveProfile = async function () {
    if (!sessionUser) return notify('Login required.');
    const db = client();
    const payload = {
      id: sessionUser.id,
      name: (document.getElementById('editName')?.value || profile?.name || '').trim().slice(0, 140),
      phone: (document.getElementById('editPhone')?.value || profile?.phone || '').trim().slice(0, 40),
      city: (document.getElementById('editCity')?.value || profile?.city || '').trim().slice(0, 100),
      email: sessionUser.email || '', updated_at: new Date().toISOString()
    };
    const { error } = await db.from('profiles').upsert(payload, { onConflict: 'id' });
    if (error) return notify(error.message);
    profile = payload; notify('Profile saved!'); renderPage();
  };

  window.adminLogin = async function () {
    const email = document.getElementById('adminEmail')?.value.trim().toLowerCase();
    const password = document.getElementById('adminPass')?.value;
    if (!email || !password) return notify('Enter admin email and password.');
    const db = client();
    if (!db) return notify('Supabase is not configured.');
    const { data, error } = await db.auth.signInWithPassword({ email, password });
    if (error) return notify(error.message);
    sessionUser = data.user;
    if (!(await checkAdmin())) {
      await db.auth.signOut(); sessionUser = null;
      return notify('This account is not authorized as an administrator.');
    }
    try { await fetchProfile(); await refreshOrders(); } catch (e) { return notify(e.message); }
    notify('Admin login successful.'); renderMenu(); renderPage();
  };
  window.adminLogout = async function () {
    await window.realLogout(); notify('Logged out.'); renderMenu(); renderPage();
  };

  window.checkoutWhatsApp = async function () {
    if (!cart?.length) return notify('Cart is empty.');
    if (!sessionUser) {
      document.body.classList.add('auth-mode');
      document.getElementById('splash')?.classList.add('show');
      document.body.style.overflow = 'hidden';
      goSplash(4);
      return notify('Please log in before placing your order.');
    }
    if (!profile?.name || !profile?.phone) return notify('Add your name and WhatsApp number in your profile first.');
    const db = client();
    const items = cart.map(i => ({ product_id: Number(i.id), quantity: Number(i.qty) }));
    const { data: orderId, error } = await db.rpc('create_order', {
      p_name: profile.name, p_phone: profile.phone, p_city: profile.city || '',
      p_email: sessionUser.email || '', p_items: items
    });
    if (error) return notify(error.message);
    const { data: order, error: readError } = await db.from('orders')
      .select('id,total,subtotal,fee,order_items(product_name,quantity,unit_price)')
      .eq('id', orderId).single();
    if (readError) return notify('Order created, but details could not load. Order ID: ' + orderId);
    cart = []; await saveCartRemote(); await refreshOrders();
    const lines = (order.order_items || []).map(i => `${i.product_name} - $${money(i.unit_price)} x ${i.quantity} = $${money(i.unit_price * i.quantity)}`);
    const text = [`Hi Melsie! New Order ${order.id}`, `Name: ${profile.name}`, `Phone: ${profile.phone}`, '', ...lines, '', `Subtotal: $${money(order.subtotal)}`, `Fee: $${money(order.fee)}`, `Total: $${money(order.total)}`].join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    notify(`Order ${order.id} created.`); showPage('track');
  };

  window.adminSetStatus = async (id, status) => {
    const { error } = await client().rpc('admin_set_order_status', { p_order_id: id, p_status: status });
    if (error) return notify(error.message);
    await refreshOrders(); renderPage(); notify('Status updated.');
  };
  window.adminSetTotalPrompt = async (id) => {
    const value = Number(prompt('New total for ' + id));
    if (!Number.isFinite(value) || value < 0) return;
    const { error } = await client().rpc('admin_set_order_total', { p_order_id: id, p_total: value });
    if (error) return notify(error.message);
    await refreshOrders(); renderPage(); notify('Total updated.');
  };
  window.addPaymentPrompt = async (id) => {
    const value = Number(prompt('Payment amount for ' + id));
    if (!Number.isFinite(value) || value <= 0) return;
    const { error } = await client().rpc('admin_add_payment', { p_order_id: id, p_amount: value, p_note: '' });
    if (error) return notify(error.message);
    await refreshOrders(); renderPage(); notify('Payment recorded.');
  };
  window.adminDeleteOrder = async (id) => {
    if (!admin || !confirm('Delete order ' + id + '?')) return;
    const { error } = await client().from('orders').delete().eq('id', id);
    if (error) return notify(error.message);
    await refreshOrders(); renderPage(); notify('Order deleted.');
  };

  function renderAdmin() {
    const root = document.getElementById('pageContent');
    if (!root) return;
    if (!admin) {
      root.innerHTML = `<section class="card"><h2>Administrator sign in</h2><p>Use your Supabase Auth administrator account.</p><label>Email</label><input id="adminEmail" type="email" autocomplete="username"><label>Password</label><input id="adminPass" type="password" autocomplete="current-password"><button class="btn" onclick="adminLogin()">Sign in</button></section>`;
      return;
    }
    const totalPaid = serverOrders.reduce((s,o) => s + Number(o.paid || 0), 0);
    const outstanding = serverOrders.reduce((s,o) => s + Number(o.total || 0) - Number(o.paid || 0), 0);
    root.innerHTML = `<section class="card"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><h2>Admin dashboard</h2><button class="btn secondary" style="width:auto" onclick="adminLogout()">Log out</button></div><p>${serverOrders.length} orders · Paid $${money(totalPaid)} · Outstanding $${money(outstanding)}</p></section>
      <section class="card"><h2>Catalog</h2><label>Name</label><input id="adminProductName" maxlength="140"><label>Price</label><input id="adminProductPrice" type="number" min="0" step="0.01"><label>Category</label><select id="adminProductCategory"><option>Ladies</option><option>Men</option><option>Kids</option><option>Shoes &amp; Bags</option><option>Gadgets</option></select><label>Description</label><input id="adminProductDescription" maxlength="500"><label>HTTPS image URL</label><input id="adminProductImage" type="url"><button class="btn" onclick="adminCreateProduct()">Add product</button></section>
      <section class="card"><h2>Orders (${serverOrders.length})</h2>${serverOrders.map(o => `<article class="order-card"><b>${escapeHtml(o.id)}</b> · ${escapeHtml(o.name)} · ${escapeHtml(o.phone)}<p>Total $${money(o.total)} · Paid $${money(o.paid)} · ${escapeHtml(STATUS_LABELS[o.status] || o.status)}</p><p>${(o.order_items || []).map(i => `${escapeHtml(i.product_name)} × ${Number(i.quantity)} — $${money(i.unit_price)}`).join('<br>')}</p><label>Status</label><select onchange="adminSetStatus('${escapeHtml(o.id)}',this.value)">${Object.entries(STATUS_LABELS).map(([v,l]) => `<option value="${v}" ${v===o.status?'selected':''}>${l}</option>`).join('')}</select><div style="display:flex;gap:8px"><button class="btn secondary" onclick="adminSetTotalPrompt('${escapeHtml(o.id)}')">Set total</button><button class="btn secondary" onclick="addPaymentPrompt('${escapeHtml(o.id)}')">Add payment</button><button class="btn secondary" onclick="adminDeleteOrder('${escapeHtml(o.id)}')">Delete</button></div></article>`).join('') || '<p>No orders yet.</p>'}</section>`;
  }

  window.adminCreateProduct = async function () {
    if (!admin) return notify('Admin access required.');
    const name = document.getElementById('adminProductName')?.value.trim();
    const price = Number(document.getElementById('adminProductPrice')?.value);
    const category = document.getElementById('adminProductCategory')?.value;
    const description = document.getElementById('adminProductDescription')?.value.trim() || '';
    const image_url = document.getElementById('adminProductImage')?.value.trim() || '';
    if (!name || !Number.isFinite(price) || price < 0) return notify('Enter a product name and valid price.');
    if (image_url && new URL(image_url).protocol !== 'https:') return notify('Image URL must use HTTPS.');
    const { error } = await client().from('products').insert({ name, price, old_price: price, category, description, image_url, tag: 'New', is_active: true });
    if (error) return notify(error.message);
    await window.loadSupabaseProducts?.(); renderAdmin(); notify('Product added.');
  };
  window.adminDeleteProduct = async function (id) {
    if (!admin || !confirm('Deactivate this product?')) return;
    const { error } = await client().from('products').update({ is_active: false }).eq('id', id);
    if (error) return notify(error.message);
    await window.loadSupabaseProducts?.(); renderAdmin(); notify('Product deactivated.');
  };

  const originalRenderPage = window.renderPage;
  window.renderPage = function () {
    if (typeof page !== 'undefined' && page === 'admin') return renderAdmin();
    return originalRenderPage?.apply(this, arguments);
  };

  async function initialize() {
    const db = client();
    if (!db) return;
    try {
      const { data } = await db.auth.getSession();
      sessionUser = data.session?.user || null;
      if (sessionUser) {
        await fetchProfile(); await checkAdmin(); await refreshOrders(); await refreshCart();
      }
      db.auth.onAuthStateChange((_event, session) => {
        // Defer Supabase calls outside the auth callback to avoid auth-lock deadlocks.
        setTimeout(async () => {
          sessionUser = session?.user || null;
          if (sessionUser) {
            try { await fetchProfile(); await checkAdmin(); await refreshOrders(); await refreshCart(); }
            catch (e) { console.error('Could not initialize authenticated data', e); }
          } else {
            profile = null; admin = false; serverOrders = []; serverCart = []; cart = [];
          }
          if (typeof renderPage === 'function') renderPage();
          if (typeof renderMenu === 'function') renderMenu();
        }, 0);
      });
    } catch (e) { console.error('Supabase session initialization failed', e); }
  }
  window.refreshSupabaseOrders = refreshOrders;
  window.initializeSecureRuntime = initialize;
  initialize();
})();
