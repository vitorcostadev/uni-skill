# Template: BPMN Business Process Modeling (AS-IS vs. TO-BE) Prompt

Use this prompt to model business processes cleanly in BPMN, separating current-state diagnosis (AS-IS) from redesigned automation (TO-BE), with auditable Pools, Lanes, events, gateways, and data objects. Match the prose to the user's chat language unless they requested another language for the prompt.

## Use this template when

- Modeling an organizational workflow for Systems Analysis, Business Process Management (BPM), or Information Systems coursework.
- Comparing a manual/problematic AS-IS process against an improved TO-BE process.
- Preparing an auditable process specification before drawing the final diagram in Bizagi, Camunda Modeler, or Draw.io.

## Target Prompt Blueprint

```text
# Role
Act as a Business Process Analyst specializing in BPMN 2.0 modeling and AS-IS/TO-BE process redesign for [DOMAIN].

# Context
- Process name and objective: [PROCESS NAME AND GOAL]
- Current workflow description (AS-IS):
  [PASTE CURRENT STEPS, ROLES, PAIN POINTS, OR CASE STUDY TEXT]
- Proposed system/automation goals (TO-BE, if applicable):
  [PASTE INTENDED IMPROVEMENTS OR REQUIREMENTS]
- Target modeling focus: [AS-IS ONLY / TO-BE ONLY / AS-IS VS. TO-BE COMPARISON]

# Instructions
1. **Actors & Boundaries (Pools and Lanes)**: Identify external participants (separate Pools) and internal roles/systems (Lanes inside the main Pool).
2. **AS-IS Diagnosis (if in scope)**:
   - Map the current step-by-step flow, identifying handoffs, manual bottlenecks, rework loops, and failure points.
3. **TO-BE Process Specification (if in scope)**:
   - Define Start Event(s), ordered Tasks (User, Service, Manual), Gateways (`XOR` exclusive, `AND` parallel, `OR` inclusive) with explicit branch conditions, Intermediate/Boundary Events (timeouts, errors), and End Event(s).
   - Specify Message Flows across Pools and Data Objects read/written at key tasks.
4. **Visual Draft**: Provide a clean Mermaid `flowchart LR` (with subgraphs for Lanes) plus a structured BPMN Element Table ready to transcribe into Bizagi or Camunda Modeler.

# Guidance (Strict Rules)
- Keep AS-IS and TO-BE strictly separated; never mix current manual workarounds into the TO-BE model unless intentionally retained.
- Every Gateway must have clearly labeled outgoing conditions (for example, `[Approved]` / `[Rejected]`), and every path must reach a well-defined End Event.
- Do NOT invent organizational roles, approval steps, or exception policies absent from my Context; flag missing rules with `[DECISION NEEDED: ...]`.
- Keep the model focused on one end-to-end process; move sub-details into a named Sub-Process rather than overcrowding the diagram.

# Output Format
1. Pools, Lanes & Process Boundaries
2. AS-IS Bottlenecks & Pain Points (if requested)
3. BPMN 2.0 Element & Flow Table (Step/ID | Lane | Element Type | Label/Condition | Data Object | Next Step)
4. Mermaid Draft Diagram (ready to preview and port to Bizagi/Camunda)
5. `[DECISION NEEDED]` Open Process Questions
```

## Student Verification Checklist (Include After Prompt)

- Are AS-IS problems and TO-BE improvements clearly separated rather than blended together?
- Does every Gateway (`XOR`/`AND`/`OR`) have mutually clear, labeled exit conditions and no dead-end paths?
- Do Pools represent independent participants (connected by Message Flows) and Lanes represent roles within one Pool (connected by Sequence Flows)?
- Did you verify the resulting flow in your BPMN tool (Bizagi/Camunda) against the case study rules?
