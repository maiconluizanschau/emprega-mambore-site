// Medição de visitas do Emprega Mamborê, com aviso de cookies:
// - Google Analytics (GA4): carrega sempre, mas só grava cookies depois do "Aceitar" (modo de consentimento).
// - Microsoft Clarity (mapas de calor e gravação das sessões): só carrega depois do "Aceitar".
// Para trocar de conta, mude GA_ID (começa com "G-") ou CLARITY_ID. Com GA_ID vazio, nada é carregado.
(function () {
  var GA_ID = 'G-NM2VPSMPGH';
  var CLARITY_ID = 'zu3c5k5n1v';
  var KEY = 'em-cookies'; // "sim" ou "nao", guardado no navegador da pessoa

  if (!/^G-[A-Z0-9]+$/.test(GA_ID)) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  // Modo de consentimento: nada de cookies até a pessoa aceitar.
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  gtag('consent', 'default', {
    analytics_storage: choice === 'sim' ? 'granted' : 'denied',
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    wait_for_update: 500
  });
  gtag('js', new Date());
  gtag('config', GA_ID, { anonymize_ip: true });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  function clarity() {
    if (!/^[a-z0-9]+$/.test(CLARITY_ID) || window.clarity) return;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  }
  if (choice === 'sim') clarity();

  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: value === 'sim' ? 'granted' : 'denied' });
    if (value === 'sim') clarity();
    else if (window.clarity) window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
  }

  function banner() {
    if (document.getElementById('cookie-bar')) return;
    var css = document.createElement('style');
    css.textContent = '#cookie-bar{position:fixed;left:16px;right:16px;bottom:16px;z-index:50;max-width:560px;margin:auto;background:#102c62;color:#fff;border-radius:14px;padding:16px 18px;box-shadow:0 10px 30px #0004;font:14px/1.5 system-ui,-apple-system,sans-serif}' +
      '#cookie-bar p{margin:0 0 12px}#cookie-bar a{color:#8dbaff;text-decoration:underline}' +
      '#cookie-bar .b{display:flex;gap:10px;flex-wrap:wrap}#cookie-bar button{border:0;border-radius:9px;padding:10px 16px;font:700 14px system-ui,sans-serif;cursor:pointer}' +
      '#cookie-bar .ok{background:#fff;color:#164aa2}#cookie-bar .no{background:transparent;color:#fff;border:1px solid #8aa6d5}';
    document.head.appendChild(css);
    var bar = document.createElement('div');
    bar.id = 'cookie-bar';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Aviso de cookies');
    bar.innerHTML = '<p>Usamos cookies para contar as visitas e melhorar o site. Nenhum dado é vendido. ' +
      'Saiba mais na <a href="/privacidade/">Política de Privacidade</a>.</p>' +
      '<div class="b"><button type="button" class="ok">Aceitar</button><button type="button" class="no">Recusar</button></div>';
    bar.querySelector('.ok').onclick = function () { save('sim'); bar.remove(); };
    bar.querySelector('.no').onclick = function () { save('nao'); bar.remove(); };
    document.body.appendChild(bar);
  }

  // Link "Preferências de cookies" (rodapé e Política de Privacidade) reabre o aviso.
  window.emCookies = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    banner();
  };

  function ready() {
    var links = document.querySelectorAll('[data-cookies]');
    for (var i = 0; i < links.length; i++) {
      links[i].hidden = false;
      links[i].onclick = function (e) { e.preventDefault(); window.emCookies(); };
    }
    if (choice !== 'sim' && choice !== 'nao') banner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
