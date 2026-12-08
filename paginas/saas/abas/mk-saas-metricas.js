// ══════════════════════════════════════════════════════════════════════════
// paginas/saas/abas/mk-saas-metricas.js — aba "Métricas" do portal SaaS
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para editar o conteúdo desta aba. Só ela é baixada quando a pessoa clica no botão dela.
// COMO: edite o HTML entre as crases (`...`). Mantenha a primeira tag (<div class="ec-section mk-section" id="mk-saas-metricas">) e o fechamento dela no fim.
// NÃO use crases (`) nem a sequência ${ dentro do texto.
// ══════════════════════════════════════════════════════════════════════════

ABA('saas', 'mk-saas-metricas', `<div class="ec-section mk-section" id="mk-saas-metricas">
<div class="section" style="padding-top:40px">
  <div class="section-eyebrow">80/20 SAAS METRICS</div>
  <div class="section-title">Métricas — Os <em>Números que Realmente Importam</em> no SaaS</div>
  <div class="ec-metrics-grid">
    <div class="ec-metric-card"><div class="ec-metric-name">MRR</div><div class="ec-metric-val">Monthly Recurring Revenue</div><div class="ec-metric-ref">Receita recorrente mensal. Métrica fundamental. Inclua apenas receita de contrato recorrente — exclua one-time fees e serviços variáveis. Walling: referência de estágios — $10K MRR = PMF inicial, $50K MRR = escape velocity possível, $100K MRR = negócio sólido.</div><div class="ec-metric-good">✓ MRR novo + expansão − cancelamento − downgrade = MRR net new.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">ARR</div><div class="ec-metric-val">MRR × 12</div><div class="ec-metric-ref">Annual Recurring Revenue. Para empresas com contratos anuais, é a métrica primária. Múltiplo de saída geralmente expresso como X× ARR — empresa com $1M ARR crescendo pode valer $4M–$8M.</div><div class="ec-metric-good">✓ Para cada $1K de MRR gerado, você cria $60K–$96K de valor empresarial.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">Churn Rate</div><div class="ec-metric-val">&lt;2% mês</div><div class="ec-metric-ref">% de clientes (ou MRR) cancelado por mês. Churn de 2% mês = 22% ao ano = você perde 1 em 5 clientes todo ano. Walling: target &lt;1% para B2B enterprise, &lt;5% para SMB.</div><div class="ec-metric-bad">⚠ 5%+ churn mensal é negócio com balde furado — adquirir não resolve.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">NRR</div><div class="ec-metric-val">&gt;100%</div><div class="ec-metric-ref">Net Revenue Retention. (MRR início + expansão − churn − downgrade) ÷ MRR início × 100. NRR 100%+ significa que a cohort existente cresce — negócio cresce mesmo sem novo cliente.</div><div class="ec-metric-good">✓ SaaS Cheat Code #2: Net Negative Churn = NRR &gt;100%. O melhor sinal de saúde de um SaaS.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">LTV</div><div class="ec-metric-val">ARPA ÷ Churn</div><div class="ec-metric-ref">Lifetime Value = receita média por conta ÷ churn mensal. ARPA $100 com churn 2% = LTV $5.000. Esse número define quanto você pode pagar para adquirir um cliente (CAC) e ainda ter margem positiva.</div><div class="ec-metric-good">✓ LTV/CAC &gt;3 = canal de aquisição saudável. Abaixo de 1 = empresa queimando caixa.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">CAC</div><div class="ec-metric-val">Gasto ÷ Clientes</div><div class="ec-metric-ref">Custo de Aquisição de Cliente. Inclua tudo: salário de vendas, marketing pago, ferramentas, eventos. Payback period (meses para recuperar CAC) deve ser &lt;12 meses para SaaS bootstrapped.</div><div class="ec-metric-bad">⚠ CAC &gt; LTV por qualquer período prolongado = negócio insustentável.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">ARPA</div><div class="ec-metric-val">MRR ÷ Clientes</div><div class="ec-metric-ref">Average Revenue Per Account. Walling: ARPA $50+ dá folga para marketing. ARPA $250+ em B2B de nicho. Aumento de ARPA via expansion revenue é mais eficiente que adquirir novos clientes.</div><div class="ec-metric-good">✓ ARPA crescendo mês a mês com base estável = expansion revenue funcionando.</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">Trial-to-Paid</div><div class="ec-metric-val">&gt;15%</div><div class="ec-metric-ref">% de trials que se convertem em clientes pagantes. Abaixo de 5% = problema de produto, onboarding ou ICP errado. 15–25% = saudável para self-serve. &gt;30% = produto com PMF forte.</div><div class="ec-metric-bad">⚠ Abaixo de 5% com tráfego qualificado = conserte o funil antes de gastar mais em aquisição.</div></div>
  </div>
  <div style="margin-top:28px">
    <div class="section-eyebrow">O FRAMEWORK 3 HIGH / 3 LOW DE ROB WALLING</div>
    <div class="ec-checklist" style="margin-top:16px">
      <div class="ec-check-item"><span class="ec-check-n">01</span><div><div class="ec-check-label">3 Métricas que Devem Estar Sempre Altas</div><div class="ec-check-desc">Walling: 1) MRR Growth Rate — crescimento composto mensal. 5–10% ao mês é saudável para estágio inicial. 2) Net Revenue Retention (NRR) — idealmente acima de 100%, sinal de expansion revenue funcionando. 3) Trial-to-Paid Conversion — acima de 15% indica produto ressonando com o ICP. Se qualquer uma dessas está baixa, é prioridade #1 antes de qualquer iniciativa de crescimento. Crescer aquisição com NRR baixo é balde furado.</div></div></div>
      <div class="ec-check-item"><span class="ec-check-n">02</span><div><div class="ec-check-label">3 Métricas que Devem Estar Sempre Baixas</div><div class="ec-check-desc">Walling: 1) Churn Rate — abaixo de 2% mês para B2B. Acima disso, o produto tem problema de product-market fit ou onboarding. 2) CAC Payback Period — abaixo de 12 meses para bootstrapped. Payback de 18+ meses exige capital que a maioria dos fundadores não tem. 3) Time-to-Value (TTV) — quanto tempo leva para o cliente ter o primeiro "aha moment"? Quanto mais rápido, menor o churn de trial. Onboarding que demora semanas = churn de trial alto. Todo esforço de produto deve reduzir TTV.</div></div></div>
    </div>
  </div>
</div>
</div>

<!-- ══ CHURN E RETENÇÃO ══ -->
`)
