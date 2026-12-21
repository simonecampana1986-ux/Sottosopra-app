/* TRACCIAMENTO SOTTOSOPRA
   Inserire qui gli ID degli account DI SOTTOSOPRA (non dell'agenzia).
   Lasciati vuoti, non viene caricato nulla.
   Pixel e Analytics partono SOLO se il cliente accetta il banner dei cookie.
   La scelta resta salvata sul telefono per 6 mesi; si cambia da Altro > Preferenze cookie. */
var SS_PIXEL_ID = '1977134266183853';              // es. '123456789012345'  (Meta Events Manager)
var SS_GA4_ID   = 'G-ZPN3C9S4RJ';  // Google Analytics 4 (proprietà SottoSopra)
var SS_PRIVACY  = 'https://sottosopracasatenovo.com/privacy/';

(function () {
  var KEY = 'ss_consenso', DURATA = 182 * 864e5, attivo = false, attesa = [];

  function leggi() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && Date.now() - v.t < DURATA) return v.s;
    } catch (e) {}
    return null;
  }
  function salva(s) {
    try { localStorage.setItem(KEY, JSON.stringify({ s: s, t: Date.now() })); } catch (e) {}
  }

  function avvia() {
    if (attivo) return;
    attivo = true;
    if (SS_PIXEL_ID) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', SS_PIXEL_ID);
      fbq('track', 'PageView');
    }
    if (SS_GA4_ID) {
      var g = document.createElement('script');
      g.async = true;
      g.src = 'https://www.googletagmanager.com/gtag/js?id=' + SS_GA4_ID;
      document.head.appendChild(g);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date());
      gtag('config', SS_GA4_ID);
    }
    while (attesa.length) { try { attesa.shift()(); } catch (e) {} }
  }

  // Per eventi da inviare appena c'è il consenso (es. la prenotazione in grazie.html)
  window.ssDopoConsenso = function (fn) { if (attivo) { try { fn(); } catch (e) {} } else attesa.push(fn); };

  function banner() {
    if (document.getElementById('ss-ck')) return;
    var st = document.createElement('style');
    st.textContent =
      '#ss-ck{position:fixed;left:0;right:0;bottom:0;z-index:76;padding:16px 16px calc(16px + env(safe-area-inset-bottom));' +
      'background:#1a1113;border-top:1px solid #33201f;box-shadow:0 -10px 40px rgba(0,0,0,.6);color:#f6eeec;' +
      'font:15px/1.45 "Work Sans",system-ui,sans-serif}' +
      '#ss-ck .in{max-width:560px;margin:0 auto}' +
      '#ss-ck b{display:block;font-size:17px;margin-bottom:4px}' +
      '#ss-ck p{margin:0 0 12px;color:#b9a6a3}#ss-ck a{color:#ffd0ca}' +
      '#ss-ck .bt{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
      '#ss-ck button{min-height:48px;border-radius:12px;font:600 16px "Work Sans",system-ui,sans-serif;cursor:pointer}' +
      '#ss-ck .no{background:transparent;color:#f6eeec;border:1px solid #5a3a37}' +
      '#ss-ck .si{background:#e01414;color:#fff;border:0}';
    document.head.appendChild(st);
    var d = document.createElement('div');
    d.id = 'ss-ck';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Preferenze cookie');
    d.innerHTML = '<div class="in"><b>Cookie</b><p>Usiamo cookie di statistica e marketing (Google Analytics e Meta) ' +
      'per capire come viene usata l\'app e migliorare le nostre promozioni. Partono solo se accetti. ' +
      '<a href="' + SS_PRIVACY + '">Informativa privacy</a></p>' +
      '<div class="bt"><button type="button" class="no">Rifiuta</button><button type="button" class="si">Accetta</button></div></div>';
    document.body.appendChild(d);
    d.querySelector('.si').onclick = function () { salva('si'); d.remove(); avvia(); };
    d.querySelector('.no').onclick = function () { salva('no'); d.remove(); };
  }

  // Riapre il banner (link "Preferenze cookie"). Se prima aveva accettato, ricarica per fermare il tracciamento.
  window.ssPreferenzeCookie = function () {
    var era = leggi();
    try { localStorage.removeItem(KEY); } catch (e) {}
    if (era === 'si') { location.reload(); return; }
    banner();
  };

  if (!SS_PIXEL_ID && !SS_GA4_ID) return;
  var s = leggi();
  if (s === 'si') avvia();
  else if (s === null) {
    if (document.body) banner();
    else document.addEventListener('DOMContentLoaded', banner);
  }
})();
