# Catholingo 🕯️

Plataforma gamificada de formação católica (MVP). Funde dois modos de estudo:

- **Modo Gamificado**: trilhas com lições de 5–10 min — leitura de parágrafos
  reais do Catecismo, "Conexões Sagradas" (versículo + voz dos Santos sobre o
  mesmo tema) e quiz com pombas (vidas), velas (streak diário), XP e conquistas.
- **Modo Clássico**: leitura contínua do Catecismo da Igreja Católica integral
  (§1–§2865), com busca e salto direto para qualquer parágrafo, em `/leitura`.

Visão completa em `resumo_ideia.md` e organização técnica em `idea.md`.

## Rodando

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção (Turbopack)
```

O progresso do usuário fica em `localStorage` (sem backend no MVP).

## Pipeline de conteúdo (nunca editar JSON gerado à mão)

```bash
node scripts/parse-catechism.mjs   # catecism.txt -> src/data/catechism.json
node scripts/build-lessons.mjs     # fontes curadas -> src/data/lessonContent.json
```

- `scripts/lesson-sources.mjs` — curadoria por lição: quais §§ do CIC entram,
  correções pontuais de OCR, versículos e citações de santos (as conexões).
- `scripts/build-lessons.mjs` — valida os §§ contra o catechism.json, limpa o
  texto e gera o conteúdo de leitura consumido pelo app.

## Estrutura

```
src/
  app/            rotas: / (trilha ativa), /trilhas, /trilha/[id],
                  /licao/[id] (imersiva), /leitura (Catecismo), /perfil
  components/     Navbar, StatsHeader, TrailPath, TrailCard, Badge,
                  LessonClient (leitura -> conexões -> quiz -> conclusão),
                  ParallaxBackground
  data/           catechism.json (gerado), lessonContent.json (gerado),
                  lessons.ts, trails.ts, exercises.ts, verses.ts, content.ts
  lib/            game.ts (lógica pura), UserProvider.tsx (localStorage),
                  catechism.ts (leitor, server-only), derive.ts
scripts/          parsers e geradores de conteúdo
stitch/           mockups de referência visual
```

Decisões e histórico em `MEMORY.md`; falhas e lições em `ERRORS.md`.
