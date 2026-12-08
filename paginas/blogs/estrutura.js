// ══════════════════════════════════════════════════════════════════════════
// paginas/blogs/estrutura.js — estrutura da página "Blogs e SEO" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/blogs/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/blogs/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['blogs'] = {
  ativa: 'mk-bl-intro',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-bl-intro',   // Por Que Blog
    'mk-bl-nicho',   // Nicho e Posicionamento
    'mk-bl-seo',   // SEO Técnico
    'mk-bl-keywords',   // Palavras-Chave
    'mk-bl-conteudo',   // Conteúdo que Ranqueia
    'mk-bl-links',   // Link Building
    'mk-bl-monetizar',   // Monetização
    'mk-bl-metricas',   // Métricas
    'mk-bl-ferramentas',   // Ferramentas
    'mk-bl-erros',   // Erros Fatais
    'mk-bl-escala',   // Escala e Flip
    'mk-bl-biblio',   // Biblioteca
    'mk-bl-semantico',   // SEO Semântico
    'mk-bl-jornada',   // Jornada do Comprador
    'mk-bl-perguntas',   // Snippets e Perguntas
    'mk-bl-linkadv',   // Link Building Avançado
    'mk-bl-monetadv',   // Monetização Avançada
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · BLOGS E SEO</div>
  <h1 class="ppage-title">📝 <em>Blogs e SEO</em></h1>
  <p class="ppage-lead">O único canal de marketing digital que cresce com o tempo sem custo marginal. Um artigo bem posicionado trabalha 24h, 7 dias por semana, por anos — sem pagar por clique, sem depender de algoritmo de rede social. Blog + SEO é o maior ativo de tráfego que você pode construir.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">17 Módulos</span>
    <span class="ppage-tag">Tráfego Orgânico Real</span>
    <span class="ppage-tag">SEO Técnico e Editorial</span>
    <span class="ppage-tag">Monetização Completa</span>
    <span class="ppage-tag">ROI de Longo Prazo</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-bl-intro" onclick="mkTab('bl-intro')">Por Que Blog</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-nicho" onclick="mkTab('bl-nicho')">Nicho e Posicionamento</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-seo" onclick="mkTab('bl-seo')">SEO Técnico</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-keywords" onclick="mkTab('bl-keywords')">Palavras-Chave</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-conteudo" onclick="mkTab('bl-conteudo')">Conteúdo que Ranqueia</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-links" onclick="mkTab('bl-links')">Link Building</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-monetizar" onclick="mkTab('bl-monetizar')">Monetização</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-metricas" onclick="mkTab('bl-metricas')">Métricas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-ferramentas" onclick="mkTab('bl-ferramentas')">Ferramentas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-erros" onclick="mkTab('bl-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-escala" onclick="mkTab('bl-escala')">Escala e Flip</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-biblio" onclick="mkTab('bl-biblio')">Biblioteca</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-semantico" onclick="mkTab('bl-semantico')">SEO Semântico</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-jornada" onclick="mkTab('bl-jornada')">Jornada do Comprador</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-perguntas" onclick="mkTab('bl-perguntas')">Snippets e Perguntas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-linkadv" onclick="mkTab('bl-linkadv')">Link Building Avançado</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bl-monetadv" onclick="mkTab('bl-monetadv')">Monetização Avançada</button>
</nav>

<!-- ══ POR QUE BLOG ══ -->
`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('mercados')"><span class="ppage-next-emoji">🔗</span><div><div class="ppage-next-name">Mercados Digitais</div><div class="ppage-next-desc">Afiliados — o modelo de monetização principal de blogs de nicho.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('marketing')"><span class="ppage-next-emoji">📊</span><div><div class="ppage-next-name">Marketing Digital</div><div class="ppage-next-desc">Copy, persuasão e conversão para maximizar o retorno do tráfego orgânico.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('ativos')"><span class="ppage-next-emoji">🏗️</span><div><div class="ppage-next-name">Criação de Ativos</div><div class="ppage-next-desc">Blog como ativo vendável — site flip e portfólio de sites.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('saas')"><span class="ppage-next-emoji">☁️</span><div><div class="ppage-next-name">SaaS</div><div class="ppage-next-desc">Blog como canal de aquisição para produtos SaaS — SEO + produto próprio.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
</div>
`
}
