// ══════════════════════════════════════════════════════════════════════════
// js/casca.js — a "moldura" fixa do site (menu + área principal)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: só para mudar a estrutura fixa (ex.: acrescentar uma área nova ao lado do menu).
// COMO: o HTML do menu está em partes/menu-lateral.js e o da página inicial em partes/inicio.js.
// NÃO use crases (`) nem ${ dentro do HTML abaixo.
// ══════════════════════════════════════════════════════════════════════════

document.body.insertAdjacentHTML('afterbegin', '<div class="shell">\n\n' + PARTE_MENU_LATERAL + `  <!-- ══ MAIN ══ -->
  <main class="main">

` + PARTE_INICIO + `    <!-- VIEW: PORTAL PAGE -->
    <div class="view" id="view-portal">
      <div id="portal-page-content"></div>
    </div>

  </main>
</div>

`)
