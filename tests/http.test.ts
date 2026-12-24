import { describe, expect, it } from "vitest";
import { MAX_BODY_BYTES, readJsonBody, type ApiRequest } from "../src/server/http";

// Vercel hands the function an already-parsed body, so these cases never stream.
const parsed = (body: unknown, headers: Record<string, string> = {}) => ({ body, headers }) as unknown as ApiRequest;

describe("request size limit", () => {
  const oversized = { note: "x".repeat(MAX_BODY_BYTES) };

  it("rejects a pre-parsed body that declares too large a length", async () => {
    await expect(readJsonBody(parsed({}, { "content-length": String(MAX_BODY_BYTES + 1) }))).rejects.toMatchObject({
      status: 413,
    });
  });

  it("rejects an oversized pre-parsed body that declares no length", async () => {
    await expect(readJsonBody(parsed(oversized))).rejects.toMatchObject({ status: 413 });
    await expect(readJsonBody(parsed(JSON.stringify(oversized)))).rejects.toMatchObject({ status: 413 });
  });

  it("passes an ordinary body through", async () => {
    await expect(readJsonBody(parsed({ a: 1 }))).resolves.toEqual({ a: 1 });
  });
});
