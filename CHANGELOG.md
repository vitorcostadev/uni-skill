# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
