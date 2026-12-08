// ══════════════════════════════════════════════════════════════════════════
// paginas/marketing/estrutura.js — estrutura da página "Marketing Digital" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/marketing/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/marketing/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['marketing'] = {
  ativa: 'mk-fundamentos',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-fundamentos',   // Fundamentos
    'mk-psicologia',   // Psicologia
    'mk-persuasao',   // &#129504; Mergulho: Influence (Cialdini)
    'mk-copy',   // Copywriting
    'mk-oferta',   // Oferta
    'mk-vendas',   // Vendas
    'mk-palavras',   // &#128172; Mergulho: Exactly What to Say (Phil M Jones)
    'mk-trafego',   // Tráfego
    'mk-email',   // Email/Lista
    'mk-branding',   // Branding
    'mk-lancamento',   // &#128640; Mergulho: Launch (Jeff Walker)
    'mk-contagio',   // &#128293; Mergulho: Contagious (Berger)
    'mk-metricas',   // Métricas
    'mk-erros',   // Erros Fatais
    'mk-atual',   // Atualização 2026
    'mk-legal',   // Base Legal
    'mk-guia',   // Guia de Estudo
    'mk-oitops',   // &#128214; Mergulho: Os 8 Ps do Marketing Digital (Conrado Adolpho)
    'mk-bruno',   // &#128214; Mergulho: Crie seu mercado no mundo digital (Bruno de Oliveira)
    'mk-rez',   // &#128214; Mergulho: Marketing de Conteúdo (Rafael Rez)
    'mk-biblia',   // &#128216; Mergulho: A Bíblia do Marketing Digital (Claudio Torres)
    'mk-era',   // &#128214; Mergulho: Marketing na Era Digital (Martha Gabriel e Rafael Kiso)
    'mk-ml',   // &#128230; Mergulho: Mercado Livre na Prática (Guia MLX + Dhiego Rosa)
    'mk-fa',   // &#128214; Mergulho: Marketing Digital na Prática (Paulo Faustino)
    'mk-hg',   // &#128640; Mergulho: Hacking Growth (Sean Ellis e Morgan Brown)
    'mk-m4',   // &#128200; Mergulho: Marketing 4.0 (Kotler, Kartajaya e Setiawan)
    'mk-ds',   // &#128300; Mergulho: O Cientista do Marketing Digital (Dener Lippert)
    'mk-op',   // &#128722; Mergulho: The Online Marketplace Advantage (Nussenbaum e Corrot)
    'mk-ee',   // &#128230; Mergulho: Ecommerce Evolved (Tanner Larsson)
    'mk-gec',   // &#128230; Mergulho: Gerente de Ecommerce (Mauricio Salvador)
    'mk-pm',   // &#128236; Mergulho: Permission Marketing (Seth Godin)
    'mk-gh',   // &#128640; Mergulho: Growth Hacker Marketing (Ryan Holiday)
    'mk-ms',   // &#128221; Mergulho: Marketing Made Simple (Donald Miller)
    'mk-m5',   // &#129302; Mergulho: Marketing 5.0 (Philip Kotler)
    'mk-cialdini',   // &#129517; Mergulho: Pré-Suasão (Robert Cialdini)
    'mk-yes',   // &#9989; Mergulho: Yes! (Goldstein, Martin e Cialdini)
    'mk-biblioteca',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · MARKETING DIGITAL</div>
  <h1 class="ppage-title">&#x1F4CA; <em>Marketing Digital</em></h1>
  <p class="ppage-lead">Do branding ao tráfego, do copy à conversão, das vendas à escala — tudo destilado dos maiores livros de marketing, persuasão e vendas do mundo, aplicado ao contexto digital.</p>
  <div class="ppage-tags"><span class="ppage-tag">21 Módulos</span><span class="ppage-tag">19 Livros Destilados</span><span class="ppage-tag">Persuasão Profunda</span><span class="ppage-tag">Alta Demanda</span></div>
