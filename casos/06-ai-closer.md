# AI Closer: inteligência comercial a partir da call

**Contexto.** Produto em validação, em sociedade com mais duas pessoas. O foco é venda de ticket alto, onde
cada call custa caro e pouca gente relê o que foi dito.

**Problema.** O CRM guarda o desfecho do negócio. O motivo está na call, e ninguém lê todas. Sem isso, o
time repete a mesma objeção mal respondida sem perceber.

**O que eu fiz.**
- Assumi o lado comercial, o produto e a avaliação de qualidade da saída da IA.
- Validei a taxonomia de objeções de ticket alto pelo lado comercial: seis famílias (econômica,
  autoridade, timing, fit, confiança e capacidade), com nome que o closer usa no dia a dia.
- Julguei amostras de call às cegas, sem ver a sugestão da IA, com calibração antes do lote, segunda
  revisão e desempate onde dois revisores discordam.
- Defendi a regra de dado do projeto: o código vai até o dado. Nada bruto e nada por pessoa sai da
  empresa, só o agregado.

**Resultado.** Em validação. O que já existe: a taxonomia, o protocolo de revisão humana e a regra de
privacidade que deixa a empresa confortável pra abrir as calls. Com amostra pequena, a comparação é entre
calls e momentos, nunca um ranking de vendedor.

**Stack.** Transcrição de call, LLM, app local de revisão humana, dado de CRM.
