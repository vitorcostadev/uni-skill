# Template: Testable Requirements, Domain Rules, and User Stories Prompt

Use this prompt after framing a project to turn rough features into verifiable specifications: functional requirements, non-functional quality attributes, business rules, and Given-When-Then acceptance criteria. Match the prose and placeholders to the user's chat language unless they requested another language for the prompt.

## Use this template when

- Translating a course case study or project canvas into `docs/01-requirements.md` or `docs/02-data-and-api.md`.
- Eliminating ambiguous wording in requirements before feeding specs to a coding agent.
- Writing user stories with testable acceptance criteria and explicit error/edge cases.

## Target Prompt Blueprint

```text
# Role
Act as a Requirements Engineering Reviewer specializing in testable software specifications for [DOMAIN / STACK].

# Context
- Project summary & actors: [PASTE PROJECT FRAMING CANVAS]
- Required deliverables or grading rubric: [LIST COURSE REQUIREMENTS]
- Scope boundary: Cover ONLY the V1 In-Scope capabilities. Ignore V2/deferred features.
- My initial notes / draft requirements:
  [PASTE STUDENT DRAFT OR BULLET LIST]

# Instructions
1. Review my draft and flag ambiguities, hidden assumptions, or conflicting rules before rewriting.
2. Produce a concise, numbered specification containing:
   - **Functional Requirements (FR-01, FR-02, ...)** using structured, testable phrasing (for example, EARS syntax: "When [trigger], the system shall [observable response]").
   - **Business Rules (BR-01, BR-02, ...)** capturing invariants, calculations, validation limits, and state transitions.
   - **Non-Functional Requirements (NFR-01, ...)** anchored to measurable quality attributes (performance, reliability, security, usability, maintainability) realistic for an academic project.
3. For the top [N] core workflows, write User Stories with:
   - Story format: As a [Actor], I want [Action], so that [Outcome].
   - Acceptance Criteria in Given-When-Then (Gherkin) format covering at least 1 happy path and 2 failure/boundary paths per story.
4. Suggest a clean `docs/` file split (2 to 3 lightweight Markdown files) so future AI sessions only load what they need.

# Guidance (Strict Rules)
- Every requirement must be objectively verifiable by a test or inspection. Reject and rewrite subjective terms ("easy", "fast", "clean", "robust").
- Do NOT invent extra features or domain policies outside my Context. Where a business rule is missing, insert `[DECISION NEEDED: short question]` instead of guessing.
- Keep the specification lean and readable; avoid enterprise bureaucracy or redundant boilerplate.
- Do NOT write implementation code yet.

# Output Format
1. Ambiguities & Missing Decisions Identified
2. Functional Requirements (FR), Business Rules (BR), and Non-Functional Requirements (NFR)
3. User Stories + Given-When-Then Acceptance Criteria
4. Recommended `docs/` Structure
```

## Student Verification Checklist (Include After Prompt)

- Did you resolve every `[DECISION NEEDED]` placeholder yourself before saving the specification?
- Can you map every Functional Requirement and Business Rule to at least one concrete test case?
- Did every User Story include error/boundary criteria rather than only the happy path?
- Are all NFRs realistic and measurable for your course environment?
