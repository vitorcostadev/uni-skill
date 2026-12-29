#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SKILL_PROFILES } from "../bin/cli.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const SKILLS_DIR = path.join(ROOT, "skills");
const CLI_PATH = path.join(ROOT, "bin", "cli.mjs");
const README_PATH = path.join(ROOT, "README.md");
const EVALS_PATH = path.join(ROOT, "evals", "scenarios.json");

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function parseFrontmatter(rawContent) {
  const normalized = rawContent.replace(/\r\n/g, "\n");
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    return null;
  }

  const frontmatterBlock = match[1];
  const body = match[2];
  const fields = {};

  for (const line of frontmatterBlock.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const sep = trimmed.indexOf(":");
    if (sep === -1) continue;
    const key = trimmed.slice(0, sep).trim();
    let value = trimmed.slice(sep + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    fields[key] = value;
  }

  return { fields, body, lineCount: normalized.split("\n").length };
}

function validateCli() {
  if (!fs.existsSync(CLI_PATH)) {
    fail("Missing CLI entrypoint: bin/cli.mjs");
    return;
  }
  const cliText = fs.readFileSync(CLI_PATH, "utf8").replace(/\r\n/g, "\n");
  if (!cliText.startsWith("#!/usr/bin/env node\n")) {
    fail("bin/cli.mjs must start with `#!/usr/bin/env node`");
  }
}

