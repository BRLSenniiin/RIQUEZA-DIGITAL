// ══════════════════════════════════════════════════════════════════════════
// paginas/ecommerce/estrutura.js — estrutura da página "E-commerce" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/ecommerce/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/ecommerce/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['ecommerce'] = {
  ativa: 'ec-fundamentos',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'ec-fundamentos',   // Fundamentos
    'ec-modelos',   // Modelos
    'ec-marketplaces',   // Marketplaces
    'ec-produto',   // Produto
    'ec-oferta',   // Oferta
    'ec-branding',   // Branding
    'ec-copy',   // Copy
    'ec-paginas',   // Páginas
    'ec-trafego',   // Tráfego
    'ec-seo',   // SEO
    'ec-email',   // Email
    'ec-conversao',   // Conversão
    'ec-metricas',   // Métricas
    'ec-automacao',   // Automação
    'ec-escala',   // Escala
    'ec-casos',   // Casos
    'ec-erros',   // Erros
    'ec-biblioteca',   // Biblioteca
    'mk-saas-traction',   // mk-saas-traction
    'mk-saas-monetizar',   // mk-saas-monetizar
    'mk-saas-plataforma',   // mk-saas-plataforma
    'mk-saas-plateau',   // mk-saas-plateau
    'mk-saas-acv',   // mk-saas-acv
    'mk-saas-canais',   // mk-saas-canais
    'mk-saas-vendas',   // mk-saas-vendas
    'mk-saas-rh',   // mk-saas-rh
    'mk-saas-mindset',   // mk-saas-mindset
  ],
  topo: `
<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · E-COMMERCE</div>
  <h1 class="ppage-title">🛒 <em>E-commerce</em></h1>
  <p class="ppage-lead">Do nicho à marca própria. Funil, oferta, copy, tráfego, conversão, operação e escala — com o que os maiores livros de marketing do mundo ensinam, aplicado ao e-commerce brasileiro.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">17 Módulos</span>
    <span class="ppage-tag">9 Livros Destilados</span>
    <span class="ppage-tag">Prático</span>
    <span class="ppage-tag">Do Zero à Escala</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn active" id="ecbtn-fundamentos" onclick="ecTab('fundamentos')">Fundamentos</button>
  <button class="ec-sub-btn" id="ecbtn-modelos" onclick="ecTab('modelos')">Modelos</button>
  <button class="ec-sub-btn" id="ecbtn-marketplaces" onclick="ecTab('marketplaces')">Marketplaces</button>
  <button class="ec-sub-btn" id="ecbtn-produto" onclick="ecTab('produto')">Produto</button>
  <button class="ec-sub-btn" id="ecbtn-oferta" onclick="ecTab('oferta')">Oferta</button>
  <button class="ec-sub-btn" id="ecbtn-branding" onclick="ecTab('branding')">Branding</button>
  <button class="ec-sub-btn" id="ecbtn-copy" onclick="ecTab('copy')">Copy</button>
  <button class="ec-sub-btn" id="ecbtn-paginas" onclick="ecTab('paginas')">Páginas</button>
  <button class="ec-sub-btn" id="ecbtn-trafego" onclick="ecTab('trafego')">Tráfego</button>
  <button class="ec-sub-btn" id="ecbtn-seo" onclick="ecTab('seo')">SEO</button>
  <button class="ec-sub-btn" id="ecbtn-email" onclick="ecTab('email')">Email</button>
  <button class="ec-sub-btn" id="ecbtn-conversao" onclick="ecTab('conversao')">Conversão</button>
  <button class="ec-sub-btn" id="ecbtn-metricas" onclick="ecTab('metricas')">Métricas</button>
  <button class="ec-sub-btn" id="ecbtn-automacao" onclick="ecTab('automacao')">Automação</button>
  <button class="ec-sub-btn" id="ecbtn-escala" onclick="ecTab('escala')">Escala</button>
  <button class="ec-sub-btn" id="ecbtn-casos" onclick="ecTab('casos')">Casos</button>
  <button class="ec-sub-btn" id="ecbtn-erros" onclick="ecTab('erros')">Erros</button>
  <button class="ec-sub-btn" id="ecbtn-biblioteca" onclick="ecTab('biblioteca')">Biblioteca</button>
</nav>

`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('marketing')"><span class="ppage-next-emoji">📊</span><div><div class="ppage-next-name">Marketing Digital</div><div class="ppage-next-desc">Branding, tráfego e conversão para negócios digitais.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('blogs')"><span class="ppage-next-emoji">📝</span><div><div class="ppage-next-name">Blogs e SEO</div><div class="ppage-next-desc">Tráfego orgânico que acumula sem pagar por clique.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('mercados')"><span class="ppage-next-emoji">🔗</span><div><div class="ppage-next-name">Mercados Digitais</div><div class="ppage-next-desc">Afiliados e SEO — outra forma de gerar renda sem depender de clientes.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('ativos')"><span class="ppage-next-emoji">🏗️</span><div><div class="ppage-next-name">Criação de Ativos</div><div class="ppage-next-desc">A diferença entre trocar tempo por dinheiro e construir riqueza.</div></div></div>
  </div>
</div>

<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
`
}
