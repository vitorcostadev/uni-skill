import { after, describe, it } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const CLI_PATH = path.join(REPO_ROOT, "bin", "cli.mjs");

const ALL_SKILLS = [
  "uni-debug-coach",
  "uni-lit-research",
  "uni-project-bootstrap",
  "uni-prompt-architect",
  "uni-req-modeling",
  "uni-study-reviewer",
  "uni-test-harness",
];

const tempDirs = [];

function makeTempDir(prefix) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

function runCli(args, cwd = REPO_ROOT, extraEnv = {}) {
  try {
    const stdout = execFileSync(process.execPath, [CLI_PATH, ...args], {
      cwd,
      env: { ...process.env, ...extraEnv },
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    return { status: 0, stdout, stderr: "" };
  } catch (err) {
    return {
      status: err.status ?? 1,
      stdout: err.stdout ?? "",
      stderr: err.stderr ?? "",
    };
  }
}

function installedSkillDirs(targetDir) {
  return fs
    .readdirSync(targetDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

describe("uni-prompt-skills CLI", () => {
  after(() => {
    for (const dir of tempDirs) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it("list command outputs all 7 skills and all profiles", () => {
    const result = runCli(["list"]);
    assert.equal(result.status, 0);
    for (const skill of ALL_SKILLS) {
      assert.match(result.stdout, new RegExp(`- ${skill}\\b`));
    }
    for (const profile of ["core", "dev", "research", "tcc", "all"]) {
      assert.match(result.stdout, new RegExp(`- ${profile}:`));
    }
  });

  it("supports --version and -v", () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "package.json"), "utf8"));
    const longFlag = runCli(["--version"]);
    assert.equal(longFlag.status, 0);
    assert.equal(longFlag.stdout.trim(), pkg.version);

    const shortFlag = runCli(["-v"]);
    assert.equal(shortFlag.status, 0);
    assert.equal(shortFlag.stdout.trim(), pkg.version);
  });

  it("init --profile tcc installs exactly the 5 TCC skills", () => {
    const dest = path.join(makeTempDir("uni-tcc-"), "skills");
    const result = runCli(["init", "--dir", dest, "--profile", "tcc", "--force"]);
    assert.equal(result.status, 0);
    assert.deepEqual(installedSkillDirs(dest), [
      "uni-lit-research",
      "uni-project-bootstrap",
      "uni-prompt-architect",
      "uni-req-modeling",
      "uni-study-reviewer",
    ]);
  });

  it("init --target agents installs into .agents/skills", () => {
    const cwd = makeTempDir("uni-agents-");
    const result = runCli(
      ["init", "--target", "agents", "--skills", "uni-prompt-architect", "--force"],
      cwd
    );
    assert.equal(result.status, 0);
    const expectedFile = path.join(cwd, ".agents", "skills", "uni-prompt-architect", "SKILL.md");
    assert.equal(fs.existsSync(expectedFile), true);
  });

  it("init --global installs into the home directory preset", () => {
    const fakeHome = makeTempDir("uni-home-");
    const result = runCli(
      ["init", "--target", "antigravity", "--profile", "core", "--global", "--force"],
      REPO_ROOT,
      { HOME: fakeHome, USERPROFILE: fakeHome }
    );
    assert.equal(result.status, 0);
    const dest = path.join(fakeHome, ".gemini", "config", "skills");
    assert.deepEqual(installedSkillDirs(dest), [
      "uni-project-bootstrap",
      "uni-prompt-architect",
      "uni-study-reviewer",
    ]);
  });

  it("init --dry-run previews installation without writing files", () => {
    const dest = path.join(makeTempDir("uni-dryrun-"), "skills");
    const result = runCli(["init", "--dir", dest, "--profile", "core", "--dry-run"]);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /\[dry-run\] Would install: uni-prompt-architect/);
    assert.equal(fs.existsSync(dest), false);
  });

  it("rejects combining --global with --dir", () => {
    const dest = path.join(makeTempDir("uni-global-conflict-"), "skills");
    const result = runCli(["init", "--global", "--dir", dest, "--profile", "core"]);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /mutually exclusive/);
  });

  it("init --profile core installs exactly the 3 core skills", () => {
    const dest = path.join(makeTempDir("uni-core-"), "skills");
    const result = runCli(["init", "--dir", dest, "--profile", "core", "--force"]);
    assert.equal(result.status, 0);
    assert.deepEqual(installedSkillDirs(dest), [
      "uni-project-bootstrap",
      "uni-prompt-architect",
      "uni-study-reviewer",
    ]);
  });

  it("init --profile dev installs exactly the 6 dev skills", () => {
    const dest = path.join(makeTempDir("uni-dev-"), "skills");
    const result = runCli(["init", "--dir", dest, "--profile", "dev", "--force"]);
    assert.equal(result.status, 0);
    assert.deepEqual(installedSkillDirs(dest), [
      "uni-debug-coach",
      "uni-project-bootstrap",
      "uni-prompt-architect",
      "uni-req-modeling",
      "uni-study-reviewer",
      "uni-test-harness",
    ]);
  });

  it("init --profile research installs exactly the 3 research skills", () => {
    const dest = path.join(makeTempDir("uni-research-"), "skills");
    const result = runCli(["init", "--dir", dest, "--profile", "research", "--force"]);
    assert.equal(result.status, 0);
    assert.deepEqual(installedSkillDirs(dest), [
      "uni-lit-research",
      "uni-prompt-architect",
      "uni-study-reviewer",
    ]);
  });

  it("init --profile all installs all 7 skills", () => {
    const dest = path.join(makeTempDir("uni-all-"), "skills");
    const result = runCli(["init", "--dir", dest, "--profile", "all", "--force"]);
    assert.equal(result.status, 0);
    assert.deepEqual(installedSkillDirs(dest), ALL_SKILLS);
  });

  it("init --target copilot installs into .github/skills", () => {
    const cwd = makeTempDir("uni-copilot-");
    const result = runCli(
      ["init", "--target", "copilot", "--skills", "uni-prompt-architect", "--force"],
      cwd
    );
    assert.equal(result.status, 0);
    const expectedFile = path.join(cwd, ".github", "skills", "uni-prompt-architect", "SKILL.md");
    assert.equal(fs.existsSync(expectedFile), true);
  });

  it("init --target windsurf installs into .windsurf/skills", () => {
    const cwd = makeTempDir("uni-windsurf-");
    const result = runCli(
      ["init", "--target", "windsurf", "--skills", "uni-debug-coach", "--force"],
      cwd
    );
    assert.equal(result.status, 0);
    const expectedFile = path.join(cwd, ".windsurf", "skills", "uni-debug-coach", "SKILL.md");
    assert.equal(fs.existsSync(expectedFile), true);
  });

  it("fails with non-zero exit code and clear error for invalid flags", () => {
    const dest = path.join(makeTempDir("uni-invalid-"), "skills");

    const invalidProfile = runCli(["init", "--dir", dest, "--profile", "invalid", "--force"]);
    assert.notEqual(invalidProfile.status, 0);
    assert.match(invalidProfile.stderr, /Unknown profile "invalid"/);

    const invalidTarget = runCli(["init", "--target", "invalid", "--profile", "core", "--force"]);
    assert.notEqual(invalidTarget.status, 0);
    assert.match(invalidTarget.stderr, /Unknown target "invalid"/);

    const conflictFlags = runCli([
      "init",
      "--dir",
      dest,
      "--profile",
      "core",
      "--skills",
      "uni-debug-coach",
      "--force",
    ]);
    assert.notEqual(conflictFlags.status, 0);
    assert.match(conflictFlags.stderr, /mutually exclusive/);

    const unknownSkill = runCli([
      "init",
      "--dir",
      dest,
      "--skills",
      "nonexistent-skill",
      "--force",
    ]);
    assert.notEqual(unknownSkill.status, 0);
    assert.match(unknownSkill.stderr, /Unknown skill\(s\): nonexistent-skill/);
  });

  it("rejects missing option values, unknown flags, and unexpected positional arguments", () => {
    const missingAtEnd = runCli(["init", "--target"]);
    assert.notEqual(missingAtEnd.status, 0);
    assert.match(missingAtEnd.stderr, /Option "--target" requires a value/);

    const missingBeforeFlag = runCli(["init", "--target", "--force"]);
    assert.notEqual(missingBeforeFlag.status, 0);
    assert.match(missingBeforeFlag.stderr, /Option "--target" requires a value/);

    const emptyEquals = runCli(["init", "--profile="]);
    assert.notEqual(emptyEquals.status, 0);
    assert.match(emptyEquals.stderr, /Option "--profile" requires a value/);

    const unknownFlag = runCli(["init", "--profle", "core"]);
    assert.notEqual(unknownFlag.status, 0);
    assert.match(unknownFlag.stderr, /Unknown option "--profle"/);

    const extraPositional = runCli(["init", "unexpected-arg"]);
    assert.notEqual(extraPositional.status, 0);
    assert.match(extraPositional.stderr, /Unexpected argument "unexpected-arg"/);
  });

  it("supports --option=value syntax", () => {
    const dest = path.join(makeTempDir("uni-equals-"), "skills");
    const result = runCli(["init", `--dir=${dest}`, "--profile=core", "--force"]);
    assert.equal(result.status, 0);
    assert.deepEqual(installedSkillDirs(dest), [
      "uni-project-bootstrap",
      "uni-prompt-architect",
      "uni-study-reviewer",
    ]);
  });
});
