// ══════════════════════════════════════════════════════════════════════════
// paginas/afiliados/estrutura.js — estrutura da página "Afiliados" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/afiliados/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/afiliados/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['afiliados'] = {
  ativa: 'mk-af-visao',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-af-visao',   // Visão Geral
    'mk-af-nicho',   // Nicho e Produto
    'mk-af-brasil',   // Brasil: Plataformas
    'mk-af-tendencias',   // Tendências 2026
    'mk-af-gardner2',   // Gardner: Mais do Livro
    'mk-af-keyword',   // Palavra-Chave
    'mk-af-redes',   // Redes e Programas
    'mk-af-site',   // Site e Funil
    'mk-af-conteudo',   // Reviews e Vídeo
    'mk-af-copy',   // Copy e Persuasão
    'mk-af-trafego',   // Tráfego
    'mk-af-comissao',   // Comissão e Multi-Tier
    'mk-af-metricas',   // Métricas e EPC
    'mk-af-dono',   // Virar Dono do Programa
    'mk-af-legal',   // Legal, FTC e Impostos
    'mk-af-riscos',   // Golpes e Riscos
    'mk-af-erros',   // Erros Fatais
    'mk-af-regras',   // Regras e Mentalidade
    'mk-af-ferramentas',   // Ferramentas
    'mk-af-dummies',   // 📖 Mergulho: For Dummies (Sudol/Mladjenovic)
    'mk-af-apm',   // &#128202; Mergulho: An Hour a Day (Prussakov)
    'mk-af-evergreen',   // &#127807; Mergulho: Evergreen (McCallister)
    'mk-af-cashvertising',   // &#128176; Mergulho: Cashvertising (Whitman)
    'mk-af-hopkins',   // &#128218; Mergulho: Scientific Advertising (Hopkins)
    'mk-af-dotcom',   // &#128640; Mergulho: DotCom Secrets (Brunson)
    'mk-af-launch',   // &#128640; Mergulho: Launch (Jeff Walker)
    'mk-af-hormozi',   // &#128176; Mergulho: $100M Offers (Hormozi)
    'mk-af-godin',   // &#127919; Mergulho: This Is Marketing (Godin)
    'mk-af-purplecow',   // &#128046; Mergulho: Purple Cow (Godin)
    'mk-af-contentinc',   // &#128218; Mergulho: Content Inc. (Pulizzi)
    'mk-af-expertsecrets',   // &#127942; Mergulho: Expert Secrets (Brunson)
    'mk-af-trafficsecrets',   // &#127942; Mergulho: Traffic Secrets (Brunson)
    'mk-af-onepage',   // &#128203; Mergulho: 1-Page Marketing Plan (Dib)
    'mk-af-performance',   // &#128176; Mergulho: Performance Partnerships (Glazer)
    'mk-af-socialmedia',   // &#128243; Mergulho: Social Media Marketing (Gray & Fox)
    'mk-af-fromnothing',   // &#127793; Mergulho: From Nothing (Pribyl)
    'mk-af-seo2016',   // &#128269; Mergulho: SEO 2016 (Utechservs)
    'mk-af-secrets',   // &#128273; Mergulho: Affiliate Marketing Secrets (Edwards)
    'mk-af-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · MERCADOS DIGITAIS</div>
  <h1 class="ppage-title">🔗 <em>Afiliados</em></h1>
  <p class="ppage-lead">Vender produtos de terceiros sem estoque, sem suporte e sem criar nada — só recomendando com credibilidade. Do primeiro clique à comissão recorrente, do site próprio ao vídeo de review, dos erros que quebram iniciantes ao momento de virar dono do programa. Destilado de 5 livros especializados em afiliados.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">13 Módulos</span>
    <span class="ppage-tag">5 Livros Destilados</span>
    <span class="ppage-tag">Redes · Multi-Tier · EPC</span>
    <span class="ppage-tag">Legal · FTC · Golpes</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-af-visao" onclick="mkTab('af-visao')">Visão Geral</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-nicho" onclick="mkTab('af-nicho')">Nicho e Produto</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-brasil" onclick="mkTab('af-brasil')">Brasil: Plataformas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-tendencias" onclick="mkTab('af-tendencias')">Tendências 2026</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-gardner2" onclick="mkTab('af-gardner2')">Gardner: Mais do Livro</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-keyword" onclick="mkTab('af-keyword')">Palavra-Chave</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-redes" onclick="mkTab('af-redes')">Redes e Programas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-site" onclick="mkTab('af-site')">Site e Funil</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-conteudo" onclick="mkTab('af-conteudo')">Reviews e Vídeo</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-copy" onclick="mkTab('af-copy')">Copy e Persuasão</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-trafego" onclick="mkTab('af-trafego')">Tráfego</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-comissao" onclick="mkTab('af-comissao')">Comissão e Multi-Tier</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-metricas" onclick="mkTab('af-metricas')">Métricas e EPC</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-dono" onclick="mkTab('af-dono')">Virar Dono do Programa</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-legal" onclick="mkTab('af-legal')">Legal, FTC e Impostos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-riscos" onclick="mkTab('af-riscos')">Golpes e Riscos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-erros" onclick="mkTab('af-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-regras" onclick="mkTab('af-regras')">Regras e Mentalidade</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-ferramentas" onclick="mkTab('af-ferramentas')">Ferramentas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-dummies" onclick="mkTab('af-dummies')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">📖 Mergulho: For Dummies (Sudol/Mladjenovic)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-apm" onclick="mkTab('af-apm')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128202; Mergulho: An Hour a Day (Prussakov)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-evergreen" onclick="mkTab('af-evergreen')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#127807; Mergulho: Evergreen (McCallister)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-cashvertising" onclick="mkTab('af-cashvertising')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128176; Mergulho: Cashvertising (Whitman)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-hopkins" onclick="mkTab('af-hopkins')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128218; Mergulho: Scientific Advertising (Hopkins)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-dotcom" onclick="mkTab('af-dotcom')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128640; Mergulho: DotCom Secrets (Brunson)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-launch" onclick="mkTab('af-launch')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128640; Mergulho: Launch (Jeff Walker)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-hormozi" onclick="mkTab('af-hormozi')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128176; Mergulho: $100M Offers (Hormozi)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-godin" onclick="mkTab('af-godin')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#127919; Mergulho: This Is Marketing (Godin)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-purplecow" onclick="mkTab('af-purplecow')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128046; Mergulho: Purple Cow (Godin)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-contentinc" onclick="mkTab('af-contentinc')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128218; Mergulho: Content Inc. (Pulizzi)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-expertsecrets" onclick="mkTab('af-expertsecrets')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#127942; Mergulho: Expert Secrets (Brunson)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-trafficsecrets" onclick="mkTab('af-trafficsecrets')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#127942; Mergulho: Traffic Secrets (Brunson)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-onepage" onclick="mkTab('af-onepage')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128203; Mergulho: 1-Page Marketing Plan (Dib)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-performance" onclick="mkTab('af-performance')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128176; Mergulho: Performance Partnerships (Glazer)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-socialmedia" onclick="mkTab('af-socialmedia')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128243; Mergulho: Social Media Marketing (Gray & Fox)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-fromnothing" onclick="mkTab('af-fromnothing')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#127793; Mergulho: From Nothing (Pribyl)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-seo2016" onclick="mkTab('af-seo2016')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128269; Mergulho: SEO 2016 (Utechservs)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-secrets" onclick="mkTab('af-secrets')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128273; Mergulho: Affiliate Marketing Secrets (Edwards)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-af-biblio" onclick="mkTab('af-biblio')">Biblioteca</button>
</nav>

<!-- ═══ VISÃO GERAL ═══ -->
`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('blogs')"><span class="ppage-next-emoji">📝</span><div><div class="ppage-next-name">Blogs e SEO</div><div class="ppage-next-desc">O canal de tráfego orgânico que mais sustenta receita de afiliado no longo prazo.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('conteudo')"><span class="ppage-next-emoji">🎥</span><div><div class="ppage-next-name">Criação de Conteúdo</div><div class="ppage-next-desc">Storytelling e estrutura de vídeo para reviews que realmente convertem.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('marketing')"><span class="ppage-next-emoji">📊</span><div><div class="ppage-next-name">Marketing Digital</div><div class="ppage-next-desc">Copy e funil aplicados à conversão de tráfego de afiliado.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('ativos')"><span class="ppage-next-emoji">🏗️</span><div><div class="ppage-next-name">Criação de Ativos</div><div class="ppage-next-desc">Programa de afiliados próprio — o outro lado da mesa, do ponto de vista do comerciante.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
`
}
