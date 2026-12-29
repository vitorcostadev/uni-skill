<!-- markdownlint-disable MD033 MD041 -->
<div align="center">
  <img src="./assets/icon.png" alt="uni-prompt-skills icon" width="128" height="128" />

  <h1>uni-prompt-skills</h1>

  <p>Seven agent skills for IT students: prompt design, requirements modeling, debugging, testing, and research with academic integrity.</p>

  <p>
    <a href="https://github.com/vitorcostadev/uni-skill/actions/workflows/validate.yaml">
      <img src="https://github.com/vitorcostadev/uni-skill/actions/workflows/validate.yaml/badge.svg" alt="Validate Skills Pack" />
    </a>
    <img src="https://img.shields.io/badge/skills-7-38BDF8?style=flat" alt="7 Skills" />
    <img src="https://img.shields.io/badge/node-%3E%3D18-34D399?style=flat" alt="Node >= 18" />
    <a href="./LICENSE">
      <img src="https://img.shields.io/badge/license-MIT-818CF8?style=flat" alt="MIT License" />
    </a>
  </p>
</div>
<!-- markdownlint-enable MD033 MD041 -->

Works with ChatGPT, Gemini, Claude, Cursor, Claude Code, Gemini CLI, GitHub Copilot, Windsurf, and Antigravity.

## ⚙️ How it works

The skill files are written in English, and the agent responds in whatever language you use for explanations, checklists, and generated prompts.

Each skill works in two modes:

- **📝 Prompt Mode** (default when targeting another AI tool): outputs a copy-paste prompt with `# Instructions` separated from `# Guidance`, a short rationale, and a manual verification checklist.
- **⚡ Direct Session Mode** (when you want to work inside your current chat or IDE): runs the same workflow, guardrails, and verification checklist in place.

The skills refuse requests to complete graded assignments, invent references, weaken test assertions, or bypass autograders, and point you to legitimate engineering workflows instead. When a course requires disclosing AI help, you can also generate an Academic AI Usage Declaration.

## 🧭 Included skills

| Skill | What it covers | Templates (`references/`) |
| :--- | :--- | :--- |
| 🎯 [**`uni-prompt-architect`**](./skills/uni-prompt-architect) | Triages requests, debugs weak prompts, replaces vague terms, drafts AI usage declarations, and routes to the other 6 skills. | `prompt-blueprint.md`, `anti-ambiguity-checklist.md`, `ai-usage-declaration.md` |
| 🏗️ [**`uni-project-bootstrap`**](./skills/uni-project-bootstrap) | Frames PoC vs. Prototype vs. MVP scope, writes initial requirements, sets up a lean `AGENTS.md`, and plans incremental Slices. | `poc-vs-mvp-canvas.md`, `requirements-and-stories.md`, `agents-md-template.md`, `slice-prompt-template.md` |
| 📐 [**`uni-req-modeling`**](./skills/uni-req-modeling) | Formalizes EARS requirements, MoSCoW priorities, INVEST stories, ISO/IEC 25010 attributes, BPMN AS-IS/TO-BE flows, and Mermaid/PlantUML diagrams. | `ears-and-moscow-prompt.md`, `bpmn-process-modeling.md`, `diagram-as-code-prompt.md` |
| 🎓 [**`uni-study-reviewer`**](./skills/uni-study-reviewer) | Runs or crafts turn-by-turn Socratic tutoring, read-only Macro/Meso/Micro architecture and code reviews, and exam or defense (banca) simulations. | `socratic-tutor-prompt.md`, `architecture-code-review.md`, `defense-and-exam-prep.md` |
| 📚 [**`uni-lit-research`**](./skills/uni-lit-research) | Builds English Boolean search strings (ACM, IEEE, Scopus, arXiv), closed-world paper comparison matrices, and methodology critiques without fabricating citations. | `search-string-builder.md`, `paper-comparison-matrix.md`, `methodology-critique-prompt.md` |
| 🛡️ [**`uni-test-harness`**](./skills/uni-test-harness) | Designs edge-case and failure-mode test matrices, configures quality gates and architectural fitness checks, and audits code or tests for security flaws and weakened assertions. | `edge-case-test-matrix.md`, `quality-gates-setup.md`, `ai-code-security-audit.md` |
| 🐞 [**`uni-debug-coach`**](./skills/uni-debug-coach) | Isolates Minimal Reproducible Examples (MREs), forms read-only root-cause hypotheses from traces and logs, and plans minimal reversible patches. | `mre-bug-report.md`, `root-cause-hypothesis.md`, `safe-patch-verification.md` |

