// ══════════════════════════════════════════════════════════════════════════
// paginas/ecommerce/abas/ec-seo.js — aba "SEO" do portal E-commerce
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para editar o conteúdo desta aba. Só ela é baixada quando a pessoa clica no botão dela.
// COMO: edite o HTML entre as crases (`...`). Mantenha a primeira tag (<div class="ec-section" id="ec-seo">) e o fechamento dela no fim.
// NÃO use crases (`) nem a sequência ${ dentro do texto.
// ══════════════════════════════════════════════════════════════════════════

ABA('ecommerce', 'ec-seo', `<div class="ec-section" id="ec-seo">
<div class="section" style="padding-top:40px">
  <div class="section-eyebrow">SEO PARA E-COMMERCE</div>
  <div class="section-title">Tráfego Orgânico que <em>Acumula</em> sem Pagar por Clique</div>
  <div class="ec-checklist">
    <div class="ec-check-item"><span class="ec-check-n">01</span><div><div class="ec-check-label">SEO de loja vs. SEO de blog</div><div class="ec-check-desc">Blog: artigos informativos rankeiam por volume de busca. Loja: páginas de categoria e produto rankeiam por intenção de compra. "Como hidratar cabelo seco" (informacional, blog). "Hidratante capilar cabelo seco comprar" (transacional, página de produto). Loja deve ter ambos: blog captura topo de funil, produto captura quem está pronto para comprar.</div></div></div>
    <div class="ec-check-item"><span class="ec-check-n">02</span><div><div class="ec-check-label">Otimização de Página de Produto</div><div class="ec-check-desc">Title tag: [Palavra-chave] — [Benefício] | [Nome da Loja]. Meta description: 150–160 chars com promessa + CTA. URL: /produto-nome-categoria (curto, sem stop words). Imagens: alt text descritivo. Descrição longa 500+ palavras com variações da keyword usadas naturalmente. Schema markup de produto (preço, disponibilidade, avaliações) para rich snippets no Google.</div></div></div>
    <div class="ec-check-item"><span class="ec-check-n">03</span><div><div class="ec-check-label">Programmatic SEO</div><div class="ec-check-desc">Crie centenas de páginas automaticamente combinando variáveis: "[Produto] para [Ocasião]", "[Produto] [Cor] [Tamanho]". Cada combinação é uma URL indexável com baixíssima concorrência. Um e-commerce de flores pode ter: "flores para aniversário", "flores para casamento SP", "buquê para namorada" — cada uma capturando buscas específicas que juntas somam volume enorme.</div></div></div>
    <div class="ec-check-item"><span class="ec-check-n">04</span><div><div class="ec-check-label">Core Web Vitals e Velocidade</div><div class="ec-check-desc">Google penaliza sites lentos no ranking. Meta: LCP abaixo de 2,5s, CLS abaixo de 0,1. Ferramentas: Google PageSpeed Insights, GTmetrix. Shopify já tem CDN — use app de otimização de imagem (TinyIMG, Crush.pics). WooCommerce precisa de hospedagem rápida (Kinsta, SiteGround) + plugins de cache. Site lento perde ranking E perde venda — dupla penalidade.</div></div></div>
  </div>
</div>
</div>

`)
