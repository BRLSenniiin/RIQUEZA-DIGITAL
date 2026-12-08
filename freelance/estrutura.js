// ══════════════════════════════════════════════════════════════════════════
// paginas/freelance/estrutura.js — estrutura da página "Freelance" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/freelance/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/freelance/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['freelance'] = {
  ativa: 'mk-fl-fundamentos',   // aba que já abre carregada
  abrir: 'mk-fl-fundamentos',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-fl-fundamentos',   // Por Que Freelance
    'mk-fl-skill',   // Escolher uma Skill
    'mk-fl-portfolio',   // Portfólio
    'mk-fl-plataformas',   // Plataformas
    'mk-fl-proposta',   // Proposta e Prospecção
    'mk-fl-precificacao',   // Precificação
    'mk-fl-contratos',   // Contratos e Cobrança
    'mk-fl-entrega',   // Execução e Entrega
    'mk-fl-retencao',   // Retenção e Retainer
    'mk-fl-escala',   // Escalar Além de Você
    'mk-fl-erros',   // Erros Fatais
    'mk-fl-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · FREELANCE</div>
  <h1 class="ppage-title">👨‍💻 <em>Freelance</em></h1>
  <p class="ppage-lead">A forma mais rápida de transformar uma habilidade em renda. Sem produto para construir, sem estoque, sem sócio — você vende seu trabalho diretamente para quem precisa, e começa a faturar enquanto ainda está aprendendo a vender melhor.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">12 Módulos</span>
    <span class="ppage-tag">Início Rápido</span>
    <span class="ppage-tag">Qualquer Skill</span>
    <span class="ppage-tag">Renda Imediata</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-fl-fundamentos" onclick="mkTab('fl-fundamentos')">Por Que Freelance</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fl-skill" onclick="mkTab('fl-skill')">Escolher uma Skill</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fl-portfolio" onclick="mkTab('fl-portfolio')">Portfólio</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fl-plataformas" onclick="mkTab('fl-plataformas')">Plataformas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fl-proposta" onclick="mkTab('fl-proposta')">Proposta e Prospecção</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fl-precificacao" onclick="mkTab('fl-precificacao')">Precificação</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fl-contratos" onclick="mkTab('fl-contratos')">Contratos e Cobrança</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fl-entrega" onclick="mkTab('fl-entrega')">Execução e Entrega</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fl-retencao" onclick="mkTab('fl-retencao')">Retenção e Retainer</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fl-escala" onclick="mkTab('fl-escala')">Escalar Além de Você</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fl-erros" onclick="mkTab('fl-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fl-biblio" onclick="mkTab('fl-biblio')">Biblioteca</button>
</nav>

<!-- ═══ POR QUE FREELANCE ═══ -->
`,
  fim: `<div class="ppage-next-bar">
  <div class="ppage-next-label">PRÓXIMOS PASSOS</div>
  <div class="ppage-next-link" onclick="openPortalPage('marketing')"><span class="ppage-next-emoji">📊</span><div><div class="ppage-next-name">Marketing Digital</div><div class="ppage-next-desc">Aprenda a vender melhor seus próprios serviços com copy e posicionamento.</div></div></div>
  <div class="ppage-next-link" onclick="openPortalPage('saas')"><span class="ppage-next-emoji">☁️</span><div><div class="ppage-next-name">SaaS</div><div class="ppage-next-desc">Transforme o problema que você resolve repetidamente em produto escalável.</div></div></div>
  <div class="ppage-next-link" onclick="openPortalPage('conteudo')"><span class="ppage-next-emoji">🎥</span><div><div class="ppage-next-name">Criação de Conteúdo</div><div class="ppage-next-desc">Construa audiência própria para atrair clientes sem depender só de plataformas.</div></div></div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
</div>`
}
