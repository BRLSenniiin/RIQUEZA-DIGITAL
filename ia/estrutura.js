// ══════════════════════════════════════════════════════════════════════════
// paginas/ia/estrutura.js — estrutura da página "Inteligência Artificial" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/ia/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/ia/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['ia'] = {
  ativa: 'mk-ia-poder',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-ia-poder',   // O Poder da IA Hoje
    'mk-ia-agentes',   // Agentes de IA
    'mk-ia-freelance',   // Freelance e Serviços
    'mk-ia-agencia',   // Agência de Automação
    'mk-ia-ferramentas',   // Ferramentas
    'mk-ia-treinar',   // Treinar IA
    'mk-ia-erros',   // Erros Fatais
    'mk-ia-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · INTELIGÊNCIA ARTIFICIAL</div>
  <h1 class="ppage-title">🤖 <em>Inteligência Artificial</em></h1>
  <p class="ppage-lead">O que a IA já consegue fazer de verdade, onde os agentes já entregam resultado mensurável, e como transformar domínio de ferramenta em renda real — de freelance a agência de automação, com números e preços praticados por quem já está fazendo isso.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">7 Módulos</span>
    <span class="ppage-tag">Stanford AI Index 2026</span>
    <span class="ppage-tag">Freelance · Agência · SaaS</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-ia-poder" onclick="mkTab('ia-poder')">O Poder da IA Hoje</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ia-agentes" onclick="mkTab('ia-agentes')">Agentes de IA</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ia-freelance" onclick="mkTab('ia-freelance')">Freelance e Serviços</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ia-agencia" onclick="mkTab('ia-agencia')">Agência de Automação</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ia-ferramentas" onclick="mkTab('ia-ferramentas')">Ferramentas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ia-treinar" onclick="mkTab('ia-treinar')">Treinar IA</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ia-erros" onclick="mkTab('ia-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ia-biblio" onclick="mkTab('ia-biblio')">Biblioteca</button>
</nav>

`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('web')"><span class="ppage-next-emoji">🌐</span><div><div class="ppage-next-name">Desenvolvimento Web</div><div class="ppage-next-desc">A base técnica para construir os produtos que a IA acelera.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('saas')"><span class="ppage-next-emoji">☁️</span><div><div class="ppage-next-name">SaaS</div><div class="ppage-next-desc">Transforme uma automação repetida em produto escalável.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('freelance')"><span class="ppage-next-emoji">💼</span><div><div class="ppage-next-name">Freelance</div><div class="ppage-next-desc">O caminho completo de precificação e captação de cliente.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('conteudo')"><span class="ppage-next-emoji">🎥</span><div><div class="ppage-next-name">Criação de Conteúdo</div><div class="ppage-next-desc">Ferramentas de IA para produção de conteúdo em escala.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
`
}
