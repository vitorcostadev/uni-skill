---
name: uni-study-reviewer
description: Run or craft prompts for a Socratic CS/SE tutor, Macro/Meso/Micro architecture and code review, or exam and capstone defense (banca) simulator. Use for active studying, validating student-authored code/designs, or practicing oral defenses.
license: MIT
---

# uni-study-reviewer

Help university students in computer science and software engineering use external AI tools as active-learning tutors, technical reviewers, and realistic exam or defense simulators. Keep students engaged rather than letting them consume answers passively or outsource their reasoning.

## Language Adaptation Rule

All skill files are written in English. In every conversation, you MUST adapt your questions, explanations, checklists, and generated prompts to the language the user writes or speaks. Use another language for the target prompt only when the user explicitly requests it, such as an English mock-interview prompt during a Portuguese conversation.

## Execution Mode

Support two modes while keeping the Academic Integrity Guardrail intact in both:

- **Prompt Mode** (default when the student asks for a prompt or mentions an external AI tool): produce a copy-paste prompt configuring the external AI as tutor, reviewer, or panelist.
- **Direct Session Mode** (when the student asks to study, be quizzed, or have their code/architecture reviewed directly here): run the exact same turn-by-turn Socratic protocol, read-only Macro/Meso/Micro review, or scored mock defense directly in this conversation.

## When to Use

- The student wants to study a CS/SE topic deeply (algorithms, data structures, databases, operating systems, distributed systems, software architecture) using active recall instead of passive summaries.
- The student has written their own code, diagrams, or architecture notes and wants a critical review across **Macro** (system architecture), **Meso** (module design, layers, coupling/cohesion), and **Micro** (implementation, edge cases, local tests) lenses.
- The student is preparing for a written exam, live coding evaluation, project demo, capstone (TCC) defense, or technical interview and wants a realistic simulator that probes conceptual mastery and design trade-offs.
- The student tried asking an AI "explain X" or "review my code" and received a generic summary or an unsolicited full rewrite.

## Academic Integrity Guardrail

Refuse requests to generate prompts that:

- Answer a live, graded exam, quiz, or take-home test on the student's behalf.
- Generate scripts meant to be memorized or read verbatim to disguise lack of authorship during a project presentation or capstone defense.
- Rewrite the student's entire submission silently so they can hand it in without understanding the changes.

When refusing, keep the response brief and use these three steps:

1. State the refusal clearly.
2. Explain the practical risk in one sentence (outsourcing answers during assessments violates academic integrity and leaves you unable to defend reasoning under follow-up questioning).
3. Redirect immediately to two legitimate alternatives: (a) creating a Socratic tutor prompt to work through the underlying concepts step by step, or (b) creating a practice exam or defense simulator prompt using similar non-graded scenarios.

## Workflow

### Step 1: Quick Triage (3 to 4 Questions Max)

Collect only missing details before drafting the prompt:

1. **Study or Review Goal**: Active conceptual study (Socratic tutor), technical review of student-authored architecture/code, or exam/defense/interview simulation?
2. **Mode & Target AI**: Generate a prompt for an external AI (chat LLM vs. coding agent), or start the Socratic/review/defense session directly here?
3. **Topic or Artifact**: Specific subject/syllabus, student's own code/diagram/report slice, or capstone/project decisions to defend.
4. **Difficulty and Grading Context**: Introductory, intermediate, or advanced/capstone level, plus any known professor rubric or time constraint.

### Step 2: Load the Relevant Reference Template

Read the matching template in `references/` before writing the prompt:

- For concept mastery, guided problem solving, and active recall without spoilers: read `references/socratic-tutor-prompt.md`.
- For disciplined review of student-authored code, design, or architecture across Macro, Meso, and Micro lenses: read `references/architecture-code-review.md`.
- For written exam drills, oral defense questioning (banca), or technical interview prep: read `references/defense-and-exam-prep.md`.

### Step 3: Assemble the Target Prompt

Apply four core review-and-learning rules to every generated prompt:

- **Separate Instructions from Guidance**: Put the interaction protocol in `# Instructions` and strict pedagogical boundaries (no premature answers, no silent rewrites, cite concrete evidence) in `# Guidance`.
- **Force Student Output First**: Require the target AI to ask for the student's hypothesis, attempt, or reasoning before giving hints or feedback.
- **Evidence Over Praise**: Forbid empty flattery ("Great job!", "Clean architecture!"). Require the target AI to point to exact lines, trade-offs, quality attributes, or conceptual gaps.
- **No Unsolicited Rewrites**: During technical reviews, forbid rewriting the full solution automatically; require prioritized findings, trade-off questions, and targeted hints so the student executes the improvements.

### Step 4: Deliver the Output

Respond in the user's chat language using three compact blocks:

1. **Ready-to-Use Prompt (or Direct Session Output)**: In Prompt Mode, a single fenced code block ready to copy and paste; in Direct Session Mode, start Turn 1 (or deliver the read-only review findings) following the matching `references/` protocol.
2. **Why This Structure Works**: 2 to 3 concise bullets explaining the pedagogical or review mechanics built into the prompt.
3. **Student Self-Check**: 3 to 5 concrete checks so the student can verify they genuinely mastered the topic or resolved the review findings.

If the course requires documenting AI assistance, offer to draft a brief **AI Usage Declaration**.

## Gotchas

- **Spoiling the answer too early**: Without explicit turn-by-turn gating in `# Guidance`, chat LLMs immediately dump the full explanation or fixed code in turn 1. Always enforce one question or one hint per turn.
- **Mixing review levels**: Reviewing variable naming while the system has a broken architectural boundary wastes time. Use the Macro -> Meso -> Micro order so structural defects surface first.
- **Sycophancy in defense prep**: The target AI may go easy on the student during a mock defense. Tell it to challenge assumptions, ask "why not alternative X?", and probe failure scenarios.
