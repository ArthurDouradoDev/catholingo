# ERRORS.md

Failure log for Catholingo. Append after every mistake or failed approach. Read
before debugging so the same wall is not hit twice.

## How to use

After any failure (a bug, a wrong approach, a rejected refactor), append an entry:

```
## YYYY-MM-DD · Short title
- What broke: the observable symptom.
- Root cause: the actual underlying reason, not the symptom.
- Lesson: the general principle learned.
- Prevention: a concrete, checkable rule (ideally a test or a lint).
```

Keep entries concise and actionable. Never delete history. If a prevention rule
becomes a permanent constraint, also record the decision in MEMORY.md.

---

## 2026-06-10 · Build falhou após renomear rotas
- What broke: `npm run build` falhou com "Cannot find module
  '../../../src/app/lesson/[id]/page.js'" depois de mover /lesson → /licao.
- Root cause: o Next.js 16 gera validadores de tipo em `.next/dev/types` que
  referenciam as rotas antigas; o cache não é invalidado ao deletar diretórios
  de rota.
- Lesson: cache de build guarda referências estruturais, não só artefatos.
- Prevention: ao renomear/excluir rotas do App Router, rodar `rm -rf .next`
  antes do build.

## 2026-06-10 · Lint: setState dentro de useEffect para hidratar localStorage
- What broke: `react-hooks/set-state-in-effect` (erro) no UserProvider que fazia
  `setProgress(load())` num `useEffect` de mount.
- Root cause: hidratar estado de armazenamento externo via setState em effect é
  anti-padrão no React 19 (render em cascata).
- Lesson: localStorage é um "external store"; o primitivo correto é
  `useSyncExternalStore` com `getServerSnapshot` retornando o estado vazio.
- Prevention: qualquer estado vindo de storage/API síncrona do browser entra
  via `useSyncExternalStore`, nunca via setState em effect de mount.