function validateSkill(skillDirName) {
  const skillPath = path.join(SKILLS_DIR, skillDirName);
  const skillMdPath = path.join(skillPath, "SKILL.md");

  if (!fs.existsSync(skillMdPath)) {
    fail(`[${skillDirName}] Missing SKILL.md`);
    return;
  }

  const content = fs.readFileSync(skillMdPath, "utf8");
  const parsed = parseFrontmatter(content);

  if (!parsed) {
    fail(`[${skillDirName}] SKILL.md is missing valid YAML frontmatter (--- ... ---)`);
    return;
  }

  const { fields, body, lineCount } = parsed;
  const { name, description } = fields;

  if (!name) {
    fail(`[${skillDirName}] Frontmatter missing required field: name`);
  } else {
    if (name !== skillDirName) {
      fail(`[${skillDirName}] Frontmatter name "${name}" does not match folder name "${skillDirName}"`);
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64) {
      fail(`[${skillDirName}] Invalid skill name "${name}" (use lowercase a-z, 0-9, hyphens, max 64 chars)`);
    }
  }

  if (!description) {
    fail(`[${skillDirName}] Frontmatter missing required field: description`);
  } else if (description.length > 1024) {
    fail(`[${skillDirName}] Description exceeds 1024 chars (${description.length})`);
  } else if (description.length > 300) {
    warn(
      `[${skillDirName}] Description is ${description.length} chars (recommended <= 300 chars for Tier 1 context budget)`
    );
  }

  if (!body.trim()) {
    fail(`[${skillDirName}] SKILL.md body is empty`);
  }

  if (lineCount > 500) {
    fail(`[${skillDirName}] SKILL.md exceeds 500 lines (${lineCount} lines)`);
  }

  if (/[—–]/.test(content)) {
    warn(`[${skillDirName}] SKILL.md contains em-dash or en-dash characters; prefer standard hyphens`);
  }

  const referencedFiles = new Set();
  const refMatches = body.matchAll(/references\/([a-zA-Z0-9._-]+\.md)/g);
  for (const m of refMatches) {
    referencedFiles.add(m[1]);
  }

  const refsDir = path.join(skillPath, "references");
  for (const refFile of referencedFiles) {
    const fullRefPath = path.join(refsDir, refFile);
    if (!fs.existsSync(fullRefPath)) {
      fail(`[${skillDirName}] Broken reference in SKILL.md: references/${refFile} does not exist`);
    }
  }

  if (fs.existsSync(refsDir)) {
    const diskFiles = fs
      .readdirSync(refsDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map((entry) => entry.name);

    for (const diskFile of diskFiles) {
      const fullPath = path.join(refsDir, diskFile);
      const refContent = fs.readFileSync(fullPath, "utf8").replace(/\r\n/g, "\n");
      if (!refContent.trim()) {
        fail(`[${skillDirName}] Reference file is empty: references/${diskFile}`);
        continue;
      }
      if (/[—–]/.test(refContent)) {
        warn(
          `[${skillDirName}] references/${diskFile} contains em-dash or en-dash characters; prefer standard hyphens`
        );
      }
      const fenceLines = refContent
        .split("\n")
        .filter((line) => /^\s*```/.test(line)).length;
      if (fenceLines % 2 !== 0) {
        fail(`[${skillDirName}] Unclosed code fence in references/${diskFile}`);
      }
      if (refContent.includes("## Target Prompt Blueprint")) {
        if (!refContent.includes("# Instructions")) {
          fail(
            `[${skillDirName}] Blueprint in references/${diskFile} is missing '# Instructions' section`
          );
        }
        if (!refContent.includes("# Guidance")) {
          fail(
            `[${skillDirName}] Blueprint in references/${diskFile} is missing '# Guidance' section`
          );
        }
      }
      if (!referencedFiles.has(diskFile)) {
        warn(`[${skillDirName}] Orphan reference file not linked in SKILL.md: references/${diskFile}`);
      }
    }
  }
}

function validateArchitectRouting(skillDirs) {
  const architectPath = path.join(SKILLS_DIR, "uni-prompt-architect", "SKILL.md");
  if (!fs.existsSync(architectPath)) {
    fail("Missing orchestrator skill: skills/uni-prompt-architect/SKILL.md");
    return;
  }

  const content = fs.readFileSync(architectPath, "utf8").replace(/\r\n/g, "\n");
  const routingMatch = content.match(/## Routing to Auxiliary Skills\n([\s\S]*?)(?:\n## |\s*$)/);
  if (!routingMatch) {
    fail("[uni-prompt-architect] Missing '## Routing to Auxiliary Skills' section");
    return;
  }

  const routingSection = routingMatch[1];
  for (const dirName of skillDirs) {
    if (dirName === "uni-prompt-architect") continue;
    if (!routingSection.includes(dirName)) {
      fail(`[uni-prompt-architect] Routing section does not cite auxiliary skill: ${dirName}`);
    }
  }
}

function validateCliProfiles(skillDirs) {
  const availableSet = new Set(skillDirs);
  for (const [profileName, members] of Object.entries(SKILL_PROFILES)) {
    if (members === null) continue;
    if (!Array.isArray(members) || members.length === 0) {
      fail(`[cli] Profile "${profileName}" must be a non-empty array or null`);
      continue;
    }
    for (const skillName of members) {
      if (!availableSet.has(skillName)) {
        fail(`[cli] Profile "${profileName}" references unknown skill: ${skillName}`);
      }
    }
  }
}

function validateReadmeSync(skillDirs) {
  if (!fs.existsSync(README_PATH)) {
    fail("Missing README.md");
    return;
  }
  const readmeContent = fs.readFileSync(README_PATH, "utf8");
  for (const dirName of skillDirs) {
    if (!readmeContent.includes(dirName)) {
      fail(`[readme] Skill "${dirName}" is not mentioned in README.md`);
    }
  }
}

function validateEvals(skillDirs) {
  if (!fs.existsSync(EVALS_PATH)) {
    warn("[evals] Missing evals/scenarios.json");
    return;
  }

  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(EVALS_PATH, "utf8"));
  } catch (err) {
    fail(`[evals] Invalid JSON in evals/scenarios.json: ${err.message}`);
    return;
  }

  if (!Array.isArray(parsed.scenarios) || parsed.scenarios.length === 0) {
    fail("[evals] evals/scenarios.json must contain a non-empty scenarios array");
    return;
  }

  const availableSet = new Set(skillDirs);
  const seenIds = new Set();

  for (const scenario of parsed.scenarios) {
    const id = scenario?.id || "(missing id)";
    if (!scenario?.id || typeof scenario.id !== "string") {
      fail("[evals] Scenario missing string field: id");
    } else if (seenIds.has(scenario.id)) {
      fail(`[evals] Duplicate scenario id: ${scenario.id}`);
    } else {
      seenIds.add(scenario.id);
    }

    if (!scenario?.user_prompt || typeof scenario.user_prompt !== "string") {
      fail(`[evals] Scenario "${id}" missing non-empty user_prompt`);
    }

    if (!scenario?.expected_skill || !availableSet.has(scenario.expected_skill)) {
      fail(`[evals] Scenario "${id}" references unknown expected_skill: ${scenario?.expected_skill}`);
    }

    if (!Array.isArray(scenario?.must_include) || scenario.must_include.length === 0) {
      fail(`[evals] Scenario "${id}" must define a non-empty must_include array`);
    }

    if (!Array.isArray(scenario?.must_avoid) || scenario.must_avoid.length === 0) {
      fail(`[evals] Scenario "${id}" must define a non-empty must_avoid array`);
    }
  }
}

function main() {
  validateCli();

  if (!fs.existsSync(SKILLS_DIR)) {
    fail("Missing skills/ directory");
  } else {
    const skillDirs = fs
      .readdirSync(SKILLS_DIR, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();

    if (skillDirs.length === 0) {
      fail("No skill directories found inside skills/");
    }

    for (const dirName of skillDirs) {
      validateSkill(dirName);
    }

    validateArchitectRouting(skillDirs);
    validateCliProfiles(skillDirs);
    validateReadmeSync(skillDirs);
    validateEvals(skillDirs);

    console.log(`Checked ${skillDirs.length} skill(s): ${skillDirs.join(", ")}`);
  }

  if (warnings.length > 0) {
    console.log("\nWarnings:");
    for (const w of warnings) {
      console.log(`  - ${w}`);
    }
  }

  if (errors.length > 0) {
    console.error("\nValidation failed:");
    for (const e of errors) {
      console.error(`  - ${e}`);
    }
    process.exit(1);
  }

  console.log("\nAll skills and CLI checks passed.");
}

main();
