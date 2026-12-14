# Dados fictícios do funil

| Arquivo | O que é |
|---|---|
| `gerar_funil.py` | Gera o conjunto: 640 leads de 01/07 a 30/09/2026. As taxas por etapa são parâmetros no topo do script |
| `funil_ficticio.csv` | Saída do gerador, com todas as colunas. É o arquivo que o painel do site lê |
| `funil_planilha.csv` | Os mesmos leads em versão enxuta, com as colunas usadas no roteiro do Looker Studio |

Julho simula a operação manual. Agosto e setembro, a automatizada (coluna `fase_processo`).

Colunas do `funil_ficticio.csv`: identificação e data do lead, fase do processo, origem, segmento, porte,
faturamento, perfil de cliente ideal, minutos até o 1º contato, etapas do funil (contatado, respondeu,
qualificado, agendou, compareceu, venda), valor da venda, closer, etapa final e motivo de perda.

```
python3 gerar_funil.py
```

A semente é fixa, então o arquivo gerado é sempre o mesmo.
