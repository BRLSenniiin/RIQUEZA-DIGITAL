// ══════════════════════════════════════════════════════════════════════════
// paginas/ativos/estrutura.js — estrutura da página "Criação de Ativos Digitais" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/ativos/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/ativos/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['ativos'] = {
  ativa: 'mk-at-intro',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-at-intro',   // O Conceito
    'mk-at-produtos',   // Produtos Digitais
    'mk-at-cursos',   // Cursos e Infoprodutos
    'mk-at-templates',   // Templates e Assets
    'mk-at-saas',   // SaaS e Plugins
    'mk-at-precificacao',   // Precificação
    'mk-at-plataformas',   // Plataformas
    'mk-at-royalties',   // Royalties Musicais
    'mk-at-dominios',   // Domínios e Flip
    'mk-at-tokenizacao',   // IP Tokenizado
    'mk-at-portfolio',   // Portfólio de Ativos
    'mk-at-afiliados',   // Programa de Afiliados
    'mk-at-erros',   // Erros Fatais
    'mk-at-newsletter',   // Newsletter Paga
    'mk-at-kdp',   // Self-Publishing KDP
    'mk-at-stock',   // Stock de Mídia
    'mk-at-pod',   // Print-on-Demand
    'mk-at-patreon',   // Assinatura de Criador
    'mk-at-podcast',   // Catálogo de Podcast/YouTube
    'mk-at-webinar',   // Webinar Evergreen
    'mk-at-nft',   // Colecionáveis Digitais
    'mk-at-biblioteca',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · CRIAÇÃO DE ATIVOS DIGITAIS</div>
  <h1 class="ppage-title">&#x1F3D7;&#xFE0F; <em>Ativos Digitais</em></h1>
  <p class="ppage-lead">A diferença fundamental entre trocar tempo por dinheiro e ter o dinheiro trabalhando por você. Produtos digitais que vendem enquanto dorme + ativos digitais como classe de investimento — royalties, domínios, IP tokenizado e portfolios de conteúdo escalável.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">21 Módulos</span>
    <span class="ppage-tag">12 Livros Destilados</span>
    <span class="ppage-tag">Pesquisa 2025</span>
    <span class="ppage-tag">Renda Passiva Real</span>
    <span class="ppage-tag">Ativos como Investimento</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-at-intro" onclick="mkTab('at-intro')">O Conceito</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-produtos" onclick="mkTab('at-produtos')">Produtos Digitais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-cursos" onclick="mkTab('at-cursos')">Cursos e Infoprodutos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-templates" onclick="mkTab('at-templates')">Templates e Assets</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-saas" onclick="mkTab('at-saas')">SaaS e Plugins</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-precificacao" onclick="mkTab('at-precificacao')">Precificação</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-plataformas" onclick="mkTab('at-plataformas')">Plataformas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-royalties" onclick="mkTab('at-royalties')">Royalties Musicais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-dominios" onclick="mkTab('at-dominios')">Domínios e Flip</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-tokenizacao" onclick="mkTab('at-tokenizacao')">IP Tokenizado</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-portfolio" onclick="mkTab('at-portfolio')">Portfólio de Ativos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-afiliados" onclick="mkTab('at-afiliados')">Programa de Afiliados</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-erros" onclick="mkTab('at-erros')">Erros Fatais</button>
    <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-newsletter" onclick="mkTab('at-newsletter')">Newsletter Paga</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-kdp" onclick="mkTab('at-kdp')">Self-Publishing KDP</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-stock" onclick="mkTab('at-stock')">Stock de Mídia</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-pod" onclick="mkTab('at-pod')">Print-on-Demand</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-patreon" onclick="mkTab('at-patreon')">Assinatura de Criador</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-podcast" onclick="mkTab('at-podcast')">Catálogo de Podcast/YouTube</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-webinar" onclick="mkTab('at-webinar')">Webinar Evergreen</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-nft" onclick="mkTab('at-nft')">Colecionáveis Digitais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-at-biblioteca" onclick="mkTab('at-biblioteca')">Biblioteca</button>
</nav>

<!-- ═══ O CONCEITO ═══ -->
`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('marketing')"><span class="ppage-next-emoji">&#x1F4CA;</span><div><div class="ppage-next-name">Marketing Digital</div><div class="ppage-next-desc">Como promover seus produtos digitais e converter audiência em vendas.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('mercados')"><span class="ppage-next-emoji">&#x1F517;</span><div><div class="ppage-next-name">Mercados Digitais</div><div class="ppage-next-desc">Afiliados — vender produtos digitais de terceiros enquanto cria os seus.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('investimentos')"><span class="ppage-next-emoji">&#x1F4C8;</span><div><div class="ppage-next-name">Investimentos</div><div class="ppage-next-desc">Alocar o capital gerado pelos seus ativos digitais de forma inteligente.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('saas')"><span class="ppage-next-emoji">&#x2601;&#xFE0F;</span><div><div class="ppage-next-name">SaaS</div><div class="ppage-next-desc">Aprofunde o modelo de software como serviço para escala máxima.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
</div>`
}
