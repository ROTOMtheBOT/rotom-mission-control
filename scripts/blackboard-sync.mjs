#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { chromium } from "playwright";

const defaultStatePath = path.join(os.homedir(), ".config", "rotom", "blackboard-profile", "storage-state.json");
const baseUrl = process.env.BLACKBOARD_BASE_URL;
if (!baseUrl) {
  console.error("Missing BLACKBOARD_BASE_URL in environment.");
  process.exit(1);
}

const storageStatePath = process.env.BLACKBOARD_STORAGE_STATE || defaultStatePath;
const outputPath = process.env.BLACKBOARD_OUTPUT_PATH || path.join(process.cwd(), "data", "blackboard", "tasks.json");

if (!fs.existsSync(storageStatePath)) {
  console.error(`Missing session file: ${storageStatePath}`);
  console.error("Run: npm run blackboard:login");
  process.exit(1);
}

const ensureDir = (p) => fs.mkdirSync(path.dirname(p), { recursive: true });

const normalizeText = (t) => t.replace(/\s+/g, " ").trim();

function parseDue(text) {
  const m = text.match(/(due|vence|fecha)\s*[:\-]?\s*([A-Za-z0-9,/:\-\s]+)/i);
  return m ? normalizeText(m[2]).slice(0, 80) : null;
}

function collectFromDom(items) {
  const out = [];
  const seen = new Set();

  for (const it of items) {
    const title = normalizeText(it.title || it.text || "").slice(0, 180);
    if (!title) continue;

    const course = normalizeText(it.course || "").slice(0, 120) || null;
    const due = parseDue(it.text || "") || null;
    const href = it.href || null;

    const key = `${title}|${course || ""}|${due || ""}`;
    if (seen.has(key)) continue;
    seen.add(key);

    out.push({ title, course, due, href });
  }

  return out;
}

async function scrapePage(page) {
  const items = await page.evaluate(() => {
    const selectors = [
      "a[href*='assignment']",
      "a[href*='assig']",
      "a[href*='calendar']",
      "[class*='assignment'] a",
      "[class*='due'] a",
      "li, article, div"
    ];

    const rows = [];
    for (const sel of selectors) {
      document.querySelectorAll(sel).forEach((el) => {
        const text = (el.textContent || "").trim();
        if (!text) return;
        if (text.length < 8) return;

        const container = el.closest("li, article, tr, div") || el;
        const courseEl = container.querySelector("[class*='course'], [data-qa*='course']");
        rows.push({
          title: (el.getAttribute("title") || text).slice(0, 220),
          text: container.textContent || text,
          href: el instanceof HTMLAnchorElement ? el.href : null,
          course: courseEl ? courseEl.textContent : null
        });
      });
    }
    return rows;
  });

  return collectFromDom(items);
}

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  storageState: storageStatePath,
  viewport: { width: 1440, height: 900 }
});

try {
  const page = await context.newPage();

  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1500);

  const atLogin = /login|auth|signin/i.test(page.url());
  if (atLogin) {
    throw new Error("Session expired. Run npm run blackboard:login again.");
  }

  const all = [];

  all.push(...(await scrapePage(page)));

  const extraPaths = ["/ultra/calendar", "/webapps/calendar", "/ultra/stream"];
  for (const p of extraPaths) {
    try {
      await page.goto(new URL(p, baseUrl).toString(), { waitUntil: "domcontentloaded", timeout: 20000 });
      await page.waitForTimeout(1200);
      all.push(...(await scrapePage(page)));
    } catch {
      // ignore optional pages
    }
  }

  const dedup = [];
  const seen = new Set();
  for (const t of all) {
    const key = `${t.title}|${t.course || ""}|${t.due || ""}`;
    if (seen.has(key)) continue;
    seen.add(key);
    dedup.push(t);
  }

  const payload = {
    fetchedAt: new Date().toISOString(),
    baseUrl,
    count: dedup.length,
    tasks: dedup
  };

  ensureDir(outputPath);
  fs.writeFileSync(outputPath, `${JSON.stringify(payload, null, 2)}\n`);
  console.log(`Saved ${dedup.length} tasks to ${outputPath}`);
} finally {
  await context.close();
  await browser.close();
}
