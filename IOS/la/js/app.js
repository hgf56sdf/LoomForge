/* Folio — application bootstrap */
(function () {
  'use strict';

  var App = (window.App = window.App || {});
  var Store = App.Store;
  var UI = App.UI;

  function injectBanners(main) {
    var messages = [];
    var notice = Store.consumeNotice();
    if (notice) messages.push(notice);

    if (!Store.available && !messages.length) {
      messages.push('This browser is blocking local storage. You can use every section, but progress will not be saved after you close the tab.');
    }

    if (!messages.length) return;
    var html = messages.map(function (msg) {
      return '<div class="system-banner" role="status">' + UI.icon('alert', 17) + '<span>' + UI.esc(msg) + '</span></div>';
    }).join('');
    main.insertAdjacentHTML('afterbegin', html);
  }

  function bindSkipLink() {
    var skip = document.getElementById('skip-link');
    if (!skip) return;
    skip.addEventListener('click', function (e) {
      e.preventDefault();
      var main = document.getElementById('main-content');
      if (main) {
        try { main.focus({ preventScroll: false }); } catch (err) { main.focus(); }
      }
    });
  }

  function start() {
    App.injectBanners = injectBanners;
    bindSkipLink();
    if (App.Theme && App.Theme.init) App.Theme.init();
    App.Navigation.init();
    App.Router.start();
  }

  App.injectBanners = injectBanners;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
