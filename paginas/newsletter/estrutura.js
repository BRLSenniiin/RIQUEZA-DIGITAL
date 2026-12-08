// ══════════════════════════════════════════════════════════════════════════
// paginas/newsletter/estrutura.js — estrutura da página "Newsletter" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/newsletter/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/newsletter/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['newsletter'] = {
  ativa: 'mk-nl-fundamentos',   // aba que já abre carregada
  abrir: 'mk-nl-fundamentos',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-nl-fundamentos',   // Por Que Newsletter
    'mk-nl-plataformas',   // Plataformas
    'mk-nl-leadmagnet',   // Lead Magnet e Captação
    'mk-nl-conteudo',   // Conteúdo e Formato
    'mk-nl-crescimento',   // Crescimento da Lista
    'mk-nl-metricas',   // Métricas e Entregabilidade
    'mk-nl-monetizacao',   // Monetização
    'mk-nl-erros',   // Erros Fatais
    'mk-nl-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · NEWSLETTER</div>
  <h1 class="ppage-title">📧 <em>Newsletter</em></h1>
  <p class="ppage-lead">Email é o único canal de distribuição que você realmente possui. Diferente de seguidores em redes sociais — alugados de algoritmos que mudam sem aviso — uma lista de email é um ativo que você controla, exporta e leva embora se precisar.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">12 Módulos</span>
    <span class="ppage-tag">Ativo Próprio</span>
    <span class="ppage-tag">Alta Conversão</span>
    <span class="ppage-tag">Receita Recorrente</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-nl-fundamentos" onclick="mkTab('nl-fundamentos')">Por Que Newsletter</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-nl-plataformas" onclick="mkTab('nl-plataformas')">Plataformas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-nl-leadmagnet" onclick="mkTab('nl-leadmagnet')">Lead Magnet e Captação</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-nl-conteudo" onclick="mkTab('nl-conteudo')">Conteúdo e Formato</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-nl-crescimento" onclick="mkTab('nl-crescimento')">Crescimento da Lista</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-nl-metricas" onclick="mkTab('nl-metricas')">Métricas e Entregabilidade</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-nl-monetizacao" onclick="mkTab('nl-monetizacao')">Monetização</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-nl-erros" onclick="mkTab('nl-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-nl-biblio" onclick="mkTab('nl-biblio')">Biblioteca</button>
</nav>

<!-- ═══ POR QUE NEWSLETTER ═══ -->
`,
  fim: `<div class="ppage-next-bar">
  <div class="ppage-next-label">PRÓXIMOS PASSOS</div>
  <div class="ppage-next-link" onclick="openPortalPage('blogs')"><span class="ppage-next-emoji">📝</span><div><div class="ppage-next-name">Blogs e SEO</div><div class="ppage-next-desc">Tráfego orgânico do Google como fonte constante de novos assinantes para sua lista.</div></div></div>
  <div class="ppage-next-link" onclick="openPortalPage('conteudo')"><span class="ppage-next-emoji">🎥</span><div><div class="ppage-next-name">Criação de Conteúdo</div><div class="ppage-next-desc">Construir audiência em vídeo e redes sociais que alimenta o crescimento da sua newsletter.</div></div></div>
  <div class="ppage-next-link" onclick="openPortalPage('marketing')"><span class="ppage-next-emoji">📊</span><div><div class="ppage-next-name">Marketing Digital</div><div class="ppage-next-desc">Copy, funis e conversão para transformar assinantes em clientes.</div></div></div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
</div>`
}
