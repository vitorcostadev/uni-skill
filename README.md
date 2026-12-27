<!-- markdownlint-disable MD033 MD041 -->
<p align="center">
  <img src="./assets/icon.png" alt="uni-prompt-skills icon" width="128" height="128" />
</p>
<!-- markdownlint-enable MD033 -->

# uni-prompt-skills
<!-- markdownlint-enable MD041 -->

Prompt design and verification tools for university students studying IT.

![5 Skills](https://img.shields.io/badge/skills-5-38BDF8?style=flat)
![Node >= 18](https://img.shields.io/badge/node-%3E%3D18-34D399?style=flat)
![MIT License](https://img.shields.io/badge/license-MIT-818CF8?style=flat)

---

This pack contains five modular agent skills for university students studying
IT, computer science, and software engineering. They help students write
structured, verifiable prompts for tools such as ChatGPT, Gemini, Claude,
Cursor, Claude Code, Gemini CLI, and Copilot. The skills support coursework
while respecting academic integrity.

## How the skills work

The skill files are in English. In chat, use the exact language the student
writes or speaks for explanations, checklists, and generated prompts. The
skills decline requests to complete graded assignments, fabricate references,
or bypass autograders, and redirect students to legitimate engineering
workflows.

Each generated prompt separates the task for the target AI from the constraints
it must follow. Every output includes a manual verification checklist and an
optional Academic AI Usage Declaration.

## Included Skills

| Skill | Purpose | Templates (`references/`) |
| :--- | :--- | :--- |
| **`uni-prompt-architect`** | Main orchestrator: triages requests, debugs weak prompts, enforces anti-ambiguity rules, generates AI usage declarations, and routes to auxiliary skills. | `prompt-blueprint.md`, `anti-ambiguity-checklist.md`, `ai-usage-declaration.md` |
| **`uni-project-bootstrap`** | Organizes projects from scratch: PoC vs. Prototype vs. MVP framing, testable requirements, user stories, lean `AGENTS.md`, and incremental Slice prompts. | `poc-vs-mvp-canvas.md`, `requirements-and-stories.md`, `agents-md-template.md`, `slice-prompt-template.md` |
| **`uni-study-reviewer`** | Active-learning prompts: turn-by-turn Socratic tutor, Macro/Meso/Micro architecture and code review (read-only), and exam/defense (banca) simulator. | `socratic-tutor-prompt.md`, `architecture-code-review.md`, `defense-and-exam-prep.md` |
| **`uni-lit-research`** | Academic research prompts: English Boolean search strings (ACM, IEEE, Scopus, arXiv), closed-world paper comparison matrices, and methodology critique with zero citation fabrication. | `search-string-builder.md`, `paper-comparison-matrix.md`, `methodology-critique-prompt.md` |
| **`uni-test-harness`** | Verification prompts: edge-case and failure-mode test matrices, automated quality gates and architectural fitness checks, and security/test-oracle audits. | `edge-case-test-matrix.md`, `quality-gates-setup.md`, `ai-code-security-audit.md` |

## Installation via `npx`

Use Node.js 18 or later.

Run the installer to choose a target tool and skills:

```bash
npx uni-prompt-skills init
```

Or select a target and skills with command-line options:

```bash
# Cursor
npx uni-prompt-skills init --target cursor --skills all

# Claude Code
npx uni-prompt-skills init --target claude --skills all

# Gemini / Generic Agent directory
npx uni-prompt-skills init --target agent --skills all

# Custom path + specific skills
npx uni-prompt-skills init --dir .agent/skills --skills uni-prompt-architect,uni-test-harness
```

To see all available skills:

```bash
npx uni-prompt-skills list
```

## Quick start

After installing the skills, try one of these prompts or adapt it to your
project:

- Revise a vague request: `ChatGPT gave me bloated code after I asked for a clean, fast Spring Boot API. Help me identify what was underspecified and rewrite the request for a book-catalog endpoint.`
- Scope a project: `I'm planning a six-week Java and Angular project. Help me decide whether a PoC or MVP fits, then break the work into verifiable slices.`
- Review code: `Write a read-only prompt for Cursor to review my Node.js payment module at the Macro, Meso, and Micro levels. Do not edit files.`
- Search the literature: `Help me build Boolean search strings for ACM Digital Library and IEEE Xplore for my capstone on AI-assisted testing (2022-2026).`
- Design tests: `Create a JUnit 5 test matrix for Claude Code that covers edge cases and failure modes without weakening existing assertions.`

## Validate locally

```bash
npm run validate
```

## License

[MIT](./LICENSE)
