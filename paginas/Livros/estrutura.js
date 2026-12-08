// ══════════════════════════════════════════════════════════════════════════
// paginas/livros/estrutura.js — estrutura da página "Livros" (topo, botões das abas, ordem e rodapé)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o texto do topo, os botões das abas, a ORDEM das abas ou o bloco "Portais relacionados" do fim. O conteúdo de cada aba fica em paginas/livros/abas/<aba>.js.
// COMO: edite o HTML entre as crases (`...`).
// PARA ACRESCENTAR UMA ABA NOVA (3 passos):
//   1) copie modelos/nova-aba.js para paginas/livros/abas/mk-<nome>.js e preencha;
//   2) coloque mk-<nome> na lista "abas" abaixo, na posição em que ela deve aparecer;
//   3) acrescente o botão dela no "topo" (copie um botão existente e troque o nome em id="mkbtn-<nome>" e em mkTab('<nome>')).
// Os nomes das abas são os ids reais delas na página (mk-... usa mkTab; ec-... usa ecTab).
// Só a aba "ativa" e as que a pessoa clicar são baixadas: o resto fica fora da memória até ser clicado.
// NÃO use crases (`) nem a sequência ${ dentro do HTML.
// ══════════════════════════════════════════════════════════════════════════

PAGINAS['livros'] = {
  ativa: 'mk-lv-visao',   // aba que já abre carregada
  abrir: '',   // (opcional) aba que o código clica logo depois de montar a página; vazio = nenhuma
  abas: [
    'mk-lv-visao',   // Visão Geral
    'mk-lv-escrita',   // Estrutura de Escrita
    'mk-lv-oficio',   // Ofício e Clareza
    'mk-lv-zinsser',   // Como Escrever Bem
    'mk-lv-king',   // Sobre a Escrita
    'mk-lv-jaffe',   // Escrita em Movimento
    'mk-lv-wood',   // Como Funciona a Ficção
    'mk-lv-prose',   // Ler Como um Escritor
    'mk-lv-garcia',   // Pensar com as Mãos
    'mk-lv-kohan',   // Diálogos (Kohan)
    'mk-lv-vitale',   // ✦ Zen (Vitale)
    'mk-lv-kleon',   // Roube (Kleon)
    'mk-lv-cameron',   // Aposentadoria (Cameron)
    'mk-lv-lovecraft',   // ★ Lovecraft
    'mk-lv-fox',   // 💰 Six Figure Author (Fox)
    'mk-lv-gaughran',   // 💰 Let's Get Digital (Gaughran)
    'mk-lv-friedman',   // 💰 Business of Being a Writer (Friedman)
    'mk-lv-platt',   // 💰 Write, Publish, Repeat (Platt/Truant)
    'mk-lv-glazer',   // 💰 Performance Partnerships (Glazer)
    'mk-lv-publicacao',   // Publicação e Custos
    'mk-lv-ghost',   // Ghostwriting
    'mk-lv-marketing',   // Marketing do Livro
    'mk-lv-erros',   // Erros Fatais
    'mk-lv-biblio',   // Biblioteca
  ],
  topo: `<div class="ppage-hero">
  <button class="ppage-back" onclick="showHome()">TODOS OS PORTAIS</button>
  <div class="ppage-eyebrow">PORTAL COMPLETO · LIVROS</div>
  <h1 class="ppage-title">📚 <em>Livros</em> — Escreva, Publique, Monetize</h1>
  <p class="ppage-lead">Transformar o que você já sabe num livro é um dos caminhos mais diretos de monetizar conhecimento — sem depender de audiência prévia, sem precisar aparecer ao vivo. Estrutura de escrita, os custos reais de publicar em 2026, ghostwriting como negócio, e como um livro se torna visível numa Amazon lotada de títulos.</p>
  <div class="ppage-tags">
    <span class="ppage-tag">8 Módulos</span>
    <span class="ppage-tag">KDP · Ghostwriting · Amazon Ads</span>
    <span class="ppage-tag">Ficção e Não-Ficção</span>
  </div>
</div>

<nav class="ec-sub-nav">
  <button class="ec-sub-btn mk-sub-btn active" id="mkbtn-lv-visao" onclick="mkTab('lv-visao')">Visão Geral</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-escrita" onclick="mkTab('lv-escrita')">Estrutura de Escrita</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-oficio" onclick="mkTab('lv-oficio')">Ofício e Clareza</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-zinsser" onclick="mkTab('lv-zinsser')">Como Escrever Bem</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-king" onclick="mkTab('lv-king')">Sobre a Escrita</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-jaffe" onclick="mkTab('lv-jaffe')">Escrita em Movimento</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-wood" onclick="mkTab('lv-wood')">Como Funciona a Ficção</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-prose" onclick="mkTab('lv-prose')">Ler Como um Escritor</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-garcia" onclick="mkTab('lv-garcia')">Pensar com as Mãos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-kohan" onclick="mkTab('lv-kohan')">Diálogos (Kohan)</button>  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-vitale" onclick="mkTab('lv-vitale')">✦ Zen (Vitale)</button>  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-kleon" onclick="mkTab('lv-kleon')">Roube (Kleon)</button>  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-cameron" onclick="mkTab('lv-cameron')">Aposentadoria (Cameron)</button>  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-lovecraft" onclick="mkTab('lv-lovecraft')">★ Lovecraft</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-fox" onclick="mkTab('lv-fox')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">💰 Six Figure Author (Fox)</button>  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-gaughran" onclick="mkTab('lv-gaughran')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">💰 Let's Get Digital (Gaughran)</button>  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-friedman" onclick="mkTab('lv-friedman')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">💰 Business of Being a Writer (Friedman)</button>  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-platt" onclick="mkTab('lv-platt')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">💰 Write, Publish, Repeat (Platt/Truant)</button>  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-glazer" onclick="mkTab('lv-glazer')" style="border-color:var(--gold);background:var(--goldFaint);color:var(--gold);font-weight:600">💰 Performance Partnerships (Glazer)</button>  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-publicacao" onclick="mkTab('lv-publicacao')">Publicação e Custos</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-ghost" onclick="mkTab('lv-ghost')">Ghostwriting</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-marketing" onclick="mkTab('lv-marketing')">Marketing do Livro</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-erros" onclick="mkTab('lv-erros')">Erros Fatais</button>
  <button class="ec-sub-btn mk-sub-btn" id="mkbtn-lv-biblio" onclick="mkTab('lv-biblio')">Biblioteca</button>
</nav>

`,
  fim: `<div class="ppage-next" style="padding-top:40px">
  <div class="section-eyebrow">CONTINUAR APRENDENDO</div>
  <div class="section-title">Portais <em>Relacionados</em></div>
  <div class="ppage-next-grid">
    <div class="ppage-next-card" onclick="openPortalPage('ativos')"><span class="ppage-next-emoji">🏗️</span><div><div class="ppage-next-name">Ativos Digitais</div><div class="ppage-next-desc">Audiobooks, stock e outras formas de monetizar catálogo.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('conteudo')"><span class="ppage-next-emoji">🎥</span><div><div class="ppage-next-name">Criação de Conteúdo</div><div class="ppage-next-desc">Os frameworks de storytelling que sustentam qualquer livro.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('freelance')"><span class="ppage-next-emoji">💼</span><div><div class="ppage-next-name">Freelance</div><div class="ppage-next-desc">Como precificar e captar clientes para ghostwriting.</div></div></div>
    <div class="ppage-next-card" onclick="openPortalPage('marketing')"><span class="ppage-next-emoji">📈</span><div><div class="ppage-next-name">Marketing Digital</div><div class="ppage-next-desc">Estratégias de lançamento e anúncios pagos.</div></div></div>
  </div>
</div>
<footer class="footer">
  <div class="footer-brand">Universo da Riqueza Digital</div>
  <div class="footer-copy">CONHECIMENTO → HABILIDADE → VALOR → PATRIMÔNIO</div>
</footer>
`
}
