# Template: Edge-Case and Failure-Mode Test Matrix Prompt

Use this prompt to design tests that cover more than the happy path. Match the prose and placeholders to the user's chat language unless the student requested another language for the prompt.

## Use this template when

- Designing unit or integration tests from a specification, user story, or acceptance criteria.
- Expanding a weak test suite that only checks valid inputs.
- Testing async workflows, retries, timeouts, or partial failures in distributed/web components.

## Target Prompt Blueprint

```text
# Role
Act as a Senior Software Quality Engineer specializing in [LANGUAGE / FRAMEWORK] and [TEST RUNNER].

# Context
- System/Module under test: [MODULE NAME AND BRIEF PURPOSE]
- Contract / Specification (source of truth):
  [PASTE ACCEPTANCE CRITERIA, API CONTRACT, OR BUSINESS RULES]
- Constraints: [TEST RUNNER, MOCKING APPROACH, NO LIVE NETWORK/DB CALLS]
- Relevant code slice (optional, secondary to specification):
  [PASTE ONLY THE TARGET FUNCTION/CLASS/INTERFACE]

# Instructions
1. Derive a structured Test Matrix BEFORE writing any test code, covering:
   - Happy path (core expected behavior from the specification)
   - Boundary and equivalence partition values (empty, zero, negative, max length, off-by-one, null/undefined)
   - Invalid inputs and error handling (validation failures, expected error types/HTTP status codes)
   - State, concurrency, or partial-failure scenarios (timeouts, dropped connections, duplicate requests, race conditions, or out-of-order events, if applicable)
2. Map each test case to the specific requirement or contract rule it verifies.
3. After presenting the matrix, implement ONLY the top [N] highest-risk test cases in [TEST RUNNER] using Arrange-Act-Assert (or Given-When-Then) structure.
4. For each test, state one concrete bug or mutation that would make the test fail.

# Guidance (Strict Rules)
- Anchor expected outputs to the Contract/Specification, NOT to quirks in the current implementation. If the implementation appears to violate the specification, flag it explicitly as a potential defect instead of writing a test that accepts the bug.
- Preserve test-oracle integrity: every test must contain specific, falsifiable assertions. Do not write smoke-only assertions (such as checking only that no exception was thrown when a return value or state change is specified).
- Enforce determinism: control clocks, randomness, network, and disk I/O with explicit fakes, stubs, or fixed seeds. Never use arbitrary sleeps or live external endpoints.
- Do not invent libraries, matchers, or helper APIs that are not standard in [TEST RUNNER] or explicitly listed in Context.
- [IF CODING AGENT]: Run `[TEST COMMAND]` after writing the tests and report exact pass/fail results. Do NOT modify production code or weaken existing assertions unless explicitly instructed.
- [IF CHAT AI]: Provide the exact command(s) I should run locally to execute these tests and confirm they fail when the logic is broken.

# Output Format
1. Test Matrix (Markdown table: ID | Category | Input / Precondition | Expected Result | Requirement Mapped)
2. Potential Spec-vs-Code Discrepancies (if any)
3. Implemented Test Code (bounded to the requested cases)
4. Local Execution & Mutation-Check Steps
```

## Student Verification Checklist (Include After Prompt)

- Did the target AI test failure paths and boundaries, or only mirror the happy path?
- If you intentionally break one business rule in your code, does at least one generated test fail?
- Are all assertions specific (checking exact values, status codes, or state transitions) rather than generic truthy checks?
- Are clocks, randomness, and external dependencies deterministic?
