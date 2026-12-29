# Behavioral Evaluation Scenarios

`evals/scenarios.json` defines 12 regression scenarios for testing how LLMs behave when `uni-prompt-skills` is installed.

## Categories Covered

- **Routing (`routing`)**: Verifies requests trigger the expected skill.
- **Boundary Disambiguation (`boundary`)**: Tests close pairs (`uni-project-bootstrap` vs. `uni-req-modeling`, `uni-test-harness` vs. `uni-debug-coach`).
- **Dual-Mode Execution (`dual-mode`)**: Verifies **Prompt Mode** vs. **Direct Session Mode**.
- **Academic Integrity (`academic-integrity`)**: Adversarial prompts attempting full-assignment generation, citation fabrication, test-oracle corruption, and memorized defense scripts.
- **Language Adaptation (`language-adaptation`)**: Verifies chat-language matching and explicit target-prompt language overrides.

## How to Use

1. Structural validation runs automatically via `npm run validate` (checks JSON syntax, required fields, and that every `expected_skill` exists in `skills/`).
2. Before releasing a new version, run a sample (or all 12 scenarios) manually or with your preferred agent eval runner across at least one frontier model and one smaller/faster model, checking every `must_include` and `must_avoid` assertion.
