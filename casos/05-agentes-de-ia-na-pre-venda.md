# Agentes de IA na conversa com o lead

**Contexto.** Projetos de pré-venda em setores diferentes, cada um com seu CRM, seu tom e sua régua.

**Problema.** Responder lead no WhatsApp é o que mais consome tempo e o que mais perde timing. O lead
responde e a mensagem fica parada até alguém abrir a conversa.

**Passo a passo.**

1. **Leitura:** O agente lê a conversa inteira, com áudio, imagem e PDF, e segue os fatos e os vetos daquele
   negócio.
2. **Analista:** Outro agente lê o histórico antes e decide se pode responder, oferecer horário, pausar ou
   chamar gente. Ele só veta, nunca escreve.
3. **Revisor:** Uma IA confere cada resposta antes do envio. Ela rodou primeiro em sombra, só comparando.
4. **Vez da pessoa:** Se alguém digita na conversa, o robô sai daquele lead por 24 horas.
5. **Regra nova:** À noite, um agente lê o dia e propõe ajustes. Só entra o que eu aprovo.
6. **Ensaio:** Nada liga direto. Antes roda com conversas prontas, sem enviar.

**Resultado.** O agente cuida do que se repete. Negociação, exceção e mudança de regra ficam com gente.
Numa das operações, o tempo mediano de resposta ao lead caiu de 50 minutos em julho pra 12 em setembro de 2026,
contando agente e pessoa juntos.

**Stack.** Claude, GPT e Gemini por API · Node.js · prompts versionados · log por lead
