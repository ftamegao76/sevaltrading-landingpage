# Remover perfis da equipe — Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remover Renata Porteiro e Diego Cabral da página, mantendo a seção “Our Team” com o cartão de Felipe centralizado.

**Architecture:** A lista `team` em `src/App.tsx` gera os cartões e diálogos de perfil. A grade de equipe em `src/index.css` será limitada a uma coluna centralizada em telas maiores e continuará ocupando a largura disponível em telas móveis.

**Tech Stack:** React 19, TypeScript, CSS.

**Spec:** `docs/superpowers/specs/2026-11-30-remove-team-profiles-design.md`

## Global Constraints

- Manter apenas Felipe na seção “Our Team”.
- Preservar os dados, o cartão e o diálogo de perfil de Felipe.
- Centralizar o cartão restante sem alterar outras seções do site.
- Remover dados e referências de imagem de Renata e Diego.

## Review Focus

- Apenas o perfil de Felipe continua sendo mapeado para cartões e diálogos.
- A grade mantém uma coluna centralizada no desktop e largura total no celular.
- Nenhum texto, cartão ou contato das outras seções muda.

---

### Task 1: Remover dois perfis e centralizar Felipe

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: array `team` e o seletor CSS `.team-grid` existentes.
- Produces: somente o perfil de Felipe é renderizado na seção “Our Team”, com cartão centralizado em telas maiores.

- [ ] **Step 1: Remover os dados de Renata e Diego de `team` em `src/App.tsx`**
  
  Apagar os dois objetos completos, incluindo referências externas às fotos, e preservar o objeto inteiro de Felipe e a lógica de renderização existente.

- [ ] **Step 2: Centralizar a grade em `src/index.css`**
  
  Configurar `.team-grid` para uma coluna com largura máxima de 400px e alinhamento horizontal central. Preservar a regra móvel existente que usa uma coluna de largura disponível.

- [ ] **Step 3: Revisar as alterações**
  
  Conferir o diff para confirmar que só Renata e Diego foram removidos, Felipe permanece com seus dados e diálogos, e o cartão fica centralizado sem mudanças fora da seção de equipe.
