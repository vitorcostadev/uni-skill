# Template: Lean `AGENTS.md` (or `CLAUDE.md`) Project Context File

Use this template to draft a concise project instruction file at the repository root before the student works with a coding agent (Cursor, Claude Code, Gemini CLI, Copilot Agent, or Antigravity). Match the headings and prose to the student's requested language.

## Design Rules for `AGENTS.md`

- Keep it under ~100 lines. Put detailed schemas, wireframes, and domain rules in `docs/` and link to them.
- Include only stable project facts: stack, directory layout, canonical commands, architectural boundaries, and verification rules.
- Never paste raw requirements or temporary sprint notes into `AGENTS.md`.

## Ready-to-Fill `AGENTS.md` Blueprint

```markdown
# AGENTS.md

## Project Overview
- **Name**: [PROJECT NAME]
- **Purpose**: [1-2 SENTENCES DESCRIBING THE SYSTEM]
- **Delivery Type**: [PoC / Prototype / Incremental MVP]
- **Stack**: [LANGUAGE + VERSION, FRAMEWORK, DATABASE, TEST RUNNER]

## Authoritative Documentation (Read Only What Your Slice Needs)
- `docs/01-requirements-and-rules.md` - Functional requirements, business rules (BR), and acceptance criteria.
- `docs/02-data-and-contracts.md` - Data model, schemas, and API/CLI contracts.
- `docs/03-architecture-and-slices.md` - Module boundaries and incremental slice roadmap.

## Repository Structure
- `[SRC DIR]` - Application source code organized by [feature / layer].
- `[TEST DIR]` - Unit and integration tests.
- `docs/` - Versioned project specifications.

## Canonical Commands
- **Install / Build**: `[e.g., ./mvnw test-compile | npm install && npm run build]`
- **Run Locally**: `[e.g., ./mvnw spring-boot:run | npm run dev]`
- **Run All Tests**: `[e.g., ./mvnw test | pytest | npm test]`
- **Lint / Format / Typecheck**: `[e.g., npm run verify | ruff check .]`

## Architectural Boundaries (Non-Negotiable)
- [e.g., Controllers/Routes must not import database repositories directly; go through Service layer.]
- [e.g., External API responses must use explicit DTOs/schemas, never raw database entities.]
- [e.g., Keep external I/O isolated so core domain logic can be unit-tested deterministically.]

## Working Rules for AI Agents
1. **Plan First**: Read only files relevant to the requested Slice and state a brief file-by-file plan before editing.
2. **Respect Scope**: Modify only files required for the current Slice. Do not refactor unrelated modules or add third-party packages without explicit approval.
3. **Preserve Test Oracles**: Never weaken assertions, skip tests, or alter expected outcomes just to turn a failing build green.
4. **Verify Before Finishing**: Always run `[CANONICAL TEST / VERIFY COMMAND]` after edits and report exact pass/fail output.
5. **Surface Ambiguity**: If a business rule or contract is unclear or contradictory, stop and ask instead of guessing silently.
```

## Optional Prompt to Draft `AGENTS.md` with an External AI

```text
# Role
Act as a Software Engineering Coach helping me write a lean `AGENTS.md` (under 90 lines) for my academic repository.

# Context
- Stack & build tools: [STACK]
- Folder layout: [BRIEF TREE]
- Architectural rules to enforce: [2-4 RULES]
- Existing docs: [LIST docs/ FILES]

# Instructions
Draft a concise `AGENTS.md` covering Project Overview, Authoritative Docs links, Repository Structure, Canonical Commands, Architectural Boundaries, and Working Rules for AI Agents.

# Guidance (Strict Rules)
- Stay strictly under 90 lines. Do not paste long requirement lists or tutorial explanations.
- Use placeholders `[VERIFY: ...]` for any command or path not confirmed in Context; never invent build scripts.
```

## Student Verification Checklist (Include After Artifact)

- Is `AGENTS.md` under ~100 lines and free of fluff?
- Did you test every command listed under `Canonical Commands` in your own terminal?
- Are all referenced `docs/` paths accurate?
