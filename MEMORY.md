# MEMORY.md : log de decisões e fatos permanentes

> Como usar: a parte de cima são fatos permanentes, consultados com frequência. A
> de baixo é o log de sessões, append-only. Nunca apagar histórico; ao mudar uma
> decisão, registrar a nova com data e manter a antiga.

---

## Fatos permanentes

### Stack (lock do MVP)
- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript + Tailwind CSS 4.
- **Sem backend no MVP**: progresso do usuário em `localStorage`
  (chave `catholingo-progress-v1`), via `useSyncExternalStore` em
  `src/lib/UserProvider.tsx`. Supabase/Stripe ficam para a fase 2 (idea.md).
- Identidade visual (resumo_ideia.md): fundo branco gelo, **azul mariano como cor
  de ação** (`--marian-blue`), **dourado para conquistas/XP/streak** (`--gold`).
  Tokens em `src/app/globals.css`. Nunca hardcodar cores fora dos tokens.

### Conteúdo é gerado por script, nunca à mão
- `scripts/lesson-sources.mjs`: curadoria (quais §§ do CIC, correções de OCR,
  versículos e citações de santos por lição).
- `scripts/build-lessons.mjs`: resolve os §§ contra `src/data/catechism.json` e
  gera `src/data/lessonContent.json`. **Nunca editar o JSON gerado**; alterar a
  fonte e rodar `node scripts/build-lessons.mjs`.
- `src/data/catechism.json` (3324 registros, §1–§2865) é gerado por
  `scripts/parse-catechism.mjs` a partir de `catecism.txt` e já está em ordem de
  documento (títulos e sub-itens intercalados).

### Arquitetura do app
- Rotas em PT-BR: `/` (home com trilha ativa), `/trilhas`, `/trilha/[id]`,
  `/licao/[id]` (imersiva, sem navbar), `/leitura` (Modo Clássico), `/perfil`.
- Status de lição **derivado** (`deriveStatuses` em `src/lib/game.ts`):
  concluída / disponível (sequencial) / bloqueada / "em breve" (sem conteúdo).
  Nada de status gravado nos dados.
- Lógica de jogo pura em `src/lib/game.ts` (níveis, streak por data local,
  conquistas) — datas entram como string `YYYY-MM-DD`, sem `Date.now()` no core.
- `/leitura` é Server Component: o JSON de 1,8 MB nunca vai ao cliente; busca e
  paginação via `searchParams` (`?de=N`, `?q=...`) em `src/lib/catechism.ts`.

### Regras de jogo (MVP)
- Velas 🕯️ = streak diário (zera se pular um dia; exibida apagada até concluir
  lição no dia). Pombas 🕊️ = 3 vidas por tentativa de lição, não persistidas.
- XP = proporção de acertos × xpReward, +10 de bônus por lição perfeita;
  **revisão de lição concluída vale metade do XP**.
- Lições jogáveis no MVP: trilha Fundamentos da Fé completa (fund-1..6) +
  sacr-1, sant-1, evang-1. Demais aparecem como "Em breve".

### Atenção
- O `CLAUDE.md` na raiz tem seções 7–11 herdadas do projeto **MathMate**
  (stack/tabelas/paths de math-mate não se aplicam ao Catholingo). O contrato de
  trabalho (seções 2–6) vale; o resto deve ser ignorado até ser reescrito.
- `stitch/idea.md_1..3` são os mockups de referência visual (home, leitura, quiz).

---

## Log de sessões

### 2026-06-10 · MVP construído a partir do rascunho
- Pipeline de conteúdo criado (lesson-sources + build-lessons): 9 lições com
  leitura do CIC real (35 unidades), correções pontuais de OCR aplicadas apenas
  aos §§ usados, sufixos "(Parágrafos relacionados...)" removidos no build.
- Engine de jogo + persistência localStorage; status de lições derivado.
- Exercícios novos para fund-1, fund-2, fund-3, fund-5, fund-6 (5 cada),
  fundamentados nos mesmos §§ da leitura. Trilha Fundamentos 100% jogável.
- Telas reconstruídas em PT-BR com a identidade do resumo_ideia: trilha sinuosa
  com nó "respirando" e parallax, lição com leitura (drop cap, referência §) +
  "Conexões Sagradas" (versículo + santo) + quiz com pombas + conclusão com
  partículas de luz; leitor do Catecismo com busca/paginação; perfil com
  conquistas computadas e atividade dos últimos 7 dias.
- Corrigido: sant-5 dizia "Santa Teresinha de Jesus / mística de Ávila" →
  "Santa Teresa de Ávila" (Teresinha já é a sant-2, de Lisieux).
- Rotas antigas em inglês (/trails, /trail, /lesson, /profile) e componentes
  órfãos (XPBar, StreakCard, LessonNode, ProgressBar, data/user.ts) removidos.
- Verificação: `npm run build` limpo, eslint sem erros, smoke test de todas as
  rotas em produção (200 + conteúdo correto).
