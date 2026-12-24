import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

type Redirect = {
  source: string;
  destination: string;
  has?: { type: string; value: string }[];
};

const config = JSON.parse(readFileSync(path.join(__dirname, "..", "vercel.json"), "utf8")) as {
  redirects: Redirect[];
  headers: { source: string; headers: { key: string; value: string }[] }[];
};

const hostOf = (redirect: Redirect) => redirect.has?.find((condition) => condition.type === "host")?.value;

describe("content security policy", () => {
  const policy = (config.headers.find((rule) => rule.source === "/(.*)")?.headers ?? []).find(
    (header) => header.key === "Content-Security-Policy",
  )?.value;

  // Editing an inline script changes its hash, and the browser then refuses to
  // run it: the page still renders, so nothing else would notice.
  it.each(["index.html", "audit/index.html", "admin/index.html"])("allows every inline script in %s", (file) => {
    const html = readFileSync(path.join(__dirname, "..", file), "utf8");
    const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]);

    for (const body of inline) {
      const hash = createHash("sha256").update(body).digest("base64");
      expect(policy, `add 'sha256-${hash}' to script-src`).toContain(`'sha256-${hash}'`);
    }
  });
});

describe("vercel.json redirects", () => {
  // Vercel compiles "/:path*" to a pattern that needs at least one segment, so
  // it never matches the bare root "/". A host that should send every request
  // elsewhere needs its own "/" rule, or its home page is served unredirected
  // (with every asset request redirected away, so it renders unstyled).
  it("redirects the root of every host it sends elsewhere, not only its sub-paths", () => {
    const catchAllHosts = config.redirects
      .filter((redirect) => redirect.source === "/:path*" && hostOf(redirect))
      .map((redirect) => hostOf(redirect));
    expect(catchAllHosts.length).toBeGreaterThan(0);

    for (const host of catchAllHosts) {
      const catchAll = config.redirects.find((r) => r.source === "/:path*" && hostOf(r) === host)!;
      const root = config.redirects.find((r) => r.source === "/" && hostOf(r) === host);
      expect(root, `missing a "/" redirect for ${host}`).toBeDefined();
      expect(root!.destination).toBe(catchAll.destination);
    }
  });

  it("sends the old audit subdomain to the Teardown on the main domain", () => {
    const root = config.redirects.find((r) => r.source === "/" && hostOf(r) === "audit.ibrahemahmed.com");
    expect(root?.destination).toBe("https://ibrahemahmed.com/audit/");
  });
});
