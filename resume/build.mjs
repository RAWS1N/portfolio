// Renders resume/resume.html to public/Dharmi_Chand_Resume.pdf
// Usage: npm run resume   (set CHROME_PATH if Chromium isn't at /snap/bin/chromium)
import puppeteer from "puppeteer-core";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const dir = path.dirname(fileURLToPath(import.meta.url));
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "/snap/bin/chromium",
  args: ["--no-sandbox"],
});
const page = await browser.newPage();
await page.goto(pathToFileURL(path.join(dir, "resume.html")).href, { waitUntil: "load" });
const pdf = await page.pdf({ format: "A4", preferCSSPageSize: true, printBackground: true });
const { writeFile } = await import("node:fs/promises");
await writeFile(path.join(dir, "..", "public", "Dharmi_Chand_Resume.pdf"), pdf);
await browser.close();
console.log("Wrote public/Dharmi_Chand_Resume.pdf");
