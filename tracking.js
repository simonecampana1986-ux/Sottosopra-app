/* TRACCIAMENTO SOTTOSOPRA
   Inserire qui gli ID degli account DI SOTTOSOPRA (non dell'agenzia).
   Lasciati vuoti, non viene caricato nulla. */
var SS_PIXEL_ID = '';      // es. '123456789012345'  (Meta Events Manager)
var SS_GA4_ID   = '';      // es. 'G-XXXXXXXXXX'     (Google Analytics 4)

(function () {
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
})();
