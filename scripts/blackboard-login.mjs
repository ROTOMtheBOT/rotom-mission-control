#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { chromium } from "playwright";

const baseUrl = process.env.BLACKBOARD_BASE_URL;
if (!baseUrl) {
  console.error("Missing BLACKBOARD_BASE_URL in environment.");
  process.exit(1);
}

const profileDir = process.env.BLACKBOARD_PROFILE_DIR || path.join(os.homedir(), ".config", "rotom", "blackboard-profile");
const storageStatePath = process.env.BLACKBOARD_STORAGE_STATE || path.join(profileDir, "storage-state.json");

fs.mkdirSync(profileDir, { recursive: true });

const context = await chromium.launchPersistentContext(profileDir, {
  headless: false,
  viewport: { width: 1440, height: 900 }
});

try {
  const page = context.pages()[0] ?? (await context.newPage());
  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });

  console.log("Log in to Blackboard in the opened browser.");
  console.log("When your dashboard is visible, press ENTER here to save session.");

  const rl = readline.createInterface({ input, output });
  await rl.question("");
  rl.close();

  await context.storageState({ path: storageStatePath });
  console.log(`Saved session to ${storageStatePath}`);
} finally {
  await context.close();
}
