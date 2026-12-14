/*
 * Nomyx CTA + UTM attribution
 * Load once, sitewide (before </body>).
 *
 * 1. Remembers the UTM tags a visitor arrived with (for the browser session).
 * 2. When a visitor clicks any link to the booking page, it adds:
 *      originating_cta = the button's data-cta attribute, or its text as a slug
 *      source_page     = the page the visitor clicked from
 *      utm_*           = the UTM tags they arrived with
 *    ActiveCampaign's own form script reads these from the URL and fills
 *    hidden fields 24-30 automatically.
 * 3. Exposes NomyxAttribution.fill(form, cta) for forms shown in popups later
 *    (Forms 6-9), so they can be filled without a page change.
 *
 * To name a button explicitly:  <a href="/book-infrastructure-fit-review" data-cta="hero-book">
 */
(function () {
  var BOOK_PATH = '/book-infrastructure-fit-review';
  var UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var KEY = 'nx_utm';

  function slug(s) {
    return (s || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
  }
  function saved() {
    try { return JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch (e) { return {}; }
  }
  // Remember UTMs from the landing URL (latest campaign wins within a session).
  try {
    var p = new URLSearchParams(location.search), found = {}, any = false;
    UTM.forEach(function (k) { if (p.get(k)) { found[k] = p.get(k); any = true; } });
    if (any) sessionStorage.setItem(KEY, JSON.stringify(found));
  } catch (e) {}

  function values(cta) {
    var v = { originating_cta: cta || 'direct', source_page: location.pathname };
    var u = saved();
    UTM.forEach(function (k) { if (u[k]) v[k] = u[k]; });
    return v;
  }

  function decorate(a) {
    var url;
    try { url = new URL(a.getAttribute('href'), location.href); } catch (e) { return; }
    if (url.host !== location.host || url.pathname.replace(/\/+$/, '') !== BOOK_PATH) return;
    var v = values(a.getAttribute('data-cta') || slug(a.getAttribute('aria-label') || a.textContent));
    Object.keys(v).forEach(function (k) { if (!url.searchParams.get(k)) url.searchParams.set(k, v[k]); });
    a.href = url.toString();
  }

  // Capture phase so it runs before navigation, including links added later.
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (a) decorate(a);
  }, true);

  // ActiveCampaign field numbers for the hidden attribution fields.
  var FIELD = { originating_cta: 24, source_page: 25, utm_source: 26, utm_medium: 27, utm_campaign: 28, utm_content: 29, utm_term: 30 };

  window.NomyxAttribution = {
    values: values,
    // Fill any empty hidden attribution fields in an ActiveCampaign form element.
    fill: function (form, cta) {
      if (!form) return;
      var v = values(cta);
      var url = new URLSearchParams(location.search);
      Object.keys(FIELD).forEach(function (k) {
        var el = form.querySelector('[name="field[' + FIELD[k] + ']"]');
        if (el && !el.value) el.value = url.get(k) || v[k] || '';
      });
    }
  };
})();
