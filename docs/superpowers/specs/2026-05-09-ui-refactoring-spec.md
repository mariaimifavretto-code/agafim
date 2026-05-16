# Design Doc: Refactoring Restricted Area to Component-Based Architecture (Post-Sprint 4)

## Context

Refatorar a "Área do Associado" para adotar uma arquitetura de componentes UI reutilizáveis (DRY), melhorar a UX de carregamento (Skeletons) e centralizar a lógica de autenticação (Auth Hooks/Context).

## Objetivos

1. **Padronização:** Criar componentes base (`Button`, `Card`, `Input`, `Loading`) para eliminar repetição de classes Tailwind.
2. **Abstração de Auth:** Criar um hook `useAuth` para centralizar a lógica de `localStorage` e a verificação `fetchMe()`.
3. **UX Aprimorada:** Substituir textos de "Carregando..." por Skeletons de UI padronizados.

## Especificações Técnicas

### 1. Componentes Base (`src/components/ui/`)

- `Button.tsx`: Variante `primary`, `secondary`, `danger`.
- `Card.tsx`: Wrapper padrão com bordas/padding/bg configurados.
- `Input.tsx`: Estilização consistente para formulários.
- `Skeleton.tsx`: Componente de animação `pulse` para estados de carregamento.

### 2. Autenticação Centralizada

- `src/hooks/useAuth.ts`:
  - Retorna `{ user, loading, logout }`.
  - Gerencia o estado de autenticação globalmente para ser usado pelos componentes React (Islands).

### 3. Refatoração de Componentes

- `ForumList.tsx`, `FinanceiroAssociado.tsx`, etc., devem ser migrados para usar os componentes base citados em (1).
- Remover lógica de `useEffect` de autenticação individual e substituir por `useAuth`.

## Benefícios

- **Manutenção:** Mudar o estilo de um botão ou card será feito em um só lugar.
- **Segurança:** Auth centralizado diminui o risco de erros em implementações manuais repetidas.
- **Legibilidade:** JSX limpo, focado na lógica de negócio e não na estilização/boilerplate.
