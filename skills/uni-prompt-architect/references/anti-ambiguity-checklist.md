# Reference: Anti-Ambiguity Filter Checklist

Check every prompt against this list before giving it to the student. Vague adjectives can leave the target AI to make assumptions that cannot be tested.

## Vague Terms to Replace

| Vague Term | Why It Fails | Replace With (Concrete Alternative) |
| :--- | :--- | :--- |
| "fast" / "efficient" / "optimized" | No measurable target or bottleneck | Specify time/space complexity target (for example, $O(n \log n)$), latency budget (for example, p95 < 200 ms), or exact metric to measure |
| "clean code" / "best practices" | Subjective and bloated | Name exact rules: function length limit, single responsibility per layer, linter/formatter rules, strict typing |
| "user-friendly" / "intuitive" | Unverifiable UI/CLI behavior | Specify concrete interaction flow, validation error messages, keyboard/CLI ergonomics, or accessibility criteria |
| "secure" | Too broad; AI adds superficial comments | Name specific threats/controls: parameterized queries, input validation schema, authz check per resource, no hardcoded secrets |
| "scalable" | Triggers over-engineering (unneeded microservices/queues) | State realistic academic load assumptions (for example, single node, 100 concurrent users, stateless HTTP API) |
| "thorough tests" / "good coverage" | Produces happy-path-only tests | Require boundary values, invalid inputs, error status codes, deterministic stubs, and at least one failure-mode case per rule |
| "complete" / "everything needed" | Causes scope explosion and hallucinated boilerplate | List exact deliverables and explicitly state what is out of scope |
| "similar to X" / "modern" | Ambiguous architecture and outdated versions | Name exact language version, framework, and architectural pattern (for example, Java 21, Spring Boot 3.x, layered REST API) |

## Pre-Delivery Prompt Audit (5 Quick Checks)

Before showing the prompt to the student, confirm:

1. **Clear Scope Boundary**: Does the prompt explicitly state both what is *in scope* and what is *out of scope*?
2. **Instructions vs. Guidance Split**: Are execution steps separated from strict prohibitions and constraints?
3. **Verifiable Output**: Can the student objectively test or grade whether the target AI followed the prompt?
4. **No Hallucination Trap**: Does the prompt forbid inventing dependencies, APIs, benchmarks, or bibliographic references?
5. **Student Ownership**: Does the prompt require the student to review, run, or decide something rather than blindly copy-pasting the answer?
