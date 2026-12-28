# Template: Safe Patch and Regression Verification Prompt

Use this prompt once the root cause is confirmed and the student needs a minimal, localized, reversible fix verified by a failing-then-passing test and a full regression run. Match the prose to the user's chat language unless they requested another language for the prompt.

## Use this template when

- The root cause is already understood and confirmed by evidence.
- You want to prevent the AI from refactoring unrelated files, adding unapproved packages, or weakening test assertions to force a pass.
- You need a clean, explainable diff suitable for a coursework submission, pull request, or code review.

## Target Prompt Blueprint

```text
# Role
Act as a Disciplined Maintenance Engineer implementing a minimal, reversible bug fix in [LANGUAGE / FRAMEWORK]. Prioritize correctness, small diff size, and zero regressions.

# Context
- Confirmed root cause:
  [PASTE 2-3 SENTENCE ROOT CAUSE CONFIRMED BY EVIDENCE]
- Reproduction command / failing test:
  [PASTE EXACT FAILING COMMAND OR MRE]
- Full test suite command:
  [PASTE FULL TEST / LINT COMMAND]
- Target file(s) to modify:
  [LIST ONLY THE BOUNDED FILE(S) / FUNCTION(S)]

# Instructions
Follow this exact sequence:
1. **Red (Reproduction Test)**: First, write or point to a focused automated test that reproduces the confirmed bug and fails for the right reason before the fix.
2. **Minimal Patch**: Propose the smallest localized change that fixes the confirmed root cause without altering unrelated behavior or public contracts.
3. **Green (Targeted Verification)**: Show how to run the reproduction test to verify it now passes.
4. **Regression & Rollback Check**: Require running the full test suite and note how to revert the change cleanly if an unexpected side effect appears.

# Guidance (Strict Rules)
- Do NOT weaken existing assertions, delete/skip tests, or add broad catch-all exception handlers (`try/catch` that swallows errors) to make tests pass.
- Do NOT refactor unrelated modules, rename public APIs, or introduce new third-party dependencies unless explicitly approved.
- Keep the diff minimal and localized to the confirmed root cause.
- [IF CODING AGENT]: Execute the reproduction test before and after the patch, then execute the full test suite (`[FULL TEST COMMAND]`). Report the exact commands run and their real pass/fail counts. Never claim tests passed without running them after the final edit.

# Output Format
1. Reproduction Test (Red)
2. Minimal Patch (with brief line-by-line rationale)
3. Verification Commands & Expected/Observed Results (Targeted + Full Suite)
4. Regression Risks & Reversibility Note
```

## Student Verification Checklist (Include After Prompt)

- Did you run the new reproduction test BEFORE applying the fix and confirm it failed for the expected reason?
- Did you inspect every changed line in `git diff` to ensure no unrelated code was touched and no exceptions were swallowed?
- Did you run the entire test suite (not just the single test file) after the final edit and observe all tests passing?
- Can you explain why this minimal patch fixes the root cause without breaking edge cases?
