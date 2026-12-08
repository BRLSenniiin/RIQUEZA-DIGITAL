// ══════════════════════════════════════════════════════════════════════════
// dados/home.js — listas da página inicial
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar a cadeia do topo, os cartões do "Mapa da Riqueza", a filosofia, os 10 passos ou os números dos portais completos.
// COMO: mude só o texto entre aspas; não troque a ordem dos campos.
// ══════════════════════════════════════════════════════════════════════════

const CHAIN = ['Conhecimento','Habilidade','Valor','Audiência','Produto','Receita','Ativos','Patrimônio'];

const MAPA = [
  { q:'Quero ganhar dinheiro e tenho uma habilidade', dest:'Freelance & Serviços', portal:'freelance', emoji:'👨‍💻' },
  { q:'Quero aprender a programar do zero', dest:'Portal de Programação', portal:'programacao', emoji:'💻' },
  { q:'Quero criar algo que venda enquanto durmo', dest:'Criação de Ativos Digitais', portal:'ativos', emoji:'🏗️' },
  { q:'Quero investir o que tenho', dest:'Portal de Investimentos', portal:'investimentos', emoji:'📈' },
  { q:'Quero organizar minha vida financeira', dest:'Finanças Pessoais', portal:'financas', emoji:'💰' },
  { q:'Quero criar conteúdo e monetizar', dest:'Portal de Conteúdo', portal:'conteudo', emoji:'🎥' },
  { q:'Quero desenvolver jogos ou assets', dest:'Portal de Jogos & 3D', portal:'jogos', emoji:'🎮' },
];

const FILO = [
  { n:'01', word:'Conhecimento', desc:'Aprender algo que o mercado valoriza' },
  { n:'02', word:'Habilidade', desc:'Praticar até se tornar competente' },
  { n:'03', word:'Valor', desc:'Transformar habilidade em utilidade real' },
  { n:'04', word:'Audiência', desc:'Encontrar quem precisa do seu valor' },
  { n:'05', word:'Produto', desc:'Empacotar seu valor de forma escalável' },
  { n:'06', word:'Receita', desc:'Monetizar consistentemente' },
  { n:'07', word:'Ativos', desc:'Converter receita em bens que trabalham por você' },
  { n:'08', word:'Patrimônio', desc:'Proteger e multiplicar ao longo do tempo' },
];

const ROADMAP_STEPS = [
  { n:'1', label:'Controle', word:'Organizar', desc:'Saber onde seu dinheiro vai. Fluxo de caixa, orçamento, controle diário.' },
  { n:'2', label:'Proteção', word:'Reservar', desc:'Criar reserva de emergência de 3–6 meses de despesas antes de qualquer investimento.' },
  { n:'3', label:'Eliminação', word:'Quitar', desc:'Eliminar dívidas com juros altos. Nenhum investimento bate 15–20% ao mês.' },
  { n:'4', label:'Habilidade', word:'Aprender', desc:'Desenvolver uma skill valiosa: programação, design, marketing, IA, finanças.' },
  { n:'5', label:'Renda', word:'Ganhar Mais', desc:'Usar a skill para aumentar renda: emprego melhor, freelance, produto digital.' },
  { n:'6', label:'Investimento', word:'Investir', desc:'Alocar consistentemente em renda fixa, ações, FIIs. Começar com o básico.' },
  { n:'7', label:'Construção', word:'Criar Ativos', desc:'Desenvolver fontes de renda passiva: conteúdo, software, produto, comunidade.' },
  { n:'8', label:'Escala', word:'Escalar', desc:'Ampliar o que funciona. Automação, delegação, sistemas que rodam sem você.' },
  { n:'9', label:'Proteção', word:'Proteger', desc:'Diversificar patrimônio. Seguros, planejamento tributário, sucessório.' },
  { n:'10', label:'Liberdade', word:'Independência', desc:'Renda passiva ≥ despesas. Liberdade de tempo e escolha.' },
];

const COMPLETE_PORTALS = {
  marketing:    { modulos: 15, livros: 19 },
  ecommerce:    { modulos: 17, livros: 12 },
  mercados:     { modulos: 11, livros: 6  },
  investimentos:{ modulos: 12, livros: 16 },
  ativos:       { modulos: 21, livros: 12 },
  financas:     { modulos: 12, livros: 9  },
};
