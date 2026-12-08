// ══════════════════════════════════════════════════════════════════════════
// paginas/especulativos/estrutura.js — estrutura da página "Mercados Especulativos" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/especulativos/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/especulativos/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['especulativos'] = {
  ativa: 'mk-esp-alerta',   // aba que já abre carregada
  abrir: 'mk-esp-alerta',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-esp-alerta',   // ⚠️ Alerta Real
    'mk-esp-daytrade',   // Day Trade
    'mk-esp-analise',   // Análise Técnica
    'mk-esp-orderbook',   // Order Book e Liquidez
    'mk-esp-opcoes',   // Opções e Derivativos
    'mk-esp-forex',   // Forex
    'mk-esp-alavancagem',   // Alavancagem
    'mk-esp-memecoins',   // Memecoins e Shitcoins
    'mk-esp-risco',   // Gestão de Risco
    'mk-esp-psicologia',   // Psicologia do Trader
    'mk-esp-manipulacao',   // Manipulação de Mercado
    'mk-esp-custos',   // Custos e Impostos
    'mk-esp-hft',   // HFT e Algoritmos
    'mk-esp-golpes',   // Golpes e Scams
    'mk-esp-alternativa',   // Alternativas Melhores
    'mk-esp-predicao',   // Mercados de Predição
    'mk-esp-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · MERCADOS ESPECULATIVOS</div>
  <h1 class="ppage-title">⚠️ <em>Mercados Especulativos</em></h1>
  <p class="ppage-lead">Day trade, opções, forex, alavancagem, memecoins — este portal existe para educar, não para incentivar. Entender os mecanismos é diferente de participar. 90%+ dos participantes perde dinheiro. Conheça os números antes dos mercados.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">20 Módulos</span>
    <span class="ppage-tag">Alto Risco</span>
    <span class="ppage-tag">Conteúdo Educacional</span>
    <span class="ppage-tag">Dados da CVM e B3</span>
    <span class="ppage-tag">Não Recomendado a Iniciantes</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-esp-alerta" onclick="mkTab('esp-alerta')">⚠️ Alerta Real</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-daytrade" onclick="mkTab('esp-daytrade')">Day Trade</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-analise" onclick="mkTab('esp-analise')">Análise Técnica</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-orderbook" onclick="mkTab('esp-orderbook')">Order Book e Liquidez</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-opcoes" onclick="mkTab('esp-opcoes')">Opções e Derivativos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-forex" onclick="mkTab('esp-forex')">Forex</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-alavancagem" onclick="mkTab('esp-alavancagem')">Alavancagem</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-memecoins" onclick="mkTab('esp-memecoins')">Memecoins e Shitcoins</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-risco" onclick="mkTab('esp-risco')">Gestão de Risco</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-psicologia" onclick="mkTab('esp-psicologia')">Psicologia do Trader</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-manipulacao" onclick="mkTab('esp-manipulacao')">Manipulação de Mercado</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-custos" onclick="mkTab('esp-custos')">Custos e Impostos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-hft" onclick="mkTab('esp-hft')">HFT e Algoritmos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-golpes" onclick="mkTab('esp-golpes')">Golpes e Scams</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-alternativa" onclick="mkTab('esp-alternativa')">Alternativas Melhores</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-predicao" onclick="mkTab('esp-predicao')">Mercados de Predição</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-esp-biblio" onclick="mkTab('esp-biblio')">Biblioteca</button>
</nav>

<!-- ═══ ALERTA REAL ═══ -->
`,
  fim: `<div class="ppage-next-bar">
  <div class="ppage-next-label">ONDE DIRECIONAR O CAPITAL</div>
  <div class="ppage-next-link" onclick="openPortalPage('investimentos')"><span class="ppage-next-emoji">📈</span><div><div class="ppage-next-name">Investimentos</div><div class="ppage-next-desc">Ações, FIIs, renda fixa e estratégias de longo prazo com evidência real de funcionamento.</div></div></div>
  <div class="ppage-next-link" onclick="openPortalPage('cripto')"><span class="ppage-next-emoji">₿</span><div><div class="ppage-next-name">Criptomoedas</div><div class="ppage-next-desc">Entender fundamentos antes de especular — a diferença entre investir e apostar em cripto.</div></div></div>
  <div class="ppage-next-link" onclick="openPortalPage('financas')"><span class="ppage-next-emoji">💰</span><div><div class="ppage-next-name">Finanças Pessoais</div><div class="ppage-next-desc">A base que deve existir antes de qualquer alocação em mercados de risco.</div></div></div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
</div>`
}
