# Painel "Funil de pré-vendas" no Looker Studio — roteiro (21/10/2026)

Fonte: planilha Google "Funil de pré-vendas (dados fictícios)"
https://docs.google.com/spreadsheets/d/<ID_DA_PLANILHA>
640 leads, jul–set/2026. Colunas: data, origem, segmento, funcionarios, faturamento, icp, min_1o_contato,
contatado, respondeu, qualificado, agendou, compareceu, venda, valor_venda, closer, motivo_perda.
Julho = processo manual; ago–set = automatizado (não há coluna, é campo calculado).

## 0. Abrir o Looker já conectado na planilha (Linking API)
https://lookerstudio.google.com/reporting/create?c.mode=edit&ds.connector=googleSheets&ds.spreadsheetId=<ID_DA_PLANILHA>&ds.worksheetId=0&ds.hasHeader=true&r.reportName=Funil%20de%20pr%C3%A9-vendas

## 1. Campos calculados (Recurso › Gerenciar fontes de dados › Editar › + Adicionar campo)
| Nome | Fórmula | Tipo |
|---|---|---|
| Fase | CASE WHEN data < DATE(2026,8,1) THEN "Manual" ELSE "Automatizado" END | Texto |
| Leads | COUNT(data) | Número |
| Taxa de resposta | SUM(respondeu)/SUM(contatado) | Porcentagem |
| Taxa de agendamento | SUM(agendou)/SUM(qualificado) | Porcentagem |
| No-show | 1 - SUM(compareceu)/SUM(agendou) | Porcentagem |
| Conversão em venda | SUM(venda)/SUM(compareceu) | Porcentagem |
| Lead → venda | SUM(venda)/COUNT(data) | Porcentagem |
| Ticket médio | SUM(valor_venda)/SUM(venda) | Moeda BRL |
| Tempo médio 1º contato (min) | AVG(min_1o_contato) | Número |

Conferir tipos: data = Data; contatado…valor_venda e min_1o_contato = Número; o resto = Texto.

## 2. Layout (página única, 1200×900)
Linha 1 — título: "Funil de pré-vendas · jul a set/2026 · dados fictícios no formato real da operação"
Linha 2 — 6 scorecards: Leads · Agendamentos (SUM agendou) · Reuniões realizadas (SUM compareceu) · Vendas (SUM venda) · Receita (SUM valor_venda) · Lead → venda
Linha 3 — esquerda: barras, dimensão Fase, métricas Leads, contatado, respondeu, qualificado, agendou, compareceu, venda (funil antes × depois)
         direita: série temporal, data por semana, métricas Leads e agendou
Linha 4 — esquerda: tabela por origem: Leads, respondeu, agendou, venda, Lead → venda, Ticket médio
         direita: barras de motivo_perda (filtro venda = 0)
Linha 5 — 3 scorecards comparando Fase: Taxa de resposta · No-show · Tempo médio 1º contato
Controles no topo: período (data), origem, segmento, Fase

## 3. Publicar
Compartilhar › Gerenciar acesso › "Qualquer pessoa com o link pode visualizar" › copiar link.
LinkedIn › Perfil › Adicionar seção › Destaques › Link › título "Dashboard de funil de pré-vendas (Looker Studio)".
