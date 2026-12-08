// ══════════════════════════════════════════════════════════════════════════
// paginas/conteudo/abas/mk-cn-metricas.js — aba "Métricas" do portal Criação de Conteúdo
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para editar o conteúdo desta aba. Só ela é baixada quando a pessoa clica no botão dela.
// COMO: edite o HTML entre as crases (`...`). Mantenha a primeira tag (<div class="ec-section mk-section" id="mk-cn-metricas">) e o fechamento dela no fim.
// NÃO use crases (`) nem a sequência ${ dentro do texto.
// ══════════════════════════════════════════════════════════════════════════

ABA('conteudo', 'mk-cn-metricas', `<div class="ec-section mk-section" id="mk-cn-metricas">
<div class="section" style="padding-top:40px">
  <div class="section-eyebrow">DADOS QUE IMPORTAM</div>
  <div class="section-title">Métricas de Conteúdo — <em>O Que Monitorar em Cada Fase</em></div>
  <div class="ec-metrics-grid">
    <div class="ec-metric-card"><div class="ec-metric-name">AVD</div><div class="ec-metric-val">Crescente</div><div class="ec-metric-ref">Duração média de visualização. Indica quanto tempo absoluto as pessoas assistem em média. Junto com AVP, é a métrica mais decisiva para o algoritmo do YouTube continuar recomendando um vídeo.</div><div class="ec-metric-good">✓ AVD subindo ao longo de vários vídeos indica que o conteúdo está entregando o prometido.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">AVP</div><div class="ec-metric-val">&gt;50%</div><div class="ec-metric-ref">Porcentagem média assistida antes da saída. Abaixo de 50% em vídeos curtos costuma sinalizar desconexão entre gancho e conteúdo. Acima de 70% é excelente para a maioria dos formatos.</div><div class="ec-metric-bad">⚠ AVP baixo com muitas impressões = o gancho está funcionando, mas o conteúdo não entrega.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">CTR</div><div class="ec-metric-val">4-10%</div><div class="ec-metric-ref">Taxa de cliques sobre impressões. Cai naturalmente conforme o alcance se expande para públicos menos afins — não entre em pânico ao ver o CTR cair se as impressões estiverem subindo.</div><div class="ec-metric-good">✓ CTR consistente entre 4-10% em YouTube indica título e capa competitivos no nicho.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">Salvamentos</div><div class="ec-metric-val">Crescente</div><div class="ec-metric-ref">No Instagram, salvamentos sinalizam conteúdo de valor real que a pessoa quer consultar depois — um dos sinais mais fortes para o algoritmo priorizar distribuição.</div><div class="ec-metric-good">✓ Taxa de salvamento alta em relação a curtidas indica conteúdo educativo de alto valor.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">Compartilhamentos</div><div class="ec-metric-val">Crescente</div><div class="ec-metric-ref">Sinaliza identificação/relatabilidade — a pessoa se viu no conteúdo ou pensou em alguém específico ao assistir. É o principal motor de alcance orgânico fora da própria base de seguidores.</div><div class="ec-metric-good">✓ Compartilhamentos altos em relação a alcance total = alto potencial de viralização orgânica.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">Taxa de Conversão de Freebie</div><div class="ec-metric-val">1-5%</div><div class="ec-metric-ref">Porcentagem de espectadores/seguidores que baixam o material gratuito. Depende fortemente de quão claro e específico é o CTA nos vídeos e na bio.</div><div class="ec-metric-good">✓ Taxa acima de 2% do alcance total já indica um funil de captura funcionando bem.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">Retenção nos 3s Iniciais</div><div class="ec-metric-val">&gt;70%</div><div class="ec-metric-ref">Porcentagem de espectadores que ainda estão assistindo após os primeiros três segundos. É o teste mais direto de eficácia do gancho — sem esse número alto, nenhuma outra métrica importa.</div><div class="ec-metric-bad">⚠ Retenção baixa nos 3s iniciais é sempre problema de gancho, nunca de conteúdo do meio do vídeo.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">Crescimento de Lista de E-mail</div><div class="ec-metric-val">Semanal</div><div class="ec-metric-ref">Novos contatos capturados por semana através do freebie. É a métrica mais defensável de longo prazo — sobrevive a mudanças de algoritmo e suspensões de conta.</div><div class="ec-metric-good">✓ Meta inicial realista: alguns novos contatos por semana já valida que o funil está funcionando.</div></div>
  </div>
</div>
</div>

<!-- ═══ ERROS FATAIS ═══ -->
`)
