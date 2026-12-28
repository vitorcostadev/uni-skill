# Template: EARS Requirements, MoSCoW Prioritization, and INVEST Stories Prompt

Use this prompt to transform raw case studies or domain notes into formal, testable requirements using EARS syntax, MoSCoW prioritization, ISO/IEC 25010 SQuaRE quality attributes, and INVEST user stories / Use Case 2.0 slices. Match the prose to the user's chat language unless they requested another language for the prompt.

## Use this template when

- Converting an unstructured course case study or interview notes into a formal Software Requirements Specification (SRS).
- Rewriting vague requirements into verifiable EARS statements and measurable ISO/IEC 25010 quality attributes.
- Breaking large features into INVEST user stories or Use Case 2.0 slices with Given-When-Then acceptance criteria.

## Target Prompt Blueprint

```text
# Role
Act as a Senior Requirements Engineer specializing in formal software specifications for [DOMAIN / COURSE CONTEXT].

# Context
- Case study / problem statement:
  [PASTE CASE STUDY OR DOMAIN NOTES]
- Key actors / stakeholders: [LIST ACTORS]
- Course rubric or deliverable constraints: [LIST CONSTRAINTS OR STANDARDS]
- Scope boundary: Include ONLY the core scope described above.

# Instructions
1. **Gap & Ambiguity Audit**: Before writing requirements, list every missing business rule, unclear boundary, or conflicting statement as `[DECISION NEEDED: concise question]`.
2. **Functional Requirements (EARS Syntax)**: Write numbered requirements (`FR-01`, `FR-02`, ...) classified by EARS pattern:
   - Ubiquitous: `The [system] shall [response].`
   - Event-driven: `When [trigger], the [system] shall [response].`
   - State-driven: `While [state], the [system] shall [response].`
   - Unwanted behavior: `If [unwanted condition], then the [system] shall [response].`
   - Optional: `Where [feature is included], the [system] shall [response].`
3. **MoSCoW Prioritization & Traceability**: Tag every `FR` as `Must`, `Should`, `Could`, or `Won't (this release)` with a 1-line rationale tied to actor value.
4. **Non-Functional Requirements (ISO/IEC 25010 SQuaRE)**: Define numbered `NFR-01`, `NFR-02`, ... mapped to specific SQuaRE characteristics (for example, Performance Efficiency, Security, Reliability, Maintainability, Usability) with measurable thresholds and verification methods.
5. **User Stories (INVEST) / Use Case 2.0 Slices**: For the top [N] `Must` capabilities, write:
   - Story (`US-01`, ...) checked against INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable) and linked to `FR-XX`.
   - Given-When-Then acceptance criteria (at least 1 happy path and 2 failure/boundary paths).

# Guidance (Strict Rules)
- Do NOT invent business rules, fees, roles, or retention policies not present in my Context. Insert `[DECISION NEEDED: ...]` wherever a domain decision is missing.
- Reject subjective words ("fast", "intuitive", "robust", "secure") unless paired with an observable metric or test condition.
- Keep requirement IDs consistent across all sections so every story and NFR is traceable.
- Do NOT write application code.

# Output Format
1. `[DECISION NEEDED]` & Ambiguity List
2. Functional Requirements Table (ID | EARS Pattern | Requirement Statement | MoSCoW | Rationale)
3. Non-Functional Requirements Table (ID | ISO/IEC 25010 Characteristic | Measurable Target | Verification Method)
4. INVEST User Stories + Given-When-Then Acceptance Criteria (with `FR-XX` links)
```

## Student Verification Checklist (Include After Prompt)

- Did you resolve every `[DECISION NEEDED]` placeholder yourself based on your case study or professor's rules?
- Does every Functional Requirement strictly follow one of the five EARS patterns without vague adjectives?
- Are your MoSCoW priorities balanced (not everything marked as `Must`)?
- Does every ISO/IEC 25010 NFR state a concrete, testable metric and how it will be verified?
