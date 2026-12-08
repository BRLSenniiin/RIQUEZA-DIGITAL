// ══════════════════════════════════════════════════════════════════════════
// paginas/financas/estrutura.js — estrutura da página "Finanças Pessoais" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/financas/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/financas/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['financas'] = {
  ativa: 'mk-fn-intro',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-fn-intro',   // Visão Geral
    'mk-fn-estudos',   // Estudos de Caso
    'mk-fn-orcamento',   // Orçamento
    'mk-fn-reserva',   // Reserva de Emergência
    'mk-fn-dividas',   // Dívidas e Score
    'mk-fn-cartao',   // Cartão de Crédito
    'mk-fn-consumo',   // Consumo Consciente
    'mk-fn-psicologia',   // Psicologia do Dinheiro
    'mk-fn-previdencia',   // Previdência
    'mk-fn-seguros',   // Seguros e Patrimônio
    'mk-fn-crises',   // Crises e Virada de Chave
    'mk-fn-erros',   // Erros Fatais
    'mk-fn-mentalidade',   // Mentalidade Rica
    'mk-fn-sistema',   // Sistema Automático
    'mk-fn-regrafiscal',   // Regra Fiscal Pessoal
    'mk-fn-habitos',   // Hábitos e Negociação
    'mk-fn-biblioteca',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · FINANÇAS PESSOAIS</div>
  <h1 class="ppage-title">💰 <em>Finanças Pessoais</em></h1>
  <p class="ppage-lead">A base que sustenta todos os outros portais: antes de investir, criar ativos ou empreender, é preciso dominar o dinheiro que já passa pela sua mão. Orçamento, reserva, dívidas, crédito, previdência — e o lado psicológico que a maioria dos guias ignora: medo de arriscar, tempo perdido e dinheiro mal gasto.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">15 Módulos</span>
    <span class="ppage-tag">10 Livros Destilados</span>
    <span class="ppage-tag">Pesquisa 2026</span>
    <span class="ppage-tag">Brasil · Atualizado</span>
    <span class="ppage-tag">Comportamento + Técnica</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-fn-intro" onclick="mkTab('fn-intro')">Visão Geral</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-estudos" onclick="mkTab('fn-estudos')">Estudos de Caso</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-orcamento" onclick="mkTab('fn-orcamento')">Orçamento</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-reserva" onclick="mkTab('fn-reserva')">Reserva de Emergência</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-dividas" onclick="mkTab('fn-dividas')">Dívidas e Score</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-cartao" onclick="mkTab('fn-cartao')">Cartão de Crédito</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-consumo" onclick="mkTab('fn-consumo')">Consumo Consciente</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-psicologia" onclick="mkTab('fn-psicologia')">Psicologia do Dinheiro</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-previdencia" onclick="mkTab('fn-previdencia')">Previdência</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-seguros" onclick="mkTab('fn-seguros')">Seguros e Patrimônio</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-crises" onclick="mkTab('fn-crises')">Crises e Virada de Chave</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-erros" onclick="mkTab('fn-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-mentalidade" onclick="mkTab('fn-mentalidade')">Mentalidade Rica</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-sistema" onclick="mkTab('fn-sistema')">Sistema Automático</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-regrafiscal" onclick="mkTab('fn-regrafiscal')">Regra Fiscal Pessoal</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-habitos" onclick="mkTab('fn-habitos')">Hábitos e Negociação</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fn-biblioteca" onclick="mkTab('fn-biblioteca')">Biblioteca</button>
</nav>

<!-- ═══ VISÃO GERAL ═══ -->
`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('investimentos')"><span class="ppage-next-emoji">&#x1F4C8;</span><div><div class="ppage-next-name">Investimentos</div><div class="ppage-next-desc">Depois da base organizada, para onde direcionar o dinheiro que sobra.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('ativos')"><span class="ppage-next-emoji">&#x1F3D7;&#xFE0F;</span><div><div class="ppage-next-name">Criação de Ativos Digitais</div><div class="ppage-next-desc">Construir fontes de renda extra além do salário, com base financeira sólida.</div></div></div>
    </div>
</div>

<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>`
}
