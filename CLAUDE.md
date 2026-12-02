# apliques.com.br

Portal estático sobre apliques e extensões de cabelo: tipos, colocação, cuidados, preços e como escolher.
Monetização: Google AdSense, com a mesma conta do Brasil Viagem, e depois afiliados próprios do Flávio.
Faz parte da mesma equipe do Brasil Viagem (`C:\Users\HOME\Documents\CLAUDINHO\equipe\`). O tema foi definido em 02/12/2026 a partir do domínio; se o Flávio mudar o foco, siga a decisão dele.

## Stack
- Astro 5 (saída estática), Tailwind CSS 4 e Pagefind, com layout mobile-first.
- Cloudflare Pages ligada ao GitHub `bairroaki-afk/apliques` (branch `main`).
- O build roda a auditoria de SEO e precisa terminar com "0 problema(s)".
- DNS na Cloudflare (carol/rob.ns.cloudflare.com), definido no Registro.br em 02/12/2026.

## Estrutura
- Artigos ficam em `content/[tema]/[slug].mdx`.
- Temas válidos: tipos, colocacao, cuidados, precos, escolha.
- `resumo` é opcional: até 3 pares `{rotulo, valor}` (ex.: Duração, Manutenção, Ideal para).
- `fontes` é opcional e recomendado: fabricantes, Sociedade Brasileira de Dermatologia, Procon.

## Padrão dos artigos
- Mínimo de 1.200 palavras, em português do Brasil, com tom prático e direto.
- O 1º parágrafo responde a pergunta do título.
- Pelo menos uma tabela (comparação de técnicas, duração, manutenção ou faixa de preço) e listas objetivas.
- Saúde do couro cabeludo (queda, alergia, alopecia de tração):
  - linguagem cuidadosa, sem prometer resultado;
  - sempre indicar o dermatologista.
- Preços:
  - só faixas estimadas, com o ano de referência;
  - explicar o que muda o preço (gramas, comprimento, cabelo humano ou sintético, técnica, cidade);
  - nunca valor exato inventado.
- FAQ: 4 ou mais perguntas no `faq` do frontmatter (o layout renderiza o FAQ).
- Proibido:
  - "descubra", "em resumo", "neste artigo" e clichês do tipo;
  - depoimento, avaliação ou "antes e depois" inventado;
  - citar marca como melhor sem fonte.

## Plano de conteúdo (ordem do Redator)
1. Tipos de aplique: guia comparativo de todas as técnicas.
2. Aplique de fita adesiva: como funciona, duração e manutenção.
3. Aplique de queratina (mega hair): como funciona e cuidados.
4. Aplique tic tac (de presilha): como usar em casa.
5. Microlink (microanel) e nano link.
6. Aplique costurado (entrelace) e para cabelo cacheado ou crespo.
7. Cabelo humano x sintético: diferenças e como identificar.
8. Quanto custa colocar aplique: o que muda o preço (faixas estimadas de 2026).
9. Como lavar e secar o cabelo com aplique.
10. Manutenção do aplique: de quanto em quanto tempo fazer.
11. Aplique danifica o cabelo? Riscos e alopecia de tração (com fonte médica).
12. Como escolher cor e comprimento do aplique.
13. Aplique para cabelo fino ou curto.
14. Como tirar aplique em casa com segurança (por técnica).

## Monetização (detalhes para o Vendedor)
- **AdSense:** o Flávio adiciona o site em AdSense → Sites quando houver 15 a 20 guias.
- **Afiliados:**
  - programas de lojas de cosméticos e de marketplaces (ex.: programas de afiliados de grandes varejistas), só com links do Flávio;
  - os produtos que combinam com os guias são shampoo sem sulfato, escova para aplique, kits tic tac e removedores.
- **Pinterest:** tema muito visual. O Social Media prepara pins para cada guia.

## Git
- Use `C:\Program Files\Git\cmd\git.exe` com `GIT_TERMINAL_PROMPT=0`.
- Os commits terminam com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
