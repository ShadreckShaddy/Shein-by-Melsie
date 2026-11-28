
/* Admin session helpers. Authentication and authorization are enforced in Supabase. */
(function () {
  window.requireAdminSession = async function requireAdminSession() {
    if (typeof isAdmin !== 'function') return false;
    return isAdmin();
  };

  window.adminLogin = async function adminLogin() {
    const email = document.getElementById('adminEmail')?.value.trim().toLowerCase();
    const password = document.getElementById('adminPass')?.value;
    if (!email || !password) return showToast('Enter admin email and password');

    const client = typeof supabaseClient !== 'undefined' ? supabaseClient : window.supabaseClient;
    if (!client) return showToast('Authentication unavailable');
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error) return showToast(error.message);

    if (!(await window.requireAdminSession())) {
      await client.auth.signOut();
      return showToast('This account is not an administrator');
    }
    showToast('Admin logged in');
    renderMenu();
    renderPage();
  };

  window.adminLogout = async function adminLogout() {
    const client = typeof supabaseClient !== 'undefined' ? supabaseClient : window.supabaseClient;
    if (client) await client.auth.signOut();
    showToast('Logged out');
    renderMenu();
    renderPage();
  };
})();
