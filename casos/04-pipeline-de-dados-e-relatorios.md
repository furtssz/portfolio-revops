# Pipeline de dados comerciais e relatórios que se conferem

**Contexto.** O relatório diário da pré-venda juntava números de três lugares: CRM, planilhas de
formulários e gravações das reuniões no Zoom. Era montado à mão no fim do dia.

**Problema.** Demorava, saía com erro e não tinha como conferir. Um número no CRM podia ser uma venda
ou só uma atualização de cadastro, e ninguém olhava.

**O que eu fiz.**
- Pipeline que lê o CRM por API, as planilhas pela Sheets API e a lista de gravações do Zoom, e monta o
  relatório diário e o consolidado semanal.
- Reconciliação entre as fontes: cada "venda" do CRM é conferida contra a planilha e a gravação.
- Reescrevi o contador do relatório: de cerca de 15 minutos para menos de 30 segundos, e o antigo
  contava menos do que devia.
- Painel das automações numa planilha, atualizado a cada 10 minutos: o que rodou, o que falhou, o que
  está esperando decisão.

**Resultado.** A reconciliação achou vendas registradas no CRM que eram só atualizações de cadastro. O
relatório sai sozinho, com fonte conferida, e a liderança lê o mesmo número todo dia.

**Stack.** Node.js, APIs REST (CRM, Google Sheets, Zoom), systemd timers, Looker Studio para o painel
público deste portfólio.
