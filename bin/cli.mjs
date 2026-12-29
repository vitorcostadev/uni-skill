#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PACKAGE_ROOT = path.resolve(__dirname, "..");
const SKILLS_SOURCE_DIR = path.join(PACKAGE_ROOT, "skills");
const PACKAGE_JSON = JSON.parse(
  fs.readFileSync(path.join(PACKAGE_ROOT, "package.json"), "utf8")
);
export const PACKAGE_VERSION = PACKAGE_JSON.version;

export const TARGET_PRESETS = {
  agents: ".agents/skills",
  agent: ".agent/skills",
  antigravity: ".agent/skills",
  claude: ".claude/skills",
  cursor: ".cursor/skills",
  copilot: ".github/skills",
  gemini: ".gemini/skills",
  codex: ".codex/skills",
  windsurf: ".windsurf/skills",
};

export const GLOBAL_TARGET_PRESETS = {
  agents: ".agents/skills",
  agent: ".agent/skills",
  antigravity: path.join(".gemini", "config", "skills"),
  claude: ".claude/skills",
  cursor: ".cursor/skills",
  copilot: ".copilot/skills",
  gemini: ".gemini/skills",
  codex: ".codex/skills",
  windsurf: path.join(".codeium", "windsurf", "skills"),
};

export const SKILL_PROFILES = {
  core: ["uni-prompt-architect", "uni-project-bootstrap", "uni-study-reviewer"],
  dev: [
    "uni-prompt-architect",
    "uni-project-bootstrap",
    "uni-study-reviewer",
    "uni-test-harness",
    "uni-debug-coach",
    "uni-req-modeling",
  ],
  research: ["uni-prompt-architect", "uni-lit-research", "uni-study-reviewer"],
  tcc: [
    "uni-prompt-architect",
    "uni-lit-research",
    "uni-req-modeling",
    "uni-project-bootstrap",
    "uni-study-reviewer",
  ],
  all: null,
};

export function getAvailableSkills() {
  if (!fs.existsSync(SKILLS_SOURCE_DIR)) {
    return [];
  }
  return fs
    .readdirSync(SKILLS_SOURCE_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

export function resolveProfileSkills(profileName, availableSkills) {
  if (!Object.hasOwn(SKILL_PROFILES, profileName)) {
    throw new Error(
      `Unknown profile "${profileName}". Valid profiles: ${Object.keys(SKILL_PROFILES).join(", ")}`
    );
  }
  const configured = SKILL_PROFILES[profileName];
  if (configured === null) {
    return [...availableSkills];
  }
  return [...configured];
}

function printHelp() {
  console.log(`
uni-prompt-skills v${PACKAGE_VERSION} - Install university prompt-architect skills

Usage:
  npx github:vitorcostadev/uni-skill init [options]
  npx github:vitorcostadev/uni-skill list
  npx github:vitorcostadev/uni-skill --version
  npx github:vitorcostadev/uni-skill --help

Options:
  --target <preset>   Target tool preset: ${Object.keys(TARGET_PRESETS).join(", ")}
  -g, --global        Install into the user's home skills directory for the chosen --target
  --dir <path>        Custom destination directory (overrides --target; mutually exclusive with --global)
  --profile <name>    Install a curated profile: ${Object.keys(SKILL_PROFILES).join(", ")}
  --skills <list>     "all" or comma-separated skill names (mutually exclusive with --profile)
  --dry-run           Preview what would be installed without writing any files
  --force             Overwrite existing installed skills without asking
  -v, --version       Show package version
  -h, --help          Show this help message

Examples:
  npx github:vitorcostadev/uni-skill init
  npx github:vitorcostadev/uni-skill init --target cursor --profile dev
  npx github:vitorcostadev/uni-skill init --target agents --profile tcc --global
  npx github:vitorcostadev/uni-skill init --target copilot --profile core --dry-run
  npx github:vitorcostadev/uni-skill init --dir .agents/skills --skills uni-prompt-architect,uni-test-harness
`);
}

const VALUE_OPTIONS = new Set(["--target", "--dir", "--profile", "--skills"]);

export function parseArgs(argv) {
  const args = {
    command: "init",
    target: null,
    dir: null,
    profile: null,
    skills: null,
    global: false,
    dryRun: false,
    force: false,
    version: false,
    help: false,
  };

  let commandSet = false;

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];

    if (token === "-h" || token === "--help") {
      args.help = true;
      continue;
    }

    if (token === "-v" || token === "--version") {
      args.version = true;
      continue;
    }

    if (token === "-g" || token === "--global") {
      args.global = true;
      continue;
    }

    if (token === "--dry-run") {
      args.dryRun = true;
      continue;
    }

    if (token === "--force") {
      args.force = true;
      continue;
    }

    if (token.startsWith("--") && token.includes("=")) {
      const eqIndex = token.indexOf("=");
      const flag = token.slice(0, eqIndex);
      const value = token.slice(eqIndex + 1);
      if (!VALUE_OPTIONS.has(flag)) {
        throw new Error(`Unknown option "${flag}". Run with --help to see valid options.`);
      }
      if (!value) {
        throw new Error(`Option "${flag}" requires a value.`);
      }
      args[flag.slice(2)] = value;
      continue;
    }

    if (VALUE_OPTIONS.has(token)) {
      const next = argv[i + 1];
      if (!next || next.startsWith("-")) {
        throw new Error(`Option "${token}" requires a value.`);
      }
      args[token.slice(2)] = next;
      i += 1;
      continue;
    }

    if (token.startsWith("-")) {
      throw new Error(`Unknown option "${token}". Run with --help to see valid options.`);
    }

    if (!commandSet) {
      args.command = token;
      commandSet = true;
      continue;
    }

    throw new Error(`Unexpected argument "${token}". Run with --help to see usage.`);
  }

  return args;
}

