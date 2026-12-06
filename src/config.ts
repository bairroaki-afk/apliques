// Configuração central do site.
export const SITE = {
  name: 'Apliques',
  url: 'https://apliques.com.br',
  description:
    'Guia prático de apliques e extensões de cabelo: tipos (fita, queratina, tic tac, microlink), como colocar, quanto dura, cuidados e como escolher.',
  locale: 'pt_BR',
  lang: 'pt-BR',
  email: 'contato@apliques.com.br',
  // Mesma conta do AdSense do Brasil Viagem. O site precisa ser adicionado e aprovado no painel do AdSense.
  adsenseClient: 'ca-pub-3241057099489363',
  adsenseSlots: { topo: '4830040176', meio: '3516958502', fim: '2203876835' } as Record<'topo' | 'meio' | 'fim', string>,
  googleVerificacao: '',
  bingVerificacao: '',
  gaId: 'GTM-KL84T8PJ',
};

export const AUTOR = {
  nome: 'Flávio Cerqueira',
};

// Temas do site (1º nível da URL)
export const TEMAS: Record<string, { nome: string; icone: string; resumo: string }> = {
  tipos: { nome: 'Tipos de aplique', icone: '💇', resumo: 'Fita adesiva, queratina, tic tac, microlink, costurado e mais: como cada um funciona.' },
  colocacao: { nome: 'Como colocar', icone: '🪮', resumo: 'Passo a passo, tempo de aplicação e o que esperar no salão.' },
  cuidados: { nome: 'Cuidados e manutenção', icone: '🧴', resumo: 'Lavar, secar, dormir, manutenção e quando tirar.' },
  precos: { nome: 'Quanto custa', icone: '💰', resumo: 'O que muda o preço: tipo de cabelo, comprimento, gramas e técnica.' },
  escolha: { nome: 'Como escolher', icone: '🎯', resumo: 'Cor, comprimento, cabelo cacheado ou fino, humano ou sintético.' },
};

export const MENU = [
  { nome: 'Tipos', href: '/tipos/' },
  { nome: 'Como colocar', href: '/colocacao/' },
  { nome: 'Cuidados', href: '/cuidados/' },
  { nome: 'Preços', href: '/precos/' },
  { nome: 'Todos os guias', href: '/guias/' },
];
