# Passagem SDR → closer automatizada

**Contexto.** Dois closers com agendas próprias. O agendamento era combinado na conversa e anotado à mão,
e o closer entrava na call sem contexto.

**Problema.** Horário oferecido já tomado, reunião sem confirmação e closer sem saber o que o lead disse.
Cada um desses vira no-show ou call fraca.

**O que eu fiz.**
- Consulta à agenda dos closers antes de ofertar horário, com validade do horário ofertado (um horário
  oferecido a um lead fica reservado por um prazo).
- Agendamento registrado no CRM e na agenda, confirmação automática antes da reunião e tratamento de
  reagendamento (o reagendado sai da conta de no-show).
- Briefing pré-call em PDF gerado a partir do histórico da conversa: quem é o lead, o que falou, o que
  respondeu da qualificação, objeções já levantadas.
- Quadro de aceites: quem aceitou, quem confirmou, quem precisa de novo toque, atualizado a cada 15 min.

**Resultado.** O closer abre a call sabendo com quem está falando. No-show e comissionamento passaram a
ser medidos por regra, não por memória.

**Stack.** Node.js, API do CRM, Google Calendar/Sheets API, geração de PDF, timers do systemd.