</div>
<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-fundamentos" onclick="mkTab('fundamentos')">Fundamentos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-psicologia" onclick="mkTab('psicologia')">Psicologia</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-persuasao" onclick="mkTab('persuasao')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#129504; Mergulho: Influence (Cialdini)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-copy" onclick="mkTab('copy')">Copywriting</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-oferta" onclick="mkTab('oferta')">Oferta</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-vendas" onclick="mkTab('vendas')">Vendas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-palavras" onclick="mkTab('palavras')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128172; Mergulho: Exactly What to Say (Phil M Jones)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-trafego" onclick="mkTab('trafego')">Tráfego</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-email" onclick="mkTab('email')">Email/Lista</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-branding" onclick="mkTab('branding')">Branding</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lancamento" onclick="mkTab('lancamento')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128640; Mergulho: Launch (Jeff Walker)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-contagio" onclick="mkTab('contagio')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128293; Mergulho: Contagious (Berger)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-metricas" onclick="mkTab('metricas')">Métricas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-erros" onclick="mkTab('erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-atual" onclick="mkTab('atual')">Atualização 2026</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-legal" onclick="mkTab('legal')">Base Legal</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-guia" onclick="mkTab('guia')">Guia de Estudo</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-oitops" onclick="mkTab('oitops')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128214; Mergulho: Os 8 Ps do Marketing Digital (Conrado Adolpho)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-bruno" onclick="mkTab('bruno')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128214; Mergulho: Crie seu mercado no mundo digital (Bruno de Oliveira)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-rez" onclick="mkTab('rez')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128214; Mergulho: Marketing de Conteúdo (Rafael Rez)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-biblia" onclick="mkTab('biblia')" style="border-color:#4fb3a5;background:rgba(79,179,165,.12);color:#4fb3a5;font-weight:600">&#128216; Mergulho: A Bíblia do Marketing Digital (Claudio Torres)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-era" onclick="mkTab('era')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128214; Mergulho: Marketing na Era Digital (Martha Gabriel e Rafael Kiso)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ml" onclick="mkTab('ml')" style="border-color:#ffe600;background:rgba(255,230,0,.12);color:#ffe600;font-weight:600">&#128230; Mergulho: Mercado Livre na Prática (Guia MLX + Dhiego Rosa)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-fa" onclick="mkTab('fa')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128214; Mergulho: Marketing Digital na Prática (Paulo Faustino)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-hg" onclick="mkTab('hg')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128640; Mergulho: Hacking Growth (Sean Ellis e Morgan Brown)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-m4" onclick="mkTab('m4')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128200; Mergulho: Marketing 4.0 (Kotler, Kartajaya e Setiawan)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ds" onclick="mkTab('ds')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128300; Mergulho: O Cientista do Marketing Digital (Dener Lippert)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-op" onclick="mkTab('op')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128722; Mergulho: The Online Marketplace Advantage (Nussenbaum e Corrot)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ee" onclick="mkTab('ee')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128230; Mergulho: Ecommerce Evolved (Tanner Larsson)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-gec" onclick="mkTab('gec')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128230; Mergulho: Gerente de Ecommerce (Mauricio Salvador)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-pm" onclick="mkTab('pm')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128236; Mergulho: Permission Marketing (Seth Godin)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-gh" onclick="mkTab('gh')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128640; Mergulho: Growth Hacker Marketing (Ryan Holiday)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-ms" onclick="mkTab('ms')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#128221; Mergulho: Marketing Made Simple (Donald Miller)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-m5" onclick="mkTab('m5')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#129302; Mergulho: Marketing 5.0 (Philip Kotler)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cialdini" onclick="mkTab('cialdini')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#129517; Mergulho: Pré-Suasão (Robert Cialdini)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-yes" onclick="mkTab('yes')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">&#9989; Mergulho: Yes! (Goldstein, Martin e Cialdini)</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-biblioteca" onclick="mkTab('biblioteca')">Biblioteca</button>
</nav>`,
  fim: ``
}
