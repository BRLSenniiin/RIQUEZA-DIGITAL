// ══════════════════════════════════════════════════════════════════════════
// paginas/impressao3d/abas/mk-i3-software.js — aba "Software e Fatiamento" do portal Impressão 3D
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para editar o conteúdo desta aba. Só ela é baixada quando a pessoa clica no botão dela.
// COMO: edite o HTML entre as crases (`...`). Mantenha a primeira tag (<div class="ec-section mk-section" id="mk-i3-software">) e o fechamento dela no fim.
// NÃO use crases (`) nem a sequência ${ dentro do texto.
// ══════════════════════════════════════════════════════════════════════════

ABA('impressao3d', 'mk-i3-software', `<div class="ec-section mk-section" id="mk-i3-software">
<div class="section" style="padding-top:40px">
  <div class="section-eyebrow">DO ARQUIVO DIGITAL À IMPRESSORA</div>
  <div class="section-title">Software e Fatiamento — <em>Configurando a Impressão com Precisão</em></div>
  <div class="ec-law-grid">
    <div class="ec-law-card"><div class="ec-law-source">Fatiador</div><div class="ec-law-title">O Que é um Slicer e Por Que Ele é Crítico</div><div class="ec-law-body">O fatiador (slicer) é o software que converte um modelo 3D (arquivo STL) em instruções camada por camada que a impressora consegue executar (arquivo G-code). É nessa etapa que se define praticamente toda a qualidade final da peça: altura de cada camada (mais fina = mais detalhe e mais tempo de impressão), percentual e padrão de preenchimento interno (afeta resistência e consumo de material), velocidade de impressão, temperatura do bico e da mesa, e geração de estruturas de suporte para partes da peça que ficariam "flutuando no ar" sem apoio durante a construção.</div></div>
    <div class="ec-law-card"><div class="ec-law-source">Software FDM</div><div class="ec-law-title">Cura — O Fatiador Padrão para Impressoras de Filamento</div><div class="ec-law-body">Cura (desenvolvido pela Ultimaker, mas usado de forma ampla na comunidade incluindo perfis pré-configurados para Bambu Lab, Creality e outras marcas) é o software de fatiamento mais usado para impressão FDM, gratuito e com curva de aprendizado relativamente suave. Permite desde configurações simples com perfis prontos por material (PLA, PETG, ABS) até ajustes profundos de mais de 400 parâmetros para quem precisa de controle fino sobre resistência mecânica, acabamento superficial ou velocidade de produção em escala.</div></div>
    <div class="ec-law-card"><div class="ec-law-source">Software Resina</div><div class="ec-law-title">Chitubox — O Fatiador Padrão para Impressoras de Resina</div><div class="ec-law-body">Chitubox é o equivalente ao Cura no universo de impressão por resina, com foco específico nas necessidades dessa tecnologia: posicionamento e ângulo da peça na plataforma (crítico para minimizar marcas de suporte em áreas visíveis), geração automática ou manual de suportes específicos para resina (diferentes dos suportes FDM), e configuração de tempo de exposição à luz UV por camada, que varia conforme a marca e cor da resina utilizada. Para quem trabalha com miniaturas detalhadas, dominar o posicionamento correto da peça no Chitubox é tão importante quanto a qualidade da modelagem original.</div></div>
    <div class="ec-law-card"><div class="ec-law-source">Boas Práticas</div><div class="ec-law-title">Configurações que Separam Peças Profissionais de Amadoras</div><div class="ec-law-body">A diferença entre uma peça que parece produto comercial e uma que parece projeto de hobby está majoritariamente nas configurações de fatiamento, não apenas na impressora usada. Práticas que elevam a qualidade percebida: orientar a peça na impressão para minimizar a visibilidade de marcas de suporte nas áreas de maior contato visual, usar altura de camada mais fina (0,1-0,12mm) para peças decorativas mesmo que aumente o tempo de impressão, e fazer pós-processamento consistente — lixar levemente linhas de camada visíveis, aplicar primer antes de pintar quando aplicável. Clientes que pagam por produtos físicos notam esses detalhes mesmo sem saber tecnicamente o motivo.</div></div>
  </div>
</div>
</div>

<!-- ═══ MODELAGEM ═══ -->
`)
