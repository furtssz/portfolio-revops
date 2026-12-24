# Regra de qualificação por perfil de cliente ideal

**Contexto.** Os closers recebiam reuniões com leads que não tinham condição de comprar: empresa pequena
demais ou faturamento abaixo do mínimo. Reunião ruim custa a hora do closer e derruba a taxa de fechamento.

**Problema.** A qualificação dependia do julgamento de quem prospectava, sem critério escrito, e o lead
muitas vezes recebia oferta de horário antes de informar porte e faturamento.

**O que eu fiz.**
- Escrevi a régua de ICP junto com a liderança: tamanho mínimo da equipe e faixa mínima de faturamento,
  com perguntas-padrão para obter as duas informações na conversa.
- Implementei a régua no fluxo: cada lead recebe um parecer, que é dentro, perto, falta informação ou fora.
  Horário só vai pra quem está dentro, e quem "falta" recebe a pergunta certa. Quem recusa dar a informação
  não recebe oferta.
- Registrei o resultado da qualificação em campos do CRM, para o funil ser medido por perfil.

**Resultado.** A reunião agendada passou a ser, por construção, com lead dentro do perfil. No painel de
funil deste portfólio, com dados fictícios no mesmo formato, a diferença aparece como conversão lead →
venda de 3,3% dentro do perfil contra 0,4% fora.

**Stack.** Regra no fluxo de conversa (prompt + código), campos no CRM via API, relatório por perfil.
