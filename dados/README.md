# Dados fictícios do funil

`gerar_funil.py` gera `funil_ficticio.csv`: 640 leads de 01/07 a 30/09/2026 com data, origem, segmento,
porte, faturamento, perfil de cliente ideal, minutos até o 1º contato, etapas do funil (contatado,
respondeu, qualificado, agendou, compareceu, venda), valor da venda, closer e motivo de perda.

Julho simula a operação manual; agosto e setembro, a automatizada. As taxas por etapa são parâmetros no
topo do script.

```
python3 gerar_funil.py
```
