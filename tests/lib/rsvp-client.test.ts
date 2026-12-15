import { afterEach, describe, expect, it, vi } from "vitest";
import {
  normalizeAsiste,
  postRsvp,
  type RsvpClientInput,
} from "../../src/lib/rsvp-client";

const baseInput: RsvpClientInput = {
  slug: "giuliano1-k8n2",
  nombre: "Ana",
  asiste: true,
  cantidad: 2,
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("normalizeAsiste", () => {
  it("maps affirmative UI values to si", () => {
    expect(normalizeAsiste(true)).toBe("si");
    expect(normalizeAsiste("si")).toBe("si");
    expect(normalizeAsiste("true")).toBe("si");
    expect(normalizeAsiste("yes")).toBe("si");
  });

  it("maps declined UI values to no", () => {
    expect(normalizeAsiste(false)).toBe("no");
    expect(normalizeAsiste("no")).toBe("no");
    expect(normalizeAsiste("false")).toBe("no");
  });

  it("returns empty for unrecognized values", () => {
    expect(normalizeAsiste("maybe")).toBe("");
    expect(normalizeAsiste(null)).toBe("");
    expect(normalizeAsiste(undefined)).toBe("");
  });
});

describe("postRsvp", () => {
  it("POSTs JSON by default with boolean asiste and dual honeypot keys", async () => {
    const fetchMock = vi.fn(async () =>
      Response.json({ ok: true }, { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await postRsvp({
      ...baseInput,
      company: "",
      "cf-turnstile-response": "tok-1",
    });

    expect(result).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe("/api/rsvp");
    expect(init?.method).toBe("POST");
    expect((init?.headers as Record<string, string>)["Content-Type"]).toBe(
      "application/json",
    );
    const body = JSON.parse(String(init?.body)) as Record<string, unknown>;
    expect(body.asiste).toBe(true);
    expect(body.cantidad).toBe(2);
    expect(body.company).toBe("");
    expect(body.website).toBe("");
    expect(body["cf-turnstile-response"]).toBe("tok-1");
    expect(body.turnstileToken).toBe("tok-1");
  });

  it("serializes website honeypot into both company and website", async () => {
    const fetchMock = vi.fn(async () =>
      Response.json({ ok: true }, { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await postRsvp({
      ...baseInput,
      asiste: "true",
      website: "bot-fill",
    });

    const body = JSON.parse(String(fetchMock.mock.calls[0]![1]?.body)) as Record<
      string,
      unknown
    >;
    expect(body.asiste).toBe(true);
    expect(body.company).toBe("bot-fill");
    expect(body.website).toBe("bot-fill");
  });

  it("forces cantidad 0 and boolean false when declined", async () => {
    const fetchMock = vi.fn(async () =>
      Response.json({ ok: true }, { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await postRsvp({ ...baseInput, asiste: "no", cantidad: 5 });

    const body = JSON.parse(String(fetchMock.mock.calls[0]![1]?.body)) as Record<
      string,
      unknown
    >;
    expect(body.asiste).toBe(false);
    expect(body.cantidad).toBe(0);
  });

  it("surfaces API failure with error and status", async () => {
    const fetchMock = vi.fn(async () =>
      Response.json({ ok: false, error: "RSVP cerrado." }, { status: 400 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await postRsvp(baseInput);

    expect(result).toEqual({
      ok: false,
      error: "RSVP cerrado.",
      status: 400,
    });
  });

  it("uses fallback error when body omits error", async () => {
    const fetchMock = vi.fn(async () =>
      Response.json({ ok: false }, { status: 500 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await postRsvp(baseInput);

    expect(result).toEqual({
      ok: false,
      error: "No se pudo guardar.",
      status: 500,
    });
  });

  it("sends FormData with si/no asiste when opted in", async () => {
    const fetchMock = vi.fn(async () =>
      Response.json({ ok: true }, { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await postRsvp(
      { ...baseInput, asiste: false, company: "x" },
      { transport: "formdata" },
    );

    expect(result).toEqual({ ok: true });
    const init = fetchMock.mock.calls[0]![1];
    expect(init?.headers).toBeUndefined();
    expect(init?.body).toBeInstanceOf(FormData);
    const fd = init?.body as FormData;
    expect(fd.get("asiste")).toBe("no");
    expect(fd.get("cantidad")).toBe("0");
    expect(fd.get("company")).toBe("x");
    expect(fd.get("website")).toBe("x");
  });
});
