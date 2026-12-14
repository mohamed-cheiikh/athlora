import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

async function main() {
  const htmlPath = resolve(process.cwd(), "docs/guide-client-ar.html");
  const pdfPath = resolve(process.cwd(), "docs/GUIDE-CLIENT-AR.pdf");

  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  const fileUrl = pathToFileURL(htmlPath).toString();
  console.log(`Loading ${fileUrl}`);
  await page.goto(fileUrl, { waitUntil: "networkidle" });

  await page.emulateMedia({ media: "print" });

  await page.pdf({
    path: pdfPath,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: "0", bottom: "0", left: "0", right: "0" },
  });

  await browser.close();
  console.log(`PDF generated: ${pdfPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
