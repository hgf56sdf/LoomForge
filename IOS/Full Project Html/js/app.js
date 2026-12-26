/* ==========================================================================
   Physics Final Study Platform — Application bootstrap
   ========================================================================== */
(function () {
  'use strict';

  function start() {
    const PP = window.PhysicsPrep;
    if (!PP || !PP.router) {
      console.error('PhysicsPrep failed to load.');
      return;
    }
    try {
      PP.router.init();
    } catch (err) {
      console.error('Startup error:', err);
      const root = document.getElementById('view-root');
      if (root) {
        root.innerHTML = '<div class="empty-state"><div class="empty-state-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10.3 4.2 2.7 17.4A1.8 1.8 0 0 0 4.3 20h15.4a1.8 1.8 0 0 0 1.6-2.6L13.7 4.2a2 2 0 0 0-3.4 0Z"/></svg></div><h3>The app could not start</h3><p>' + (err && err.message ? String(err.message).replace(/</g, '&lt;') : 'Unexpected error') + '</p></div>';
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