async function promptForOptions(args, availableSkills) {
  if (args.profile && args.skills) {
    throw new Error(
      'Options "--profile" and "--skills" are mutually exclusive. Use either --profile or --skills.'
    );
  }

  if (args.global && args.dir) {
    throw new Error(
      'Options "--global" and "--dir" are mutually exclusive. Use --global with --target, or pass a custom path via --dir.'
    );
  }

  const presetMap = args.global ? GLOBAL_TARGET_PRESETS : TARGET_PRESETS;
  const baseDir = args.global ? os.homedir() : process.cwd();

  const rl = readline.createInterface({ input, output });
  try {
    let destinationDir = args.dir;

    if (!destinationDir && args.target) {
      if (!Object.hasOwn(presetMap, args.target)) {
        throw new Error(
          `Unknown target "${args.target}". Valid presets: ${Object.keys(presetMap).join(", ")}`
        );
      }
      destinationDir = presetMap[args.target];
    }

    if (!destinationDir) {
      const scopeLabel = args.global ? "global (~)" : "project";
      console.log(`\nChoose ${scopeLabel} target skills directory:`);
      const presetEntries = Object.entries(presetMap);
      presetEntries.forEach(([key, relPath], index) => {
        const displayPath = args.global ? `~/${relPath.replace(/\\/g, "/")}` : relPath;
        console.log(`  ${index + 1}. ${key} (${displayPath})`);
      });
      if (!args.global) {
        console.log(`  ${presetEntries.length + 1}. custom path`);
      }

      const answer = (await rl.question("\nSelection [1]: ")).trim() || "1";
      const choice = Number.parseInt(answer, 10);

      if (choice >= 1 && choice <= presetEntries.length) {
        destinationDir = presetEntries[choice - 1][1];
      } else if (!args.global && choice === presetEntries.length + 1) {
        const custom = (await rl.question("Enter relative or absolute path: ")).trim();
        if (!custom) {
          throw new Error("Destination path cannot be empty.");
        }
        destinationDir = custom;
      } else if (Object.hasOwn(presetMap, answer)) {
        destinationDir = presetMap[answer];
      } else {
        throw new Error(`Invalid selection: ${answer}`);
      }
    }

    let selectedSkills = availableSkills;
    if (args.profile) {
      selectedSkills = resolveProfileSkills(args.profile, availableSkills);
    } else if (args.skills && args.skills !== "all") {
      selectedSkills = args.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (!args.skills) {
      console.log("\nAvailable profiles:");
      for (const [profileName, list] of Object.entries(SKILL_PROFILES)) {
        const desc = list === null ? "all skills" : list.join(", ");
        console.log(`  - ${profileName}: ${desc}`);
      }

      console.log("\nAvailable skills:");
      availableSkills.forEach((name, idx) => {
        console.log(`  ${idx + 1}. ${name}`);
      });
      const raw = (
        await rl.question(
          '\nInstall which profile or skills? (profile name, "all", or comma-separated numbers/names) [all]: '
        )
      ).trim();

      if (raw && raw.toLowerCase() !== "all") {
        const normalized = raw.toLowerCase();
        if (Object.hasOwn(SKILL_PROFILES, normalized)) {
          selectedSkills = resolveProfileSkills(normalized, availableSkills);
        } else {
          selectedSkills = raw
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
            .map((item) => {
              const num = Number.parseInt(item, 10);
              if (!Number.isNaN(num) && num >= 1 && num <= availableSkills.length) {
                return availableSkills[num - 1];
              }
              return item;
            });
        }
      }
    }

    const unknown = selectedSkills.filter((s) => !availableSkills.includes(s));
    if (unknown.length > 0) {
      throw new Error(`Unknown skill(s): ${unknown.join(", ")}`);
    }

    return {
      destinationDir: path.resolve(baseDir, destinationDir),
      selectedSkills: [...new Set(selectedSkills)],
      rl,
    };
  } catch (err) {
    rl.close();
    throw err;
  }
}

async function runInit(args) {
  const availableSkills = getAvailableSkills();
  if (availableSkills.length === 0) {
    console.error("No skills found in package.");
    process.exit(1);
  }

  const { destinationDir, selectedSkills, rl } = await promptForOptions(args, availableSkills);

  try {
    if (args.dryRun) {
      console.log(`[dry-run] Target directory: ${destinationDir}`);
      for (const skillName of selectedSkills) {
        const dest = path.join(destinationDir, skillName);
        if (fs.existsSync(dest)) {
          const action = args.force
            ? "Would overwrite"
            : "Exists (would prompt to overwrite)";
          console.log(`[dry-run] ${action}: ${skillName} -> ${dest}`);
        } else {
          console.log(`[dry-run] Would install: ${skillName} -> ${dest}`);
        }
      }
      console.log(
        `\n[dry-run] No files were modified. ${selectedSkills.length} skill(s) planned for ${destinationDir}`
      );
      return;
    }

    fs.mkdirSync(destinationDir, { recursive: true });

    let installedCount = 0;
    for (const skillName of selectedSkills) {
      const src = path.join(SKILLS_SOURCE_DIR, skillName);
      const dest = path.join(destinationDir, skillName);

      if (fs.existsSync(dest) && !args.force) {
        const confirm = (
          await rl.question(`Skill "${skillName}" already exists at ${dest}. Overwrite? [y/N]: `)
        )
          .trim()
          .toLowerCase();
        if (confirm !== "y" && confirm !== "yes") {
          console.log(`Skipped: ${skillName}`);
          continue;
        }
        fs.rmSync(dest, { recursive: true, force: true });
      } else if (fs.existsSync(dest) && args.force) {
        fs.rmSync(dest, { recursive: true, force: true });
      }

      fs.cpSync(src, dest, { recursive: true });
      const displayDest = args.global ? dest : path.relative(process.cwd(), dest) || dest;
      console.log(`Installed: ${skillName} -> ${displayDest}`);
      installedCount += 1;
    }

    console.log(`\nDone. ${installedCount} skill(s) installed in ${destinationDir}`);
  } finally {
    rl.close();
  }
}

function runList() {
  const skills = getAvailableSkills();
  console.log("Available skills:\n");
  skills.forEach((skill) => console.log(`- ${skill}`));

  console.log("\nAvailable profiles:\n");
  for (const [profileName, list] of Object.entries(SKILL_PROFILES)) {
    const members = list === null ? skills : list;
    console.log(`- ${profileName}: ${members.join(", ")}`);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    printHelp();
    return;
  }

  if (args.version) {
    console.log(PACKAGE_VERSION);
    return;
  }

  if (args.command === "list") {
    runList();
    return;
  }

  if (args.command === "init") {
    await runInit(args);
    return;
  }

  console.error(`Unknown command: ${args.command}`);
  printHelp();
  process.exit(1);
}

const isDirectExecution =
  process.argv[1] &&
  fs.realpathSync(path.resolve(process.argv[1])) === fs.realpathSync(__filename);

if (isDirectExecution) {
  main().catch((err) => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  });
}
