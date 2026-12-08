// ══════════════════════════════════════════════════════════════════════════
// paginas/saas/estrutura.js — estrutura da página "SaaS" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/saas/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/saas/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['saas'] = {
  ativa: 'mk-saas-intro',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-saas-intro',   // O Modelo
    'mk-saas-ideia',   // Ideia e Nicho
    'mk-saas-mercado',   // Mercado e PMF
    'mk-saas-preco',   // Precificação
    'mk-saas-marketing',   // Marketing
    'mk-saas-metricas',   // Métricas
    'mk-saas-churn',   // Churn e Retenção
    'mk-saas-moat',   // Moat e Competição
    'mk-saas-time',   // Time e Escala
    'mk-saas-exit',   // Saída e Valuation
    'mk-saas-erros',   // Erros Fatais
    'mk-saas-biblioteca',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · SAAS</div>
  <h1 class="ppage-title">☁️ <em>SaaS</em></h1>
  <p class="ppage-lead">Software como Serviço — o modelo de negócio de maior margem, maior escalabilidade e maior múltiplo de saída do mundo. Da ideia ao escape velocity: mercado, precificação, marketing, métricas e mentalidade, destilados de quem construiu e vendeu SaaS por 7 e 8 dígitos.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">12 Módulos</span>
    <span class="ppage-tag">5 Livros Destilados</span>
    <span class="ppage-tag">Rob Walling · Jason Cohen</span>
    <span class="ppage-tag">MRR · ARR · Churn</span>
    <span class="ppage-tag">Bootstrapped → Exit</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-saas-intro" onclick="mkTab('saas-intro')">O Modelo</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-saas-ideia" onclick="mkTab('saas-ideia')">Ideia e Nicho</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-saas-mercado" onclick="mkTab('saas-mercado')">Mercado e PMF</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-saas-preco" onclick="mkTab('saas-preco')">Precificação</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-saas-marketing" onclick="mkTab('saas-marketing')">Marketing</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-saas-metricas" onclick="mkTab('saas-metricas')">Métricas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-saas-churn" onclick="mkTab('saas-churn')">Churn e Retenção</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-saas-moat" onclick="mkTab('saas-moat')">Moat e Competição</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-saas-time" onclick="mkTab('saas-time')">Time e Escala</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-saas-exit" onclick="mkTab('saas-exit')">Saída e Valuation</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-saas-erros" onclick="mkTab('saas-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-saas-biblioteca" onclick="mkTab('saas-biblioteca')">Biblioteca</button>
  </nav>

<!-- ══ O MODELO ══ -->
`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('ativos')"><span class="ppage-next-emoji">🏗️</span><div><div class="ppage-next-name">Criação de Ativos</div><div class="ppage-next-desc">SaaS como ativo digital — do micro-SaaS ao portfólio de produtos.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('marketing')"><span class="ppage-next-emoji">📊</span><div><div class="ppage-next-name">Marketing Digital</div><div class="ppage-next-desc">Funis, copy e aquisição — aplicados ao contexto SaaS.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('mercados')"><span class="ppage-next-emoji">🔗</span><div><div class="ppage-next-name">Mercados Digitais</div><div class="ppage-next-desc">Afiliados de SaaS — comissões recorrentes nos melhores programas.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('investimentos')"><span class="ppage-next-emoji">📈</span><div><div class="ppage-next-name">Investimentos</div><div class="ppage-next-desc">Alocar o caixa gerado pelo SaaS de forma inteligente.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>`
}
