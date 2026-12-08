// ══════════════════════════════════════════════════════════════════════════
// paginas/saas/abas/mk-saas-churn.js — aba "Churn e Retenção" do portal SaaS
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para editar o conteúdo desta aba. Só ela é baixada quando a pessoa clica no botão dela.
// COMO: edite o HTML entre as crases (`...`). Mantenha a primeira tag (<div class="ec-section mk-section" id="mk-saas-churn">) e o fechamento dela no fim.
// NÃO use crases (`) nem a sequência ${ dentro do texto.
// ══════════════════════════════════════════════════════════════════════════

ABA('saas', 'mk-saas-churn', `<div class="ec-section mk-section" id="mk-saas-churn">
<div class="section" style="padding-top:40px">
  <div class="section-eyebrow">O PROBLEMA QUE MATA SAAS SILENCIOSAMENTE</div>
  <div class="section-title">Churn e Retenção — <em>Por Que Reter é Mais Barato que Adquirir</em></div>
  <div class="ec-law-grid">
    <div class="ec-law-card"><div class="ec-law-source">The SaaS Playbook · Rob Walling</div><div class="ec-law-title">A Matemática Brutal do Churn</div><div class="ec-law-body">Walling: churn de 5% ao mês parece pequeno. Significa 46% de perda anual — quase metade dos clientes. Para manter MRR estável com 5% churn mensal, você precisa repor toda a base em 20 meses — o que exige aquisição agressiva e cara. Churn de 1% ao mês = 11,4% ao ano = muito mais gerenciável. A diferença entre 1% e 5% de churn mensal é a diferença entre negócio que escala e negócio que corre numa esteira. Walling: "How much should I worry about churn? A lot, if it's high. Less, if it's under control." Causas principais: produto não entregou o prometido, onboarding inadequado, ICP errado (cliente que nunca deveria ter comprado), competidor melhor.</div></div>
    <div class="ec-law-card"><div class="ec-law-source">The SaaS Playbook · Rob Walling</div><div class="ec-law-title">SaaS Cheat Code #2 — Net Negative Churn</div><div class="ec-law-body">Net Negative Churn ocorre quando expansion revenue de clientes existentes supera o MRR perdido por cancelamentos. Exemplo: você cancela $5K de MRR em um mês, mas clientes existentes expandem $7K via upgrades e aumento de uso. Net churn = -$2K. Isso significa que seu negócio cresceria mesmo sem adicionar um único novo cliente. É o state mais poderoso de um SaaS bootstrapped — e completamente alcançável com uma boa value metric. Walling: NRR acima de 120% é raro mas existente em SaaS de sucesso (Snowflake, Datadog reportam NRR de 130–170% consistentemente). Para bootstrapped, meta realista de 105–115% NRR já transforma completamente a dinâmica do negócio.</div></div>
    <div class="ec-law-card"><div class="ec-law-source">The SaaS Playbook · Rob Walling</div><div class="ec-law-title">Onboarding — A Redução de Churn Mais Subutilizada</div><div class="ec-law-body">Walling: a maioria dos SaaS investe meses em features e horas em onboarding. Deveria ser o contrário. Se o cliente não chegar ao "aha moment" nos primeiros 7 dias do trial, as chances de conversão despencam exponencialmente. O "aha moment" é o ponto em que o cliente entende claramente o valor que o produto entrega — não leu sobre ele, mas experimentou. Para Slack, é enviar e receber a primeira mensagem em tempo real. Para Dropbox, é instalar e ver o arquivo sincronizado em dois computadores. Identifique o aha moment do seu produto e projetize o onboarding em torno de levar o usuário lá o mais rápido possível. Cada fricção removida do caminho para o aha moment aumenta conversão e reduz churn.</div></div>
    <div class="ec-law-card"><div class="ec-law-source">The SaaS Playbook · Rob Walling</div><div class="ec-law-title">Customer Success — Quando Contratar e Como Operar</div><div class="ec-law-body">Walling: em bootstrapped SaaS, o founder faz Customer Success nos primeiros $100K–$300K ARR. O momento certo para contratar CS dedicado: quando o founder não consegue mais fazer todas as chamadas de onboarding e acompanhamento sem sacrificar produto ou vendas. CS não é suporte reativo — é proativo. Identifique clientes com risco de churn via health score (login frequency, feature adoption, support tickets) antes que cancelem. Intervenção preemptiva tem 3–5× mais sucesso que tentar salvar cliente que já decidiu cancelar. Playbook de CS: onboarding call nos dias 1–3, check-in de uso no dia 14, QBR (quarterly business review) para contas acima de $500/mês.</div></div>
  </div>
</div>
</div>

<!-- ══ MOAT E COMPETIÇÃO ══ -->
`)
