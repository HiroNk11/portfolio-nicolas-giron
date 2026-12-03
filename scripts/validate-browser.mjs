import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:4180";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const failures = [];
const results = [];
try {
  for (const language of ["en", "es"]) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1080 },
      deviceScaleFactor: 1,
    });
    await context.addInitScript(
      (value) => localStorage.setItem("portfolio-language", value),
      language,
    );
    const page = await context.newPage();
    await page.goto(`${base}/?view=resume`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const resumeText = await page.locator("main").innerText();
    const qualifications =
      language === "en"
        ? [
            "Data Networks Technician",
            "PC Repair Technician",
            "National Technological University (UTN)",
          ]
        : [
            "Técnico en Redes de Datos",
            "Técnico en Reparación de PC",
            "Universidad Tecnológica Nacional (UTN)",
          ];
    for (const value of [
      "nicolaseduardogiron@gmail.com",
      "2014",
      "2013",
      ...qualifications,
    ])
      if (!resumeText.includes(value))
        failures.push(`Missing resume content ${language}: ${value}`);
    await page.pdf({
      path: `public/cv-nicolas-giron${language === "es" ? "-es" : ""}.pdf`,
      format: "A4",
      margin: { top: "15mm", bottom: "15mm", left: "16mm", right: "16mm" },
      printBackground: true,
      tagged: true,
    });
    await context.close();
  }
  for (const viewport of [
    { width: 1440, height: 1080 },
    { width: 375, height: 812 },
  ]) {
    const context = await browser.newContext({
      viewport,
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" || message.type() === "warning")
        failures.push(message.text());
    });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const galleryButtons = page.locator(".gallery-tabs button");
    for (let i = 0; i < (await galleryButtons.count()); i++) {
      await galleryButtons.nth(i).click();
      await page.locator(".gallery figure img").evaluate((img) => img.decode());
      const valid = await page
        .locator(".gallery figure img")
        .evaluate(
          (img) => img.naturalWidth === 1440 && img.naturalHeight === 1080,
        );
      if (!valid)
        failures.push(`Invalid gallery image ${viewport.width}: ${i}`);
    }
    await galleryButtons.first().click();
    await page.locator(".gallery figure img").evaluate((img) => img.decode());
    await page.evaluate(() => window.scrollTo(0, 0));
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    if (overflow) failures.push(`Horizontal overflow at ${viewport.width}`);
    await page
      .locator("img")
      .evaluateAll((images) =>
        images.forEach((image) => (image.loading = "eager")),
      );
    await page.waitForFunction(() =>
      Array.from(document.images).every((image) => image.complete),
    );
    const imageErrors = await page
      .locator("img")
      .evaluateAll((images) =>
        images
          .filter((image) => !image.complete || image.naturalWidth === 0)
          .map((image) => image.src),
      );
    failures.push(...imageErrors.map((url) => `Broken image: ${url}`));
    for (const language of ["en", "es"]) {
      await page
        .getByRole("button", { name: language.toUpperCase(), exact: true })
        .click();
      const galleryButtons = page.locator(".gallery-tabs button");
      for (let index = 0; index < (await galleryButtons.count()); index++) {
        await galleryButtons.nth(index).click();
        const preview = page.locator(".gallery figure img");
        await preview.evaluate((image) => image.decode());
        if (
          (await galleryButtons.nth(index).getAttribute("aria-pressed")) !==
          "true"
        )
          failures.push(`Gallery selection failed ${language}/${index}`);
        if (!(await preview.getAttribute("alt"))?.trim())
          failures.push(`Missing gallery caption ${language}/${index}`);
        const dimensions = await preview.evaluate((image) => [
          image.naturalWidth,
          image.naturalHeight,
        ]);
        if (dimensions[0] !== 1440 || dimensions[1] !== 1080)
          failures.push(
            `Invalid gallery dimensions ${language}/${index}: ${dimensions}`,
          );
      }
      await galleryButtons.first().click();
      const qualifications =
        language === "en"
          ? ["Data Networks Technician", "PC Repair Technician"]
          : ["Técnico en Redes de Datos", "Técnico en Reparación de PC"];
      for (const name of qualifications)
        if (
          (await page.getByRole("heading", { name, exact: true }).count()) !== 1
        )
          failures.push(`Missing qualification ${language}: ${name}`);
      if (
        (await page
          .getByRole("link", {
            name: "nicolaseduardogiron@gmail.com",
            exact: true,
          })
          .getAttribute("href")) !== "mailto:nicolaseduardogiron@gmail.com"
      )
        failures.push("Invalid email contact");
      const languageOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      if (languageOverflow)
        failures.push(`Horizontal overflow at ${viewport.width}/${language}`);
      const audit = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      results.push({
        viewport,
        language,
        violations: audit.violations.map((item) => ({
          id: item.id,
          impact: item.impact,
          nodes: item.nodes.map((node) => ({
            target: node.target,
            summary: node.failureSummary,
          })),
        })),
        passes: audit.passes.length,
      });
      if (audit.violations.length)
        failures.push(
          `Accessibility ${viewport.width}/${language}: ${audit.violations.map((item) => item.id).join(", ")}`,
        );
    }
    await page.getByRole("button", { name: "EN", exact: true }).click();
    const filters = page.getByRole("group", { name: "Filter projects" });
    await filters
      .getByRole("button", { name: "Security & audit", exact: true })
      .click();
    if ((await page.getByTestId("project-card").count()) !== 1)
      failures.push("Project filter failed");
    await filters
      .getByRole("button", { name: "All projects", exact: true })
      .click();
    if (viewport.width === 375) {
      await page.getByRole("button", { name: "Menu", exact: true }).click();
      await page
        .getByRole("navigation")
        .getByRole("link", { name: "Contact", exact: true })
        .click();
      if (
        (await page
          .getByRole("button", { name: "Menu", exact: true })
          .getAttribute("aria-expanded")) !== "false"
      )
        failures.push("Mobile menu remained open");
    }
    const broken = await page.evaluate(() =>
      Array.from(document.querySelectorAll('a[href^="#"]'))
        .map((a) => a.getAttribute("href"))
        .filter((href) => href !== "#" && !document.querySelector(href)),
    );
    if (broken.length) failures.push(`Broken anchors ${broken.join(",")}`);
    for (const href of ["/cv-nicolas-giron.pdf", "/cv-nicolas-giron-es.pdf"]) {
      const response = await context.request.get(base + href);
      if (
        !response.ok() ||
        !(await response.body()).subarray(0, 4).equals(Buffer.from("%PDF"))
      )
        failures.push(`Invalid CV ${href}`);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: `docs/screenshots/portfolio-${viewport.width}x${viewport.height}.png`,
    });
    await page.screenshot({
      path: `docs/screenshots/portfolio-${viewport.width}-full.png`,
      fullPage: true,
    });
    if (viewport.width === 1440) {
      await page.locator("#work").scrollIntoViewIfNeeded();
      await page.screenshot({
        path: "docs/screenshots/case-study-desktop.png",
      });
    }
    for (const [name, selector] of [
      ["education", ".education"],
      ["contact", "#contact"],
    ]) {
      await page.locator(selector).scrollIntoViewIfNeeded();
      await page.screenshot({
        path: `docs/screenshots/${name}-${viewport.width}x${viewport.height}.png`,
      });
    }
    await context.close();
  }
  await mkdir("docs", { recursive: true });
  await writeFile(
    "docs/browser-validation.json",
    JSON.stringify({ base, viewports: results, failures }, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        audits: results.map(({ viewport, language, violations, passes }) => ({
          width: viewport.width,
          language,
          violations: violations.length,
          passes,
        })),
        failures,
      },
      null,
      2,
    ),
  );
  if (failures.length) process.exitCode = 1;
} finally {
  await browser.close();
}
