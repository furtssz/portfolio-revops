# Pipeline de dados e relatórios que se conferem

**Contexto.** O relatório diário juntava número de três lugares: CRM, planilhas de formulário e gravações de
reunião. Era montado à mão no fim do dia.

**Problema.** Demorava, saía com erro e não tinha como conferir. Um número no CRM podia ser venda ou só
cadastro atualizado.

**Passo a passo.**

1. **Coleta:** Juntei CRM, planilhas e gravações de reunião numa rotina só.
2. **Conferência:** Cada número é conferido em mais de uma fonte antes de sair.
3. **Relatórios:** O diário é montado sozinho. O semanal e o mensal juntam coleta automática e revisão à
   mão.
4. **Presença:** A presença nas calls alimenta as planilhas de retorno e de comissão.
5. **Painel:** Mostra, a cada 10 minutos, o que rodou, o que falhou e o que espera decisão.

**Onde eu decido.** Publicar o relatório pro time é decisão minha.

**Resultado.** O relatório caiu de 15 minutos pra menos de 30 segundos. A reconciliação achou "vendas" no
CRM que eram só cadastro atualizado.

**Stack.** Node.js · APIs REST (CRM, Google Sheets, Zoom) · systemd · Looker Studio
