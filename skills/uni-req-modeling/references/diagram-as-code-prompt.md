# Template: Technical Diagram-as-Code (Mermaid / PlantUML) Prompt

Use this prompt to generate or review one focused technical diagram as code (Class/Domain, Sequence, Entity-Relationship/MER, State, or Component) with valid syntax and explicit traceability to requirements. Match the prose to the user's chat language unless they requested another language for the prompt.

## Use this template when

- Creating UML or database diagrams in Mermaid or PlantUML for coursework, architecture docs, or a capstone (TCC).
- Reviewing an existing diagram-as-code snippet for syntax errors, missing cardinalities, or drift from requirements.
- Ensuring diagrams stay readable and scoped to one domain slice rather than becoming unreadable mega-diagrams.

## Target Prompt Blueprint

```text
# Role
Act as a Software Modeling Architect creating or reviewing a focused [DIAGRAM TYPE: Class / Sequence / ER-MER / State / Component] diagram in [MERMAID / PLANTUML].

# Context
- Traceable requirements / business rules:
  [PASTE RELEVANT FR-XX, BR-XX, OR SCENARIO DESCRIPTION]
- Bounded scope for this diagram: [ONE SPECIFIC WORKFLOW, ENTITY GROUP, OR MODULE]
- Existing code, schema, or draft diagram (optional):
  [PASTE DRAFT OR LEAVE BLANK]

# Instructions
1. **Scope & Element Selection**: List the exact classes, entities, participants, states, or components included in this slice and state what is intentionally excluded.
2. **Traceability Mapping**: Map each key relationship, cardinality, state transition, or message call back to a specific `FR-XX` or `BR-XX` from the Context.
3. **Generate Valid Diagram Code**: Output a single, syntactically valid `[MERMAID / PLANTUML]` code block representing ONLY this bounded scope.
4. **Consistency Check**: Flag any missing cardinalities, ambiguous types, or unstated lifecycle transitions as `[DECISION NEEDED: ...]`.

# Guidance (Strict Rules)
- Produce ONE focused diagram only (aim for readability: avoid cramming unrelated modules or more than ~10-12 core nodes into one view).
- Do NOT invent entities, attributes, methods, or foreign keys that contradict or go beyond the provided requirements; use `[DECISION NEEDED: ...]` for gaps.
- Verify syntax rules for the chosen notation (for example, valid Mermaid `erDiagram` / `classDiagram` / `sequenceDiagram` syntax or valid PlantUML `@startuml ... @enduml` blocks).
- For Sequence Diagrams, include both the main success flow and key alternative/error (`alt` / `opt`) branches tied to business rules.

# Output Format
1. Diagram Scope & Exclusions
2. Traceability Matrix (Diagram Element / Relation | Linked `FR-XX` / `BR-XX`)
3. Diagram-as-Code Block (`mermaid` or `plantuml`)
4. `[DECISION NEEDED]` & Modeling Review Notes
```

## Student Verification Checklist (Include After Prompt)

- Did you render the Mermaid or PlantUML code in an actual viewer (VS Code, GitHub, Mermaid Live, or PlantUML server) to confirm zero syntax errors?
- Can every entity, relationship, cardinality, or message in the diagram be traced back to your requirements or business rules?
- Is the diagram readable at a glance without overlapping lines or unrelated modules?
- Did you resolve every `[DECISION NEEDED]` item before including the diagram in your report?
