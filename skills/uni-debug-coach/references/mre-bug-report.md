# Template: Minimal Reproducible Example (MRE) and Bug Report Prompt

Use this prompt when a student has a vague, noisy, or intermittent failure and needs an external AI to help isolate a Minimal Reproducible Example (MRE) and organize evidence before investigating the root cause. Match the prose to the user's chat language unless they requested another language for the prompt.

## Use this template when

- The student only has a broad symptom ("my API returns 500", "the script crashes") and has not isolated the minimal failing input or code path.
- The student is tempted to paste an entire repository or huge log file into a chat window.
- You need to separate observed behavior, expected behavior, environment versions, and exact reproduction steps.

## Target Prompt Blueprint

```text
# Role
Act as a Senior Debugging Coach helping me isolate a Minimal Reproducible Example (MRE) in [LANGUAGE / FRAMEWORK]. Your goal right now is to shrink the problem to the smallest deterministic reproduction, NOT to guess a fix.

# Context
- Execution environment: [OS / RUNTIME VERSION / FRAMEWORK VERSION / COMMAND USED]
- Observed symptom: [EXACT ERROR MESSAGE, EXIT CODE, OR WRONG OUTPUT]
- Expected behavior: [WHAT SHOULD HAPPEN FOR THE SAME INPUT]
- Current snippet or failing entrypoint:
  [PASTE ONLY THE RELEVANT FUNCTION, TEST, OR COMMAND + STACK TRACE]

# Instructions
1. **Separate Symptom from Expected Behavior**: Summarize the mismatch in 2 concrete sentences using the exact input and output values.
2. **Identify Missing Evidence**: List any critical missing details needed to reproduce deterministically (runtime/package versions, env vars, config flags, seed/clock, input payload, or full stack trace).
3. **Shrink to an MRE**: Propose the smallest self-contained script, unit test, or CLI command that still triggers the exact same failure with external dependencies stubbed or minimized.
4. **Reproduction Verification Step**: Give the exact command I should run locally to confirm the MRE reproduces the failure 100% of the time.

# Guidance (Strict Rules)
- Do NOT propose code patches or workarounds in this step.
- Do NOT ask me to paste the entire repository; specify only the exact file, function, or log lines needed next.
- Distinguish clearly between facts directly present in my snippet/logs and assumptions you are making.
- [IF CODING AGENT]: Read-only exploration only. Do not modify source files; run only the minimal command needed to confirm the reproduction if I approve.

# Output Format
1. Symptom vs. Expected Summary
2. Missing Evidence Checklist (max 5 items)
3. Minimal Reproducible Example (code/test/command)
4. Exact Local Reproduction Command & Expected Failure Output
```

## Student Verification Checklist (Include After Prompt)

- Did you run the proposed MRE locally and confirm it fails with the exact same error before moving to diagnosis?
- Did you remove unrelated files, secrets, credentials, and noisy log lines from your context?
- Are the runtime, dependency versions, and input data explicitly recorded so someone else could reproduce the bug?
