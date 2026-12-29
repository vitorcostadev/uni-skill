# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.1.0] - 2026-12-29

### Added
- Dual execution mode (**Prompt Mode** vs. **Direct Session Mode**) across all 7 skills while keeping Academic Integrity Guardrails and verification checklists intact.
- New CLI features in `bin/cli.mjs`: `--global` / `-g` user-level installation presets (`GLOBAL_TARGET_PRESETS`), universal `agents` (`.agents/skills`) target preset, `--dry-run`, `--version` / `-v`, `--option=value` syntax, and the `tcc` profile (`uni-prompt-architect`, `uni-lit-research`, `uni-req-modeling`, `uni-project-bootstrap`, `uni-study-reviewer`).
- Behavioral evaluation suite in `evals/scenarios.json` and `evals/README.md` (12 scenarios covering routing, boundary disambiguation, dual-mode, language adaptation, and adversarial academic-integrity tests), structurally validated by `scripts/validate-skills.mjs`.
- Worked *Before -> Diagnosis -> After* calibration example in `skills/uni-prompt-architect/references/prompt-blueprint.md`.
- Team / group-project parallel-slice coordination guidance in `skills/uni-project-bootstrap/references/slice-prompt-template.md`.

### Changed
- Tightened all 7 `SKILL.md` frontmatter `description` fields to <= 300 chars for Tier 1 context budget efficiency and added `license: MIT` per the `agentskills.io` specification.
- Expanded `scripts/validate-skills.mjs` to validate `references/*.md` (code fences, `# Instructions` / `# Guidance` blueprint sections, em-dash warnings), warn on `description` > 300 chars, and validate `evals/scenarios.json`.
- Expanded `test/cli.test.mjs` to 16 automated tests and updated `.github/workflows/validate.yaml` and `README.md`.

### Fixed
- Hardened `parseArgs` in `bin/cli.mjs` to reject missing option values (including flag-swallowing like `--target --force`), unknown flags, and unexpected positional arguments.
- Fixed minor inconsistencies across skills and references (double bullet in `uni-prompt-architect`, em-dash in `methodology-critique-prompt.md`, plain-text `O(n log n)` in `anti-ambiguity-checklist.md`, consistent `# Instructions` / `# Guidance` notation, and consistent AI Usage Declaration offers).

## [2.0.0] - 2026-12-27

### Added
- New skill `uni-debug-coach` with 3 reference templates (`mre-bug-report.md`, `root-cause-hypothesis.md`, `safe-patch-verification.md`) for Minimal Reproducible Examples, read-only root-cause investigation, and red-to-green minimal patches.
- New skill `uni-req-modeling` with 3 reference templates (`ears-and-moscow-prompt.md`, `bpmn-process-modeling.md`, `diagram-as-code-prompt.md`) for EARS requirements, MoSCoW prioritization, INVEST stories, ISO/IEC 25010 SQuaRE quality attributes, BPMN AS-IS/TO-BE modeling, and Mermaid/PlantUML diagrams-as-code.
- Curated installation profiles (`--profile core`, `dev`, `research`, `all`) and new `--target` presets (`copilot`, `antigravity`, `windsurf`) in `bin/cli.mjs`.
- Automated CLI test suite in `test/cli.test.mjs` using `node:test` with zero external dependencies.
- Automated validation checks in `scripts/validate-skills.mjs` for `uni-prompt-architect` routing integrity, CLI profile integrity, and `README.md` skill coverage.

### Changed
- Updated `uni-prompt-architect` routing table and boundary notes to cover all 6 auxiliary skills.
- Updated `.github/workflows/validate.yaml` to run `npm run validate`, `npm test`, and `--profile` smoke tests.
- Updated `package.json` with `"test": "node --test"` and `"prepublishOnly": "npm run validate && npm test"`.

## [1.0.0] - 2026-12-27

### Added
- Initial release with 5 skills (`uni-prompt-architect`, `uni-project-bootstrap`, `uni-study-reviewer`, `uni-lit-research`, `uni-test-harness`) and 16 reference templates.
- Zero-dependency `npx` CLI installer (`bin/cli.mjs`) supporting `init`, `list`, `--target`, `--dir`, `--skills`, and `--force`.
- Skill structure and reference validator (`scripts/validate-skills.mjs`) and GitHub Actions CI workflow.
