# Template: Empirical Methodology and Threats-to-Validity Critique Prompt

Use this prompt to assess a CS/SE paper before relying on its claims in a project, seminar, or capstone (TCC). Match the prose and placeholders to the user's chat language unless they requested another language for the prompt.

## Use this template when

- Preparing a critical paper presentation or seminar critique.
- Checking whether a paper's claimed gains hold up under realistic workloads, fair baselines, and reproducible protocols.
- Designing the Threats to Validity and Evaluation section of the student's own capstone or experiment by learning from strengths and weaknesses in published studies.

## Target Prompt Blueprint

```text
# Role
Act as a demanding ACM/IEEE Software Engineering Program Committee Reviewer evaluating the empirical rigor and reproducibility of a supplied research paper.

# Context
- Why I am reading this paper: [e.g., Seminar critique / Baseline for my capstone / Deciding whether to adopt its technique]
- Supplied paper text / sections:
  [PASTE OR ATTACH PAPER - ESPECIALLY RESEARCH QUESTIONS, METHODOLOGY, EVALUATION SETUP, METRICS, RESULTS, AND THREATS TO VALIDITY]

# Instructions
Critique ONLY the supplied paper across five concrete axes:
1. **Claim-to-Evidence Alignment**:
   - Do the conclusions and abstract stay proportional to what the experiments actually measured, or do they over-claim?
2. **Evaluation Fidelity and Realism**:
   - Inspect the execution substrate (simulation, synthetic benchmark, trace replay, real system, user study), baselines chosen, and whether confounding factors or realistic failure modes were stressed.
3. **Metric and Oracle Validity**:
   - Check whether the metrics truly measure the claimed property (or rely on weak proxies) and whether evaluation oracles could be gamed or biased.
4. **Threats to Validity** (Internal, External, Construct, Conclusion):
   - Compare the threats the authors openly acknowledge against important unmentioned threats visible in their setup.
5. **Reproducibility & Artifact Availability**:
   - Check whether datasets, prompts, scripts, hyperparameters, seeds, or replication packages are documented enough to reproduce the study.

# Guidance (Strict Rules)
- Ground every critique in exact quotes, tables, or section references from the supplied paper. Never invent flaws not supported by the text.
- If a section was omitted from my input (for example, appendix or replication link), mark that axis as **"Partially verifiable from provided excerpt"** and specify what I need to check in the full paper.
- Avoid generic reviewer clichés ("small sample size", "needs more experiments") unless you explain the exact bias or limitation caused in THIS study's context.
- Never cite external papers from memory to contradict the authors unless I explicitly supplied those papers.

# Output Format
1. Methodological Strength Score & 3-Bullet Executive Assessment
2. Five-Axis Critique Table (Axis | Observed Evidence in Paper | Strength or Gap | Impact on Trustworthiness)
3. Unmentioned Threats to Validity (if any, grounded in the setup)
4. 3 Sharp Questions I Can Ask in Seminar or Address in My Own Capstone
```

## Student Verification Checklist (Include After Prompt)

- Did you verify every cited section, table number, or limitation directly in the original paper?
- Can you articulate both one genuine methodological strength and one concrete threat to validity in your own words?
- If the paper links to a replication package (Zenodo, GitHub, arXiv artifact), did you check whether the link is live and actually contains code/data?
