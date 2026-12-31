/* ==========================================================================
   app.js — bootstrap: shell, theme, storage checks, first route.
   ========================================================================== */
(function () {
  "use strict";

  function boot() {
    // Build the sidebar and top-bar icons.
    Navigation.renderSidebar();
    Navigation.bindGlobal();
    Theme.init();

    // LocalStorage health feedback.
    if (!Store.hasStorage) {
      UI.toast("Browser storage is unavailable — progress will last for this tab only.", "warning", 6500);
    }
    if (Store.didLoadFail()) {
      UI.toast("Saved data was corrupted. A backup was kept and progress was reset.", "error", 7500);
    } else {
      const issues = Store.getLoadIssues();
      if (issues && issues.length) UI.toast(issues[0], "warning", 6000);
    }

    // Ensure a hash is present, then render.
    if (!location.hash || location.hash === "#" || location.hash === "#/") {
      history.replaceState(null, "", "#/home");
    }
    Router.navigate();

    // Update sidebar stats & page if the app is restored from the back/forward cache.
    window.addEventListener("pageshow", (e) => {
      if (e.persisted) Router.navigate();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
