/*
 * Production-friendly onboarding and sign-in overlay.
 * Loaded after app.js so it replaces legacy splash behavior without modifying
 * the large legacy app bundle. This is presentation only, never authorization.
 */
(function () {
  'use strict';

  const SEEN_KEY = 'melsie_seen_splash';
  const LAST_STEP_KEY = 'melsie_splash_step';
  const TOTAL_STEPS = 4;
  let step = 1;
  let touchStartX = null;

  const byId = (id) => document.getElementById(id);
  const loggedIn = () => typeof window.isLoggedIn === 'function' && window.isLoggedIn();
  const safeStorage = {
    get(key) { try { return window.localStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); } catch (_) { /* Private mode: keep session usable. */ } }
  };

  function setSplashVisible(visible) {
    const splash = byId('splash');
    if (!splash) return;
    splash.classList.toggle('show', visible);
    splash.style.display = visible ? 'flex' : 'none';
    document.body.classList.toggle('auth-mode', visible);
    document.body.style.overflow = visible ? 'hidden' : '';
    splash.setAttribute('aria-hidden', visible ? 'false' : 'true');
    if (visible) {
      const card = splash.querySelector('.splash-card');
      if (card) card.setAttribute('role', 'dialog');
      if (card) card.setAttribute('aria-modal', 'true');
    }
  }

  function syncStep() {
    for (let index = 1; index <= TOTAL_STEPS; index += 1) {
      const panel = byId(`splash${index}`);
      const dot = byId(`dot${index}`);
      const active = index === step;
      if (panel) {
        panel.style.display = active ? 'block' : 'none';
        panel.classList.toggle('active', active);
        panel.setAttribute('aria-hidden', active ? 'false' : 'true');
      }
      if (dot) {
        dot.style.background = active ? '#ff2e88' : '#ddd';
        dot.style.width = active ? '28px' : '10px';
        dot.style.borderRadius = active ? '20px' : '50%';
        dot.setAttribute('aria-current', active ? 'step' : 'false');
      }
    }
    const number = byId('splashStepNum');
    if (number) number.textContent = String(step);
    const next = byId('splashNextBtn');
    const skip = byId('splashSkipTop');
    const dots = byId('splashDots');
    const label = byId('splashStepLabel');
    const loginStep = step === TOTAL_STEPS;
    if (next) {
      next.style.display = loginStep ? 'none' : 'block';
      next.textContent = step === TOTAL_STEPS - 1 ? 'Login or Sign Up →' : 'Next →';
    }
    if (skip) skip.style.display = loginStep ? 'none' : 'block';
    if (dots) dots.style.display = loginStep ? 'none' : 'flex';
    if (label) label.style.display = loginStep ? 'none' : 'block';
    if (loginStep && typeof window.toggleAuthMode === 'function') window.toggleAuthMode('login');
    safeStorage.set(LAST_STEP_KEY, String(step));
  }

  window.goSplash = function goSplash(nextStep) {
    const target = Number(nextStep);
    if (!Number.isInteger(target) || target < 1 || target > TOTAL_STEPS) return;
    step = target;
    setSplashVisible(true);
    syncStep();
  };

  window.nextSplash = function nextSplash() {
    if (step < TOTAL_STEPS) window.goSplash(step + 1);
  };

  window.splashGoToLogin = function splashGoToLogin() { window.goSplash(TOTAL_STEPS); };
  window.splashLogin = window.splashGoToLogin;
  window.splashSignUp = function splashSignUp() {
    window.goSplash(TOTAL_STEPS);
    if (typeof window.toggleAuthMode === 'function') window.toggleAuthMode('signup');
  };

  window.finishSplash = function finishSplash() {
    safeStorage.set(SEEN_KEY, '1');
    safeStorage.set(LAST_STEP_KEY, '1');
    setSplashVisible(false);
  };

  // Onboarding skip is for guest browsing; authentication remains optional.
  window.skipSplash = function skipSplash() {
    window.finishSplash();
    if (typeof window.showToast === 'function') window.showToast('Browsing as Guest');
    if (typeof window.showPage === 'function') window.showPage('home');
  };
  window.skipAuthToGuest = window.skipSplash;

  window.checkSplash = function checkSplash() {
    if (loggedIn()) {
      setSplashVisible(false);
      return;
    }
    if (safeStorage.get(SEEN_KEY) === '1') {
      setSplashVisible(false);
      return;
    }
    step = 1;
    setSplashVisible(true);
    syncStep();
  };

  document.addEventListener('touchstart', (event) => {
    if (!byId('splash')?.classList.contains('show') || !event.touches.length) return;
    touchStartX = event.touches[0].clientX;
  }, { passive: true });
  document.addEventListener('touchend', (event) => {
    if (touchStartX === null || !event.changedTouches.length) return;
    const distance = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (distance < -60 && step < TOTAL_STEPS) window.nextSplash();
    if (distance > 60 && step > 1 && step < TOTAL_STEPS) window.goSplash(step - 1);
  }, { passive: true });

  document.addEventListener('keydown', (event) => {
    if (!byId('splash')?.classList.contains('show')) return;
    if (event.key === 'Escape' && step < TOTAL_STEPS) window.skipSplash();
    if (event.key === 'ArrowRight' && step < TOTAL_STEPS) window.nextSplash();
    if (event.key === 'ArrowLeft' && step > 1 && step < TOTAL_STEPS) window.goSplash(step - 1);
  });

  // app.js calls its legacy splash initializer before this file is loaded.
  // Re-run with the production guest-friendly behavior now that it is installed.
  window.checkSplash();
})();
