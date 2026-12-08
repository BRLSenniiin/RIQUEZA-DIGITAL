// ══════════════════════════════════════════════════════════════════════════
// paginas/impressao3d/estrutura.js — estrutura da página "Impressão 3D" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/impressao3d/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/impressao3d/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['impressao3d'] = {
  ativa: 'mk-i3-fundamentos',   // aba que já abre carregada
  abrir: 'mk-i3-fundamentos',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-i3-fundamentos',   // Por Que Impressão 3D
    'mk-i3-hardware',   // Hardware
    'mk-i3-software',   // Software e Fatiamento
    'mk-i3-modelagem',   // Modelagem
    'mk-i3-materiais',   // Materiais
    'mk-i3-nichos',   // Nichos Lucrativos
    'mk-i3-vendadigital',   // Venda de STLs
    'mk-i3-producaofisica',   // Produção Física
    'mk-i3-erros',   // Erros Fatais
    'mk-i3-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · IMPRESSÃO 3D</div>
  <h1 class="ppage-title">🖨️ <em>Impressão 3D</em></h1>
  <p class="ppage-lead">A convergência entre digital e físico: você pode vender um arquivo digital (STL) infinitas vezes, ou transformar esse mesmo arquivo em produto físico vendável. Poucos nichos digitais têm essa dualidade de modelo de negócio.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">11 Módulos</span>
    <span class="ppage-tag">Físico e Digital</span>
    <span class="ppage-tag">Nicho Maker</span>
    <span class="ppage-tag">Margem Alta</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-i3-fundamentos" onclick="mkTab('i3-fundamentos')">Por Que Impressão 3D</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-i3-hardware" onclick="mkTab('i3-hardware')">Hardware</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-i3-software" onclick="mkTab('i3-software')">Software e Fatiamento</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-i3-modelagem" onclick="mkTab('i3-modelagem')">Modelagem</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-i3-materiais" onclick="mkTab('i3-materiais')">Materiais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-i3-nichos" onclick="mkTab('i3-nichos')">Nichos Lucrativos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-i3-vendadigital" onclick="mkTab('i3-vendadigital')">Venda de STLs</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-i3-producaofisica" onclick="mkTab('i3-producaofisica')">Produção Física</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-i3-erros" onclick="mkTab('i3-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-i3-biblio" onclick="mkTab('i3-biblio')">Biblioteca</button>
</nav>

<!-- ═══ POR QUE IMPRESSÃO 3D ═══ -->
`,
  fim: `<div class="ppage-next-bar">
  <div class="ppage-next-label">PRÓXIMOS PASSOS</div>
  <div class="ppage-next-link" onclick="openPortalPage('3d')"><span class="ppage-next-emoji">🧊</span><div><div class="ppage-next-name">Modelagem 3D</div><div class="ppage-next-desc">Aprofunde habilidades de modelagem que alimentam diretamente sua produção de impressão.</div></div></div>
  <div class="ppage-next-link" onclick="openPortalPage('assets')"><span class="ppage-next-emoji">🎨</span><div><div class="ppage-next-name">Assets para Jogos</div><div class="ppage-next-desc">Modelos 3D também vendem como assets digitais para desenvolvedores de jogos.</div></div></div>
  <div class="ppage-next-link" onclick="openPortalPage('ecommerce')"><span class="ppage-next-emoji">🛒</span><div><div class="ppage-next-name">E-commerce</div><div class="ppage-next-desc">Estruture a loja e operação de venda dos seus produtos físicos impressos.</div></div></div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
</div>`
}
