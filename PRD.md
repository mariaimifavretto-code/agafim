# PRD: AGAFIM — Plataforma Integrada (Astro + Payload CMS)

## Resumo
Este documento define os requisitos para a plataforma da AGAFIM, visando paridade total com o protótipo `materials/agafim-final.html`. A arquitetura utiliza **Payload CMS 3.0 (Next.js based)** como backend/admin e **Astro** como frontend, otimizando performance e SEO.

## Objetivos
1. **Público:** Site institucional veloz e informativo.
2. **Restrito (Área do Usuário):** Portal de serviços para associados (fórum, pagamentos, jurídico).
3. **Gestão (Admin):** Controle total de associados, financeiro e conteúdo via Payload.

---

## Arquitetura Proposta
- **Frontend (Astro):** 
    - Páginas Públicas: SSG (Static Site Generation) para máxima performance.
    - Área Restrita: SSR (Server-Side Rendering) com middleware de autenticação integrado ao Payload.
    - Estilização: TailwindCSS (reproduzindo os padrões visuais do protótipo).
- **Backend (Payload CMS):**
    - Database: PostgreSQL/MongoDB (conforme config atual).
    - Auth: Payload Auth nativo (JWT/Cookies).
    - Collections: Ver seção "Modelo de Dados".

---

## Modelo de Dados (Payload Collections)
- [x] **Users:** Roles (`associado`, `diretoria`, `marketing`, `presidente`).
- [x] **Posts/News:** Conteúdo institucional.
- [x] **Denuncias:** Canal seguro de denúncias.
- [ ] **Events:** Calendário de assembleias e reuniões.
- [ ] **Forum:** Threads e Replies para debates internos.
- [ ] **FiliationRequests:** Workflow de aprovação de novos sócios.
- [ ] **Payments:** Registro de mensalidades e status financeiro por sócio.
- [ ] **LegalCases:** Acompanhamento de casos jurídicos por município.
- [ ] **Accounting:** Livro caixa (Receitas/Despesas) com anexos de comprovantes.

---

## Funcionalidades e Checklist de Implementação

### 1. Núcleo e Infraestrutura
- [ ] Configurar SSR no Astro para Área do Usuário.
- [ ] Integrar Middleware de Auth Astro <-> Payload.
- [ ] Implementar Layout de Dashboard (Sidebar + Header logado).

### 2. Site Público (Paridade HTML)
- [ ] **Home:** Seção de estatísticas dinâmicas (Sócios ativos, etc).
- [ ] **Institucional:** Páginas de Diretoria e Estatuto dinâmicas via Globals/Collections.
- [ ] **Eventos:** Listagem pública de próximos eventos.
- [ ] **Filiação:** Formulário público integrado à collection `FiliationRequests`.

### 3. Área do Usuário (Restrito)
- [ ] **Fórum:** 
    - [ ] Listagem de tópicos.
    - [ ] Visualização de thread e respostas com anexos.
    - [ ] Criação de novos tópicos.
- [ ] **Jurídico Interno:** Lista de casos com status e atualizações.
- [ ] **Financeiro Pessoal:** 
    - [ ] Histórico de pagamentos do associado.
    - [ ] Botão para informar pagamento/enviar comprovante.

### 4. Gestão e Transparência (Privilégios Admin/Diretoria)
- [ ] **Gestão de Sócios:** Interface para aprovar/revogar usuários e filiações.
- [ ] **Contabilidade:** 
    - [ ] Dashboard financeiro (Saldo, Receitas, Despesas).
    - [ ] Cadastro de novos lançamentos com upload de recibo.
    - [ ] Filtro por mês/categoria.
- [ ] **Gestão Jurídica:** Cadastro e atualização de casos por município.

---

## Roadmap Técnico (Tasks)

#### Sprint 1: Data Model & Auth
- [ ] Criar collections `Events`, `ForumThreads`, `ForumMessages`.
- [ ] Criar collections `FiliationRequests`, `Payments`, `LegalCases`, `Accounting`.
- [ ] Configurar access control no Payload por Roles.
- [ ] Validar Login Astro via Payload API.

#### Sprint 2: Frontend Restrito (Dashboard)
- [ ] Implementar `src/pages/area-do-usuario/index.astro` (Dashboard principal).
- [ ] Implementar Fórum (Listagem e Thread).
- [ ] Implementar Visualização de Casos Jurídicos.

#### Sprint 3: Gestão Financeira e Transparência
- [ ] Implementar Painel de Contabilidade (Diretoria/Presidente).
- [ ] Implementar Extrato de Pagamentos (Associado).
- [ ] Implementar Workflow de Aprovação de Filiação.

#### Sprint 4: Otimização e Lançamento
- [ ] Otimização de imagens via Astro Image.
- [ ] Configurar Meta tags dinâmicas para Notícias.
- [ ] Setup de CI/CD para deploy híbrido.

---

## Referências
- Protótipo: `materials/agafim-final.html`
- CMS: `/agafim-cms`
- Frontend: `/frontend`
