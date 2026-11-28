
/* Compatibility API for existing UI calls while Supabase migration is active. */
(function () {
  window.getUser = async function getUser() {
    if (typeof loadProfile === 'function') return loadProfile();
    return null;
  };

  window.saveUser = async function saveUser(profile) {
    if (typeof saveProfile === 'function') return saveProfile(profile);
    return { error: 'Profile storage unavailable' };
  };

  window.isLoggedIn = function isLoggedIn() {
    return !!(typeof supabaseClient !== 'undefined' && supabaseClient
      && supabaseClient.auth && supabaseClient.auth.getSession);
  };
})();
