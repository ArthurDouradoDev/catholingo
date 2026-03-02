# Organização Técnica do Projeto

## Stack Recomendada (Web → Mobile)

Dado o perfil do projeto, sugiro reconsiderar o Bubble.io para algo mais robusto e que escale bem para mobile depois. Minha recomendação:

**Web (MVP):** Next.js + Supabase + Tailwind CSS
**Mobile (fase 2):** React Native (Expo) — reaproveitando ~70% da lógica de negócio
**Automações:** n8n (como você já planejou) + Edge Functions do Supabase
**Pagamentos:** Stripe (com suporte a assinaturas)

A vantagem dessa stack é que Next.js e React Native compartilham a mesma linguagem e muito da lógica de estado, tornando a expansão para mobile muito mais barata.

---

## A Grande Questão: Extração e Organização do Conteúdo

Essa é de longe a parte mais crítica do projeto. Veja como estruturar:

### Fontes e como obtê-las

**Bíblia**
É a parte mais fácil. Existem APIs públicas e gratuitas com diversas traduções:
- **API.Bible** (api.bible) — suporta a Bíblia Ave Maria e outras traduções católicas em português
- **bible-api.com** — mais simples, bom para prototipagem

Você consome via API e já tem o conteúdo estruturado por livro, capítulo e versículo. Zero trabalho de digitação.

**Catecismo da Igreja Católica**
O Vaticano disponibiliza o CIC completo em texto no site oficial (vatican.va). Você pode fazer um scraper simples que extrai os parágrafos numerados (§1 a §2865) e os salva no seu banco. Cada parágrafo vira uma unidade atômica de conteúdo com seu número de referência.

**Documentos Conciliares e Encíclicas**
Mesma estratégia: vatican.va tem tudo em HTML. Um scraper com Cheerio (Node.js) ou BeautifulSoup (Python) resolve. O n8n tem um nó de HTTP Request + nó de processamento que pode automatizar isso.

**Santos e História da Igreja**
Aqui é onde entra trabalho editorial. As opções são:

1. Parceria com editoras católicas brasileiras (Loyola, Paulus, Ecclesiae) para licenciar conteúdo
2. Fontes de domínio público — grande parte da hagiografia clássica está fora de copyright
3. A CNBB disponibiliza alguns materiais gratuitamente

**Livros e Patrística**
Obras dos Padres da Igreja (Agostinho, Tomás, Crisóstomo) estão em domínio público. O **Project Gutenberg** e o **CCEL (Christian Classics Ethereal Library)** têm vastos acervos em texto puro, inclusive algumas traduções em português.

---

### Como Organizar no Banco de Dados

O segredo é pensar no conteúdo como **átomos conectados**. Cada pedaço de conteúdo é independente mas referenciável por outros. Veja o modelo:

```
content_units (átomos de conteúdo)
├── id
├── type: ENUM ('bible_verse', 'catechism_paragraph', 'saint_quote', 'historical_fact', 'encyclical_excerpt')
├── source_reference: "CIC §1234" / "Jo 3,16" / "Confissões, Livro I"
├── body_text
├── author: "Santo Agostinho" / "Concílio Vaticano II"
└── tags: ['graça', 'eucaristia', 'salvação']  -- para o sistema de cruzamento

connections (a mágica do "Pulo do Gato")
├── unit_id_a  → um versículo bíblico
├── unit_id_b  → o parágrafo do CIC que o interpreta
├── unit_id_c  → a citação de um Santo sobre aquele tema
└── connection_type: 'interprets' / 'illustrates' / 'deepens'

lessons (pílulas da trilha gamificada)
├── id
├── trail_id
├── order_index
├── content_unit_ids[]  -- quais átomos compõem essa lição
└── exercise_ids[]

exercises
├── id
├── lesson_id
├── type: ENUM ('multiple_choice', 'true_false', 'fill_blank', 'reflection')
└── question / options / correct_answer
```

---

### Usando IA para Transformar Conteúdo em Exercícios

Aqui o n8n brilha. Você cria um workflow assim:

```
Novo conteúdo inserido no Supabase
    → n8n detecta via webhook
    → Envia o texto para a API da OpenAI com um prompt estruturado
    → Prompt: "Transforme este parágrafo do Catecismo em 3 questões de múltipla escolha em português, adequadas para um fiel leigo, com 1 resposta correta e 3 distratores plausíveis. Retorne JSON."
    → n8n processa o JSON retornado
    → Insere os exercícios gerados na tabela 'exercises'
    → Marca o content_unit como 'processed'
```

Isso resolve o maior gargalo operacional: você não precisa de uma equipe editorial gigante para criar exercícios. Você cuida da curadoria do conteúdo-fonte e a IA faz a conversão em escala.

---

## Fases de Implementação Sugeridas

**Fase 1 — Fundação (2-3 meses)**
Configurar o banco de dados e popular com Bíblia (via API) e CIC (via scraper). Construir o painel de administração para gerenciar conteúdo. Implementar autenticação e perfil de usuário.

**Fase 2 — MVP Gamificado (2-3 meses)**
Uma única trilha completa (ex: "Fundamentos da Fé" cobrindo os 4 pilares do CIC). Sistema de streaks (velas), vidas (pombas), XP e conquistas. O pipeline de geração de exercícios via IA já funcionando.

**Fase 3 — Monetização e Crescimento (1-2 meses)**
Integração com Stripe, modelo freemium funcionando, notificações push de recuperação de streak via n8n.

**Fase 4 — Mobile**
Com toda a lógica de negócio em APIs REST no Supabase, o app React Native consome as mesmas rotas. O trabalho é essencialmente de UI.

---

O maior risco do projeto não é técnico — é editorial. Eu priorizaria começar o scraping e a curadoria do CIC e da Bíblia em paralelo com o desenvolvimento, porque popular o banco com conteúdo de qualidade vai demorar mais do que construir a plataforma em si. Quer detalhar alguma dessas fases específicas?