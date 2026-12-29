---
name: uni-req-modeling
description: Formalize requirements and domain models using EARS syntax, MoSCoW, INVEST stories, ISO/IEC 25010, BPMN AS-IS/TO-BE, and Mermaid/PlantUML diagrams. Use for requirements engineering, process modeling, or traceable UML/ER diagrams.
license: MIT
---

# uni-req-modeling

Help university students in computer science, software engineering, and information systems turn rough case studies or domain notes into rigorous, traceable requirements specifications, process models, and technical diagrams-as-code.

## Language Adaptation Rule

All skill files are written in English. In every conversation, you MUST adapt your questions, explanations, checklists, and generated prompts to the language the user writes or speaks. Use another language for the target prompt only when the user explicitly requests it, such as an English prompt during a Portuguese conversation.

## Execution Mode

Support two modes while keeping the Academic Integrity Guardrail intact in both:

- **Prompt Mode** (default when the student asks for a prompt or mentions an external AI tool): deliver a copy-paste prompt built from the matching `references/` template, rationale, and verification checklist.
- **Direct Session Mode** (when the student asks to structure requirements, BPMN tables, or a focused diagram directly here): apply the exact same EARS/MoSCoW/BPMN/diagram rules, `[DECISION NEEDED]` markers, and traceability requirements directly in this conversation.

## When to Use (and Boundary with `uni-project-bootstrap`)

- `uni-req-modeling` focuses on **formal requirements engineering and modeling**: EARS syntax, MoSCoW prioritization, INVEST user stories, Use Case 2.0 slices, ISO/IEC 25010 SQuaRE quality attributes, BPMN AS-IS/TO-BE process modeling, UML/ER diagrams-as-code, and traceability.
- `uni-project-bootstrap` focuses on **framing and initiating a project**: PoC vs. Prototype vs. MVP decisions, lean `AGENTS.md` setup, and slicing code implementation.
- Use `uni-req-modeling` when the student needs formal artifacts for Requirements Engineering, Software Modeling, Systems Analysis, Database Design, or Capstone (TCC) documentation.

## Academic Integrity Guardrail

Refuse requests to generate prompts that:

- Produce an entire graded requirements specification, modeling deliverable, or capstone chapter without the student's domain decisions and review.
- Fabricate business rules, stakeholder interviews, or institutional policies not present in the student's case study or notes.

When refusing, keep the response brief and use these three steps:

1. State the refusal clearly without lecturing.
2. Explain the practical engineering and academic risk in one sentence (ungrounded specifications invent false domain rules, break downstream architecture, and fail grading or oral defense).
3. Redirect immediately to two valid alternatives: (a) building a prompt that structures the student's raw case study into EARS/MoSCoW with explicit `[DECISION NEEDED]` gaps for the student to resolve, or (b) building a prompt to review and refine one specific diagram or process model the student drafted.

## Workflow

### Step 1: Quick Triage (3 to 4 Questions Max)

Collect only what is missing before drafting the prompt:

1. **Mode & Target AI**: Generate a prompt for an external AI (chat LLM vs. coding agent), or run the modeling pass directly in this session?
2. **Modeling Artifact**: EARS + MoSCoW + INVEST requirements, BPMN AS-IS/TO-BE process model, or a specific diagram-as-code (Class, Sequence, ER/MER, State, or Component in Mermaid/PlantUML).
3. **Source Material**: Course case study, stakeholder/domain notes, existing draft, or requirement IDs to trace against.
4. **Notation and Constraints**: Required standard (EARS, ISO/IEC 25010, BPMN 2.0, Mermaid, or PlantUML) and course rubric limits.

### Step 2: Load the Relevant Reference Template

Read the matching template in `references/` before writing the prompt:

- For formal requirements (EARS), MoSCoW prioritization, ISO/IEC 25010 SQuaRE quality attributes, and INVEST / Use Case 2.0 slices: read `references/ears-and-moscow-prompt.md`.
- For BPMN business process modeling (AS-IS vs. TO-BE, bottlenecks, Pools/Lanes, gateways, and auditable flow tables): read `references/bpmn-process-modeling.md`.
- For technical diagrams-as-code (Mermaid or PlantUML for Class/Domain, Sequence, ER/MER, State, or Component diagrams): read `references/diagram-as-code-prompt.md`.

### Step 3: Assemble the Target Prompt

Structure every generated prompt with an explicit separation between **# Instructions** (what the target AI must execute) and **# Guidance** (strict constraints it must obey):

- **Role and Scope**: Lock the target AI to one modeling discipline and one bounded artifact per prompt.
- **Minimal Context**: Include only the relevant case-study slice, domain rules, and target notation.
- **Anti-Ambiguity Filter**: Ban vague terms ("user-friendly", "fast", "secure", "scalable") unless mapped to measurable ISO/IEC 25010 SQuaRE criteria.
- **Mandatory Guardrails**:
  - **No Invented Domain Rules**: Require `[DECISION NEEDED: short question]` whenever business rules, edge cases, or cardinalities are missing.
  - **Explicit Traceability**: Require IDs (FR-01, BR-01, NFR-01) linking requirements, process steps, and diagram elements.
  - **One Focused Diagram**: Forbid mega-diagrams; keep each diagram readable and scoped to one workflow or bounded domain slice.

### Step 4: Deliver the Prompt and Verification Checklist

Present the final output in the user's chat language with three compact blocks:

1. **Ready-to-Use Prompt (or Direct Modeling Output)**: In Prompt Mode, a single fenced code block ready to copy and paste; in Direct Session Mode, the bounded requirements/process/diagram output with `[DECISION NEEDED]` gaps preserved.
2. **Why This Structure Works**: 2 to 3 concise bullets explaining the modeling choices (ambiguity elimination, traceability, bounded scope).
3. **Student Verification Checklist**: 3 to 5 concrete checks the student must perform manually (resolving `[DECISION NEEDED]` items, verifying syntax rendering, checking requirement-to-model traceability).

If the course requires documenting AI assistance, offer to draft a brief **AI Usage Declaration**.

## Gotchas

- **Ambiguous, untestable requirements**: Prose paragraphs hide missing triggers and error states. Always enforce EARS patterns and measurable acceptance criteria.
- **Confusing AS-IS with TO-BE**: Students often mix current manual pain points with future automated steps in one BPMN model. Always separate AS-IS diagnosis from TO-BE redesign.
- **Unreadable mega-diagrams**: Cramming 25 classes or 15 use cases into a single diagram destroys clarity. Split by bounded context or one scenario per diagram.
- **Disconnected models**: Diagrams that invent entities or attributes absent from the requirements specification create architectural drift. Always enforce requirement ID traceability.
