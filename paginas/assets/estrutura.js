// ══════════════════════════════════════════════════════════════════════════
// paginas/assets/estrutura.js — estrutura da página "Assets para Jogos" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/assets/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/assets/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['assets'] = {
  ativa: 'mk-ag-intro',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-ag-intro',   // Visão Geral
    'mk-ag-tendencias',   // Tendências 2026
    'mk-ag-comecar',   // Como Começar
    'mk-ag-arte2d',   // Arte 2D
    'mk-ag-modelos3d',   // Modelos 3D
    'mk-ag-tecnica',   // Técnica Profissional
    'mk-ag-audio',   // Áudio e Música
    'mk-ag-scripts',   // Scripts e Ferramentas
    'mk-ag-ia',   // Produção com IA
    'mk-ag-marketplaces',   // Marketplaces
    'mk-ag-precificacao',   // Precificação e Packs
    'mk-ag-erros',   // Erros Fatais
    'mk-ag-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · ASSETS PARA JOGOS</div>
  <h1 class="ppage-title">🧩 <em>Assets para Jogos</em></h1>
  <p class="ppage-lead">Criar e vender personagens, ambientes, sons, scripts e muito mais para desenvolvedores de jogos. Um negócio B2B de renda passiva onde o mesmo asset é vendido milhares de vezes para estúdios e devs solo que preferem comprar a produzir do zero.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">9 Módulos</span>
    <span class="ppage-tag">Unity · Unreal · Itch.io</span>
    <span class="ppage-tag">Renda Passiva B2B</span>
    <span class="ppage-tag">Baixa Concorrência Relativa</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-ag-intro" onclick="mkTab('ag-intro')">Visão Geral</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ag-tendencias" onclick="mkTab('ag-tendencias')">Tendências 2026</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ag-comecar" onclick="mkTab('ag-comecar')">Como Começar</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ag-arte2d" onclick="mkTab('ag-arte2d')">Arte 2D</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ag-modelos3d" onclick="mkTab('ag-modelos3d')">Modelos 3D</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ag-tecnica" onclick="mkTab('ag-tecnica')">Técnica Profissional</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ag-audio" onclick="mkTab('ag-audio')">Áudio e Música</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ag-scripts" onclick="mkTab('ag-scripts')">Scripts e Ferramentas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ag-ia" onclick="mkTab('ag-ia')">Produção com IA</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ag-marketplaces" onclick="mkTab('ag-marketplaces')">Marketplaces</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ag-precificacao" onclick="mkTab('ag-precificacao')">Precificação e Packs</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ag-erros" onclick="mkTab('ag-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ag-biblio" onclick="mkTab('ag-biblio')">Biblioteca</button>
</nav>

`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('3d')"><span class="ppage-next-emoji">🎨</span><div><div class="ppage-next-name">Modelagem 3D</div><div class="ppage-next-desc">A habilidade técnica por trás dos assets 3D de maior ticket.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('conteudo')"><span class="ppage-next-emoji">🎥</span><div><div class="ppage-next-name">Criação de Conteúdo</div><div class="ppage-next-desc">Divulgue seu catálogo de assets com vídeos de demonstração e devlogs.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('ativos')"><span class="ppage-next-emoji">🏗️</span><div><div class="ppage-next-name">Ativos Digitais</div><div class="ppage-next-desc">Assets de jogos como uma categoria dentro do universo maior de produtos digitais.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('freelance')"><span class="ppage-next-emoji">💼</span><div><div class="ppage-next-name">Freelance</div><div class="ppage-next-desc">Combine venda de assets prontos com encomendas sob medida para estúdios.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
`
}
