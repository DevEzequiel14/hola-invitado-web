import type { APIContext, APIRoute } from "astro";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  secrets: {} as Record<string, string | undefined>,
  limit: vi.fn(),
  fs: { mkdir: vi.fn(), readFile: vi.fn(), writeFile: vi.fn() },
}));

vi.mock("astro:env/server", () => ({
  getSecret: (key: string) => h.secrets[key],
}));

vi.mock("@upstash/ratelimit", () => ({
  Ratelimit: class {
    static slidingWindow() {
      return {};
    }
    limit = h.limit;
  },
}));

vi.mock("@upstash/redis", () => ({
  Redis: class {},
}));

vi.mock("node:fs/promises", () => ({
  ...h.fs,
  default: h.fs,
}));

const SITE_ORIGIN = "https://holainvitados.com";
const EVIL_ORIGIN = "https://evil.example";
const TURNSTILE_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const WEBHOOK_URL = "https://sheets.test/webhook";
const SLUG = "giuliano1-k8n2";
const OPEN_AT = new Date("2026-09-01T12:00:00-03:00");
const CLOSED_AT = new Date("2026-09-13T12:00:00-03:00");

const validBody = {
  slug: SLUG,
  nombre: "Ana",
  asiste: "si",
  cantidad: 2,
};

