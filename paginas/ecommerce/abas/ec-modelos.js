// ══════════════════════════════════════════════════════════════════════════
// paginas/ecommerce/abas/ec-modelos.js — aba "Modelos" do portal E-commerce
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para editar o conteúdo desta aba. Só ela é baixada quando a pessoa clica no botão dela.
// COMO: edite o HTML entre as crases (`...`). Mantenha a primeira tag (<div class="ec-section" id="ec-modelos">) e o fechamento dela no fim.
// NÃO use crases (`) nem a sequência ${ dentro do texto.
// ══════════════════════════════════════════════════════════════════════════

ABA('ecommerce', 'ec-modelos', `<div class="ec-section" id="ec-modelos">
<div class="section" style="padding-top:40px">
  <div class="section-eyebrow">ESCOLHA DO MODELO</div>
  <div class="section-title">Os 5 Modelos de <em>E-commerce</em> — Comparativo Real</div>
  <p style="font-size:13px;color:var(--creamDim);line-height:1.8;max-width:640px;margin:16px 0;font-weight:300">Não existe modelo "melhor". Existe modelo certo para o seu momento, capital disponível, habilidade e tolerância a risco.</p>
  <div class="ec-modelo-grid">
    <div class="ec-modelo-card" style="border-top-color:var(--tealLt)">
      <div class="ec-modelo-tag" style="color:var(--tealLt)">RISCO MÍNIMO</div>
      <div class="ec-modelo-name">Dropshipping</div>
      <div class="ec-modelo-desc">Você vende, o fornecedor envia. Sem estoque, sem capital preso. O maior laboratório para aprender tráfego e conversão com risco mínimo. A margem baixa é o preço por não arriscar capital.</div>
      <div class="ec-modelo-stats">
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">10–25%</div><div class="ec-modelo-stat-l">Margem</div></div>
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">R$0</div><div class="ec-modelo-stat-l">Estoque</div></div>
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">7–30d</div><div class="ec-modelo-stat-l">Entrega BR</div></div>
      </div>
      <div class="ec-modelo-pros">
        <div class="ec-pro">Zero capital em estoque</div>
        <div class="ec-pro">Teste rápido de produtos</div>
        <div class="ec-pro">Escala sem logística própria</div>
        <div class="ec-con">Margem baixa, alta concorrência de preço</div>
        <div class="ec-con">Dependente do fornecedor para prazo e qualidade</div>
        <div class="ec-con">Difícil de diferenciar — vira guerra de preço</div>
      </div>
    </div>
    <div class="ec-modelo-card" style="border-top-color:var(--gold)">
      <div class="ec-modelo-tag" style="color:var(--gold)">CRIATIVO + ESCALÁVEL</div>
      <div class="ec-modelo-name">Print on Demand</div>
      <div class="ec-modelo-desc">Crie designs, plataforma imprime e envia. Zero estoque. Ideal para quem tem marca, comunidade ou nicho de identidade. O diferencial é o design e o posicionamento, não o produto em si.</div>
      <div class="ec-modelo-stats">
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">20–45%</div><div class="ec-modelo-stat-l">Margem</div></div>
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">R$0</div><div class="ec-modelo-stat-l">Estoque</div></div>
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">Infinito</div><div class="ec-modelo-stat-l">Catálogo</div></div>
      </div>
      <div class="ec-modelo-pros">
        <div class="ec-pro">Catálogo ilimitado sem capital</div>
        <div class="ec-pro">Alta personalização, difícil de copiar</div>
        <div class="ec-pro">Funciona com audiência pequena mas engajada</div>
        <div class="ec-con">Prazo de entrega maior que estoque próprio</div>
        <div class="ec-con">Qualidade do produto depende da plataforma</div>
      </div>
    </div>
    <div class="ec-modelo-card" style="border-top-color:var(--creamDim)">
      <div class="ec-modelo-tag" style="color:var(--creamDim)">PASSIVO</div>
      <div class="ec-modelo-name">Afiliados</div>
      <div class="ec-modelo-desc">Você promove produtos de terceiros e recebe comissão. Zero produto, zero suporte, zero logística. O trabalho é inteiramente em tráfego e conversão. Exige excelência em uma coisa: fazer o cliente clicar e comprar.</div>
      <div class="ec-modelo-stats">
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">5–60%</div><div class="ec-modelo-stat-l">Comissão</div></div>
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">R$0</div><div class="ec-modelo-stat-l">Investimento</div></div>
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">Passivo</div><div class="ec-modelo-stat-l">Renda</div></div>
      </div>
      <div class="ec-modelo-pros">
        <div class="ec-pro">Sem responsabilidade por produto ou suporte</div>
        <div class="ec-pro">Escala com conteúdo e SEO — renda passiva real</div>
        <div class="ec-pro">Pode promover físico (Amazon) e digital (Hotmart)</div>
        <div class="ec-con">Sem controle sobre produto, preço ou entrega</div>
        <div class="ec-con">Programa pode mudar comissão ou ser encerrado</div>
      </div>
    </div>
    <div class="ec-modelo-card" style="border-top-color:var(--ember)">
      <div class="ec-modelo-tag" style="color:var(--ember)">ESTOQUE FÍSICO</div>
      <div class="ec-modelo-name">Loja Própria com Estoque</div>
      <div class="ec-modelo-desc">Você compra em atacado, armazena, vende e despacha. Mais controle de qualidade, entrega rápida, margem maior. Exige capital inicial e gestão de estoque. A melhor escolha com nicho já validado.</div>
      <div class="ec-modelo-stats">
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">30–60%</div><div class="ec-modelo-stat-l">Margem</div></div>
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">R$2–20k</div><div class="ec-modelo-stat-l">Capital</div></div>
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">1–3d</div><div class="ec-modelo-stat-l">Entrega</div></div>
      </div>
      <div class="ec-modelo-pros">
        <div class="ec-pro">Entrega rápida — diferencial competitivo no BR</div>
        <div class="ec-pro">Controle de qualidade e unboxing</div>
        <div class="ec-pro">Margem para investir em marketing e crescer</div>
        <div class="ec-con">Capital preso em estoque</div>
        <div class="ec-con">Risco de produto encalhado</div>
      </div>
    </div>
    <div class="ec-modelo-card" style="border-top-color:var(--goldLt)">
      <div class="ec-modelo-tag" style="color:var(--goldLt)">MÁXIMA MARGEM</div>
      <div class="ec-modelo-name">Marca Própria</div>
      <div class="ec-modelo-desc">Produto com sua marca, seu design, seu posicionamento. Importação direta ou fabricante nacional. É onde o e-commerce se transforma em patrimônio real. Margem alta permite crescimento exponencial.</div>
      <div class="ec-modelo-stats">
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">50–80%</div><div class="ec-modelo-stat-l">Margem</div></div>
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">R$10k+</div><div class="ec-modelo-stat-l">Capital mínimo</div></div>
        <div class="ec-modelo-stat"><div class="ec-modelo-stat-n">Alto</div><div class="ec-modelo-stat-l">LTV</div></div>
      </div>
      <div class="ec-modelo-pros">
        <div class="ec-pro">Margem altíssima — permite escala agressiva</div>
        <div class="ec-pro">Diferencial impossível de copiar</div>
        <div class="ec-pro">Construção de patrimônio e ativo vendável</div>
        <div class="ec-con">Requer capital para MOQ (quantidade mínima)</div>
        <div class="ec-con">Tempo de desenvolvimento do produto</div>
      </div>
    </div>
  </div>
  <div style="margin-top:20px;padding:18px;background:var(--ink3);border:1px solid var(--border);border-left:3px solid var(--gold)">
    <div style="font-family:'Space Mono',monospace;font-size:9px;letter-spacing:2px;color:var(--goldDim);margin-bottom:8px">ESTRATÉGIA RECOMENDADA</div>
    <div style="font-size:13px;color:var(--creamDim);line-height:1.8">Comece com <strong style="color:var(--cream)">Dropshipping ou POD</strong> para aprender tráfego e conversão sem risco. Com ROAS positivo validado, migre para <strong style="color:var(--cream)">estoque próprio</strong> do produto vencedor. Com demanda consistente, evolua para <strong style="color:var(--cream)">marca própria</strong>. Cada etapa financia a próxima — não queime etapas.</div>
  </div>
</div>
</div>

`)
