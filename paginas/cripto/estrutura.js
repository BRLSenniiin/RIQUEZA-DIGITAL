// ══════════════════════════════════════════════════════════════════════════
// paginas/cripto/estrutura.js — estrutura da página "Criptomoedas" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/cripto/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/cripto/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['cripto'] = {
  ativa: 'mk-cr-intro',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-cr-intro',   // Por Que Cripto
    'mk-cr-primeiros',   // Primeiros Passos
    'mk-cr-dinheiro',   // O Que é Dinheiro
    'mk-cr-blockchain',   // Blockchain
    'mk-cr-bitcoin',   // Bitcoin
    'mk-cr-mineracao',   // Mineração e PoW
    'mk-cr-carteiras',   // Carteiras e Chaves
    'mk-cr-ethereum',   // Ethereum e Smart Contracts
    'mk-cr-avaliacao',   // Avaliação de Cripto
    'mk-cr-soberano',   // Bitcoin e Soberania
    'mk-cr-camadas',   // Dinheiro em Camadas
    'mk-cr-seguranca',   // Segurança e Custódia
    'mk-cr-altcoins',   // Altcoins e Stablecoins
    'mk-cr-defi',   // DeFi
    'mk-cr-rendimento',   // Rendimento em Cripto
    'mk-cr-ciclos',   // Ciclos de Mercado
    'mk-cr-portfolio',   // Portfólio e Risco
    'mk-cr-erros',   // Erros Fatais
    'mk-cr-lightning',   // Lightning e L2
    'mk-cr-rwa',   // RWA e DREX
    'mk-cr-regulacao',   // Regulação e Tributos
    'mk-cr-psicologia',   // Psicologia Cripto
    'mk-cr-glossario',   // Glossário
    'mk-cr-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · CRIPTOMOEDAS</div>
  <h1 class="ppage-title">₿ <em>Criptomoedas</em></h1>
  <p class="ppage-lead">Bitcoin, Ethereum, DeFi, Lightning Network e o futuro do dinheiro digital — destilados de Satoshi Nakamoto, Saifedean Ammous, Andreas Antonopoulos, Nik Bhatia, Chris Burniske e outros. Fundamentos reais antes de qualquer especulação.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">23 Módulos</span>
    <span class="ppage-tag">11 Livros Destilados</span>
    <span class="ppage-tag">Fundamentos Reais</span>
    <span class="ppage-tag">Bitcoin · Ethereum · DeFi</span>
    <span class="ppage-tag">Alto Risco · Alta Educação</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-cr-intro" onclick="mkTab('cr-intro')">Por Que Cripto</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-primeiros" onclick="mkTab('cr-primeiros')">Primeiros Passos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-dinheiro" onclick="mkTab('cr-dinheiro')">O Que é Dinheiro</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-blockchain" onclick="mkTab('cr-blockchain')">Blockchain</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-bitcoin" onclick="mkTab('cr-bitcoin')">Bitcoin</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-mineracao" onclick="mkTab('cr-mineracao')">Mineração e PoW</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-carteiras" onclick="mkTab('cr-carteiras')">Carteiras e Chaves</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-ethereum" onclick="mkTab('cr-ethereum')">Ethereum e Smart Contracts</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-seguranca" onclick="mkTab('cr-seguranca')">Segurança e Custódia</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-altcoins" onclick="mkTab('cr-altcoins')">Altcoins e Stablecoins</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-defi" onclick="mkTab('cr-defi')">DeFi</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-rendimento" onclick="mkTab('cr-rendimento')">Rendimento em Cripto</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-ciclos" onclick="mkTab('cr-ciclos')">Ciclos de Mercado</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-portfolio" onclick="mkTab('cr-portfolio')">Portfólio e Risco</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-erros" onclick="mkTab('cr-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-lightning" onclick="mkTab('cr-lightning')">Lightning e L2</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-rwa" onclick="mkTab('cr-rwa')">RWA e DREX</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-regulacao" onclick="mkTab('cr-regulacao')">Regulação e Tributos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-psicologia" onclick="mkTab('cr-psicologia')">Psicologia Cripto</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-soberano" onclick="mkTab('cr-soberano')">Bitcoin e Soberania</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-camadas" onclick="mkTab('cr-camadas')">Dinheiro em Camadas</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-avaliacao" onclick="mkTab('cr-avaliacao')">Avaliação de Cripto</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-glossario" onclick="mkTab('cr-glossario')">Glossário</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-cr-biblio" onclick="mkTab('cr-biblio')">Biblioteca</button>
</nav>


<!-- ═══ POR QUE CRIPTO ═══ -->
`,
  fim: `<div class="ppage-next-bar">
  <div class="ppage-next-label">CONTINUAR EXPLORANDO</div>
  <div class="ppage-next-link" onclick="openPortalPage('financas')"><span class="ppage-next-emoji">💰</span><div><div class="ppage-next-name">Finanças Pessoais</div><div class="ppage-next-desc">A base sólida que precisa existir antes de qualquer alocação em cripto.</div></div></div>
  <div class="ppage-next-link" onclick="openPortalPage('investimentos')"><span class="ppage-next-emoji">📈</span><div><div class="ppage-next-name">Investimentos</div><div class="ppage-next-desc">Ações, FIIs, renda fixa — como cripto se encaixa num portfólio diversificado.</div></div></div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
</div>
`
}
