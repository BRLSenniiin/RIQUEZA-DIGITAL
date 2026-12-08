// ══════════════════════════════════════════════════════════════════════════
// paginas/ecommerce/abas/ec-metricas.js — aba "Métricas" do portal E-commerce
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para editar o conteúdo desta aba. Só ela é baixada quando a pessoa clica no botão dela.
// COMO: edite o HTML entre as crases (`...`). Mantenha a primeira tag (<div class="ec-section" id="ec-metricas">) e o fechamento dela no fim.
// NÃO use crases (`) nem a sequência ${ dentro do texto.
// ══════════════════════════════════════════════════════════════════════════

ABA('ecommerce', 'ec-metricas', `<div class="ec-section" id="ec-metricas">
<div class="section" style="padding-top:40px">
  <div class="section-eyebrow">MÉTRICAS E KPIs</div>
  <div class="section-title">Os Números que <em>Determinam</em> se Seu E-commerce É Saudável</div>
  <div class="ec-metrics-grid">
    <div class="ec-metric-card"><div class="ec-metric-name">Taxa de Conversão</div><div class="ec-metric-val">1–3%</div><div class="ec-metric-ref">% de visitantes que compram</div><div class="ec-metric-bad">Abaixo de 0,5%: problema na página, preço ou produto</div><div class="ec-metric-good">Acima de 4%: excelente — escale o tráfego agora</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">ROAS</div><div class="ec-metric-val">3–5x</div><div class="ec-metric-ref">Receita por R$1 investido em ads</div><div class="ec-metric-bad">Abaixo de 2x: arriscado sem margem alta</div><div class="ec-metric-good">Acima de 5x: escale agressivamente</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">CAC</div><div class="ec-metric-val">&lt; LTV/3</div><div class="ec-metric-ref">Custo por cliente adquirido</div><div class="ec-metric-bad">CAC maior que LTV: negócio quebra no tempo</div><div class="ec-metric-good">LTV 3x+ maior que CAC: escale sem medo</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">LTV</div><div class="ec-metric-val">3x+</div><div class="ec-metric-ref">Valor total do cliente ao longo do tempo</div><div class="ec-metric-bad">Cliente compra só uma vez: trabalhe retenção</div><div class="ec-metric-good">3+ compras: você pode gastar mais em CAC</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">Ticket Médio</div><div class="ec-metric-val">R$79+</div><div class="ec-metric-ref">Valor médio por pedido</div><div class="ec-metric-bad">Abaixo de R$50: CAC de tráfego pago inviável</div><div class="ec-metric-good">Aumente com bundling e order bump</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">Abandono de Carrinho</div><div class="ec-metric-val">70–80%</div><div class="ec-metric-ref">% que não finalizou (normal)</div><div class="ec-metric-bad">Normal ser alto — o problema é não recuperar</div><div class="ec-metric-good">Email de abandono recupera 15–40%</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">Open Rate Email</div><div class="ec-metric-val">35–45%</div><div class="ec-metric-ref">% que abre os emails</div><div class="ec-metric-bad">Abaixo de 20%: revise assuntos e limpe lista</div><div class="ec-metric-good">Acima de 40%: audiência altamente engajada</div></div>
    <div class="ec-metric-card"><div class="ec-metric-name">Taxa de Recompra</div><div class="ec-metric-val">20–30%</div><div class="ec-metric-ref">% que compra mais de uma vez</div><div class="ec-metric-bad">Abaixo de 10%: produto ou experiência insatisfatória</div><div class="ec-metric-good">Acima de 30%: foco em LTV — grande vantagem</div></div>
  </div>
  <div style="margin-top:20px;padding:18px;background:var(--ink3);border:1px solid var(--border);border-left:3px solid var(--gold)">
    <div style="font-family:'Space Mono',monospace;font-size:9px;letter-spacing:2px;color:var(--gold);margin-bottom:8px">EXEMPLO DE MATH SAUDÁVEL</div>
    <div style="font-size:12px;color:var(--creamDim);line-height:2">1.000 visitantes/mês × 2% conversão = 20 compradores. Ticket R$120 × 20 = R$2.400. CAC via Meta: R$40 × 20 = R$800 investido. LTV em 12 meses: R$120 × 2,5 recompras = R$300. LTV (R$300) ÷ CAC (R$40) = 7,5x → <strong style="color:var(--tealLt)">Negócio extremamente saudável para escalar.</strong></div>
  </div>
</div>
</div>

`)
