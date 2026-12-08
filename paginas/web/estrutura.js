// ══════════════════════════════════════════════════════════════════════════
// paginas/web/estrutura.js — estrutura da página "Desenvolvimento Web" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/web/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/web/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['web'] = {
  ativa: 'mk-wd-tecnico',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-wd-tecnico',   // Base Técnica
    'mk-wd-ux',   // UX e Usabilidade
    'mk-wd-analytics',   // Analytics e Métricas
    'mk-wd-traction',   // Aquisição de Clientes
    'mk-wd-momtest',   // Validação de Produto
    'mk-wd-jarvis',   // Negócio Enxuto
    'mk-wd-erros',   // Erros Fatais
    'mk-wd-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">MÓDULO DE NEGÓCIO · DESENVOLVIMENTO WEB</div>
  <h1 class="ppage-title">🌐 <em>Desenvolvimento Web</em> — Além do Código</h1>
  <p class="ppage-lead">Saber programar é metade do caminho. UX que não faz o usuário pensar, métricas que mostram o que realmente funciona, canais de aquisição de cliente, validação antes de construir, e um modelo de negócio que não exige virar uma agência — o que separa quem programa bem de quem constrói um negócio de verdade com isso.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">7 Módulos de Negócio</span>
    <span class="ppage-tag">UX · Analytics · Aquisição</span>
    <span class="ppage-tag">Freelance ou Produto</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-wd-tecnico" onclick="mkTab('wd-tecnico')">Base Técnica</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-wd-ux" onclick="mkTab('wd-ux')">UX e Usabilidade</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-wd-analytics" onclick="mkTab('wd-analytics')">Analytics e Métricas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-wd-traction" onclick="mkTab('wd-traction')">Aquisição de Clientes</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-wd-momtest" onclick="mkTab('wd-momtest')">Validação de Produto</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-wd-jarvis" onclick="mkTab('wd-jarvis')">Negócio Enxuto</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-wd-erros" onclick="mkTab('wd-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-wd-biblio" onclick="mkTab('wd-biblio')">Biblioteca</button>
</nav>

`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('programacao')"><span class="ppage-next-emoji">💻</span><div><div class="ppage-next-name">Programação</div><div class="ppage-next-desc">A base técnica que sustenta tudo o que está aqui.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('conteudo')"><span class="ppage-next-emoji">🎥</span><div><div class="ppage-next-name">Criação de Conteúdo</div><div class="ppage-next-desc">Um dos 19 canais de tração aplicado na prática.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('apps')"><span class="ppage-next-emoji">📱</span><div><div class="ppage-next-name">Apps Mobile</div><div class="ppage-next-desc">Os mesmos princípios de UX e validação aplicados a apps.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('ia')"><span class="ppage-next-emoji">🤖</span><div><div class="ppage-next-name">Inteligência Artificial</div><div class="ppage-next-desc">IA como acelerador de produtividade para o company of one.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
`
}
