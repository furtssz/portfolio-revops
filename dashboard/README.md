# Dashboard de funil de pré-vendas (primeira versão)

A versão atual do painel está no site: https://furtssz.github.io/portfolio-revops/casos/relatorios/#painel
(código em `../assets/site.js`). Esta pasta guarda a primeira versão e o roteiro do Looker Studio.

Painel publicado: https://claude.ai/artifact/Ch6ZJ188ZNRcz6tG3ocwuL

- `index.html`: a página do painel (HTML + d3). Os cálculos (indicadores por fase, etapas do funil,
  por origem, por perfil de cliente, por semana, motivos de perda) estão declarados no próprio arquivo,
  cada um com título e descrição, e todo número da página aponta para a linha de dado que o gerou.
- `looker_studio.md`: o mesmo painel desenhado para o Looker Studio a partir da planilha Google, com os
  campos calculados e o layout.

Fonte de dados: `../dados/funil_planilha.csv`.
