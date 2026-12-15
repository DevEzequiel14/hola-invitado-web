export type RsvpAsisteInput = boolean | "si" | "no" | "true" | "false" | "yes";

export type RsvpClientInput = {
  slug: string;
  nombre: string;
  asiste: RsvpAsisteInput;
  cantidad?: number;
  comentario?: string;
  menu?: string;
  dieta?: string;
  cancion?: string;
  company?: string;
  website?: string;
  "cf-turnstile-response"?: string;
  turnstileToken?: string;
};

export type RsvpClientResult =
  | { ok: true }
  | { ok: false; error: string; status: number };

export type PostRsvpOptions = {
  transport?: "json" | "formdata";
};

const FALLBACK_ERROR = "No se pudo guardar.";

/** Normalize UI attendance into API `si` | `no` (or empty when unrecognized). */
export function normalizeAsiste(raw: unknown): "si" | "no" | "" {
  if (raw === true || raw === "si" || raw === "true" || raw === "yes") return "si";
  if (raw === false || raw === "no" || raw === "false") return "no";
  return "";
}

function honeypotPair(input: RsvpClientInput): { company: string; website: string } {
  const value = String(input.company ?? input.website ?? "");
  return { company: value, website: value };
}

function turnstileToken(input: RsvpClientInput): string {
  return String(input["cf-turnstile-response"] ?? input.turnstileToken ?? "");
}

function wireCantidad(asiste: "si" | "no" | "", cantidad: number | undefined): number {
  if (asiste === "no") return 0;
  if (typeof cantidad === "number" && Number.isFinite(cantidad)) return cantidad;
  return asiste === "si" ? 1 : 0;
}

function buildJsonBody(input: RsvpClientInput): Record<string, unknown> {
  const asiste = normalizeAsiste(input.asiste);
  const hp = honeypotPair(input);
  const token = turnstileToken(input);
  const body: Record<string, unknown> = {
    slug: input.slug,
    nombre: input.nombre,
    asiste: asiste === "si" ? true : asiste === "no" ? false : "",
    cantidad: wireCantidad(asiste, input.cantidad),
    company: hp.company,
    website: hp.website,
    "cf-turnstile-response": token,
    turnstileToken: token,
  };
  if (input.comentario !== undefined) body.comentario = input.comentario;
  if (input.menu !== undefined) body.menu = input.menu;
  if (input.dieta !== undefined) body.dieta = input.dieta;
  if (input.cancion !== undefined) body.cancion = input.cancion;
  return body;
}

function buildFormData(input: RsvpClientInput): FormData {
  const asiste = normalizeAsiste(input.asiste);
  const hp = honeypotPair(input);
  const token = turnstileToken(input);
  const fd = new FormData();
  fd.set("slug", input.slug);
  fd.set("nombre", input.nombre);
  fd.set("asiste", asiste);
  fd.set("cantidad", String(wireCantidad(asiste, input.cantidad)));
  fd.set("company", hp.company);
  fd.set("website", hp.website);
  fd.set("cf-turnstile-response", token);
  if (input.comentario !== undefined) fd.set("comentario", input.comentario);
  if (input.menu !== undefined) fd.set("menu", input.menu);
  if (input.dieta !== undefined) fd.set("dieta", input.dieta);
  if (input.cancion !== undefined) fd.set("cancion", input.cancion);
  return fd;
}

async function parseResult(res: Response): Promise<RsvpClientResult> {
  let json: { ok?: boolean; error?: string } = {};
  try {
    json = (await res.json()) as { ok?: boolean; error?: string };
  } catch {
    json = {};
  }
  if (res.ok && json.ok) return { ok: true };
  return {
    ok: false,
    error: typeof json.error === "string" && json.error ? json.error : FALLBACK_ERROR,
    status: res.status,
  };
}

/** POST `/api/rsvp` with JSON by default (FormData via `opts.transport`). */
export async function postRsvp(
  input: RsvpClientInput,
  opts?: PostRsvpOptions,
): Promise<RsvpClientResult> {
  const transport = opts?.transport ?? "json";
  try {
    const res =
      transport === "formdata"
        ? await fetch("/api/rsvp", { method: "POST", body: buildFormData(input) })
        : await fetch("/api/rsvp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(buildJsonBody(input)),
          });
    return await parseResult(res);
  } catch {
    return { ok: false, error: FALLBACK_ERROR, status: 0 };
  }
}
