// Google Analytics yalnızca ziyaretçi kabul ederse yüklenir.
(function () {
  var ID = 'G-BHQBCVBR3J';
  var KEY = 'cerez-onayi';
  var banner = document.getElementById('cerez');
  var loaded = false;

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* tercih bu ziyaretle sınırlı kalır */ }
  }

  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function clearCookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      var end = '=; Max-Age=0; path=/';
      document.cookie = name + end;
      document.cookie = name + end + '; domain=' + location.hostname;
      document.cookie = name + end + '; domain=.' + location.hostname.replace(/^www\./, '');
    });
  }

  document.getElementById('cerez-kabul').addEventListener('click', function () {
    save('kabul');
    banner.hidden = true;
    window['ga-disable-' + ID] = false;
    load();
  });
  document.getElementById('cerez-ret').addEventListener('click', function () {
    save('ret');
    banner.hidden = true;
    window['ga-disable-' + ID] = true;
    clearCookies();
  });
  document.getElementById('cerez-tercih').addEventListener('click', function () {
    banner.hidden = false;
    document.getElementById('cerez-kabul').focus();
  });

  var choice = read();
  if (choice === 'kabul') load();
  else if (choice !== 'ret') banner.hidden = false;
})();