## 📦 Installation

Requires **Node.js 18** or later.

Run the interactive installer to pick a target tool and profile or individual skills:

```bash
npx github:vitorcostadev/uni-skill init
```

### Profiles (`--profile`)

- **`core`**: `uni-prompt-architect`, `uni-project-bootstrap`, `uni-study-reviewer`
- **`dev`**: `uni-prompt-architect`, `uni-project-bootstrap`, `uni-study-reviewer`, `uni-test-harness`, `uni-debug-coach`, `uni-req-modeling`
- **`research`**: `uni-prompt-architect`, `uni-lit-research`, `uni-study-reviewer`
- **`tcc`**: `uni-prompt-architect`, `uni-lit-research`, `uni-req-modeling`, `uni-project-bootstrap`, `uni-study-reviewer`
- **`all`**: all 7 skills in `skills/`

### Useful flags & examples

Add `--global` (`-g`) to install into your home directory, `--dry-run` to preview without writing files, or `--version` (`-v`) to print the package version.

```bash
# GitHub Copilot + dev profile (project-level)
npx github:vitorcostadev/uni-skill init --target copilot --profile dev

# Universal .agents/skills + TCC profile (global user-level)
npx github:vitorcostadev/uni-skill init --target agents --profile tcc --global

# Antigravity + all skills (preview first with --dry-run)
npx github:vitorcostadev/uni-skill init --target antigravity --profile all --dry-run

# Cursor + specific skills
npx github:vitorcostadev/uni-skill init --target cursor --skills uni-prompt-architect,uni-debug-coach

# List all available skills and profiles
npx github:vitorcostadev/uni-skill list
```

<!-- markdownlint-disable MD033 -->
<details>
<summary>Supported <code>--target</code> presets (project vs. <code>--global</code> paths)</summary>

| Preset | Project path | Global path (`--global`) |
| :--- | :--- | :--- |
| `agents` | `.agents/skills` | `~/.agents/skills` |
| `agent` | `.agent/skills` | `~/.agent/skills` |
| `antigravity` | `.agent/skills` | `~/.gemini/config/skills` |
| `claude` | `.claude/skills` | `~/.claude/skills` |
| `cursor` | `.cursor/skills` | `~/.cursor/skills` |
| `copilot` | `.github/skills` | `~/.copilot/skills` |
| `gemini` | `.gemini/skills` | `~/.gemini/skills` |
| `codex` | `.codex/skills` | `~/.codex/skills` |
| `windsurf` | `.windsurf/skills` | `~/.codeium/windsurf/skills` |

</details>
<!-- markdownlint-enable MD033 -->

## 💬 Quick-start examples

Try one of these prompts after installing, or adapt it to your project:

- **Revise a vague request**: `ChatGPT gave me bloated code after I asked for a clean, fast Spring Boot API. Help me identify what was underspecified and rewrite the request for a book-catalog endpoint.`
- **Scope a project**: `I'm planning a six-week Java and Angular project. Help me decide whether a PoC or MVP fits, then break the work into verifiable slices.`
- **Model requirements & diagrams**: `Turn my library-loan case study into EARS requirements with MoSCoW priorities, a TO-BE BPMN flow table, and a focused Mermaid ER diagram.`
- **Review code**: `Write a read-only prompt for Cursor to review my Node.js payment module at the Macro, Meso, and Micro levels. Do not edit files.`
- **Search the literature**: `Help me build Boolean search strings for ACM Digital Library and IEEE Xplore for my capstone on AI-assisted testing (2022-2026).`
- **Design tests**: `Create a JUnit 5 test matrix for Claude Code that covers edge cases and failure modes without weakening existing assertions.`
- **Debug a failure**: `My FastAPI endpoint throws a 500 error on nested payloads. Help me build a Minimal Reproducible Example and a read-only root-cause investigation prompt.`

## ✅ Local validation

```bash
npm run validate
npm test
```

[evals/scenarios.json](./evals/scenarios.json) holds 12 behavioral scenarios covering routing, boundary cases, dual mode, language adaptation, and academic integrity. `npm run validate` checks its structure.

## 📄 License

[MIT](./LICENSE)
