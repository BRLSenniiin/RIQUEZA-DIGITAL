// ══════════════════════════════════════════════════════════════════════════
// paginas/blogs/abas/mk-bl-seo.js — aba "SEO Técnico" do portal Blogs e SEO
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para editar o conteúdo desta aba. Só ela é baixada quando a pessoa clica no botão dela.
// COMO: edite o HTML entre as crases (`...`). Mantenha a primeira tag (<div class="ec-section mk-section" id="mk-bl-seo">) e o fechamento dela no fim.
// NÃO use crases (`) nem a sequência ${ dentro do texto.
// ══════════════════════════════════════════════════════════════════════════

ABA('blogs', 'mk-bl-seo', `<div class="ec-section mk-section" id="mk-bl-seo">
<div class="section" style="padding-top:40px">
  <div class="section-eyebrow">FUNDAÇÃO TÉCNICA OBRIGATÓRIA</div>
  <div class="section-title">SEO Técnico — <em>O Google Não Ranqueia</em> o que Não Consegue Ler</div>
  <div class="ec-law-grid">
    <div class="ec-law-card"><div class="ec-law-source">SEO Técnico · 2025</div><div class="ec-law-title">Os 5 Pilares do Google em 2025</div><div class="ec-law-body">O Google evoluiu de contar palavras para entender intenção. Os 5 pilares atuais: 1) Autoridade — links de qualidade apontando para seu site. 2) Expertise — você demonstra domínio profundo do assunto. 3) Confiança — HTTPS, política de privacidade, "sobre mim", transparência. 4) Relevância — conteúdo que responde exatamente o que o usuário buscou. 5) Experiência do usuário — velocidade, mobile, design limpo, baixa taxa de rejeição. O algoritmo SpamBrain identifica sites que fingem ter esses pilares. Construa todos os cinco genuinamente — não há atalho que dure.</div></div>
    <div class="ec-law-card"><div class="ec-law-source">SEO Técnico · Core Web Vitals</div><div class="ec-law-title">Core Web Vitals — A Penalidade Invisível</div><div class="ec-law-body">Core Web Vitals são métricas de experiência do usuário que o Google usa como fator de ranqueamento desde 2021: LCP (Largest Contentful Paint) — tempo de carregamento do maior elemento visível. Meta: abaixo de 2,5 segundos. FID/INP — tempo de resposta à primeira interação do usuário. Meta: abaixo de 200ms. CLS (Cumulative Layout Shift) — estabilidade visual (elementos que pulam durante carregamento). Meta: abaixo de 0,1. Sites com Core Web Vitals ruins perdem rankings mesmo com conteúdo excelente. Verifique com Google PageSpeed Insights (gratuito). Solução para 90% dos casos: plugin de cache (WP Rocket), CDN (Cloudflare gratuito) e compressão de imagens (Imagify).</div></div>
    <div class="ec-law-card"><div class="ec-law-source">SEO Técnico · On-Page</div><div class="ec-law-title">On-Page SEO — Checklist Completo por Artigo</div><div class="ec-law-body">Para cada artigo publicado: Palavra-chave no H1 (título) e nos primeiros 100 palavras. Meta description atraente com a palavra-chave (influencia CTR na SERP). URL curta e limpa com a palavra-chave (site.com/melhor-produto-para-X). Estrutura de headings clara: H1 único → H2s para seções → H3s para sub-seções. Imagens com alt text descritivo contendo variações da palavra-chave. Links internos para 2-4 artigos relacionados (distribui autoridade). Links externos para fontes confiáveis (sinaliza pesquisa). Tempo de leitura estimado visível. Mobile responsivo verificado no Google Mobile-Friendly Test.</div></div>
    <div class="ec-law-card"><div class="ec-law-source">SEO Técnico · Arquitetura</div><div class="ec-law-title">Estrutura de Silo — A Arquitetura que Domina Nichos</div><div class="ec-law-body">A estrutura de silo organiza o conteúdo em hierarquias temáticas: Página pilar (artigo amplo e completo sobre o tema central) → Artigos de suporte (sub-temas específicos) → Links internos conectando todos. Exemplo: Pilar "Guia Completo de Suplementos para Ganho de Massa" → Artigos "Whey Protein para Iniciantes", "Creatina: Tudo que Você Precisa Saber", "Pré-Treino sem Cafeína: Top 5". O silo sinaliza ao Google autoridade profunda no tema. Sites com estrutura de silo ranqueiam mais rápido e para mais palavras do que sites com artigos aleatórios sobre vários temas. Planeje a arquitetura antes de publicar o primeiro artigo.</div></div>
  </div>
  <div style="margin-top:28px">
    <div class="section-eyebrow">CHECKLIST DE LANÇAMENTO — SEO TÉCNICO</div>
    <div class="ec-checklist" style="margin-top:16px">
      <div class="ec-check-item"><span class="ec-check-n">01</span><div><div class="ec-check-label">Setup Técnico Obrigatório (Antes do Primeiro Post)</div><div class="ec-check-desc">WordPress instalado + HTTPS ativo (certificado SSL gratuito pelo host). Plugins: Rank Math (SEO, configurar sitemap XML), WP Rocket (velocidade), Imagify (compressão de imagens automática), Wordfence (segurança). Conectar Google Search Console (submeter sitemap XML). Conectar Google Analytics 4 (rastrear tráfego e comportamento). Criar página "Sobre" com autor real e credenciais. Criar política de privacidade e termos de uso. Verificar que o site está indexável (Settings → Reading → desmarcar "Discourage search engines").</div></div></div>
      <div class="ec-check-item"><span class="ec-check-n">02</span><div><div class="ec-check-label">Mobile-First — Obrigatório em 2025</div><div class="ec-check-desc">Google indexa e ranqueia pela versão mobile do seu site desde 2021. Site não responsivo é penalizado antes mesmo de qualquer avaliação de conteúdo. Use tema WordPress mobile-first (Astra, GeneratePress — ambos gratuitos e leves). Teste no Google Mobile-Friendly Test (gratuito). Fontes mínimo 16px. Botões com área de toque mínimo 48px. Links de afiliado em botões grandes (não apenas texto pequeno). Imagens otimizadas para não travar no 4G. 60-70% do tráfego de blogs é mobile — priorize essa experiência.</div></div></div>
    </div>
  </div>
</div>
</div>

<!-- ══ PALAVRAS-CHAVE ══ -->
`)
