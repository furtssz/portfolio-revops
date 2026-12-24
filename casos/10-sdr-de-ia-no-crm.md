# SDR de IA receptivo dentro do CRM

**Contexto.** Pré-venda receptiva no CRM Clint. O lead chegava por formulário, por indicação ou respondendo
a um disparo da equipe.

**Problema.** Marcar a reunião é só metade do trabalho. Falta confirmar, ver quem entrou, remarcar quem
faltou e registrar tudo.

**Como entrou no ar.** Primeiro em sombra: o agente lia as conversas e só rascunhava. Depois veio um ensaio
com casos prontos, sem enviar nada. Só então ele começou a responder.

**Passo a passo.**

1. **Abertura:** Formulário e indicação recebem um texto fixo, sem IA.
2. **Resposta:** O agente segue o roteiro de qualificação, transcreve áudio e lê PDF. Figurinha e resposta
   automática ficam sem resposta.
3. **Cadência:** Até 6 toques, que param quando a reunião é marcada.
4. **Agendamento:** Oferece dois horários da agenda real da closer. No aceite, o horário fica reservado e a
   reunião nasce no card, com link do Meet.
5. **Hora da call:** Se a closer está sozinha na sala 5 minutos depois do início, o lead recebe o link de
   novo.
6. **Presença:** A cada 15 minutos o sistema lê a sala e marca realizada ou no-show na planilha e no card.
   Quem faltou recebe nova oferta.
7. **Registro:** Resumo pré-call em PDF, com conferência de 11 itens, e a ata do dia.

**Onde eu decido.** Libero o resumo e a ata antes de irem pro time, a mensagem de agenda acabando e os casos
fora da regra.

**Resultado.** 11 reuniões marcadas em menos de três semanas, 8 realizadas.

**Stack.** Clint (API) · LLM com modelos de reserva · Whisper · Google Calendar, Meet e Sheets API · Playwright · Node.js
