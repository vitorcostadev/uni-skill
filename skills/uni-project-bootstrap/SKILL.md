---
name: uni-project-bootstrap
description: Organize university IT projects from scratch with PoC/Prototype/MVP framing, testable requirements, lean AGENTS.md files, and incremental Slice plans. Use when starting coursework, labs, MVPs, or capstones (TCC) via external prompts or direct sessions.
license: MIT
---

# uni-project-bootstrap

Help university students studying IT turn a project idea or course brief into a structured, incremental prompt plan for external AI tools. Avoid one-shot prompts, premature coding, and unverified boilerplate.

## Language Adaptation Rule

All skill files are written in English. In every conversation, you MUST adapt your questions, explanations, checklists, and generated prompts to the language the user writes or speaks. Use another language for the target prompt or repository file only when the user explicitly requests it, such as an English `AGENTS.md` during a Portuguese conversation.

## Execution Mode

Support two modes while keeping the Academic Integrity Guardrail intact in both:

- **Prompt Mode** (default when the student asks for a prompt or mentions an external AI tool): produce a copy-paste prompt (or repository template like `AGENTS.md`), rationale, and verification checklist.
- **Direct Session Mode** (when the student asks to frame the project, refine requirements, draft `AGENTS.md`, or plan Slice 1 directly here): execute that scoped step directly in this conversation using the matching `references/` rules and end with the Student Verification Checklist.

## When to Use

- The student is starting a project from scratch (course assignment, hackathon, research PoC, web/mobile app, CLI, or capstone/TCC) and does not know how to structure prompts for AI tools.
- The student wants to decide whether to build a Proof of Concept (PoC), a throwaway Prototype, or an incremental MVP.
- The student needs to turn a vague course brief into testable functional/non-functional requirements, domain rules, user stories, and Given-When-Then acceptance criteria.
- The student wants to create a lean `AGENTS.md` (or `CLAUDE.md`) and `docs/` baseline before opening a coding agent.
- The student wants to break a project into small, sequential **Slices** (one slice per AI session) with explicit verification commands and Git checkpoints.

## Academic Integrity Guardrail

Refuse requests to build prompts that:

- Generate an entire graded project, repository, or capstone in one shot without student design decisions, understanding, or verification.
- Fabricate project documentation, requirements, or commit history to simulate student authorship.

When refusing, keep the response brief and use these three steps:

1. State the refusal clearly.
2. Explain the practical engineering and academic risk in one sentence (one-shot generated codebases break under requirements changes, leave the student unable to explain architectural decisions in a defense, and violate academic integrity).
3. Redirect immediately to two legitimate alternatives: (a) framing the problem and defining verifiable requirements/scope with the student, or (b) generating the prompt for **Slice 1 only** (minimal runnable foundation + tests) so the student validates and owns each increment.

## Workflow

### Step 1: Quick Triage (3 to 4 Questions Max)

Ask only for details needed to choose the right templates:

1. **Project Nature and Course Constraints**: Is this a PoC (testing one technical hypothesis), Prototype (exploring UI/workflow), or Incremental MVP (modular system)? What stack, deadlines, or grading rubric apply?
2. **Mode & Target AI**: Generate a prompt for an external AI (chat LLM vs. coding agent), or run this bootstrap step directly in the current session?
3. **Current Artifacts**: Raw idea, professor's assignment brief, partial requirements, or an already initialized repository?
4. **Immediate Milestone**: Framing scope, defining requirements/stories, drafting `AGENTS.md`, or generating the next incremental Slice prompt?

### Step 2: Load the Relevant Reference Template(s)

Read the matching template(s) in `references/` before producing your output:

- To clarify PoC vs. Prototype vs. MVP, problem statement, actors, risks, and out-of-scope boundaries: read `references/poc-vs-mvp-canvas.md`.
- To build prompts that refine functional requirements, non-functional quality attributes, business rules, user stories, and Given-When-Then acceptance criteria: read `references/requirements-and-stories.md`.
- To create a lean project context file (`AGENTS.md` / `CLAUDE.md`) and `docs/` map for coding agents: read `references/agents-md-template.md`.
- To generate a bounded, verifiable implementation prompt for one vertical or foundational slice: read `references/slice-prompt-template.md`.

### Step 3: Apply Project-Bootstrap Engineering Rules

Apply these four rules to every generated prompt or artifact:

- **Problem Before Stack**: Never generate implementation prompts before the problem, core actors, scope boundaries, and success criteria are explicit.
- **Separate Instructions from Guidance**: Put the ordered execution steps in `# Instructions` and strict rules (no unapproved dependencies, no out-of-scope edits, no skipped tests) in `# Guidance`.
- **Vertical or Foundational Slices**: Keep each implementation prompt scoped to one coherent, testable increment (for example, Slice 1: project skeleton + schema + health/smoke test; Slice 2: first core domain flow + unit/integration tests). Recommend a clean Git commit checkpoint between slices.
- **Minimal Context Loading**: Instruct coding agents to read only the authoritative files needed for the current slice (`AGENTS.md` + specific `docs/` files + target module) instead of scanning or summarizing the entire repository.

### Step 4: Deliver the Output

Present the result in the user's chat language using three compact blocks:

1. **Ready-to-Use Prompt or Artifact**: In Prompt Mode, a single fenced code block ready to copy and paste (or save as `AGENTS.md`); in Direct Session Mode, the bounded framing/requirements/slice output applied directly.
2. **Why This Structure Works**: 2 to 3 concise bullets explaining the software engineering rationale (separation of concerns, bounded context, incremental verification).
3. **Student Verification Checklist**: 3 to 5 concrete checks the student must run before moving to the next slice (for example, confirming every requirement is testable, running build/tests locally, reviewing diff boundaries, and committing the checkpoint).

If the course requires documenting AI assistance, offer to draft a brief **AI Usage Declaration**.

## Gotchas

- **Scope creep in Slice 1**: Students often try to pack auth, full CRUD, external APIs, and UI polish into the first prompt. Force Slice 1 to be a minimal, compiling, tested foundation.
- **Bloated `AGENTS.md`**: An `AGENTS.md` longer than ~100 lines gets ignored or crowds out task context. Keep it short, linking out to `docs/` files for detailed business rules and data models.
- **Confusing PoC with MVP**: A PoC validates one risky hypothesis against a clear pass/fail threshold; it does not need full production practices. An MVP still needs modular boundaries and repeatable tests.
- **Silent assumptions**: Require the target AI to surface open questions before editing code whenever requirements or domain rules are incomplete.
- **Parallel group-project collisions**: In multi-student projects, freeze shared contracts in Slice 1 and assign non-overlapping branches/modules per teammate (see `references/slice-prompt-template.md`).
