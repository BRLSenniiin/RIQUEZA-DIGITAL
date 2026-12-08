// ══════════════════════════════════════════════════════════════════════════
// paginas/conteudo/estrutura.js — estrutura da página "Criação de Conteúdo" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/conteudo/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/conteudo/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['conteudo'] = {
  ativa: 'mk-cn-intro',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-cn-intro',   // Por Que Conteúdo
    'mk-cn-storybrand',   // Framework StoryBrand
    'mk-cn-stick',   // Ideias que Grudam
    'mk-cn-roteiro',   // Roteiro e Estrutura
    'mk-cn-youtube',   // YouTube e Algoritmo
    'mk-cn-titulo',   // Títulos, Capas e Ganchos
    'mk-cn-viral',   // Conteúdo Compartilhável
    'mk-cn-faceless',   // Marca Faceless
    'mk-cn-instagram',   // Instagram e Reels
    'mk-cn-monetizacao',   // Monetização
    'mk-cn-metricas',   // Métricas
    'mk-cn-ugc',   // Economia UGC
    'mk-cn-erros',   // Erros Fatais
    'mk-cn-iatools',   // Ferramentas de IA
    'mk-cn-baseline',   // Otimização por Baseline
    'mk-cn-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · CRIAÇÃO DE CONTEÚDO</div>
  <h1 class="ppage-title">🎥 <em>Criação de Conteúdo</em></h1>
  <p class="ppage-lead">Storytelling, algoritmo, retenção e audiência — destilado de StoryBrand, Made to Stick, Save the Cat, The YouTube Formula, One Million Followers e um blueprint prático de marketing faceless. Como criar conteúdo que prende atenção, constrói marca e converte em produto.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">13 Módulos</span>
    <span class="ppage-tag">8 Fontes Destiladas</span>
    <span class="ppage-tag">Storytelling · Algoritmo · Growth</span>
    <span class="ppage-tag">YouTube · Instagram · Faceless</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-cn-intro" onclick="mkTab('cn-intro')">Por Que Conteúdo</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-storybrand" onclick="mkTab('cn-storybrand')">Framework StoryBrand</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-stick" onclick="mkTab('cn-stick')">Ideias que Grudam</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-roteiro" onclick="mkTab('cn-roteiro')">Roteiro e Estrutura</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-youtube" onclick="mkTab('cn-youtube')">YouTube e Algoritmo</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-titulo" onclick="mkTab('cn-titulo')">Títulos, Capas e Ganchos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-viral" onclick="mkTab('cn-viral')">Conteúdo Compartilhável</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-faceless" onclick="mkTab('cn-faceless')">Marca Faceless</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-instagram" onclick="mkTab('cn-instagram')">Instagram e Reels</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-monetizacao" onclick="mkTab('cn-monetizacao')">Monetização</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-metricas" onclick="mkTab('cn-metricas')">Métricas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-iatools" onclick="mkTab('cn-iatools')">Ferramentas de IA</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-baseline" onclick="mkTab('cn-baseline')">Otimização por Baseline</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-ugc" onclick="mkTab('cn-ugc')">Economia UGC</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-erros" onclick="mkTab('cn-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cn-biblio" onclick="mkTab('cn-biblio')">Biblioteca</button>
</nav>

<!-- ═══ POR QUE CONTEÚDO ═══ -->
`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('marketing')"><span class="ppage-next-emoji">📊</span><div><div class="ppage-next-name">Marketing Digital</div><div class="ppage-next-desc">Copy, persuasão e funis para converter a audiência que o conteúdo constrói.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('blogs')"><span class="ppage-next-emoji">📝</span><div><div class="ppage-next-name">Blogs e SEO</div><div class="ppage-next-desc">A mesma disciplina de storytelling aplicada a conteúdo de longo prazo e tráfego orgânico.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('comunidades')"><span class="ppage-next-emoji">👥</span><div><div class="ppage-next-name">Comunidades</div><div class="ppage-next-desc">Transformar audiência engajada em comunidade paga e recorrente.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('newsletter')"><span class="ppage-next-emoji">✉️</span><div><div class="ppage-next-name">Newsletter</div><div class="ppage-next-desc">O e-mail como extensão do conteúdo — da lista à monetização direta.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
</div>
`
}
