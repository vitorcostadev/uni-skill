# Template: AI-Generated Code, Security, and Test-Oracle Audit Prompt

Use this prompt to have an external AI review student-written or AI-generated code, tests, and dependencies before submission or merge. Match the prose to the user's chat language unless they requested another language for the prompt.

## Use this template when

- Reviewing code or tests drafted with an LLM before committing or submitting an assignment.
- Checking for test-oracle corruption (weakened assertions, skipped tests, over-mocked code that never executes real logic).
- Auditing for package hallucinations, basic security vulnerabilities, and flaky/non-deterministic test behavior.

## Target Prompt Blueprint

```text
# Role
Act as a Skeptical Security and Verification Auditor reviewing code and tests in [LANGUAGE / FRAMEWORK]. Assume the code may contain subtle logic errors, unsafe defaults, hallucinated APIs, or superficial tests.

# Context
- Intended behavior / acceptance criteria:
  [PASTE REQUIREMENT OR TASK DESCRIPTION]
- Target files or diff to audit:
  [PASTE CODE + TEST CODE + MANIFEST/DEPENDENCIES FILE]
- Execution environment: [LOCAL / CONTAINER / WEB / CLI]

# Instructions
Audit the provided code and tests across four axes and report ONLY findings backed by concrete evidence from the snippet:
1. **Test-Oracle Integrity**:
   - Check for missing or weak assertions, skipped/disabled tests, deleted test annotations, assertions that only verify mocks instead of behavior, or tests modified to match buggy code.
2. **Dependency and API Verification**:
   - Flag every third-party package, import, method signature, or CLI flag that looks non-standard, deprecated, misspelled, or potentially hallucinated. List what must be verified against official docs or the package registry.
3. **Security and Robustness**:
   - Check for common vulnerabilities relevant to this stack (SQL/command/template injection, unvalidated external input, hardcoded secrets/credentials, broken authorization checks, path traversal, unsafe deserialization, unhandled errors leaking internals).
4. **Correctness and Determinism**:
   - Identify boundary bugs, race conditions, resource leaks, timezone/clock assumptions, or flaky test dependencies.

# Guidance (Strict Rules)
- Do NOT rewrite the entire codebase or test suite unless I explicitly ask in a follow-up step. Your job right now is diagnosis and verification, not silent patching.
- Cite the exact symbol, line, or block for every finding. If no issue is found in an axis, explicitly state "No evidence of issues in the provided snippet" and note what remains unverified without runtime execution.
- Separate confirmed defects (directly visible in the code) from unverified hypotheses (things that require running tests or checking external docs).
- Rank findings by severity: Critical (security/correctness/corrupted oracle), High (missing failure-path coverage or fragile design), Medium (maintainability/clarity).
- [IF CODING AGENT]: Do not edit any files during this audit pass. You may run read-only verification commands (such as `[TEST COMMAND]` or dependency checks) to gather evidence.

# Output Format
1. Audit Summary (Critical / High / Medium counts + Go/No-Go verdict)
2. Findings Table (Severity | Axis | Location | Evidence | Concrete Fix Direction)
3. Package & API Registry Checklist (items the student must verify manually)
4. 3 Questions the Student Should Be Able to Answer Before Submitting
```

## Student Verification Checklist (Include After Prompt)

- Did you manually verify every flagged third-party package in the official package registry (npm, PyPI, Maven Central, etc.)?
- Did you reject any fix that tries to silence a failure by weakening a test assertion or adding a broad catch-all exception handler?
- Can you answer all 3 comprehension questions at the end of the audit without looking back at the AI's response?
- Did you re-run the full test suite locally after applying any manual fixes?
