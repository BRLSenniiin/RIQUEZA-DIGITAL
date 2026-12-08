// ══════════════════════════════════════════════════════════════════════════
// paginas/newsletter/abas/mk-nl-metricas.js — aba "Métricas e Entregabilidade" do portal Newsletter
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para editar o conteúdo desta aba. Só ela é baixada quando a pessoa clica no botão dela.
// COMO: edite o HTML entre as crases (`...`). Mantenha a primeira tag (<div class="ec-section mk-section" id="mk-nl-metricas">) e o fechamento dela no fim.
// NÃO use crases (`) nem a sequência ${ dentro do texto.
// ══════════════════════════════════════════════════════════════════════════

ABA('newsletter', 'mk-nl-metricas', `<div class="ec-section mk-section" id="mk-nl-metricas">
<div class="section" style="padding-top:40px">
  <div class="section-eyebrow">OS NÚMEROS QUE REALMENTE IMPORTAM</div>
  <div class="section-title">Métricas e Entregabilidade — <em>Por Que Sua Lista Pode Estar Maior que Sua Audiência Real</em></div>
  <div class="ec-metrics-grid">
    <div class="ec-metric-box"><div class="ec-metric-label">Taxa de Abertura (Open Rate)</div><div class="ec-metric-value">40%+</div><div class="ec-metric-sub">é considerada excelente para a maioria dos nichos. Abaixo de 15-20% sinaliza problema de entregabilidade ou relevância do conteúdo.</div></div>
    <div class="ec-metric-box"><div class="ec-metric-label">Taxa de Clique (Click Rate)</div><div class="ec-metric-value">5%+</div><div class="ec-metric-sub">indica que o conteúdo está gerando ação real, não apenas sendo aberto e ignorado.</div></div>
    <div class="ec-metric-box"><div class="ec-metric-label">Taxa de Cancelamento (Churn)</div><div class="ec-metric-value">&lt;2%/mês</div><div class="ec-metric-sub">é saudável. Picos de cancelamento após uma edição específica indicam que algo no conteúdo ou frequência desagradou a base.</div></div>
    <div class="ec-metric-box"><div class="ec-metric-label">Taxa de Spam/Reclamação</div><div class="ec-metric-value">&lt;0,1%</div><div class="ec-metric-sub">acima disso, provedores de email (Gmail, Outlook) começam a classificar seus envios futuros como spam automaticamente.</div></div>
  </div>
  <div class="ec-law-grid" style="margin-top:32px">
    <div class="ec-law-card"><div class="ec-law-source">Entregabilidade</div><div class="ec-law-title">Por Que Sua Newsletter Pode Estar Caindo na Caixa de Spam</div><div class="ec-law-body">Entregabilidade é a probabilidade real de que seu email chegue à caixa de entrada principal — e não à aba de promoções ou, pior, à pasta de spam. Os provedores de email (Gmail principalmente) usam sinais de engajamento da própria lista para decidir isso: se muitos assinantes nunca abrem seus emails, ou se vários marcam como spam, o provedor passa a entregar seus envios futuros com menor prioridade para todos os assinantes — não só para quem desengajou. Isso cria um ciclo: lista inflada com assinantes inativos prejudica a entrega para os assinantes ativos e engajados.</div></div>
    <div class="ec-law-card"><div class="ec-law-source">Higiene de Lista</div><div class="ec-law-title">Por Que Remover Assinantes Inativos Aumenta Resultados</div><div class="ec-law-body">Contraintuitivamente, remover assinantes que não abrem seus emails há vários meses geralmente melhora os resultados gerais — não piora. Uma lista de 10.000 pessoas com 25% de taxa de abertura (2.500 leitores reais) tem reputação de envio pior perante os provedores de email do que uma lista de 6.000 pessoas com 45% de abertura (2.700 leitores reais) — apesar de números absolutos de leitores serem similares, a segunda lista entrega melhor para todos. Prática recomendada: a cada poucos meses, identifique assinantes que não abriram nenhum email em 90-180 dias, envie uma campanha de reengajamento ("ainda quer receber nossos emails?"), e remova quem não responder.</div></div>
    <div class="ec-law-card"><div class="ec-law-source">Configuração Técnica</div><div class="ec-law-title">SPF, DKIM e DMARC — O Mínimo Técnico que Protege sua Entrega</div><div class="ec-law-body">Esses são protocolos de autenticação de domínio que provam aos provedores de email que você é realmente o remetente legítimo, e não alguém forjando seu domínio para enviar spam. A maioria das plataformas modernas (Beehiiv, Substack, ConvertKit) configura isso automaticamente ou guia o usuário pelo processo na hora de conectar um domínio próprio. Pular essa configuração é uma das causas mais comuns e evitáveis de baixa entregabilidade — sem essa autenticação, provedores como Gmail tratam o remetente com desconfiança por padrão.</div></div>
  </div>
</div>
</div>

<!-- ═══ MONETIZAÇÃO ═══ -->
`)
