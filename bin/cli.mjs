#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PACKAGE_ROOT = path.resolve(__dirname, "..");
const SKILLS_SOURCE_DIR = path.join(PACKAGE_ROOT, "skills");

const TARGET_PRESETS = {
  agent: ".agent/skills",
  claude: ".claude/skills",
  cursor: ".cursor/skills",
  gemini: ".gemini/skills",
  codex: ".codex/skills",
};

function getAvailableSkills() {
  if (!fs.existsSync(SKILLS_SOURCE_DIR)) {
    return [];
  }
  return fs
    .readdirSync(SKILLS_SOURCE_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function printHelp() {
  console.log(`
uni-prompt-skills - Install university prompt-architect skills

Usage:
  npx uni-prompt-skills init [options]
  npx uni-prompt-skills list
  npx uni-prompt-skills --help

Options:
  --target <preset>   Target tool preset: ${Object.keys(TARGET_PRESETS).join(", ")}
  --dir <path>        Custom destination directory (overrides --target)
  --skills <list>     "all" or comma-separated skill names
  --force             Overwrite existing installed skills without asking
  -h, --help          Show this help message

Examples:
  npx uni-prompt-skills init
  npx uni-prompt-skills init --target cursor --skills all
  npx uni-prompt-skills init --dir .agent/skills --skills uni-prompt-architect,uni-test-harness
`);
}

function parseArgs(argv) {
  const args = {
    command: argv[0] && !argv[0].startsWith("-") ? argv[0] : "init",
    target: null,
    dir: null,
    skills: null,
    force: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "-h" || token === "--help") {
      args.help = true;
    } else if (token === "--force") {
      args.force = true;
    } else if (token === "--target" && argv[i + 1]) {
      args.target = argv[++i];
    } else if (token === "--dir" && argv[i + 1]) {
      args.dir = argv[++i];
    } else if (token === "--skills" && argv[i + 1]) {
      args.skills = argv[++i];
    }
  }

  return args;
}

async function promptForOptions(args, availableSkills) {
  const rl = readline.createInterface({ input, output });
  try {
    let destinationDir = args.dir;

    if (!destinationDir && args.target) {
      if (!TARGET_PRESETS[args.target]) {
        throw new Error(
          `Unknown target "${args.target}". Valid presets: ${Object.keys(TARGET_PRESETS).join(", ")}`
        );
      }
      destinationDir = TARGET_PRESETS[args.target];
    }

    if (!destinationDir) {
      console.log("\nChoose target skills directory:");
      const presetEntries = Object.entries(TARGET_PRESETS);
      presetEntries.forEach(([key, relPath], index) => {
        console.log(`  ${index + 1}. ${key} (${relPath})`);
      });
      console.log(`  ${presetEntries.length + 1}. custom path`);

      const answer = (await rl.question("\nSelection [1]: ")).trim() || "1";
      const choice = Number.parseInt(answer, 10);

      if (choice >= 1 && choice <= presetEntries.length) {
        destinationDir = presetEntries[choice - 1][1];
      } else if (choice === presetEntries.length + 1) {
        const custom = (await rl.question("Enter relative or absolute path: ")).trim();
        if (!custom) {
          throw new Error("Destination path cannot be empty.");
        }
        destinationDir = custom;
      } else if (TARGET_PRESETS[answer]) {
        destinationDir = TARGET_PRESETS[answer];
      } else {
        throw new Error(`Invalid selection: ${answer}`);
      }
    }

    let selectedSkills = availableSkills;
    if (args.skills && args.skills !== "all") {
      selectedSkills = args.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (!args.skills) {
      console.log("\nAvailable skills:");
      availableSkills.forEach((name, idx) => {
        console.log(`  ${idx + 1}. ${name}`);
      });
      const raw = (
        await rl.question('\nInstall which skills? ("all" or comma-separated numbers/names) [all]: ')
      ).trim();

      if (raw && raw.toLowerCase() !== "all") {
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

    const unknown = selectedSkills.filter((s) => !availableSkills.includes(s));
    if (unknown.length > 0) {
      throw new Error(`Unknown skill(s): ${unknown.join(", ")}`);
    }

    return {
      destinationDir: path.resolve(process.cwd(), destinationDir),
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
      console.log(`Installed: ${skillName} -> ${path.relative(process.cwd(), dest) || dest}`);
      installedCount += 1;
    }

    console.log(`\nDone. ${installedCount} skill(s) installed in ${destinationDir}`);
  } finally {
    rl.close();
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    printHelp();
    return;
  }

  if (args.command === "list") {
    const skills = getAvailableSkills();
    console.log("Available skills:\n");
    skills.forEach((skill) => console.log(`- ${skill}`));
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

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});