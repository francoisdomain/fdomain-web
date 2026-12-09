/*!
 * francoisdomain.com cookie consent
 *
 * Framework-agnostic: include it as a plain, synchronous script early in <head>
 * on every page (React SPA, static landing pages, or an Astro layout), and do
 * NOT include the raw GTM / GA4 / Meta Pixel snippets anywhere else.
 *
 *   <script src="/consent/consent.js"></script>
 *   <script src="/consent/consent.js" data-lang="fr"></script>  (force French)
 *   data-privacy-url="/privacy" data-privacy-url-fr="/fr/privacy"  (optional)
 *
 * Nothing that sets non-essential cookies loads before the visitor opts in.
 * Google Consent Mode v2 defaults are set to "denied" so any tag inside the
 * GTM container also respects the choice.
 *
 * Public API (window.FDConsent):
 *   get()            -> { analytics: bool, marketing: bool, ts, v } | null
 *   has(category)    -> bool   ('analytics' | 'marketing')
 *   open()           -> show the settings panel
 *   setLang('en'|'fr')
 *   onChange(fn)     -> fn(consent) after every saved choice
 * Any element with a data-fd-consent-open attribute opens the settings panel.
 * A "fd-consent-change" event is dispatched on window after each choice.
 */
(function () {
  'use strict';
  if (window.FDConsent) return;

  var CONFIG = {
    gtmId: 'GTM-M2VDVKK9',
    ga4Id: 'G-GM51NBVRBW',
    adsId: 'AW-16870357564',
    pixelId: '578276891199567',
    storageKey: 'fd-consent',
    version: 2, // bump to ask everyone again (e.g. when a new tracker is added)
    maxAgeDays: 182, // ask again after ~6 months (CNIL guidance)
    privacyUrl: '/privacy',
    privacyUrlFr: '/privacy'
  };

  var currentScript = document.currentScript;
  if (currentScript && currentScript.getAttribute('data-privacy-url')) {
    CONFIG.privacyUrl = CONFIG.privacyUrlFr = currentScript.getAttribute('data-privacy-url');
  }
  if (currentScript && currentScript.getAttribute('data-privacy-url-fr')) {
    CONFIG.privacyUrlFr = currentScript.getAttribute('data-privacy-url-fr');
  }

  var TEXT = {
    en: {
      title: 'Cookies on this site',
      body: 'I use a few optional cookies to understand how visitors find my books (Google Analytics) and to measure my ads (Meta and Google Ads). They are only set if you agree. You can change your mind at any time from the "Cookie settings" link at the bottom of every page.',
      accept: 'Accept all',
      reject: 'Reject all',
      customise: 'Customise',
      save: 'Save my choices',
      back: 'Back',
      privacy: 'Privacy Policy',
      necessaryTitle: 'Strictly necessary',
      necessaryDesc: 'Remember your language and your cookie choice.',
      alwaysOn: 'Always on',
      analyticsTitle: 'Analytics',
      analyticsDesc: 'Google Analytics 4 and Google Tag Manager: anonymous statistics on which pages are read and how visitors arrive.',
      marketingTitle: 'Marketing',
      marketingDesc: 'Meta Pixel and Google Ads conversion tracking: measure whether my ads on Facebook, Instagram and Google lead to book purchases.'
    },
    fr: {
      title: 'Cookies sur ce site',
      body: "J'utilise quelques cookies facultatifs pour savoir comment les lecteurs découvrent mes livres (Google Analytics) et pour mesurer mes publicités (Meta et Google Ads). Ils ne sont déposés qu'avec votre accord. Vous pouvez changer d'avis à tout moment via le lien « Paramètres des cookies » en bas de chaque page.",
      accept: 'Tout accepter',
      reject: 'Tout refuser',
      customise: 'Personnaliser',
      save: 'Enregistrer mes choix',
      back: 'Retour',
      privacy: 'Politique de confidentialité',
      necessaryTitle: 'Strictement nécessaires',
      necessaryDesc: 'Mémorisent votre langue et votre choix concernant les cookies.',
      alwaysOn: 'Toujours actifs',
      analyticsTitle: 'Mesure d’audience',
      analyticsDesc: 'Google Analytics 4 et Google Tag Manager : statistiques anonymes sur les pages lues et la provenance des visiteurs.',
      marketingTitle: 'Marketing',
      marketingDesc: 'Pixel Meta et suivi des conversions Google Ads : mesurer si mes publicités sur Facebook, Instagram et Google mènent à l’achat de livres.'
    }
  };

  // ---------------------------------------------------------------------------
  // Storage
  // ---------------------------------------------------------------------------
  function readConsent() {
    try {
      var raw = window.localStorage.getItem(CONFIG.storageKey);
      if (!raw) return null;
      var c = JSON.parse(raw);
      if (!c || c.v !== CONFIG.version) return null;
      if (Date.now() - c.ts > CONFIG.maxAgeDays * 864e5) return null;
      return { analytics: !!c.analytics, marketing: !!c.marketing, ts: c.ts, v: c.v };
    } catch (e) {
      return null;
    }
  }

  function writeConsent(analytics, marketing) {
    var c = { v: CONFIG.version, ts: Date.now(), analytics: !!analytics, marketing: !!marketing };
    try {
      window.localStorage.setItem(CONFIG.storageKey, JSON.stringify(c));
    } catch (e) { /* private mode: choice lasts for this page only */ }
    return c;
  }

  // ---------------------------------------------------------------------------
  // Google Consent Mode v2 defaults (before anything else can run)
  // ---------------------------------------------------------------------------
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () { window.dataLayer.push(arguments); };
  }
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted'
  });

  function consentModeUpdate(c) {
    var ads = c.marketing ? 'granted' : 'denied';
    window.gtag('consent', 'update', {
      ad_storage: ads,
      ad_user_data: ads,
      ad_personalization: ads,
      analytics_storage: c.analytics ? 'granted' : 'denied'
    });
  }

  // ---------------------------------------------------------------------------
  // Loaders (each runs at most once per page)
  // ---------------------------------------------------------------------------
  var loaded = { gtag: false, gtm: false, pixel: false, ga4: false, ads: false };

  function injectScript(src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    (document.head || document.documentElement).appendChild(s);
  }

  function loadGtag(firstId) {
    if (loaded.gtag) return;
    loaded.gtag = true;
    injectScript('https://www.googletagmanager.com/gtag/js?id=' + firstId);
    window.gtag('js', new Date());
  }

  function loadGTM() {
    if (loaded.gtm) return;
    loaded.gtm = true;
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    injectScript('https://www.googletagmanager.com/gtm.js?id=' + CONFIG.gtmId);
  }

  function loadPixel() {
    if (loaded.pixel) return;
    loaded.pixel = true;
    /* Meta Pixel base code */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
      n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', CONFIG.pixelId);
    window.fbq('track', 'PageView');
  }

  function applyConsent(c) {
    consentModeUpdate(c);
    if (c.analytics || c.marketing) {
      loadGtag(c.analytics ? CONFIG.ga4Id : CONFIG.adsId);
      loadGTM();
    }
    if (c.analytics && !loaded.ga4) {
      loaded.ga4 = true;
      // Sends the page_view for the page the visitor is on; SPA route
      // changes are sent by the site itself (see src/components/SEO.tsx).
      window.gtag('config', CONFIG.ga4Id);
    }
    if (c.marketing && !loaded.ads) {
      loaded.ads = true;
      window.gtag('config', CONFIG.adsId);
    }
    if (c.marketing) loadPixel();
  }

  // Remove first-party cookies the trackers may have set, when consent is withdrawn.
  function clearTrackerCookies() {
    var names = document.cookie.split(';').map(function (p) { return p.split('=')[0].trim(); });
    var host = window.location.hostname;
    var parts = host.split('.');
    var domains = ['', host, '.' + host];
    if (parts.length > 1) domains.push('.' + parts.slice(-2).join('.'));
    names.forEach(function (name) {
      if (!/^(_ga|_gid|_gat|_gcl_|_fbp|_fbc|_uet)/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Language
  // ---------------------------------------------------------------------------
  function detectLang() {
    var forced = currentScript && currentScript.getAttribute('data-lang');
    if (forced) return forced.indexOf('fr') === 0 ? 'fr' : 'en';
    var m = document.cookie.match(/(?:^|;\s*)preferred-locale=([^;]+)/);
    if (m) return decodeURIComponent(m[1]).indexOf('fr') === 0 ? 'fr' : 'en';
    var nav = (navigator.language || '').toLowerCase();
    return nav.indexOf('fr') === 0 ? 'fr' : 'en';
  }
  var lang = detectLang();

  // ---------------------------------------------------------------------------
  // UI
  // ---------------------------------------------------------------------------
  var CSS =
    '.fdc{position:fixed;z-index:2147483000;left:1rem;right:1rem;bottom:1rem;margin:0 auto;max-width:44rem;' +
    'background:#fbf8f4;color:#3a3532;border:1px solid #e4ddd4;border-radius:.75rem;' +
    'box-shadow:0 10px 40px rgba(40,30,20,.18);padding:1.25rem 1.25rem 1rem;font:15px/1.55 Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
    '.fdc *{box-sizing:border-box}' +
    '.fdc h2{font-family:Petrona,Georgia,serif;font-size:1.2rem;font-weight:500;margin:0 0 .4rem;color:#2a2523}' +
    '.fdc p{margin:0 0 .9rem}' +
    '.fdc a{color:inherit;text-decoration:underline;text-underline-offset:2px}' +
    '.fdc-actions{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}' +
    '.fdc-btn{appearance:none;cursor:pointer;font:inherit;font-weight:500;border-radius:.5rem;padding:.55rem 1rem;' +
    'border:1px solid #3a3532;background:#3a3532;color:#fbf8f4;flex:1 1 9rem}' +
    '.fdc-btn:hover{background:#2a2523}' +
    '.fdc-btn--ghost{background:transparent;color:#3a3532;border-color:#cfc6bb;flex:0 1 auto}' +
    '.fdc-btn--ghost:hover{background:#f1ebe3}' +
    '.fdc-btn:focus-visible,.fdc-switch input:focus-visible+span{outline:2px solid #8a6d4f;outline-offset:2px}' +
    '.fdc-cats{list-style:none;margin:0 0 1rem;padding:0;border-top:1px solid #e4ddd4}' +
    '.fdc-cat{display:flex;gap:1rem;justify-content:space-between;align-items:flex-start;padding:.75rem 0;border-bottom:1px solid #e4ddd4}' +
    '.fdc-cat strong{display:block;font-weight:600;margin-bottom:.15rem}' +
    '.fdc-cat small{display:block;font-size:.85rem;color:#6b625b}' +
    '.fdc-always{font-size:.8rem;color:#6b625b;white-space:nowrap;padding-top:.2rem}' +
    '.fdc-switch{position:relative;flex:none;width:2.6rem;height:1.5rem;margin-top:.1rem}' +
    '.fdc-switch input{position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}' +
    '.fdc-switch span{position:absolute;inset:0;border-radius:999px;background:#cfc6bb;transition:background .15s;pointer-events:none}' +
    '.fdc-switch span:after{content:"";position:absolute;top:.2rem;left:.2rem;width:1.1rem;height:1.1rem;border-radius:50%;background:#fff;transition:transform .15s}' +
    '.fdc-switch input:checked+span{background:#3a3532}' +
    '.fdc-switch input:checked+span:after{transform:translateX(1.1rem)}' +
    '@media (max-width:480px){.fdc{left:.5rem;right:.5rem;bottom:.5rem;padding:1rem}.fdc-btn{flex:1 1 100%}}' +
    '@media print{.fdc{display:none}}';

  var root = null;
  var view = 'banner';
  var lastFocus = null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function ensureStyles() {
    if (document.getElementById('fdc-style')) return;
    var st = document.createElement('style');
    st.id = 'fdc-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function render() {
    if (!root) return;
    var t = TEXT[lang];
    var c = readConsent() || { analytics: false, marketing: false };
    var privacyLink = '<a href="' + esc(lang === 'fr' ? CONFIG.privacyUrlFr : CONFIG.privacyUrl) + '">' + esc(t.privacy) + '</a>';
    var html = '<h2 id="fdc-title">' + esc(t.title) + '</h2>';
    if (view === 'banner') {
      html +=
        '<p id="fdc-desc">' + esc(t.body) + ' ' + privacyLink + '.</p>' +
        '<div class="fdc-actions">' +
        '<button type="button" class="fdc-btn" data-fdc="reject">' + esc(t.reject) + '</button>' +
        '<button type="button" class="fdc-btn" data-fdc="accept">' + esc(t.accept) + '</button>' +
        '<button type="button" class="fdc-btn fdc-btn--ghost" data-fdc="customise">' + esc(t.customise) + '</button>' +
        '</div>';
    } else {
      html +=
        '<p id="fdc-desc">' + privacyLink + '</p>' +
        '<ul class="fdc-cats">' +
        '<li class="fdc-cat"><div><strong>' + esc(t.necessaryTitle) + '</strong><small>' + esc(t.necessaryDesc) + '</small></div>' +
        '<span class="fdc-always">' + esc(t.alwaysOn) + '</span></li>' +
        catRow('analytics', t.analyticsTitle, t.analyticsDesc, c.analytics) +
        catRow('marketing', t.marketingTitle, t.marketingDesc, c.marketing) +
        '</ul>' +
        '<div class="fdc-actions">' +
        '<button type="button" class="fdc-btn" data-fdc="reject">' + esc(t.reject) + '</button>' +
        '<button type="button" class="fdc-btn" data-fdc="accept">' + esc(t.accept) + '</button>' +
        '<button type="button" class="fdc-btn fdc-btn--ghost" data-fdc="save">' + esc(t.save) + '</button>' +
        '</div>';
    }
    root.innerHTML = html;
  }

  function catRow(key, title, desc, checked) {
    var id = 'fdc-' + key;
    return '<li class="fdc-cat"><div><label for="' + id + '"><strong>' + esc(title) + '</strong></label><small>' + esc(desc) + '</small></div>' +
      '<span class="fdc-switch"><input type="checkbox" role="switch" id="' + id + '" data-fdc-cat="' + key + '"' + (checked ? ' checked' : '') + '><span></span></span></li>';
  }

  function show(which, focus) {
    ensureStyles();
    view = which;
    if (!root) {
      root = document.createElement('div');
      root.className = 'fdc';
      root.setAttribute('role', 'dialog');
      root.setAttribute('aria-modal', 'false');
      root.setAttribute('aria-labelledby', 'fdc-title');
      root.setAttribute('aria-describedby', 'fdc-desc');
      root.addEventListener('click', onClick);
      root.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && readConsent()) hide();
      });
      document.body.appendChild(root);
    }
    render();
    if (focus) {
      var first = root.querySelector('input,button');
      if (first) first.focus();
    }
  }

  function hide() {
    if (root && root.parentNode) root.parentNode.removeChild(root);
    root = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    lastFocus = null;
  }

  function onClick(e) {
    var btn = e.target.closest && e.target.closest('[data-fdc]');
    if (!btn) return;
    var action = btn.getAttribute('data-fdc');
    if (action === 'customise') { show('settings', true); return; }
    if (action === 'accept') return decide(true, true);
    if (action === 'reject') return decide(false, false);
    if (action === 'save') {
      var a = root.querySelector('[data-fdc-cat="analytics"]');
      var m = root.querySelector('[data-fdc-cat="marketing"]');
      return decide(a && a.checked, m && m.checked);
    }
  }

  var listeners = [];

  function decide(analytics, marketing) {
    var prev = readConsent();
    var c = writeConsent(analytics, marketing);
    hide();
    var withdrew = prev && ((prev.analytics && !c.analytics) || (prev.marketing && !c.marketing));
    if (withdrew || (!c.analytics && loaded.ga4) || (!c.marketing && loaded.pixel)) {
      // Scripts already running can't be unloaded: clear their cookies and reload clean.
      clearTrackerCookies();
      window.location.reload();
      return;
    }
    applyConsent(c);
    notify(c);
  }

  function notify(c) {
    listeners.forEach(function (fn) { try { fn(c); } catch (e) { /* ignore */ } });
    try { window.dispatchEvent(new CustomEvent('fd-consent-change', { detail: c })); } catch (e) { /* old browsers */ }
  }

  // ---------------------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------------------
  var existing = readConsent();
  if (existing) applyConsent(existing);

  function onReady(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  onReady(function () {
    if (!readConsent()) show('banner', false);
  });

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-fd-consent-open]');
    if (!el) return;
    e.preventDefault();
    lastFocus = el;
    show('settings', true);
  });

  window.FDConsent = {
    get: readConsent,
    has: function (cat) { var c = readConsent(); return !!(c && c[cat]); },
    open: function () { lastFocus = document.activeElement; show('settings', true); },
    setLang: function (l) {
      var next = String(l || '').indexOf('fr') === 0 ? 'fr' : 'en';
      if (next === lang) return;
      lang = next;
      render();
    },
    onChange: function (fn) { if (typeof fn === 'function') listeners.push(fn); }
  };
})();
