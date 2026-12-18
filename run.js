#!/usr/bin/env node
const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const [, , taskArg, partArg = "1"] = process.argv;

if (!taskArg) {
  console.error("Usage: npm start -- <task> [part]");
  console.error("  e.g. npm start -- 1 2");
  console.error("       npm start -- 12");
  process.exit(1);
}

const taskDir = path.join(__dirname, `task${taskArg}`);
const partFile = path.join(taskDir, `part${partArg}.js`);

if (!fs.existsSync(taskDir)) {
  console.error(`Task not found: task${taskArg}`);
  process.exit(1);
}

if (!fs.existsSync(partFile)) {
  console.error(`Script not found: task${taskArg}/part${partArg}.js`);
  process.exit(1);
}

const result = spawnSync(process.execPath, [`part${partArg}.js`], {
  cwd: taskDir,
  stdio: "inherit",
});

process.exit(result.status ?? 1);
