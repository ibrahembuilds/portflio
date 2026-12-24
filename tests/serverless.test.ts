// @vitest-environment node
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

/**
 * Loads every API function the way Vercel does: each TypeScript file is
 * transpiled on its own, import specifiers are left exactly as written, and
 * plain Node resolves them as ES modules.
 *
 * Vite, Vitest and scripts/dev-server.mjs all resolve `from "./env"`. Node does
 * not. Without this test the whole API can return 500 in production while every
 * other check passes.
 */

const root = path.resolve(__dirname, "..");

const sources = (directory: string): string[] =>
  readdirSync(path.join(root, directory)).flatMap((name) => {
    const relative = path.join(directory, name);
    return statSync(path.join(root, relative)).isDirectory() ? sources(relative) : [relative];
  });

const handlers = sources("api").filter((file) => file.endsWith(".ts"));

describe("serverless functions under Node's own module resolution", () => {
  let out = "";

  beforeAll(() => {
    out = mkdtempSync(path.join(root, "node_modules", ".serverless-"));
    writeFileSync(path.join(out, "package.json"), JSON.stringify({ type: "module" }));
    symlinkSync(path.join(root, "node_modules"), path.join(out, "node_modules"), "dir");

    for (const file of [...sources("api"), ...sources("src/server"), ...sources("src/config")]) {
      const target = path.join(out, file.replace(/\.tsx?$/, ".js"));
      mkdirSync(path.dirname(target), { recursive: true });
      const source = readFileSync(path.join(root, file), "utf8");
      const output = /\.tsx?$/.test(file)
        ? ts.transpileModule(source, {
            fileName: file,
            compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
          }).outputText
        : source;
      writeFileSync(target, output);
    }
  });

  afterAll(() => {
    if (out) rmSync(out, { recursive: true, force: true });
  });

  it("finds the functions to check", () => {
    expect(handlers.length).toBeGreaterThanOrEqual(8);
  });

  it.each(handlers)("%s loads and exports a handler", (file) => {
    const url = pathToFileURL(path.join(out, file.replace(/\.ts$/, ".js"))).href;
    // A child process, because Vitest would otherwise do the resolving and
    // hide the very failure this is here to catch.
    const printed = execFileSync(
      process.execPath,
      ["--input-type=module", "-e", `const m = await import(${JSON.stringify(url)}); process.stdout.write(typeof m.default);`],
      { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    );
    expect(printed).toBe("function");
  });
});
