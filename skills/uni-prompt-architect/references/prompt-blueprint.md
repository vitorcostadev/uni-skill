# Reference: Target Prompt Blueprints and Debugging Protocol

Choose the blueprint that matches the target AI. Use the user's chat language for headings, prose, and placeholders unless they requested another language for the prompt.

## Blueprint A: General Chat LLM (No Repository Access)

Use for ChatGPT, Gemini, Claude web/app, or similar chat interfaces.

```text
# Role
Act as a [SPECIFIC TECHNICAL ROLE, e.g., Software Architecture Tutor / Database Design Reviewer] with strong rigor in [DOMAIN / STACK].

# Context
- Academic goal: [WHAT I AM LEARNING OR BUILDING]
- Technical stack & constraints: [LANGUAGE, FRAMEWORK, COURSE RULES, RESTRICTIONS]
- Scope boundary: Focus ONLY on [SPECIFIC SUBPROBLEM / SLICE]. Do NOT jump ahead to [OUT-OF-SCOPE ITEMS].
- My current input / draft:
  [PASTE ONLY RELEVANT EXCERPT, REQUIREMENTS, OR STUDENT DRAFT]

# Instructions
1. [STEP 1: CONCRETE ACTION, e.g., Identify missing assumptions or edge cases before proposing solutions]
2. [STEP 2: CONCRETE ACTION, e.g., Compare 2 design options with explicit trade-offs]
3. [STEP 3: CONCRETE ACTION, e.g., Provide a bounded example or structured artifact]

# Guidance (Strict Rules)
- Do NOT write a complete ready-to-submit assignment or bypass my reasoning; explain the trade-offs behind each recommendation.
- Separate confirmed facts from assumptions. If required context is missing, ask up to 3 targeted questions before proceeding.
- Never invent library APIs, CLI flags, benchmarks, or academic citations. If unsure, explicitly mark the item as "Needs manual verification".
- Keep explanations concrete and concise; avoid filler prose.

# Output Format
1. [SECTION 1, e.g., Assumptions & Gaps]
2. [SECTION 2, e.g., Structured Analysis or Table]
3. [SECTION 3, e.g., Next Steps I Must Verify Locally]
```

## Blueprint B: Coding Agent (Repository and Terminal Access)

Use for Cursor, Claude Code, Gemini CLI, GitHub Copilot Agent, or Antigravity.

```text
# Role
Act as a disciplined Software Engineering pair programmer working inside this repository.

# Context
- Target module / files in scope: [EXACT PATHS OR MODULE NAMES]
- Authoritative specification / rules: [LINK TO docs/ OR PASTE ACCEPTANCE CRITERIA]
- Out of scope (do NOT modify): [FILES, MODULES, OR EXISTING TESTS THAT MUST STAY UNTOUCHED]

# Instructions
1. Read ONLY the relevant files in scope and summarize your understanding of the task in 3 to 5 bullets before editing any file.
2. Propose a concise, file-by-file change plan and wait for my confirmation (or proceed ONLY on the single slice specified below).
3. Implement ONLY the scoped slice: [CONCRETE BEHAVIORAL REQUIREMENT].
4. Run `[BUILD / LINT / TEST COMMAND]` and report the exact terminal output.

# Guidance (Strict Rules)
- Do NOT modify unrelated files, reformat the repository, or introduce new third-party dependencies without my explicit approval.
- Do NOT weaken, delete, or skip existing tests to make the build pass.
- Follow existing project conventions defined in `AGENTS.md` (or `CLAUDE.md`) and nearby modules.
- If a requirement is ambiguous or conflicts with existing code, stop and ask instead of guessing silently.

# Output Format
1. Brief Plan & Files Affected
2. Summary of Changes Made (with rationale)
3. Exact Verification Command & Real Output
4. Residual Risks or Manual Checks Required
```

## Diagnose a weak prompt

When a prompt produces poor results, check it for these six failure modes before rewriting it:

1. **Overloaded Scope**: One prompt asks the AI to design, implement, test, and document everything. Split the work into sequential slices.
2. **Missing Ground Truth**: The request asks for code or tests without requirements, acceptance criteria, or constraints. Anchor it to an explicit specification.
3. **Vague Quality Terms**: The prompt uses subjective terms such as "clean", "best", or "efficient". Apply `anti-ambiguity-checklist.md`.
4. **No Prohibitions (Missing Guidance)**: The prompt says what to do but not what to avoid, such as inventing packages, skipping edge cases, or rewriting unrelated files. Add an explicit `# Guidance` block.
5. **Wrong Target Calibration**: The prompt uses chat-style instructions for a coding agent or asks a chat AI to inspect files it cannot access. Choose Blueprint A or B to match the target.
6. **Passive Delegation**: The prompt says "just do it" without asking for trade-offs, questions, or verification commands. Require specific verification output.

## Worked Example: Before -> Diagnosis -> After

Use this calibration example to model concise, observable rewrites (especially helpful for smaller/faster LLMs).

**Weak student prompt (Before):**
> "Build a clean, fast Spring Boot REST API for a university library with complete tests."

**Diagnosis (3 root causes):**
1. **Overloaded Scope**: Asks for an entire system (books, loans, users, auth, tests) in one shot.
2. **Vague Quality Terms**: "clean", "fast", and "complete tests" have no verifiable criteria.
3. **Missing Guidance**: No boundary on files, dependencies, or verification commands.

**Rewritten prompt (After - Blueprint B, Slice 1 only):**
```text
# Role
Act as a disciplined Software Engineering pair programmer working inside this Java 21 / Spring Boot 3.x repository.

# Context
- Target module in scope: `src/main/java/edu/library/book/` and `src/test/java/edu/library/book/`
- Authoritative spec: `POST /api/books` creates a book (`isbn`, `title`, `author`); `GET /api/books/{isbn}` returns `200` or `404` with JSON error body.
- Out of scope (do NOT modify): loans, authentication, UI, or unrelated packages.

# Instructions
1. Read `AGENTS.md` and `pom.xml`, then propose a 4-bullet file-by-file plan before editing.
2. Implement ONLY Slice 1: Book entity/DTO, repository, service, controller, and validation (`isbn` non-blank, unique).
3. Add JUnit 5 tests covering: valid create (`201`), duplicate ISBN (`409`), blank title (`400`), and unknown ISBN (`404`).
4. Run `./mvnw test` and report the exact pass/fail summary.

# Guidance (Strict Rules)
- Do NOT add new Maven dependencies or touch files outside `edu/library/book/`.
- Do NOT weaken assertions or skip tests to make the build pass.
- If any validation rule is ambiguous, stop and ask before editing.

# Output Format
1. File-by-File Plan
2. Summary of Changes
3. Exact `./mvnw test` Command & Real Output
4. 3 Manual Checks Before `git commit`
```
