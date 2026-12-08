// ══════════════════════════════════════════════════════════════════════════
// paginas/mercados/abas/mk-md-biblio.js — aba "Biblioteca" do portal Mercados Digitais
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para editar o conteúdo desta aba. Só ela é baixada quando a pessoa clica no botão dela.
// COMO: edite o HTML entre as crases (`...`). Mantenha a primeira tag (<div class="ec-section mk-section" id="mk-md-biblio">) e o fechamento dela no fim.
// ATENÇÃO: no site original esta aba nunca fechou uma <div>, então o bloco "Continuar aprendendo" e o rodapé do portal ficam DENTRO dela (aparecem só quando esta aba está aberta). Mantido igual de propósito.
// Para o bloco aparecer em todas as abas: feche a <div> que falta aqui e mova o trecho final para "fim" em estrutura.js.
// NÃO use crases (`) nem a sequência ${ dentro do texto.
// ══════════════════════════════════════════════════════════════════════════

ABA('mercados', 'mk-md-biblio', `<div class="ec-section mk-section" id="mk-md-biblio">
<div class="section" style="padding-top:40px">
  <div class="section-eyebrow">REFERÊNCIAS ESSENCIAIS</div>
  <div class="section-title">Os <em>6 Livros</em> que Formam um Afiliado Completo</div>
  <div class="ec-lib-grid">
    <div class="ec-lib-card"><div class="ec-lib-emoji">&#x1F4D6;</div><div><div class="ec-lib-title">From Nothing</div><div class="ec-lib-author">IAN PRIBYL · 2021</div><div class="ec-lib-body">O manual mais completo e honesto para construir negócio de afiliado do zero com menos de $100. Cobre nicho, domínio, WordPress, keyword research, conteúdo, SEO e monetização em sequência lógica. Sem guru BS — apenas método testado.</div></div></div>
    <div class="ec-lib-card"><div class="ec-lib-emoji">&#x1F4D6;</div><div><div class="ec-lib-title">Affiliate Marketing For Dummies</div><div class="ec-lib-author">TED SUDOL e PAUL MLADJENOVIC · 2020</div><div class="ec-lib-body">Visão completa do ecossistema de afiliados: programas, redes, plataformas, CPA, multi-tier, legal, fiscal e estratégias avançadas. Excelente como referência encyclopédica — consulte capítulo por capítulo conforme avança.</div></div></div>
    <div class="ec-lib-card"><div class="ec-lib-emoji">&#x1F4D6;</div><div><div class="ec-lib-title">SEO 2025</div><div class="ec-lib-author">ADAM CLARKE · Edição 2025</div><div class="ec-lib-body">O guia mais atualizado de SEO para não-técnicos. Cobre como o Google funciona hoje, keyword research, on-page, link building, rich results, Core Web Vitals e as últimas atualizações algorítmicas. Atualizado regularmente pelo autor.</div></div></div>
    <div class="ec-lib-card"><div class="ec-lib-emoji">&#x1F4D6;</div><div><div class="ec-lib-title">The Art of SEO</div><div class="ec-lib-author">ENGE, SPENCER, FISHKIN, STRICCHIOLA · 4ª Ed.</div><div class="ec-lib-body">A bíblia técnica do SEO. Mais denso que o SEO 2025, mas cobre arquitetura de site, estrutura de silo, análise técnica e estratégias avançadas de link building com profundidade inigualável. Para quem quer dominar SEO de verdade.</div></div></div>
    <div class="ec-lib-card"><div class="ec-lib-emoji">&#x1F4D6;</div><div><div class="ec-lib-title">DotCom Secrets</div><div class="ec-lib-author">RUSSELL BRUNSON · 2015</div><div class="ec-lib-body">Funis de vendas, Value Ladder e Hook-Story-Offer aplicados ao digital. Mesmo sendo sobre produto próprio, os princípios de funil, sequência e conversão são diretamente aplicáveis ao modelo de afiliado — especialmente para páginas de revisão e campanhas de email.</div></div></div>
    <div class="ec-lib-card"><div class="ec-lib-emoji">&#x1F4D6;</div><div><div class="ec-lib-title">$100M Offers + $100M Leads</div><div class="ec-lib-author">ALEX HORMOZI · 2021/2023</div><div class="ec-lib-body">Offers: como avaliar e escolher os melhores produtos para promover usando a equação de valor. Leads: os 4 canais de aquisição e como dominar cada um. Complemento poderoso para a estratégia de tráfego e monetização do afiliado.</div></div></div>
  </div>
</div>
<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('marketing')"><span class="ppage-next-emoji">&#x1F4CA;</span><div><div class="ppage-next-name">Marketing Digital</div><div class="ppage-next-desc">Copy, persuasão e conversão para potencializar suas comissões.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('blogs')"><span class="ppage-next-emoji">&#x1F4DD;</span><div><div class="ppage-next-name">Blogs e SEO</div><div class="ppage-next-desc">A plataforma preferida dos afiliados de sucesso.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('conteudo')"><span class="ppage-next-emoji">&#x1F3A5;</span><div><div class="ppage-next-name">Criação de Conteúdo</div><div class="ppage-next-desc">YouTube, podcast e redes sociais como canais de afiliado.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('ecommerce')"><span class="ppage-next-emoji">&#x1F6D2;</span><div><div class="ppage-next-name">E-commerce</div><div class="ppage-next-desc">Do afiliado para produto próprio — a evolução natural.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
</div>`)
