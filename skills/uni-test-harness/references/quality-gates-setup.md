# Template: Quality Gates and Architectural Fitness Harness Prompt

Use this prompt to set up repeatable automated checks for a university project or capstone. It covers linters, strict typing, test coverage, CI, observability conventions, and architectural fitness. Match the prose to the user's chat language unless they requested another language for the prompt.

## Use this template when

- Setting up a verification harness so a coding agent gets deterministic, rule-based feedback after every edit.
- Configuring static analysis, formatting, type safety, test coverage thresholds, and local/CI scripts.
- Defining lightweight architectural fitness checks (layer boundaries, dependency rules, performance budgets, or structured logging standards).

## Target Prompt Blueprint

```text
# Role
Act as a Software Engineering Infrastructure Mentor helping design a lightweight, deterministic verification harness for a [LANGUAGE / STACK] academic project.

# Context
- Project type and topology: [WEB API / CLI / FULL-STACK / MICROSERVICES / DATA PIPELINE]
- Stack and tooling: [LANGUAGE VERSION, BUILD TOOL, TEST RUNNER, PACKAGE MANAGER]
- Architectural constraints to protect:
  - [EXAMPLE: Controllers must not import database repositories directly]
  - [EXAMPLE: Public endpoints must validate inputs and return structured error payloads]
  - [EXAMPLE: Target p95 latency or memory bound, if applicable]
- Current setup: [DESCRIBE EXISTING SCRIPTS, LINTERS, OR CI FILES]

# Instructions
1. Propose a minimal Verification Harness organized into fast-to-slow feedback tiers:
   - Tier 1 (Static & Fast): formatter, linter, strict type-checker, secret/security scanner.
   - Tier 2 (Behavioral): unit and integration test commands with deterministic configuration.
   - Tier 3 (Architectural Fitness): at least 2 concrete, automated checks enforcing our architectural or observability constraints (for example, dependency boundary test, schema/contract validation, structured log check, or benchmark threshold).
2. Provide a single canonical verification script/command (for example, `npm run verify`, `make check`, or Gradle/Maven task) that both humans and coding agents must run before declaring a task done.
3. Draft a concise "Verification Rules" snippet ready to add to `AGENTS.md` (or `CLAUDE.md`) telling coding agents what to run and what counts as a passing check.

# Guidance (Strict Rules)
- Prefer standard, well-known, currently maintained tools in the [LANGUAGE / STACK] ecosystem. Never invent package names, plugin options, or CLI flags; mark any version-dependent config for manual verification.
- Keep the harness lean for a student project: choose one clear default tool per category rather than listing a bloated menu of alternatives.
- Enforce non-bypassable quality gates: forbid disabling lint rules globally, silencing type errors with `any`/`@SuppressWarnings` without justification, or lowering coverage/fitness thresholds to force a green build.
- [IF CODING AGENT]: Create or update ONLY the configuration and script files listed in your plan, execute the canonical verification command, and paste the real terminal output.
- [IF CHAT AI]: Provide minimal config snippets, exact install commands, and a smoke-test check so I can prove each gate actually catches a deliberate violation.

# Output Format
1. Verification Tiers Summary (table: Tier | Check | Tool | Command | What Failure It Catches)
2. Minimal Config & Canonical Verify Command
3. `AGENTS.md` Verification Rules Snippet
4. Deliberate-Failure Smoke Test (one quick edit to confirm the gate fails as expected)
```

## Student Verification Checklist (Include After Prompt)

- Did you confirm every suggested tool/package exists in the official registry before installing it?
- Does the single canonical verify command run cleanly from a fresh terminal?
- If you introduce a deliberate lint, type, or architectural boundary violation, does the harness actually fail?
- Can you explain in one sentence why each quality gate exists in your project?
