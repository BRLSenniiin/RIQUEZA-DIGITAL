// ══════════════════════════════════════════════════════════════════════════
// paginas/investimentos/estrutura.js — estrutura da página "Investimentos" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/investimentos/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/investimentos/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['investimentos'] = {
  ativa: 'mk-iv-fundamentos',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-iv-fundamentos',   // Fundamentos
    'mk-iv-mrmarket',   // Mr. Market
    'mk-iv-value',   // Value Investing
    'mk-iv-fisher',   // 15 Pontos de Fisher
    'mk-iv-munger',   // Munger e Mental Models
    'mk-iv-lynch',   // &#128200; Mergulho: Beating the Street (Lynch)
    'mk-iv-indices',   // Índices vs. Gestão Ativa
    'mk-iv-ciclos',   // Ciclos de Mercado
    'mk-iv-psicologia',   // Psicologia do Dinheiro
    'mk-iv-risco',   // Risco e Aleatoriedade
    'mk-iv-erros',   // Erros Fatais
    'mk-iv-collins',   // &#128273; Mergulho: The Simple Path to Wealth (Collins)
    'mk-iv-bogle',   // &#128176; Mergulho: Common Sense Investing (Bogle)
    'mk-iv-elder',   // &#128218; Mergulho: Stock Market Investing for Beginners (Elder)
    'mk-iv-assaf',   // 🇧🇷 Mergulho: Mercado Financeiro (Assaf Neto)
    'mk-iv-robin',   // &#128184; Mergulho: Your Money or Your Life (Robin &amp; Dominguez)
    'mk-iv-oneil',   // &#128200; Mergulho: How to Make Money in Stocks (O&#39;Neil)
    'mk-iv-mcmillan',   // &#128202; Mergulho: Options as a Strategic Investment (McMillan)
    'mk-iv-dalio',   // &#127786; Mergulho: Principles for Navigating Big Debt Crises (Dalio)
    'mk-iv-munger-mergulho',   // &#128218; Mergulho: Poor Charlie's Almanack (Munger)
    'mk-iv-biblioteca',   // Biblioteca
    'mk-iv-cerbasi-br',   // 🇧🇷 Mergulho: Investimentos Inteligentes (Cerbasi)
    'mk-iv-nigro-br',   // 🇧🇷 Mergulho: Do Mil ao Milhão (Nigro)
    'mk-iv-brasil',   // Brasil na Prática
    'mk-iv-fortuna-br',   // 🇧🇷 Mergulho: Mercado Financeiro (Fortuna)
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · INVESTIMENTOS</div>
  <h1 class="ppage-title">&#x1F4C8; <em>Investimentos</em></h1>
  <p class="ppage-lead">Value investing, ciclos de mercado, psicologia do dinheiro e os princípios atemporais dos maiores investidores da história — Graham, Buffett, Munger, Lynch, Fisher, Bogle, Marks e Housel — destilados em um sistema prático para construir patrimônio real.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">14 Módulos</span>
    <span class="ppage-tag">16 Livros Destilados</span>
    <span class="ppage-tag">Princípios Atemporais</span>
    <span class="ppage-tag">Renda Passiva Real</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-iv-fundamentos" onclick="mkTab('iv-fundamentos')">Fundamentos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-mrmarket" onclick="mkTab('iv-mrmarket')">Mr. Market</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-value" onclick="mkTab('iv-value')">Value Investing</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-fisher" onclick="mkTab('iv-fisher')">15 Pontos de Fisher</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-munger" onclick="mkTab('iv-munger')">Munger e Mental Models</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-lynch" onclick="mkTab('iv-lynch')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128200; Mergulho: Beating the Street (Lynch)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-indices" onclick="mkTab('iv-indices')">Índices vs. Gestão Ativa</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-ciclos" onclick="mkTab('iv-ciclos')">Ciclos de Mercado</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-psicologia" onclick="mkTab('iv-psicologia')">Psicologia do Dinheiro</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-risco" onclick="mkTab('iv-risco')">Risco e Aleatoriedade</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-erros" onclick="mkTab('iv-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-collins" onclick="mkTab('iv-collins')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128273; Mergulho: The Simple Path to Wealth (Collins)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-bogle" onclick="mkTab('iv-bogle')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128176; Mergulho: Common Sense Investing (Bogle)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-elder" onclick="mkTab('iv-elder')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128218; Mergulho: Stock Market Investing for Beginners (Elder)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-assaf" onclick="mkTab('iv-assaf')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">🇧🇷 Mergulho: Mercado Financeiro (Assaf Neto)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-robin" onclick="mkTab('iv-robin')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128184; Mergulho: Your Money or Your Life (Robin &amp; Dominguez)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-oneil" onclick="mkTab('iv-oneil')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128200; Mergulho: How to Make Money in Stocks (O&#39;Neil)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-mcmillan" onclick="mkTab('iv-mcmillan')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128202; Mergulho: Options as a Strategic Investment (McMillan)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-dalio" onclick="mkTab('iv-dalio')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#127786; Mergulho: Principles for Navigating Big Debt Crises (Dalio)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-munger-mergulho" onclick="mkTab('iv-munger-mergulho')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128218; Mergulho: Poor Charlie's Almanack (Munger)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-cerbasi-br" onclick="mkTab('iv-cerbasi-br')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">🇧🇷 Mergulho: Investimentos Inteligentes (Cerbasi)</button>
<button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-nigro-br" onclick="mkTab('iv-nigro-br')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">🇧🇷 Mergulho: Do Mil ao Milhão (Nigro)</button>
<button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-fortuna-br" onclick="mkTab('iv-fortuna-br')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">🇧🇷 Mergulho: Mercado Financeiro (Fortuna)</button>
<button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-brasil" onclick="mkTab('iv-brasil')">Brasil na Prática</button>
<button class="ec-sub-btn mk-sub-btn" id="mkbtn-iv-biblioteca" onclick="mkTab('iv-biblioteca')">Biblioteca</button>
</nav>
`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('financas')"><span class="ppage-next-emoji">&#x1F4B0;</span><div><div class="ppage-next-name">Finanças Pessoais</div><div class="ppage-next-desc">A base que precisa estar sólida antes de investir.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('patrimonio')"><span class="ppage-next-emoji">&#x1F3E6;</span><div><div class="ppage-next-name">Patrimônio</div><div class="ppage-next-desc">Como estruturar e proteger o que você construiu.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('cripto')"><span class="ppage-next-emoji">&#x20BF;</span><div><div class="ppage-next-name">Criptomoedas</div><div class="ppage-next-desc">Princípios de risco aplicados a um ativo mais volátil.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('especulativos')"><span class="ppage-next-emoji">&#x1F3B2;</span><div><div class="ppage-next-name">Ativos Especulativos</div><div class="ppage-next-desc">Onde a linha entre investimento e especulação se torna decisiva.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
`
}
