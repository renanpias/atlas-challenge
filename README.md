# Atlas — Catálogo de Profissionais

Aplicação web de catálogo/listagem de profissionais autônomos em Florianópolis, desenvolvida como desafio técnico front-end para a posição de Pessoa Desenvolvedora Front-end.

O objetivo da solução é permitir que usuárias busquem, filtrem e comparem profissionais, com navegação fluida entre a listagem e o perfil detalhado de cada um.

**Stack principal:** Vue 3 · Nuxt 3 · TypeScript · Tailwind CSS

---

## Sumário

- [Pré-requisitos](#pré-requisitos)
- [Instalação e execução](#instalação-e-execução)
- [Scripts disponíveis](#scripts-disponíveis)
- [Testes, lint e qualidade](#testes-lint-e-qualidade)
- [Funcionalidades implementadas](#funcionalidades-implementadas)
- [Organização do projeto](#organização-do-projeto)
- [Decisões técnicas](#decisões-técnicas)
- [Performance e Core Web Vitals](#performance-e-core-web-vitals)
- [Uso de IA](#uso-de-ia)
- [Melhorias futuras](#melhorias-futuras)
- [Observações para avaliação](#observações-para-avaliação)

---

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

| Ferramenta  | Versão recomendada                    |
| ----------- | ------------------------------------- |
| **Node.js** | 18.x ou superior (testado com 20+)    |
| **pnpm**    | 9.x (via Corepack: `corepack enable`) |

Não é necessário configurar variáveis de ambiente (`.env`) para rodar o projeto localmente — os dados são locais e as imagens vêm de `picsum.photos`.

> O campo `packageManager` em `package.json` fixa a versão do pnpm. Com [Corepack](https://nodejs.org/api/corepack.html) habilitado (`corepack enable`), a versão correta é usada automaticamente.

---

## Instalação e execução

### 1. Clonar o repositório e entrar na pasta

```bash
git clone <url-do-repositorio>
cd atlas
```

### 2. Instalar dependências

```bash
pnpm install
```

O script `postinstall` executa `nuxt prepare` automaticamente para gerar os tipos do Nuxt.

### 3. Gerar os dados dos profissionais

O arquivo `data/professionals.json` contém os 520 registros usados na listagem. Se ele não existir no clone, gere com:

```bash
pnpm generate:data
```

> **Nota:** O JSON já deve estar versionado no repositório. O comando acima serve para regenerar os dados de forma determinística (mesmos seeds = mesmos profissionais).

### 4. Subir o servidor de desenvolvimento

```bash
pnpm dev
```

A aplicação ficará disponível em **[http://localhost:3000](http://localhost:3000)**.

### 5. Build de produção (opcional)

```bash
pnpm build
pnpm preview
```

O `preview` serve o build em modo produção, útil para validar performance e comportamento final.

---

## Scripts disponíveis

| Comando              | Descrição                                                        |
| -------------------- | ---------------------------------------------------------------- |
| `pnpm install`       | Instala dependências e prepara o Nuxt (`postinstall`)            |
| `pnpm dev`           | Servidor de desenvolvimento com hot reload                       |
| `pnpm build`         | Build de produção (SSR com Nitro)                                |
| `pnpm preview`       | Preview local do build de produção                               |
| `pnpm generate`      | Gera site estático (SSG) — não é o fluxo principal deste projeto |
| `pnpm generate:data` | Regenera `data/professionals.json` com 520 profissionais         |
| `pnpm lint`          | Verifica problemas de código com ESLint                          |
| `pnpm lint:fix`      | Corrige automaticamente problemas reportados pelo ESLint         |
| `pnpm format`        | Verifica formatação com Prettier                                 |
| `pnpm format:fix`    | Formata os arquivos do projeto com Prettier                      |
| `pnpm test`          | Executa testes unitários com Jest                                |
| `pnpm test:watch`    | Executa testes em modo watch                                     |
| `pnpm test:coverage` | Executa testes com relatório de cobertura                        |

---

## Testes, lint e qualidade

**Jest**, **ESLint** e **Prettier** estão configurados para garantir qualidade e padronização do código.

| Ferramenta              | Status                                                 |
| ----------------------- | ------------------------------------------------------ |
| Testes unitários (Jest) | Configurado — `tests/` com cobertura dos composables   |
| Testes E2E (Playwright) | Não configurado                                        |
| ESLint (`@nuxt/eslint`) | Configurado — flat config (`eslint.config.mjs`)        |
| Prettier                | Configurado — `.prettierrc` + `eslint-config-prettier` |
| TypeScript strict       | Habilitado em `nuxt.config.ts`                         |

### Testes unitários (Jest)

- **Escopo:** composables (`useProfessionals`, `useProfessionalQuery`, `useInfiniteScroll`, `useDebounce`) e funções utilitárias (`formatPrice`, `formatRating`)
- **Setup:** `jest.config.cjs` + `tests/setup.ts` simula auto-imports do Nuxt/Vue (`ref`, `computed`, `useState`, etc.)
- **Fixtures:** dataset reduzido em `tests/fixtures/professionals.ts` para testes determinísticos

```bash
pnpm test            # executar suite
pnpm test:watch      # modo interativo
pnpm test:coverage   # relatório de cobertura
```

### ESLint e Prettier

- **ESLint:** módulo oficial `@nuxt/eslint` com regras para Vue 3, TypeScript e convenções Nuxt (ESLint 10, flat config)
- **Prettier:** formatação separada, sem conflito com o ESLint (`eslint-config-prettier`)
- **Estilo:** sem ponto e vírgula, aspas simples, `printWidth: 100`, vírgula final em multilinha

```bash
pnpm lint        # verificar
pnpm lint:fix    # corrigir automaticamente
pnpm format      # verificar formatação
pnpm format:fix  # aplicar formatação
```

O build de produção (`pnpm build`) valida a compilação TypeScript e a integridade da aplicação Nuxt.

---

## Funcionalidades implementadas

### Página inicial — Listagem (`/`)

- Exibe **520 profissionais** com foto, nome, profissão, preço/hora, avaliação e distância
- **Busca** por nome ou profissão, com debounce de 300ms
- **Filtros:** bairro, faixa de preço, avaliação mínima, apenas disponíveis; painel fecha ao clicar fora
- **Persistência na URL:** busca, filtros e ordenação sincronizados com query params (`?q=designer&sort=price-asc&neighborhood=Centro`); mantidos ao abrir perfil e voltar
- **Ordenação:** melhor avaliação, menor/maior preço, distância, nome (A–Z)
- **Carregamento sob demanda:** infinite scroll com 24 cards por página (Intersection Observer)
- **Botão "Voltar ao topo"** flutuante quando mais de 50 cards estão carregados
- Layout **mobile-first** e responsivo (1 → 2 → 3 → 4 colunas)
- Estados de empty state e contador de resultados

### Perfil do profissional (`/profissional/:id`)

- Página dedicada (não modal) para melhor SEO e compartilhamento
- Foto, nome, profissão, descrição, valor do serviço
- Avaliação média, localização (bairro/cidade) e distância
- Serviços prestados (tags), galeria de fotos e status de disponibilidade
- Meta tags dinâmicas via `useSeoMeta`
- Link "Voltar ao catálogo" preserva os query params da listagem
- Tratamento de rota inválida (404)

---

## Organização do projeto

```
atlas/
├── app.vue                         # Shell da aplicação (layout + página)
├── nuxt.config.ts                  # Configuração Nuxt, módulos e SEO global
├── eslint.config.mjs               # ESLint flat config (@nuxt/eslint + Prettier)
├── jest.config.cjs                 # Configuração Jest (ts-jest)
├── .prettierrc                     # Regras de formatação Prettier
├── tailwind.config.ts              # Tokens de design (cores, fontes, animações)
│
├── tests/
│   ├── composables/                # Testes unitários dos composables
│   ├── fixtures/                   # Dados mock para testes
│   ├── helpers/                    # Utilitários de teste (withSetup)
│   └── setup.ts                    # Mock de auto-imports Nuxt/Vue
│
├── assets/css/main.css             # Estilos globais e utilitários base
│
├── components/
│   ├── layout/
│   │   ├── AppHeader.vue           # Cabeçalho com logo e navegação
│   │   ├── AppFooter.vue           # Rodapé
│   │   └── ScrollToTop.vue         # Botão flutuante para voltar ao topo
│   └── professionals/
│       ├── ProfessionalCard.vue        # Card da listagem
│       ├── ProfessionalCardSkeleton.vue
│       ├── ProfessionalSearch.vue      # Campo de busca
│       ├── ProfessionalFilters.vue     # Painel de filtros
│       ├── ProfessionalSort.vue        # Select de ordenação
│       ├── ProfessionalList.vue        # Grid + infinite scroll
│       └── ProfessionalRating.vue      # Componente de estrelas
│
├── composables/
│   ├── useProfessionals.ts         # Estado, filtros, ordenação e formatação
│   ├── useProfessionalQuery.ts     # Parse/serialize de filtros na URL
│   ├── useInfiniteScroll.ts        # Paginação incremental no cliente
│   └── useDebounce.ts              # Debounce reutilizável
│
├── data/
│   └── professionals.json          # Dataset local (520 registros)
│
├── layouts/
│   └── default.vue                 # Layout padrão (header + main + footer)
│
├── pages/
│   ├── index.vue                   # Listagem principal
│   └── profissional/[id].vue       # Detalhe do profissional
│
├── scripts/
│   └── generate-data.ts            # Script para gerar o JSON de profissionais
│
└── types/
    └── professional.ts             # Interfaces e constantes TypeScript
```

### Separação de responsabilidades

| Camada               | Responsabilidade                      |
| -------------------- | ------------------------------------- |
| `pages/`             | Composição de telas e SEO por rota    |
| `components/`        | UI reutilizável e apresentação        |
| `composables/`       | Lógica de negócio e estado derivado   |
| `types/`             | Contratos TypeScript                  |
| `data/` + `scripts/` | Fonte de dados e geração reproduzível |

---

## Decisões técnicas

### Vue 3 + Nuxt 3 + TypeScript

Escolha alinhada ao requisito do desafio. O Nuxt oferece roteamento por convenção (`pages/`), SSR, code splitting automático e integração nativa com Vue 3 e TypeScript.

### Dados locais em JSON (em vez de API)

Optei por um dataset gerado por script (`scripts/generate-data.ts`) em vez de consumir uma API externa:

- **Reprodutibilidade:** qualquer pessoa roda `pnpm generate:data` e obtém os mesmos 520 registros
- **Autonomia:** funciona offline após o clone, sem credenciais ou backend
- **Foco no front-end:** permite demonstrar filtros, ordenação e infinite scroll no cliente sem complexidade de infraestrutura

Em produção, a mesma interface consumiria uma API com paginação server-side.

### Composables em vez de Pinia

O estado da aplicação é derivado de:

- dataset estático (`professionals.json`)
- filtros e busca locais (`ref` / `reactive`)
- resultados computados (`computed`)

Não há necessidade de store global. Os composables (`useProfessionals`, `useInfiniteScroll`, `useDebounce`) centralizam a lógica e mantêm os componentes focados em apresentação.

### Infinite scroll (24 itens) em vez de virtualização

Com 520 itens filtrados no cliente, renderizar todos de uma vez prejudicaria performance. O infinite scroll com slice incremental:

- Mantém poucos nós no DOM
- É simples de implementar e manter
- Atende ao requisito de "carregamento sob demanda"

Para listas com dezenas de milhares de itens, a evolução natural seria virtualização (`vue-virtual-scroller`) ou paginação server-side.

### Página de detalhe em vez de modal/drawer

Uma rota dedicada (`/profissional/:id`) foi escolhida porque:

- Permite compartilhar o link do profissional
- Melhora SEO com `useSeoMeta` por perfil
- Reduz JavaScript no primeiro carregamento da listagem
- Facilita navegação com botão voltar do navegador

### Tailwind CSS + design tokens

Tailwind acelera o desenvolvimento mobile-first. Cores (`atlas`, `sand`) e fontes (`DM Sans`, `Instrument Serif`) estão no `tailwind.config.ts` para manter consistência visual sem CSS disperso.

### Filtros persistidos na URL

Busca, filtros e ordenação são sincronizados com `route.query` via [`useProfessionalQuery.ts`](composables/useProfessionalQuery.ts):

- **Compartilhamento:** links como `/?q=designer&neighborhood=Centro` reproduzem a mesma listagem
- **Navegação:** ao abrir um perfil e voltar, os query params são repassados no card e no botão "Voltar ao catálogo"
- **Histórico:** `router.replace` evita poluir o histórico a cada ajuste de filtro

### Imagens com `@nuxt/image`

O módulo `@nuxt/image` padroniza o carregamento de imagens com `width`/`height` explícitos (evita CLS), `loading="lazy"` na listagem e `priority` no perfil.

---

## Performance e Core Web Vitals

| Métrica          | Estratégia adotada                                                         |
| ---------------- | -------------------------------------------------------------------------- |
| **LCP**          | Conteúdo textual do hero carrega primeiro; imagem do perfil com `priority` |
| **CLS**          | Dimensões fixas em `NuxtImg`; `aspect-ratio` nos cards                     |
| **INP**          | Debounce na busca (300ms); filtros via `computed` (sem loops manuais)      |
| **Bundle**       | Code splitting por rota (Nuxt); JSON em chunk separado (~28 KB gzip)       |
| **Renderização** | Apenas 24 cards no DOM inicialmente; mais carregados via scroll            |
| **Fontes**       | `preconnect` + `font-display: swap` no `nuxt.config.ts`                    |

---

## Uso de IA

Este projeto foi desenvolvido **com auxílio de ferramentas de IA** (Cursor / Claude) para:

- Estrutura inicial do projeto Nuxt e configuração de dependências
- Geração do script de dados (`generate-data.ts`) e boilerplate de componentes
- Rascunho da documentação e organização de pastas

**O que foi revisado e decidido manualmente:**

- Arquitetura (composables vs Pinia, página vs modal, infinite scroll vs paginação)
- Priorização de escopo (funcionalidades mínimas vs opcionais)
- Design visual (paleta, tipografia, layout mobile-first)
- Trade-offs documentados neste README

A IA foi usada como acelerador de produtividade, não como substituto de decisão técnica. Todo o código pode e deve ser explicado em uma entrevista técnica.

---

## Melhorias futuras

Itens que priorizaria em um próximo ciclo, em ordem de impacto:

1. **Testes E2E** — Playwright para fluxos críticos (busca, filtro, navegação ao perfil)
2. **API real** — substituir JSON por endpoint com paginação server-side
3. **Acessibilidade** — focus trap no painel de filtros, navegação por teclado na listagem
4. **Docker** — `Dockerfile` + `docker-compose` para ambiente reproduzível
5. **Virtualização** — se a lista crescer para milhares de itens
6. **i18n** — internacionalização caso o produto escale

---

## Observações para avaliação

### O que foi priorizado

- Todos os **requisitos mínimos** do desafio (listagem 500+, busca, filtros, ordenação, carregamento sob demanda, perfil com detalhes)
- **Organização de código** clara (composables, tipos, componentes por domínio)
- **Experiência mobile-first** com layout responsivo
- **Consciência de performance** (lazy load, slice incremental, dimensões de imagem)
- **Padronização de código** com ESLint e Prettier
- **Testes unitários** dos composables com Jest
- **Persistência de filtros na URL** (deep linking e retorno do perfil)
- **README** como documentação de handoff para outra desenvolvedora

### O que ficou de fora (deliberadamente)

- Testes E2E e Docker — listados como melhorias futuras
- Modal/drawer no perfil — troca consciente por página dedicada (melhor SEO e UX de navegação)
- API backend — dados locais para isolar o escopo front-end

### Como validar rapidamente

1. `pnpm install && pnpm dev`
2. `pnpm test` — validar testes unitários
3. `pnpm lint && pnpm format` — validar qualidade de código (opcional)
4. Na home, buscar por "designer" — a listagem deve filtrar em tempo real
5. Aplicar filtro de bairro e ordenar por preço — resultados devem atualizar; a URL reflete os filtros
6. Clicar em um card — deve abrir o perfil mantendo os query params na URL
7. Voltar ao catálogo — filtros e resultados devem permanecer iguais
8. Rolar até o fim da lista — novos cards devem carregar automaticamente; com 50+ cards, o botão "Voltar ao topo" aparece
9. Acessar `/profissional/id-invalido` — deve exibir página 404
10. Abrir `/?q=designer` em nova aba — listagem já filtrada

---

## Licença

Projeto de demonstração técnica — uso exclusivo para avaliação no processo seletivo.
