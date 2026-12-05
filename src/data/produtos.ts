// Produtos de afiliado do Apliques. Os links são SÓ os do Flávio (Amazon Associados, Afiliados Shopee,
// Afiliados Mercado Livre). Enquanto o link estiver vazio, o produto não aparece no site.
// Para ligar: cole o link de afiliado gerado no painel do programa em `links` (https).
// Shopee: links gerados em 05/12/2026 no painel do Flávio (Link personalizado, Sub_id1=apliques),
// apontando para a busca da Shopee pelo tipo de produto (sem escolher marca).
// Regras: sem "o melhor do mercado", sem nota/estrela/depoimento, sem preço fixo (o preço muda na loja).
export type Programa = 'amazon' | 'shopee' | 'mercadolivre';

export interface Produto {
  nome: string; // nome genérico do tipo de produto (sem marca, até haver fonte)
  motivo: string; // motivo técnico, ligado ao guia
  links: Partial<Record<Programa, string>>;
}

export const NOME_PROGRAMA: Record<Programa, string> = {
  amazon: 'Amazon',
  shopee: 'Shopee',
  mercadolivre: 'Mercado Livre',
};

export const PRODUTOS: Record<string, Produto> = {
  'shampoo-sem-sulfato': {
    nome: 'Shampoo sem sulfato',
    motivo: 'Limpa com menos agressividade e ajuda a não ressecar as mechas nem soltar fita e queratina antes da hora.',
    links: { amazon: '', shopee: 'https://s.shopee.com.br/5VXRQV1Asb', mercadolivre: '' },
  },
  'condicionador-hidratante': {
    nome: 'Condicionador e máscara hidratante',
    motivo: 'As mechas não recebem a oleosidade natural da raiz, então dependem da hidratação do meio às pontas.',
    links: { amazon: '', shopee: 'https://s.shopee.com.br/5fqrco0XXe', mercadolivre: '' },
  },
  'escova-para-aplique': {
    nome: 'Escova de cerdas macias ou de laço para aplique',
    motivo: 'Desembaraça sem enganchar nos pontos de fixação, o que reduz tração e queda de mechas.',
    links: { amazon: '', shopee: 'https://s.shopee.com.br/5qAHp6zuCh', mercadolivre: '' },
  },
  'protetor-termico': {
    nome: 'Protetor térmico',
    motivo: 'Cabelo humano aceita calor moderado, mas sem proteção resseca rápido e perde brilho.',
    links: { amazon: '', shopee: 'https://s.shopee.com.br/60Ti1PzGrk', mercadolivre: '' },
  },
  'kit-tic-tac': {
    nome: 'Kit de aplique tic tac (presilha)',
    motivo: 'Opção removível para testar volume e comprimento em casa, sem salão.',
    links: { amazon: '', shopee: 'https://s.shopee.com.br/6An8DiydWn', mercadolivre: '' },
  },
  'fita-reposicao': {
    nome: 'Fita adesiva dupla face de reposição para mega hair',
    motivo: 'Usada pelo profissional no reposicionamento do aplique de fita.',
    links: { amazon: '', shopee: 'https://s.shopee.com.br/6L6YQ5wJjk', mercadolivre: '' },
  },
  'removedor-aplique': {
    nome: 'Removedor de fita ou de queratina',
    motivo: 'Solta a fixação sem puxar o fio; o produto certo depende da técnica.',
    links: { amazon: '', shopee: 'https://s.shopee.com.br/6VPycOvgOn', mercadolivre: '' },
  },
  'touca-cetim': {
    nome: 'Touca ou fronha de cetim',
    motivo: 'Diminui o atrito durante o sono, que embaraça as mechas perto da raiz.',
    links: { amazon: '', shopee: 'https://s.shopee.com.br/60Ti1TxaPi', mercadolivre: '' },
  },
  'oleo-pontas': {
    nome: 'Óleo ou finalizador para as pontas',
    motivo: 'Ajuda a disciplinar as pontas das mechas; aplicar longe da raiz e dos pontos de fixação.',
    links: { amazon: '', shopee: 'https://s.shopee.com.br/6An8Dmwx4l', mercadolivre: '' },
  },
};

const https = (u?: string) => typeof u === 'string' && u.startsWith('https://');
export const linksAtivos = (p: Produto) =>
  (Object.entries(p.links) as [Programa, string][]).filter(([, u]) => https(u));
