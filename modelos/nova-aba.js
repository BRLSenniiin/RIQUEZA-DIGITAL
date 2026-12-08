// ══════════════════════════════════════════════════════════════════════════
// MODELO DE ABA NOVA — copie este arquivo para paginas/<portal>/abas/mk-<nome>.js
// 1) Troque PORTAL pelo id do portal (ex.: 'marketing') e ABA pelo nome completo da aba, que começa com mk- (ex.: 'mk-meu-livro'; só letras minúsculas, números e hífen).
// 2) A aba usa mk- na maioria dos portais (as do E-commerce usam ec-). Veja os nomes em paginas/<portal>/estrutura.js.
// 3) Escreva o conteúdo dentro da <div>. Copie um bloco de outra aba como exemplo de formato.
// 4) Em paginas/<portal>/estrutura.js: coloque o nome da aba na lista 'abas' e acrescente o botão dela no 'topo' (id="mkbtn-<nome sem mk->" e mkTab('<nome sem mk->')).
// NÃO use crases (`) nem ${ dentro do texto.
// ══════════════════════════════════════════════════════════════════════════
ABA('PORTAL', 'ABA', `<div class="ec-section mk-section" id="ABA">
  <h2>Título da aba</h2>
  <p>Escreva aqui.</p>
</div>
`)
