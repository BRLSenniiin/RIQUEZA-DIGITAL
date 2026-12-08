// ══════════════════════════════════════════════════════════════════════════
// paginas/consultoria/estrutura.js — estrutura da página "Consultoria" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/consultoria/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/consultoria/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['consultoria'] = {
  ativa: 'mk-cs-visao',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-cs-visao',   // Visão Geral
    'mk-cs-precificacao',   // Modelos de Preço
    'mk-cs-coaching',   // Coaching e Pacotes
    'mk-cs-venda',   // Como Vender o Preço
    'mk-cs-erros',   // Erros Fatais
    'mk-cs-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · CONSULTORIA E COACHING</div>
  <h1 class="ppage-title">🎯 <em>Consultoria e Coaching</em> — Venda o Conhecimento, Não o Tempo</h1>
  <p class="ppage-lead">O modelo com maior teto de precificação por hora deste portal — porque não vende execução, vende julgamento. Os quatro modelos de preço, faixas reais de mercado em 2026, e como migrar de hora para valor sem perder cliente.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">6 Módulos</span>
    <span class="ppage-tag">US$75-500+/hora</span>
    <span class="ppage-tag">Precificação Baseada em Valor</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-cs-visao" onclick="mkTab('cs-visao')">Visão Geral</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cs-precificacao" onclick="mkTab('cs-precificacao')">Modelos de Preço</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cs-coaching" onclick="mkTab('cs-coaching')">Coaching e Pacotes</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cs-venda" onclick="mkTab('cs-venda')">Como Vender o Preço</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cs-erros" onclick="mkTab('cs-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cs-biblio" onclick="mkTab('cs-biblio')">Biblioteca</button>
</nav>

`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('freelance')"><span class="ppage-next-emoji">💼</span><div><div class="ppage-next-name">Freelance</div><div class="ppage-next-desc">A diferença entre entregar projeto e vender conselho.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('ia')"><span class="ppage-next-emoji">🤖</span><div><div class="ppage-next-name">Inteligência Artificial</div><div class="ppage-next-desc">O nicho de consultoria de maior demanda em 2026.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('livros')"><span class="ppage-next-emoji">📚</span><div><div class="ppage-next-name">Livros</div><div class="ppage-next-desc">Um livro publicado é o cartão de visita mais forte para consultoria.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
`
}
