// ══════════════════════════════════════════════════════════════════════════
// paginas/patrimonio/estrutura.js — estrutura da página "Patrimônio" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/patrimonio/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/patrimonio/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['patrimonio'] = {
  ativa: 'mk-pt-intro',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-pt-intro',   // Visão Geral
    'mk-pt-acoes',   // Ações e Alocação
    'mk-pt-imoveis',   // Investimento Imobiliário
    'mk-pt-holding',   // Holding Familiar
    'mk-pt-sucessao',   // Planejamento Sucessório
    'mk-pt-protecao',   // Proteção e Blindagem
    'mk-pt-dinastias',   // Dinástias e Fortunas
    'mk-pt-estudam',   // O Que os Ricos Estudam
    'mk-pt-ilicito',   // Capital Ilícito
    'mk-pt-geo',   // Geoarbitragem
    'mk-pt-arquitetos',   // Arquitetos Econômicos
    'mk-pt-erros',   // Erros Fatais
    'mk-pt-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · PATRIMÔNIO</div>
  <h1 class="ppage-title">🏦 <em>Patrimônio</em></h1>
  <p class="ppage-lead">Acumular riqueza é uma habilidade. Protegê-la e transmiti-la é outra completamente diferente. Holding familiar, planejamento sucessório, blindagem patrimonial e a psicologia de quem constrói patrimônio que atravessa gerações — com as regras atualizadas da reforma tributária de 2025/2026.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">6 Módulos</span>
    <span class="ppage-tag">Reforma Tributária 2025/26</span>
    <span class="ppage-tag">Alto Patrimônio</span>
    <span class="ppage-tag">Proteção e Sucessão</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-pt-intro" onclick="mkTab('pt-intro')">Visão Geral</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pt-acoes" onclick="mkTab('pt-acoes')">Ações e Alocação</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pt-imoveis" onclick="mkTab('pt-imoveis')">Investimento Imobiliário</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pt-holding" onclick="mkTab('pt-holding')">Holding Familiar</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pt-sucessao" onclick="mkTab('pt-sucessao')">Planejamento Sucessório</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pt-protecao" onclick="mkTab('pt-protecao')">Proteção e Blindagem</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pt-dinastias" onclick="mkTab('pt-dinastias')">Dinástias e Fortunas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pt-estudam" onclick="mkTab('pt-estudam')">O Que os Ricos Estudam</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pt-ilicito" onclick="mkTab('pt-ilicito')">Capital Ilícito</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pt-geo" onclick="mkTab('pt-geo')">Geoarbitragem</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pt-arquitetos" onclick="mkTab('pt-arquitetos')">Arquitetos Econômicos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pt-erros" onclick="mkTab('pt-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pt-biblio" onclick="mkTab('pt-biblio')">Biblioteca</button>
</nav>

`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('investimentos')"><span class="ppage-next-emoji">📈</span><div><div class="ppage-next-name">Investimentos</div><div class="ppage-next-desc">A base de acumulação antes de qualquer estrutura patrimonial.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('financas')"><span class="ppage-next-emoji">💰</span><div><div class="ppage-next-name">Finanças Pessoais</div><div class="ppage-next-desc">A disciplina de base que sustenta qualquer patrimônio futuro.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('cripto')"><span class="ppage-next-emoji">₿</span><div><div class="ppage-next-name">Criptomoedas</div><div class="ppage-next-desc">Diversificação de patrimônio em um ativo mais volátil.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('especulativos')"><span class="ppage-next-emoji">🎲</span><div><div class="ppage-next-name">Ativos Especulativos</div><div class="ppage-next-desc">Onde a linha entre patrimônio e especulação se torna decisiva.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
`
}
