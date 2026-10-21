# Agentes de IA na conversa com o lead

**Contexto.** Três operações de pré-venda diferentes (agronegócio, eventos corporativos e educação), cada
uma com seu CRM, seu tom e sua régua de qualificação.

**Problema.** Responder lead no WhatsApp é a tarefa que mais consome tempo e a que mais perde timing: o
lead responde às 22h e só recebe retorno de manhã.

**O que eu fiz.**
- Agentes de IA (LLM) que leem a conversa inteira, inclusive áudio, imagem e PDF, e respondem dentro de
  uma régua: qualificar, ofertar horário só quando a régua permite, nunca responder por cima de uma
  mensagem humana recente.
- Prompt fixo por operação, com os fatos do negócio e os vetos (o que o agente nunca pode dizer), e um
  supervisor que lê o que o agente fez e avisa o humano só do que pede ação.
- Escopo controlado: o agente só atua nos leads e etapas definidos; o resto fica com a equipe.
- Avaliação por amostra: leitura diária de conversas para ajustar prompt e vetos.

**Resultado.** No painel de funil deste portfólio, com dados fictícios no formato real, o efeito aparece
como tempo até o primeiro contato caindo de horas para minutos e taxa de resposta subindo.

**Stack.** Claude, GPT e Gemini via API, Node.js, prompts versionados, logs por lead.
