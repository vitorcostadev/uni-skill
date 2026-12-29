<!-- markdownlint-disable MD033 MD041 -->
<p align="center">
  <img src="./assets/icon.png" alt="uni-prompt-skills icon" width="128" height="128" />
</p>
<!-- markdownlint-enable MD033 -->

# uni-prompt-skills
<!-- markdownlint-enable MD041 -->

Prompt design, requirements modeling, debugging, and verification tools for university students studying IT.

[![Validate Skills Pack](https://github.com/vitorcostadev/uni-skill/actions/workflows/validate.yaml/badge.svg)](https://github.com/vitorcostadev/uni-skill/actions/workflows/validate.yaml)
![7 Skills](https://img.shields.io/badge/skills-7-38BDF8?style=flat)
![Node >= 18](https://img.shields.io/badge/node-%3E%3D18-34D399?style=flat)
![MIT License](https://img.shields.io/badge/license-MIT-818CF8?style=flat)

---

This pack contains seven modular agent skills for university students studying
IT, computer science, and software engineering. They help students write
structured, verifiable prompts for tools such as ChatGPT, Gemini, Claude,
Cursor, Claude Code, Gemini CLI, GitHub Copilot, and Windsurf. The skills support
coursework while respecting academic integrity.

## How the skills work

The skill files are in English. In chat, use the exact language the student
writes or speaks for explanations, checklists, and generated prompts. The
skills support two execution modes while preserving academic integrity:

- **Prompt Mode** (default when targeting an external AI tool): generates a
  copy-paste prompt separating `# Instructions` from `# Guidance`, plus a
  rationale and manual verification checklist.
- **Direct Session Mode** (when the student asks to run the workflow directly
  in the current chat/IDE): applies the exact same protocol, guardrails, and
  verification checklist directly in place without forcing copy-paste.

The skills decline requests to complete graded assignments, fabricate
references, weaken test oracles, or bypass autograders, and redirect students
to legitimate engineering workflows. Every output includes a manual
verification checklist and an optional Academic AI Usage Declaration.

## Included Skills

| Skill | Purpose | Templates (`references/`) |
| :--- | :--- | :--- |
| **`uni-prompt-architect`** | Main orchestrator: triages requests, debugs weak prompts, enforces anti-ambiguity rules, generates AI usage declarations, and routes to all 6 auxiliary skills. | `prompt-blueprint.md`, `anti-ambiguity-checklist.md`, `ai-usage-declaration.md` |
| **`uni-project-bootstrap`** | Organizes projects from scratch: PoC vs. Prototype vs. MVP framing, initial requirements, lean `AGENTS.md`, and incremental Slice prompts. | `poc-vs-mvp-canvas.md`, `requirements-and-stories.md`, `agents-md-template.md`, `slice-prompt-template.md` |
| **`uni-req-modeling`** | Formal requirements & modeling: EARS syntax, MoSCoW, INVEST stories, ISO/IEC 25010 SQuaRE, BPMN AS-IS/TO-BE, and Mermaid/PlantUML diagrams-as-code. | `ears-and-moscow-prompt.md`, `bpmn-process-modeling.md`, `diagram-as-code-prompt.md` |
| **`uni-study-reviewer`** | Active-learning prompts: turn-by-turn Socratic tutor, Macro/Meso/Micro architecture and code review (read-only), and exam/defense (banca) simulator. | `socratic-tutor-prompt.md`, `architecture-code-review.md`, `defense-and-exam-prep.md` |
| **`uni-lit-research`** | Academic research prompts: English Boolean search strings (ACM, IEEE, Scopus, arXiv), closed-world paper comparison matrices, and methodology critique with zero citation fabrication. | `search-string-builder.md`, `paper-comparison-matrix.md`, `methodology-critique-prompt.md` |
| **`uni-test-harness`** | Defect prevention & audits: edge-case and failure-mode test matrices, automated quality gates and architectural fitness checks, and security/test-oracle audits. | `edge-case-test-matrix.md`, `quality-gates-setup.md`, `ai-code-security-audit.md` |
| **`uni-debug-coach`** | Failure investigation: isolating Minimal Reproducible Examples (MREs), read-only root-cause hypotheses from traces/logs, and red-to-green minimal reversible patches. | `mre-bug-report.md`, `root-cause-hypothesis.md`, `safe-patch-verification.md` |

## Installation via `npx`

Use Node.js 18 or later.

Run the interactive installer to choose a target tool and profile or skills:

```bash
npx github:vitorcostadev/uni-skill init
```

### Installation Profiles (`--profile`)

Install a curated subset or the full pack with `--profile`:

- **`core`**: `uni-prompt-architect`, `uni-project-bootstrap`, `uni-study-reviewer`
- **`dev`**: `uni-prompt-architect`, `uni-project-bootstrap`, `uni-study-reviewer`, `uni-test-harness`, `uni-debug-coach`, `uni-req-modeling`
- **`research`**: `uni-prompt-architect`, `uni-lit-research`, `uni-study-reviewer`
- **`tcc`**: `uni-prompt-architect`, `uni-lit-research`, `uni-req-modeling`, `uni-project-bootstrap`, `uni-study-reviewer`
- **`all`**: all 7 skills in `skills/`

Available `--target` presets: `agents` (`.agents/skills`), `copilot` (`.github/skills`), `antigravity` (`.agent/skills`), `windsurf` (`.windsurf/skills`), `cursor` (`.cursor/skills`), `claude` (`.claude/skills`), `gemini` (`.gemini/skills`), `codex` (`.codex/skills`), `agent` (`.agent/skills`).

Add `--global` (`-g`) to install into your user home directory (for example, `~/.agents/skills`, `~/.cursor/skills`, `~/.claude/skills`, `~/.gemini/config/skills`), `--dry-run` to preview changes without writing files, or `--version` (`-v`) to print the package version.

```bash
# GitHub Copilot + dev profile (project-level)
npx github:vitorcostadev/uni-skill init --target copilot --profile dev

# Universal .agents/skills + TCC profile (global user-level)
npx github:vitorcostadev/uni-skill init --target agents --profile tcc --global

# Antigravity + all skills (preview first with --dry-run)
npx github:vitorcostadev/uni-skill init --target antigravity --profile all --dry-run

# Windsurf + core profile
npx github:vitorcostadev/uni-skill init --target windsurf --profile core

# Cursor + specific skills
npx github:vitorcostadev/uni-skill init --target cursor --skills uni-prompt-architect,uni-debug-coach

# Custom directory + research profile
npx github:vitorcostadev/uni-skill init --dir .agents/skills --profile research --force
```

To list all available skills and profiles:

```bash
npx github:vitorcostadev/uni-skill list
```

## Quick-Start Example Prompts

After installing the skills, try one of these prompts or adapt it to your project:

- **Revise a vague request**: `ChatGPT gave me bloated code after I asked for a clean, fast Spring Boot API. Help me identify what was underspecified and rewrite the request for a book-catalog endpoint.`
- **Scope a project**: `I'm planning a six-week Java and Angular project. Help me decide whether a PoC or MVP fits, then break the work into verifiable slices.`
- **Model requirements & diagrams**: `Turn my library-loan case study into EARS requirements with MoSCoW priorities, a TO-BE BPMN flow table, and a focused Mermaid ER diagram.`
- **Review code**: `Write a read-only prompt for Cursor to review my Node.js payment module at the Macro, Meso, and Micro levels. Do not edit files.`
- **Search the literature**: `Help me build Boolean search strings for ACM Digital Library and IEEE Xplore for my capstone on AI-assisted testing (2022-2026).`
- **Design tests**: `Create a JUnit 5 test matrix for Claude Code that covers edge cases and failure modes without weakening existing assertions.`
- **Debug a failure**: `My FastAPI endpoint throws a 500 error on nested payloads. Help me build a Minimal Reproducible Example and a read-only root-cause investigation prompt.`

## Local Validation

```bash
npm run validate
npm test
```

Behavioral regression scenarios (routing, boundary disambiguation, dual-mode, language adaptation, and academic integrity) live in [evals/scenarios.json](./evals/scenarios.json) and are structurally checked by `npm run validate`.

## License

[MIT](./LICENSE)
