# Revisão jurídica (apliques.com.br)

Pedido do Flávio em 05/12/2026: todo lote passa por esta revisão antes do push.
É uma checagem de conformidade feita pelo time, e não um parecer de advogado. Em dúvida séria, consultar um advogado.

## Checklist de cada lote
1. **Publicidade e afiliados:** a caixa `<Produtos>` traz o rótulo "Links de afiliado", o aviso de comissão e `rel="sponsored nofollow"`, como pedem a identificação de publicidade do CDC (art. 36) e o Guia de Publicidade por Influenciadores Digitais do CONAR. A política editorial e o Sobre citam os links de afiliado.
2. **Leis citadas:** o artigo citado precisa bater com o texto do Planalto.
3. **Saúde (YMYL):** nada de promessa de resultado ou de cura, risco descrito com "pode estar associado" e indicação do dermatologista em todo guia.
4. **Marcas:** nenhuma citada como "a melhor". Os links da Shopee vão para a busca por tipo de produto.
5. **Sem prova social falsa:** nenhum depoimento, nota, "antes e depois" ou número inventado.
6. **Preços:** só como estimativa, com o ano de referência.
7. **LGPD:** os guias não coletam dados do leitor. O AdSense e os cookies passam pelo banner de consentimento que já está no site.
8. **Direito autoral:** texto próprio, sem cópia de terceiros e sem imagem de terceiros.

## Registro

### 05/12/2026: lote 3 e varredura dos 16 guias já publicados
- **Leis citadas:** CDC art. 40 (orçamento prévio), art. 49 (arrependimento em 7 dias nas compras fora do estabelecimento) e art. 6º, III (informação adequada e clara). Os três conferem com o Planalto.
- **Erro corrigido antes do push:** o intervalo de manutenção da queratina saiu como "2 a 4 meses" em 4 guias novos (manutenção, preço, qual dura mais e lote 3), contra os "6 a 10 semanas, segundo fabricantes" do guia já checado. Tudo foi alinhado para 6 a 10 semanas, e o guia "qual aplique dura mais" deixou de afirmar que a queratina é a fixação mais longa.
- **"Garantir" trocado por "indicar"** num conselho sobre o profissional, para não sugerir promessa.
- **Dermatologista presente:** 22 de 22 guias.
- **Marcas citadas:** nenhuma.
- **Pendência para o Flávio decidir (não bloqueia):** os guias antigos de fita, queratina e tipos trazem faixas em R$ ("a partir de cerca de R$ 1.000/1.500"). Foram checados em 02/12 e estão marcados como estimativa de 2026, mas são os únicos números em reais do site. Manter ou trocar por faixas sem valor? **Decisão do Flávio (05/12/2026): manter como está.**
- **Resultado:** aprovado para subir.

### 05/12/2026: blocos de anúncio AdSense ligados
- **O que mudou:** 3 blocos de display criados no painel do Flávio (apliques-topo 4830040176, apliques-meio 3516958502, apliques-fim 2203876835) e preenchidos em `src/config.ts`.
- **Onde aparecem:** só nos 22 guias, sempre depois do título (nunca antes do h1). Fora dos guias, nenhuma página recebe bloco.
- **Identificação:** cada bloco tem o rótulo "Publicidade" (CDC art. 36). O bloco do meio fica separado da caixa de afiliados, que tem rótulo próprio.
- **LGPD:** o Consent Mode do Google começa como "negado" até o leitor aceitar no banner de cookies (`Consentimento.astro`). A política de privacidade já cita AdSense e cookies.
- **Pendente do Google:** os anúncios só aparecem depois que o site for aprovado (status "Preparando" em 05/12).
- **Resultado:** aprovado para subir.

### 06/12/2026: Google Analytics (tag do Google GTM-KL84T8PJ)
- **O que mudou:** criada a propriedade GA4 "apliques.com.br" (fuso de São Paulo, moeda R$) na conta do Flávio, com um fluxo web próprio. O ID da tag do Google foi colocado em `src/config.ts`. Não é o ID do Brasil Viagem.
- **LGPD:** a tag só carrega depois que o leitor aceita no banner (`Consentimento.astro`, com Consent Mode "negado" até a escolha), e a política de privacidade já descreve o Google Analytics.
- **Resultado:** aprovado para subir.
