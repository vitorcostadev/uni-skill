# Template: Incremental Slice Implementation Prompt

Use this prompt when the student is ready to give a coding agent one bounded implementation slice, or wants step-by-step guidance on that slice from a chat LLM. Start a fresh AI conversation for each slice and create a Git commit checkpoint after verification. Match the prose and placeholders to the user's chat language unless they requested another language for the prompt.

## Use this template when

- Starting Slice 1 (minimal runnable project skeleton, schema/config, smoke test).
- Implementing one vertical feature slice (API endpoint, domain service, UI screen, or CLI command) with its tests.
- Keeping context focused and edits within scope across AI sessions.

## Target Prompt Blueprint

```text
# Role
Act as a disciplined Software Engineering pair programmer executing ONE bounded project slice.

# Context
- Read ONLY these authoritative references before acting:
  - `AGENTS.md`
  - `[EXACT docs/ FILE(S) FOR THIS SLICE, e.g., docs/01-requirements-and-rules.md (BR-01 to BR-03)]`
  - `[EXACT TARGET MODULE / FILES IN SCOPE]`
- Out of scope (do NOT touch): [LIST PREVIOUSLY COMPLETED SLICES OR UNRELATED MODULES]

# Instructions
Execute ONLY **Slice [NUMBER]: [SHORT SLICE TITLE]**:

1. **Pre-Edit Plan**: Summarize the exact files you will create or modify and confirm how they satisfy the rules below. If any requirement is ambiguous, stop and ask before editing.
2. **Implementation Scope**:
   - [CONCRETE DELIVERABLE 1 - linked to FR/BR ID]
   - [CONCRETE DELIVERABLE 2 - linked to data model or contract]
   - [CONCRETE DELIVERABLE 3 - error handling / validation rules]
3. **Mandatory Verification Tests**:
   - Unit tests covering [CORE LOGIC, BOUNDARIES, AND ERROR PATHS].
   - Integration / contract tests covering [HAPPY PATH + INVALID INPUT / AUTH / FAILURE STATUS CODES].
4. **Definition of Done**:
   - [IF CODING AGENT]: Run `[CANONICAL VERIFY / TEST COMMAND]` and `[BUILD COMMAND]`, and report exact terminal results. Finish only with 0 failures and 0 skipped tests.
   - [IF CHAT AI]: Provide the exact commands and manual checks I must execute locally to verify this slice.

# Guidance (Strict Rules)
- Stay strictly within Slice [NUMBER]. Do NOT sneak in features from future slices.
- Do NOT add third-party dependencies not already approved in `AGENTS.md` or explicitly requested above.
- Do NOT weaken existing tests, silence linter/type errors, or bypass architectural boundaries.
- Keep functions modular and traceable to the requirement IDs in `docs/`.

# Output Format
1. Short Implementation Plan (files created/updated)
2. Summary of What Was Delivered (mapped to FR/BR IDs)
3. Exact Verification Commands & Real Output
4. 3 Manual Checks I Should Perform Before `git commit`
```

## Student Verification Checklist (Include After Prompt)

- Did you run `git status` and `git diff` to confirm the agent stayed strictly within the slice boundaries?
- Did you run the canonical test and build commands yourself in your local terminal?
- Can you explain how each created file maps to your requirements and architecture?
- Did you create a clean Git checkpoint (`git add ... && git commit -m "feat: complete slice X ..."`) before opening a fresh session for the next slice?

## Team / Group-Project Coordination (2 to 5 Students)

When multiple students share a repository, add these four rules to `AGENTS.md` and each Slice prompt to prevent merge conflicts and broken integrations:

1. **Freeze Shared Contracts First**: Merge Slice 1 (repository skeleton, shared DTO/API contracts in `docs/02-data-and-contracts.md`, and canonical test command) into `main` before teammates branch out.
2. **One Branch and One Vertical Slice per Student**: Assign non-overlapping module directories (for example, `feat/slice-2-catalog` vs. `feat/slice-3-loans`) so two coding agents do not edit the same files concurrently.
3. **Strict Diff Ownership**: Instruct each student's coding agent not to reformat shared configuration files (`package.json`, `pom.xml`, router registries) outside the approved slice plan.
4. **Cross-Review Before Merge (3-Point PR Gate)**: Before merging a teammate's PR, a second student must (a) run the canonical test suite locally, (b) verify `git diff` stays within the assigned slice, and (c) confirm the author can explain the main design choice.
