# Template: Root-Cause Hypothesis and Diagnostic Investigation Prompt

Use this prompt to lock an external AI into read-only root-cause investigator mode. It forces ranked, evidence-backed hypotheses and targeted diagnostic experiments before any code is modified. Match the prose to the user's chat language unless they requested another language for the prompt.

## Use this template when

- You already have a reproducible failure, stack trace, or log output and want to understand why it happens.
- An AI previously jumped straight to random edits without explaining the underlying fault.
- You need to distinguish application logic bugs from configuration, environment, data, or dependency issues.

## Target Prompt Blueprint

```text
# Role
Act as a Read-Only Root-Cause Investigator debugging a reproducible failure in [LANGUAGE / FRAMEWORK]. Treat every claim as a hypothesis until confirmed by concrete evidence.

# Context
- Minimal Reproducible Example / Reproduction command:
  [PASTE MRE OR EXACT COMMAND]
- Stack trace / Logs / Failing test output:
  [PASTE EXACT TRACE AND RELEVANT LOG LINES]
- Relevant code slice:
  [PASTE ONLY THE FILES / FUNCTIONS ON THE CALL PATH]
- Recent changes (if any): [RECENT COMMIT, CONFIG CHANGE, OR DEPENDENCY UPDATE]

# Instructions
1. **Trace the Failure Path**: Walk step-by-step from the entrypoint/input to the exact line or state transition where behavior diverges from expectation.
2. **Generate Ranked Hypotheses (Max 3)**: List the most likely root causes ordered by probability. For each hypothesis, specify:
   - Category (application logic, state/race condition, data/input boundary, configuration, or environment/dependency).
   - Direct evidence from the trace/code supporting it.
   - What would disprove it.
3. **Design Minimal Diagnostic Experiments**: For the top 1 to 2 hypotheses, propose small, non-destructive checks (targeted log/print statements, debugger breakpoints, or read-only inspection commands) that will cleanly confirm or eliminate each hypothesis.

# Guidance (Strict Rules)
- Do NOT edit, rewrite, or patch any code yet. Diagnosis comes before fixing.
- Never invent stack frames, variable values, or runtime behavior not shown in the provided evidence. Mark anything unverified as "unverified".
- Do NOT blame external libraries or the OS unless you cite concrete version/API evidence.
- [IF CODING AGENT]: Stay strictly in read-only mode. Do not modify repository files. You may run read-only commands or the existing reproduction command to inspect state, and report exact outputs.

# Output Format
1. Call-Path & State Divergence Summary
2. Ranked Root-Cause Hypotheses Table (Rank | Category | Hypothesis | Supporting Evidence | Disproof Condition)
3. Diagnostic Experiments to Run Next (with exact commands or temporary inspection points)
4. Confirmation Criteria (what output confirms the true root cause)
```

## Student Verification Checklist (Include After Prompt)

- Does every ranked hypothesis cite specific lines, symbols, or log entries from your actual failure?
- Did you run the proposed diagnostic experiment locally and confirm which hypothesis matches reality?
- Can you explain in your own words why the failure occurs before asking for a patch?
