import { NextResponse } from "next/server";

type EventType = "page_view" | "content_view" | "lead";

interface StoredEvent {
  id: string;
  type: EventType;
  receivedAt: string;
  data: Record<string, unknown>;
}

const VALID_EVENT_TYPES: ReadonlySet<string> = new Set<string>([
  "page_view",
  "content_view",
  "lead",
]);

interface GlobalWithEvents {
  __trackingEvents?: StoredEvent[];
}

const globalStore = globalThis as unknown as GlobalWithEvents;

const events: StoredEvent[] =
  globalStore.__trackingEvents ?? (globalStore.__trackingEvents = []);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidEventType(value: unknown): value is EventType {
  return typeof value === "string" && VALID_EVENT_TYPES.has(value);
}

function extractData(body: Record<string, unknown>): Record<string, unknown> {
  if (isPlainObject(body.data)) {
    return { ...body.data };
  }

  const data: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(body)) {
    if (key !== "type") {
      data[key] = value;
    }
  }
  return data;
}

export async function POST(request: Request): Promise<NextResponse> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Body must be valid JSON." },
      { status: 400 }
    );
  }

  if (!isPlainObject(body)) {
    return NextResponse.json(
      { ok: false, error: "Body must be a JSON object." },
      { status: 400 }
    );
  }

  const type = body.type;
  if (!isValidEventType(type)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Field "type" must be one of: page_view, content_view, lead.',
      },
      { status: 400 }
    );
  }

  const data = extractData(body);

  if (type === "lead") {
    const hasEmail = typeof data.email === "string" && data.email.trim() !== "";
    const hasPhone = typeof data.phone === "string" && data.phone.trim() !== "";
    if (!hasEmail && !hasPhone) {
      return NextResponse.json(
        { ok: false, error: 'Lead events must include "email" or "phone".' },
        { status: 400 }
      );
    }
  }

  const record: StoredEvent = {
    id: crypto.randomUUID(),
    type,
    receivedAt: new Date().toISOString(),
    data,
  };

  events.push(record);

  return NextResponse.json({ ok: true, event: record }, { status: 201 });
}
