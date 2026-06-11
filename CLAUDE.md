# CLAUDE.md — Catholingo

Instruções de trabalho para agentes de IA no projeto Catholingo.
Ler este arquivo na íntegra ao início de cada sessão.

---

## 2. Pensar Antes de Codar

**Não assuma. Não esconda confusão. Levante tradeoffs.**

Antes de implementar:
- Declare suas premissas explicitamente. Se houver incerteza, pergunte.
- Se existirem múltiplas interpretações, apresente-as — não escolha silenciosamente.
- Se uma abordagem mais simples existir, diga. Questione quando necessário.
- Se algo não estiver claro, pare. Nomeie o que está confuso. Pergunte.

## 3. Simplicidade Primeiro

**Código mínimo que resolve o problema. Nada especulativo.**

- Nenhuma feature além do que foi pedido.
- Nenhuma abstração para código de uso único.
- Nenhuma "flexibilidade" ou "configurabilidade" não solicitada.
- Nenhum tratamento de erro para cenários impossíveis.
- Se você escrever 200 linhas e poderia ser 50, reescreva.

## 4. Mudanças Cirúrgicas

**Toque apenas o necessário. Limpe apenas a sua própria bagunça.**

Ao editar código existente:
- Não "melhore" código, comentários ou formatação adjacentes.
- Não refatore o que não está quebrado.
- Siga o estilo existente, mesmo que preferiria fazer diferente.
- Se notar código morto não relacionado, mencione — não delete.

Quando suas mudanças criarem órfãos:
- Remova imports/variáveis/funções que AS SUAS mudanças tornaram desnecessários.
- Não remova código morto pré-existente sem ser solicitado.

## 5. Execução Orientada a Objetivos

**Defina critérios de sucesso. Itere até verificar.**

Transforme tarefas em objetivos verificáveis:
- "Adicionar validação" → "escrever testes para entradas inválidas, depois fazê-los passar"
- "Corrigir o bug" → "escrever um teste que reproduz o bug, depois fazê-lo passar"
- "Refatorar X" → "garantir que os testes passam antes e depois"

Para tarefas de múltiplos passos, declare um plano breve antes de agir.

## 6. Documentação de Memória e Processo

**Manter memória viva do projeto. Nunca repetir decisões ou erros.**

Claude esquece tudo entre sessões. Manter dois arquivos persistentes na raiz:

- **MEMORY.md**: log de decisões + fatos permanentes (escolhas de arquitetura,
  restrições, regras de domínio, locks de stack, fatos não óbvios).
- **ERRORS.md**: log de falhas (o que quebrou, causa raiz, lição aprendida,
  regra de prevenção).

**Regras de atualização (fazer automaticamente):**
- Após qualquer decisão importante, feature ou refatoração: adicionar ao MEMORY.md
  com data e justificativa.
- Após qualquer erro ou abordagem fracassada: adicionar ao ERRORS.md com causa raiz
  e correção claras.
- Ao fim de sessão ou tarefa complexa: escrever resumo de sessão no MEMORY.md.
- Antes de iniciar qualquer tarefa complexa: ler MEMORY.md e ERRORS.md primeiro.

---

## 7. Stack (lock do MVP)

Não propor alternativas sem solicitação explícita.

| Camada | Escolha |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19 + TypeScript strict + Tailwind CSS 4 |
| Estado do usuário | `useSyncExternalStore` + `localStorage` (sem backend no MVP) |
| Roteamento | PT-BR: `/`, `/trilhas`, `/trilha/[id]`, `/licao/[id]`, `/leitura`, `/perfil` |
| Fase 2 | Supabase (auth + sync), n8n (notificações), React Native (ver idea.md) |

Tokens de design em `src/app/globals.css`. Nunca hardcodar cores fora dos tokens.
Identidade: fundo branco gelo, **azul mariano** (`--marian-blue`) para ações,
**dourado** (`--gold`) para conquistas/XP/streak.

---

## 8. Pipeline de Conteúdo

**Conteúdo é gerado por script — nunca editar os JSONs gerados à mão.**

