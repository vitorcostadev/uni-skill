# Template: Project Framing Prompt (PoC vs. Prototype vs. MVP)

Use this prompt before coding to choose a delivery type, set scope boundaries, and identify risks for a university project. Match the prose and placeholders to the user's chat language unless they requested another language for the prompt.

## Delivery Type Decision Matrix

| Type | Primary Purpose | Success Criterion | Engineering Rigor |
| :--- | :--- | :--- | :--- |
| **PoC (Proof of Concept)** | Validate one technical hypothesis or risky integration | Measurable pass/fail threshold (for example, latency, accuracy, feasibility) | Minimal code, isolated experiment, disposable by default |
| **Prototype** | Validate user flow, UI, or ambiguous requirements with stakeholders/professor | Concrete feedback on workflows and missing rules | Fast iteration on interface/mocks; architecture is explicitly throwaway |
| **Incremental MVP** | Deliver a working, modular system satisfying core grading/product requirements | Passing automated tests + verifiable acceptance criteria per Slice | Clean separation of concerns, reproducible build, versioned docs and tests |

## Target Prompt Blueprint

```text
# Role
Act as a Software Engineering Mentor helping me frame a university project before any code is written.

# Context
- Course / Discipline: [COURSE NAME AND LEVEL]
- Raw project idea or brief:
  [PASTE PROFESSOR BRIEF OR 3-5 SENTENCE IDEA]
- Constraints: [TEAM SIZE, DEADLINE, REQUIRED STACK OR RESTRICTIONS]
- Suspected delivery type: [POC / PROTOTYPE / INCREMENTAL MVP / UNSURE]

# Instructions
1. Recommend whether this project should start as a PoC, Prototype, or Incremental MVP, and justify why in 3 bullets.
2. Fill a concise Project Framing Canvas with:
   - Problem Statement (2 sentences max)
   - Target Actors / Stakeholders (roles, not generic "users")
   - Core In-Scope Capabilities (maximum 5 items for V1)
   - Explicit Out-of-Scope Items (at least 5 tempting features we must defer)
   - Top 3 Technical or Academic Risks + concrete mitigation for each
   - Primary Success Metric (for PoC: quantitative cut-off; for MVP: core end-to-end scenario)
3. Propose a numbered sequence of 4 to 6 small, testable Slices (from Slice 1 foundation to final milestone).
4. List up to 4 clarifying questions I must answer before moving to requirements and architecture.

# Guidance (Strict Rules)
- Do NOT write application code, database schemas, or boilerplate files yet.
- Challenge scope creep aggressively: if the brief exceeds what [TEAM SIZE] can realistically build and test by [DEADLINE], explicitly cut secondary features into a "Future / V2" list.
- Replace vague terms ("fast", "scalable", "intuitive") with observable, testable criteria.
- Do not invent course rules or professor requirements not present in Context; flag unknowns explicitly.

# Output Format
1. Delivery Type Recommendation
2. Project Framing Canvas (structured bullets or compact table)
3. Proposed Slice Roadmap (table: Slice | Goal | Main Deliverable | How to Verify)
4. Clarifying Questions for Me to Decide
```

## Student Verification Checklist (Include After Prompt)

- Does the Out-of-Scope list clearly protect you from over-engineering (for example, avoiding microservices, complex auth, or unneeded cloud infra)?
- Can you realistically finish, test, and explain every item in the Slice Roadmap before your deadline?
- Did you answer all clarifying questions with your own decisions before moving to requirements?
