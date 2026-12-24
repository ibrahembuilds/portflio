import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

/**
 * The dev server sends the same headers as vercel.json, so a resource the
 * content security policy would block in production shows up here.
 */
const ROUTES = [
  ...[...readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/ibrahemahmed\.com([^<]*)<\/loc>/g)].map(
    (match) => match[1] || "/",
  ),
  "/press",
  "/audit/",
  "/admin/",
  "/404.html",
];

test("no page breaks the content security policy", async ({ page }) => {
  test.setTimeout(180_000);
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      console.error(`CSP ${event.violatedDirective} ${event.blockedURI}`);
    });
  });
  const violations: string[] = [];
  page.on("console", (message) => {
    if (message.text().includes("Content Security Policy") || message.text().startsWith("CSP ")) {
      violations.push(`${page.url()}: ${message.text()}`);
    }
  });

  expect(ROUTES.length).toBeGreaterThan(20);
  for (const route of ROUTES) {
    const response = await page.goto(route, { waitUntil: "networkidle" });
    expect(response?.headers()["content-security-policy"], route).toBeTruthy();
  }

  expect(violations).toEqual([]);
});
