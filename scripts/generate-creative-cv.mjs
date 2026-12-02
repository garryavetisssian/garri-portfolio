/** Export the site's print layout so the Creative PDFs match the CV preview. */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer";

const baseUrl = process.env.CV_PREVIEW_URL ?? "http://127.0.0.1:3012";
const outputDir = path.join(process.cwd(), "public", "cv");
await mkdir(outputDir, { recursive: true });

const browser = await puppeteer.launch({ headless: true });
try {
  for (const locale of ["en", "ru", "hy"]) {
    const page = await browser.newPage();
    try {
      const response = await page.goto(`${baseUrl}/${locale}/cv?style=creative`, {
        waitUntil: "networkidle2",
      });
      if (!response?.ok()) throw new Error(`${locale}: CV page returned ${response?.status()}`);
      await page.evaluate(() => document.fonts.ready);
      const styled = await page.evaluate(() => {
        const cv = document.querySelector(".cv-page-creative");
        return cv && getComputedStyle(cv).backgroundColor !== "rgba(0, 0, 0, 0)";
      });
      if (!styled) throw new Error(`${locale}: CV stylesheet did not load; refusing to export an unstyled PDF`);
      const output = path.join(outputDir, `garri-avetisyan-cv-${locale}-creative.pdf`);
      await page.pdf({ path: output, format: "A4", printBackground: true, preferCSSPageSize: true });
      console.log(`${locale}: ${output}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