### Catecismo (CIC)
- Fonte bruta: `catecism.txt` (OCR, 2874 linhas, formato `§N<texto>`)
- Parser: `scripts/parse-catechism.mjs` → `src/data/catechism.json` (3324 registros)
- Curadoria por lição: `scripts/lesson-sources.mjs` (quais §§ entram, correções
  pontuais de OCR, versículos e citações de santos como "conexões")
- Build: `scripts/build-lessons.mjs` → `src/data/lessonContent.json`

Para adicionar ou corrigir conteúdo de lição: editar `lesson-sources.mjs` e rodar
`node scripts/build-lessons.mjs`. Nunca editar `lessonContent.json` diretamente.

### Bíblia
No MVP, os versículos são curados manualmente como strings na seção `connections` de
cada lição em `lesson-sources.mjs`. Não há banco de dados bíblico nem leitor
clássico bíblico — o versículo é o "gancho" entre o §CIC e o cotidiano do aluno.

Fase 2 pretende integrar API.Bible para um leitor bíblico completo (ver idea.md).

### Vida dos Santos
Duas camadas:
1. **Citações de santos** (`saint_quote` em `connections`): aparecem em todas as
   trilhas como conexão temática ao conteúdo do CIC. São curadas em
   `lesson-sources.mjs` com `author`, `reference` e `text`.
2. **Narrativa hagiográfica** (trilha `sant-*`): lições sobre a vida de cada santo
   usam unidades de texto livre `{ text, reference, author }` escritas diretamente
   no `lesson-sources.mjs` pelo curador. Não há fonte automatizada para hagiografia —
   é curadoria pura. A estrutura é a mesma que o CIC (`steps` com `units`), mas as
   unidades carregam o texto diretamente em vez de uma referência `cic: N`.

---

## 9. Arquitetura do App

### Regras de status de lição
Status de lição é **derivado** — nunca armazenado. `deriveStatuses` em
`src/lib/game.ts` resolve: concluída → disponível (sequencial) → bloqueada →
"em breve" (sem conteúdo nem exercícios).

`playableLessonIds` em `src/data/content.ts` é o conjunto de lições que têm tanto
conteúdo (em `lessonContent.json`) quanto exercícios (em `exercises.ts`). Só essas
ficam disponíveis para jogar — as demais aparecem como "Em breve".

### Modo Clássico (`/leitura`)
Server Component. O JSON de 1,8 MB (`catechism.json`) nunca vai ao cliente. Busca
e paginação via `searchParams` (`?de=N`, `?q=...`) resolvidos em
`src/lib/catechism.ts` no servidor.

### Lógica de jogo pura
`src/lib/game.ts`: datas entram como string `YYYY-MM-DD`, sem `Date.now()` no
core. Velas 🕯️ = streak diário. Pombas 🕊️ = 3 vidas por tentativa, não
persistidas. XP = proporção de acertos × recompensa, +10 por lição perfeita;
revisão vale metade do XP.

### Persistência
`useSyncExternalStore` com store em módulo (evita setState em effect — ver
ERRORS.md). Chave: `catholingo-progress-v1`.

---

## 10. Convenções de Código

- **Core puro é puro.** Sem I/O, `Date.now()`, `Math.random()` dentro de funções
  de domínio. Injete o relógio e o RNG.
- **TypeScript strict.** Sem `any`. Sem asserções non-null atravessando limites.
- **Nomenclatura segue o português do produto.** Identificadores podem ser em inglês;
  copy para o usuário sempre em PT-BR.
- **Sem comentários redundantes.** Só adicione um comentário quando o POR QUÊ não
  é óbvio pelo código.

---

## 11. Referências

| Arquivo | Leia antes de |
|---|---|
| `MEMORY.md` | propor qualquer decisão |
| `ERRORS.md` | depurar; adicionar depois de qualquer falha |
| `idea.md` | decisões de produto, schema, roadmap de fases |
| `resumo_ideia.md` | decisões de UI/UX, identidade visual, animações |
| `scripts/lesson-sources.mjs` | adicionar ou corrigir conteúdo de lição |
| `stitch/` | mockups de referência visual (home, leitura, quiz) |