function makeRequest(body: Record<string, unknown>, origin = SITE_ORIGIN) {
  return new Request(`${SITE_ORIGIN}/api/rsvp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: origin,
      "X-Forwarded-For": "203.0.113.7",
    },
    body: JSON.stringify(body),
  });
}

const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
  const url = String(input);
  if (url === TURNSTILE_URL) return Response.json({ success: true });
  if (url === WEBHOOK_URL) return Response.json({ ok: true });
  throw new Error(`Unexpected fetch: ${url}`);
});

let POST: APIRoute;

async function post(body: Record<string, unknown>, origin?: string) {
  const request = makeRequest(body, origin);
  return POST({ request } as unknown as APIContext);
}

beforeEach(async () => {
  for (const key of Object.keys(h.secrets)) delete h.secrets[key];
  h.limit.mockReset();
  h.fs.mkdir.mockReset().mockResolvedValue(undefined);
  h.fs.readFile.mockReset().mockResolvedValue("[]");
  h.fs.writeFile.mockReset().mockResolvedValue(undefined);
  fetchMock.mockClear();
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("VERCEL", "");
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(OPEN_AT);

  vi.resetModules();
  ({ POST } = await import("../../src/pages/api/rsvp"));
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function setUpstash() {
  h.secrets.UPSTASH_REDIS_REST_URL = "https://redis.test";
  h.secrets.UPSTASH_REDIS_REST_TOKEN = "redis-token";
}

function setSheet() {
  h.secrets.RSVP_SHEET_WEBHOOK = WEBHOOK_URL;
  h.secrets.RSVP_SHEET_SECRET = "sheet-secret";
}

function fetchedUrls() {
  return fetchMock.mock.calls.map(([input]) => String(input));
}

describe("POST /api/rsvp", () => {
  it("loads the unmodified endpoint and exposes a callable POST", () => {
    expect(typeof POST).toBe("function");
  });

  describe("rsvp spec scenarios", () => {
    it("rejects cross-origin requests with 403", async () => {
      const res = await post(validBody, EVIL_ORIGIN);

      expect(res.status).toBe(403);
      expect(await res.json()).toMatchObject({ ok: false });
      expect(h.limit).not.toHaveBeenCalled();
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("returns 429 with Retry-After when the rate limit is exceeded", async () => {
      setUpstash();
      h.limit.mockResolvedValue({
        success: false,
        limit: 8,
        remaining: 0,
        reset: OPEN_AT.getTime() + 30_000,
      });

      const res = await post(validBody);

      expect(res.status).toBe(429);
      expect(res.headers.get("Retry-After")).toBe("30");
      expect(await res.json()).toMatchObject({ ok: false });
      expect(h.fs.writeFile).not.toHaveBeenCalled();
    });

    it("short-circuits a filled honeypot with { ok: true } and no Turnstile or Sheets call", async () => {
      h.secrets.TURNSTILE_SECRET_KEY = "turnstile-secret";
      setSheet();

      const res = await post({ ...validBody, website: "https://spam.example" });

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ ok: true });
      expect(fetchMock).not.toHaveBeenCalled();
      expect(h.fs.writeFile).not.toHaveBeenCalled();
    });

    it("returns 400 when the Turnstile secret is set and the token is empty", async () => {
      h.secrets.TURNSTILE_SECRET_KEY = "turnstile-secret";

      const res = await post({ ...validBody, turnstileToken: "" });

      expect(res.status).toBe(400);
      expect(await res.json()).toMatchObject({ ok: false });
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("returns 404 for an unknown slug", async () => {
      const res = await post({ ...validBody, slug: "evento-inexistente" });

      expect(res.status).toBe(404);
      expect(await res.json()).toMatchObject({ ok: false });
    });

    it("returns 400 after the event close date", async () => {
      vi.setSystemTime(CLOSED_AT);

      const res = await post(validBody);

      expect(res.status).toBe(400);
      expect(await res.json()).toMatchObject({ ok: false });
      expect(h.fs.writeFile).not.toHaveBeenCalled();
    });

    it("returns 400 when attendance is missing or invalid", async () => {
      const res = await post({ ...validBody, asiste: "tal vez" });

      expect(res.status).toBe(400);
      expect(await res.json()).toMatchObject({ ok: false });
    });

    it("returns 500 on Vercel when the Sheets webhook is not configured", async () => {
      vi.stubEnv("VERCEL", "1");

      const res = await post(validBody);

      expect(res.status).toBe(500);
      expect(await res.json()).toMatchObject({ ok: false });
      expect(h.fs.writeFile).not.toHaveBeenCalled();
    });
  });

  describe("rate limiting", () => {
    it("allows the request when Redis is not configured", async () => {
      const res = await post(validBody);

      expect(res.status).toBe(200);
      expect(h.limit).not.toHaveBeenCalled();
    });

    it("fails open when the limiter throws", async () => {
      setUpstash();
      h.limit.mockRejectedValue(new Error("redis timeout"));

      const res = await post(validBody);

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ ok: true });
    });
  });

  describe("turnstile", () => {
    it("skips verification when the secret is not set", async () => {
      const res = await post(validBody);

      expect(res.status).toBe(200);
      expect(fetchedUrls()).not.toContain(TURNSTILE_URL);
    });

    it("accepts a token verified by Cloudflare when the secret is set", async () => {
      h.secrets.TURNSTILE_SECRET_KEY = "turnstile-secret";

      const res = await post({ ...validBody, turnstileToken: "valid-token" });

      expect(res.status).toBe(200);
      expect(fetchedUrls()).toContain(TURNSTILE_URL);
    });
  });

  describe("field validation", () => {
    it.each([0, 21, Number.NaN])("rejects cantidad %s when attending", async (cantidad) => {
      const res = await post({ ...validBody, asiste: "si", cantidad });

      expect(res.status).toBe(400);
    });

    it.each([1, 20])("accepts cantidad %s when attending", async (cantidad) => {
      const res = await post({ ...validBody, asiste: "si", cantidad });

      expect(res.status).toBe(200);
    });

    it("stores cantidad 0 when not attending", async () => {
      const res = await post({ ...validBody, asiste: "no", cantidad: 5 });

      expect(res.status).toBe(200);
      const [, content] = h.fs.writeFile.mock.calls[0];
      expect(JSON.parse(content as string)).toEqual([
        expect.objectContaining({ asiste: "no", cantidad: 0 }),
      ]);
    });
  });

  describe("persistence", () => {
    it("writes the RSVP to data/rsvps.json off Vercel", async () => {
      const res = await post(validBody);

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ ok: true });
      expect(h.fs.writeFile).toHaveBeenCalledTimes(1);
      const [file, content] = h.fs.writeFile.mock.calls[0];
      expect(String(file)).toMatch(/data[\\/]rsvps\.json$/);
      expect(JSON.parse(content as string)).toEqual([
        expect.objectContaining({ slug: SLUG, nombre: "Ana", asiste: "si", cantidad: 2 }),
      ]);
    });

    it("succeeds when the local backup fails but Sheets saved the RSVP", async () => {
      setSheet();
      h.fs.mkdir.mockRejectedValue(new Error("EROFS"));

      const res = await post(validBody);

      expect(res.status).toBe(200);
      expect(fetchedUrls()).toContain(WEBHOOK_URL);
    });

    it("returns 500 when the local backup fails and Sheets is not configured", async () => {
      h.fs.mkdir.mockRejectedValue(new Error("EROFS"));

      const res = await post(validBody);

      expect(res.status).toBe(500);
    });

    it("saves only to Sheets on Vercel", async () => {
      vi.stubEnv("VERCEL", "1");
      setSheet();

      const res = await post(validBody);

      expect(res.status).toBe(200);
      expect(fetchedUrls()).toEqual([WEBHOOK_URL]);
      expect(h.fs.writeFile).not.toHaveBeenCalled();
    });
  });
});
