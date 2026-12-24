import { Readable } from "node:stream";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler from "../api/audit/report";
import { verifyTurnstile } from "../src/server/turnstile";
import { __setLeadStore } from "../src/server/store/index";
import { MemoryLeadStore } from "../src/server/store/memory";
import { submitLead } from "../src/server/submitLead";
import type { EmailMessage, EmailProvider, SendResult } from "../src/server/email/provider";
import { leadSubmissionSchema } from "../src/server/validation";
import { isComplete } from "../src/audit/state";

const submission = (timing: string, budget: string) =>
  leadSubmissionSchema.parse({
    session_id: "3f2504e0-4f89-41d3-9a0c-0305e82c3301",
    first_name: "Sam",
    email: "sam@riverside.com",
    answers: {
      company_name: "Riverside Plumbing",
      country: "GB",
      employee_range: "5-19",
      respondent_role: "owner",
      respondent_name: "Sam Hall",
      process_problem: "Every job is written on paper, then typed into a spreadsheet and the invoice.",
      weekly_frequency: "20-50",
      people_involved: "Office manager",
      current_tools: ["spreadsheets"],
      estimated_value: "significant",
      decision_timing: timing,
      budget_state: budget,
    },
    consent: { privacy_policy_version: "2026-09-15" },
    attribution: {},
  });

class RecordingEmail implements EmailProvider {
  readonly name = "recording";
  readonly available = true;
  sent: EmailMessage[] = [];
  constructor(private readonly result: SendResult = { ok: true, id: "e_1" }) {}
  async send(message: EmailMessage): Promise<SendResult> {
    this.sent.push(message);
    return this.result;
  }
}

const reopen = async (id: string, token: string) => {
  const req = Object.assign(Readable.from([]), {
    method: "GET",
    url: `/api/audit/report?id=${id}&t=${token}`,
    headers: {},
  });
  let body = "";
  const res = { statusCode: 0, setHeader: () => {}, end: (chunk: string) => void (body = chunk) };
  await handler(req as never, res as never);
  return JSON.parse(body);
};

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  __setLeadStore(null);
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("reopening a report", () => {
  // One case per branch of the next-step logic.
  it.each([
    ["asap", "would_find"],
    ["exploring", "none"],
  ])("makes the same ask as the first viewing (%s, %s)", async (timing, budget) => {
    const store = new MemoryLeadStore();
    __setLeadStore(store);

    const first = await submitLead(submission(timing, budget), null, {
      store,
      email: new RecordingEmail(),
      renderPdf: false,
    });
    const again = await reopen(first.leadId, first.accessToken);

    expect(again.next_action).toEqual(first.nextAction);
  });
});

describe("delivery honesty", () => {
  it("gives out no link when a serverless instance has only memory to keep the report in", async () => {
    vi.stubEnv("VERCEL", "1");
    const email = new RecordingEmail();

    const outcome = await submitLead(submission("asap", "would_find"), null, {
      store: new MemoryLeadStore(),
      email,
      renderPdf: false,
    });

    expect(outcome.delivery).toMatchObject({ persisted: false, notified: true, retrievable: false });
    for (const message of email.sent) {
      expect(message.text).not.toContain("?report=");
      expect(message.html ?? "").not.toContain("?report=");
    }
    // With no PDF either, the email must not claim an attachment.
    expect(email.sent[0].text).not.toContain("attached,");
    expect(email.sent[0].text).not.toContain("is attached");
  });

  it("does not count a rejected notification as reaching the owner", async () => {
    const outcome = await submitLead(submission("asap", "would_find"), null, {
      store: new MemoryLeadStore(),
      email: new RecordingEmail({ ok: false, reason: "http-500" }),
      renderPdf: false,
    });

    expect(outcome.delivery.notified).toBe(false);
  });
});

describe("bot protection", () => {
  it("stays off when only the secret is set, since the page would have no widget", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubEnv("TURNSTILE_SITE_KEY", "");

    expect(await verifyTurnstile("")).toEqual({ ok: true, skipped: true });
  });

  it("requires a token once both keys are set", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubEnv("TURNSTILE_SITE_KEY", "site");

    expect(await verifyTurnstile("")).toEqual({ ok: false, reason: "missing-token" });
  });
});

describe("completeness", () => {
  it("accepts a multichoice question answered only in the free-text field", () => {
    const answers = {
      company_name: "Riverside",
      country: "GB",
      employee_range: "5-19",
      respondent_role: "owner",
      respondent_name: "Sam",
      process_problem: "Every job is written on paper and typed twice.",
      weekly_frequency: "20-50",
      people_involved: "Office",
      current_tools: [],
      current_tools_other: "A wall calendar",
      estimated_value: "significant",
      decision_timing: "asap",
      budget_state: "would_find",
    };

    expect(isComplete(answers)).toBe(true);
    expect(isComplete({ ...answers, current_tools_other: "" })).toBe(false);
  });
});
