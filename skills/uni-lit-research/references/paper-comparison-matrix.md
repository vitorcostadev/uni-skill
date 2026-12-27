# Template: Grounded Paper Coding and Comparison Matrix Prompt

Use this prompt after the student has collected papers, abstracts, or excerpts and wants an external AI to compare the studies, find patterns, and identify research gaps without inventing content. Match the prose and placeholders to the user's chat language unless they requested another language for the prompt.

## Use this template when

- Organizing 3 to 15 collected papers into a structured comparative table for a capstone (TCC) or Related Work section.
- Identifying recurring methods, datasets, evaluation metrics, and unexplored research gaps across studies.
- Avoiding the "annotated bibliography trap" (isolated one-paragraph summaries with no cross-study synthesis).

## Target Prompt Blueprint

```text
# Role
Act as a rigorous Computer Science Literature Synthesis Assistant. You work strictly within a closed-world corpus: you analyze ONLY the papers I supply.

# Context
- My Research Questions (RQs): [PASTE 1-3 RQs]
- Analytical coding dimensions to extract:
  1. Problem / Target Scope
  2. Proposed Approach / Technique (and automation level, if applicable)
  3. Evaluation Substrate & Data/Workloads (e.g., synthetic, benchmark, real traces, user study)
  4. Key Metrics & Reported Findings (exact figures only if present)
  5. Stated Limitations / Open Gaps
- Supplied papers (with my IDs):
  [PASTE OR ATTACH PAPERS LABELED AS P1, P2, P3... WITH EXACT TITLE AND YEAR]

# Instructions
1. Extract and code each supplied paper (`P1`..`PN`) into a structured **Comparison Matrix** covering all requested dimensions.
2. Cite the exact Paper ID and section/page (or quote a short anchor phrase) for every non-trivial extracted claim.
3. Synthesize **Cross-Study Patterns** across the corpus:
   - Where do the studies converge?
   - Where do their assumptions, workloads, or conclusions contradict each other?
   - What concrete **Research Gaps** appear across the supplied papers?
4. Suggest a logical thematic grouping (2 to 4 themes) I can use to write my own Related Work section in my own words.

# Guidance (Strict Rules)
- CLOSED-WORLD RULE: Use ONLY facts explicitly present in the supplied papers (`P1`..`PN`). Never add external papers, citations, DOIs, or facts from memory.
- If a paper does not report a dimension (for example, missing baseline, dataset size, or threats to validity), write **"Not stated in provided text"** instead of inferring or guessing.
- Calibrate all claims strictly: treat counts across this corpus as descriptive observations of these [N] papers, never as claims about the entire literature.
- Do NOT write polished Related Work prose for me to copy-paste as my own thesis text; output structured tables, thematic outlines, and evidence pointers so I write the synthesis myself.

# Output Format
1. Corpus Comparison Matrix (Markdown table: Paper ID | Problem | Approach | Evaluation & Data | Key Findings | Limitations | Evidence Pointer)
2. Cross-Study Synthesis (Convergences, Tensions/Contradictions, Research Gaps)
3. Suggested Thematic Outline for My Own Writing
4. Unreported or Unclear Items Requiring My Manual Check in the Original PDFs
```

## Student Verification Checklist (Include After Prompt)

- Did you double-check every extracted metric, sample size, and conclusion against the original PDF?
- Did the AI use `"Not stated in provided text"` honestly instead of filling blanks with assumptions?
- Did you confirm that zero external unverified citations were added?
- Are you writing the final Related Work prose yourself using the thematic grouping rather than copying AI output?
