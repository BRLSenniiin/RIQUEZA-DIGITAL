// ══════════════════════════════════════════════════════════════════════════
// js/iniciar.js — último arquivo a rodar: abre o portal certo quando a página é, por exemplo, marketing.html
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: normalmente nunca.
// COMO: a rota vem de window.PAGINA_INICIAL, definida em cada .html (ex.: portal/marketing).
// ══════════════════════════════════════════════════════════════════════════

const ROTA_INICIAL = window.PAGINA_INICIAL || 'home'
if (ROTA_INICIAL.indexOf('portal/') === 0) openPortalPage(ROTA_INICIAL.slice(7))
