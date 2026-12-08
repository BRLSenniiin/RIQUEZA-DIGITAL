// ══════════════════════════════════════════════════════════════════════════
// paginas/mercados/estrutura.js — estrutura da página "Mercados Digitais" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/mercados/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/mercados/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['mercados'] = {
  ativa: 'mk-md-intro',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-md-intro',   // O Modelo
    'mk-md-nicho',   // Nicho
    'mk-md-redes',   // Redes e Plataformas
    'mk-md-seo',   // SEO Completo
    'mk-md-conteudo',   // Conteúdo que Converte
    'mk-md-trafego',   // Tráfego sem Pagar
    'mk-md-conversao',   // Conversão
    'mk-md-email',   // Email de Afiliado
    'mk-md-escala',   // Escala
    'mk-md-erros',   // Armadilhas Fatais
    'mk-md-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · MERCADOS DIGITAIS</div>
  <h1 class="ppage-title">&#x1F517; <em>Mercados Digitais</em></h1>
  <p class="ppage-lead">Afiliados, SEO orgânico e tráfego que trabalha enquanto você dorme. Ganhe comissões promovendo produtos de outros com o link certo, para a audiência certa, no momento certo — sem criar produto, sem estoque, sem suporte.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">11 Módulos</span>
    <span class="ppage-tag">6 Livros Destilados</span>
    <span class="ppage-tag">Baixo Custo Inicial</span>
    <span class="ppage-tag">Renda Passiva Real</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-md-intro" onclick="mkTab('md-intro')">O Modelo</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-md-nicho" onclick="mkTab('md-nicho')">Nicho</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-md-redes" onclick="mkTab('md-redes')">Redes e Plataformas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-md-seo" onclick="mkTab('md-seo')">SEO Completo</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-md-conteudo" onclick="mkTab('md-conteudo')">Conteúdo que Converte</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-md-trafego" onclick="mkTab('md-trafego')">Tráfego sem Pagar</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-md-conversao" onclick="mkTab('md-conversao')">Conversão</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-md-email" onclick="mkTab('md-email')">Email de Afiliado</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-md-escala" onclick="mkTab('md-escala')">Escala</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-md-erros" onclick="mkTab('md-erros')">Armadilhas Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-md-biblio" onclick="mkTab('md-biblio')">Biblioteca</button>
</nav>

<!-- ═══ O MODELO ═══ -->
`,
  fim: ``
}
