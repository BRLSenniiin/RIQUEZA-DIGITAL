// ══════════════════════════════════════════════════════════════════════════
// paginas/ecommerce/abas/ec-biblioteca.js — aba "Biblioteca" do portal E-commerce
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para editar o conteúdo desta aba. Só ela é baixada quando a pessoa clica no botão dela.
// COMO: edite o HTML entre as crases (`...`). Mantenha a primeira tag (<div class="ec-section" id="ec-biblioteca">) e o fechamento dela no fim.
// NÃO use crases (`) nem a sequência ${ dentro do texto.
// ══════════════════════════════════════════════════════════════════════════

ABA('ecommerce', 'ec-biblioteca', `<div class="ec-section" id="ec-biblioteca">
<div class="section" style="padding-top:40px">
  <div class="section-eyebrow">BIBLIOTECA DE REFERÊNCIAS</div>
  <div class="section-title">Os 9 Livros que <em>Fundamentam</em> Este Portal</div>
  <div class="ec-lib-grid">
    <div class="ec-lib-card"><span class="ec-lib-emoji">📗</span><div><div class="ec-lib-title">$100M Offers</div><div class="ec-lib-author">ALEX HORMOZI · 2021</div><div class="ec-lib-body">Como criar ofertas tão boas que as pessoas se sentem estúpidas em dizer não. Equação de valor, Grand Slam Offer, scarcity, urgency, bonuses e garantias. O mais diretamente aplicável ao e-commerce desta lista.</div></div></div>
    <div class="ec-lib-card"><span class="ec-lib-emoji">📘</span><div><div class="ec-lib-title">DotCom Secrets</div><div class="ec-lib-author">RUSSELL BRUNSON · 2020</div><div class="ec-lib-body">A bíblia dos funis de venda online. Value Ladder, Attractive Character, Hook-Story-Offer, Soap Opera Sequence, tráfego quente/frio/morno. Essencial para montar funil do zero.</div></div></div>
    <div class="ec-lib-card"><span class="ec-lib-emoji">📙</span><div><div class="ec-lib-title">Influence</div><div class="ec-lib-author">ROBERT CIALDINI · 2021</div><div class="ec-lib-body">Os 7 princípios da persuasão: Reciprocidade, Compromisso, Prova Social, Autoridade, Afeição, Escassez, Unidade. A psicologia por trás de por que as pessoas compram — e como usar eticamente.</div></div></div>
    <div class="ec-lib-card"><span class="ec-lib-emoji">📕</span><div><div class="ec-lib-title">Breakthrough Advertising</div><div class="ec-lib-author">EUGENE SCHWARTZ · 2004</div><div class="ec-lib-body">O livro mais raro e caro de copywriting ($125+ original). 5 estágios de consciência, 5 de sofisticação do mercado. O mais completo guia de copy que existe — publicado em 1966 e ainda imbatível.</div></div></div>
    <div class="ec-lib-card"><span class="ec-lib-emoji">📒</span><div><div class="ec-lib-title">Ogilvy on Advertising</div><div class="ec-lib-author">DAVID OGILVY · 1983</div><div class="ec-lib-body">O fundador da Ogilvy descreve os princípios que construíram as marcas mais icônicas do século XX. Headlines, fotografia, branding de imagem. Atemporal — cada página ainda aplica hoje.</div></div></div>
    <div class="ec-lib-card"><span class="ec-lib-emoji">📓</span><div><div class="ec-lib-title">Building a StoryBrand</div><div class="ec-lib-author">DONALD MILLER · 2017</div><div class="ec-lib-body">Framework SB7 para mensagem de marca clara. O cliente é o herói, você é o guia. Fundamental para reescrever o site, emails e comunicação de qualquer loja.</div></div></div>
    <div class="ec-lib-card"><span class="ec-lib-emoji">📔</span><div><div class="ec-lib-title">Expert Secrets</div><div class="ec-lib-author">RUSSELL BRUNSON · 2017</div><div class="ec-lib-body">Como construir um movimento em torno de uma ideia. Nova Oportunidade vs. Melhoria, Attractive Character, quebra de falsas crenças. Complementa DotCom Secrets na camada de mensagem.</div></div></div>
    <div class="ec-lib-card"><span class="ec-lib-emoji">📃</span><div><div class="ec-lib-title">Made to Stick</div><div class="ec-lib-author">CHIP &amp; DAN HEATH · 2007</div><div class="ec-lib-body">Por que algumas ideias grudam e outras desaparecem. Framework SUCCES. Essencial para criar mensagem de produto e anúncio que fica na cabeça — e converte quando o cliente finalmente precisa.</div></div></div>
    <div class="ec-lib-card"><span class="ec-lib-emoji">📁</span><div><div class="ec-lib-title">The E-Myth Revisited</div><div class="ec-lib-author">MICHAEL GERBER · 1995</div><div class="ec-lib-body">Por que a maioria dos pequenos negócios não funciona. Técnico vs. Empreendedor vs. Gerente. O sistema supera a habilidade individual. Fundamental para escalar sem virar escravo do próprio negócio.</div></div></div>
  </div>
  <div style="margin-top:28px">
    <div style="font-family:'Space Mono',monospace;font-size:9px;letter-spacing:3px;color:var(--gold);margin-bottom:14px">FERRAMENTAS ESSENCIAIS</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:6px">
      <div style="background:var(--ink3);border:1px solid var(--border);padding:12px"><div style="font-family:'Cormorant Garamond',serif;font-size:14px;font-weight:600;color:var(--goldLt);margin-bottom:3px">Plataformas</div><div style="font-size:11px;color:var(--creamDim)">Shopify, Nuvemshop, WooCommerce, Tray</div></div>
      <div style="background:var(--ink3);border:1px solid var(--border);padding:12px"><div style="font-family:'Cormorant Garamond',serif;font-size:14px;font-weight:600;color:var(--goldLt);margin-bottom:3px">Email</div><div style="font-size:11px;color:var(--creamDim)">Klaviyo, Omnisend, ActiveCampaign</div></div>
      <div style="background:var(--ink3);border:1px solid var(--border);padding:12px"><div style="font-family:'Cormorant Garamond',serif;font-size:14px;font-weight:600;color:var(--goldLt);margin-bottom:3px">ERP / Operação</div><div style="font-size:11px;color:var(--creamDim)">Bling, Tiny ERP, Melhor Envio, Frenet</div></div>
      <div style="background:var(--ink3);border:1px solid var(--border);padding:12px"><div style="font-family:'Cormorant Garamond',serif;font-size:14px;font-weight:600;color:var(--goldLt);margin-bottom:3px">Analytics</div><div style="font-size:11px;color:var(--creamDim)">GA4, Hotjar, Microsoft Clarity</div></div>
      <div style="background:var(--ink3);border:1px solid var(--border);padding:12px"><div style="font-family:'Cormorant Garamond',serif;font-size:14px;font-weight:600;color:var(--goldLt);margin-bottom:3px">Pesquisa</div><div style="font-size:11px;color:var(--creamDim)">Google Trends, Minea, FB Ads Library</div></div>
      <div style="background:var(--ink3);border:1px solid var(--border);padding:12px"><div style="font-family:'Cormorant Garamond',serif;font-size:14px;font-weight:600;color:var(--goldLt);margin-bottom:3px">SEO</div><div style="font-size:11px;color:var(--creamDim)">Semrush, Ahrefs, Google Search Console</div></div>
      <div style="background:var(--ink3);border:1px solid var(--border);padding:12px"><div style="font-family:'Cormorant Garamond',serif;font-size:14px;font-weight:600;color:var(--goldLt);margin-bottom:3px">CRO</div><div style="font-size:11px;color:var(--creamDim)">GemPages, PageFly, Yotpo, ReferralCandy</div></div>
      <div style="background:var(--ink3);border:1px solid var(--border);padding:12px"><div style="font-family:'Cormorant Garamond',serif;font-size:14px;font-weight:600;color:var(--goldLt);margin-bottom:3px">Print on Demand</div><div style="font-size:11px;color:var(--creamDim)">Printful, Printify, Gocase, Camiseteria</div></div>
    </div>
  </div>
</div>
</div>


<!-- ══ 19 CANAIS TRACTION ══ -->
`)
