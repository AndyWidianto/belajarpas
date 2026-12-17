export type EventName = "page_view" | "content_view" | "lead";

export interface TrackEventProperties {
  [key: string]: unknown;
}

export async function trackEvent(
  eventName: EventName,
  properties: TrackEventProperties = {}
): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  const timestamp = new Date().toISOString();

  try {
    const response = await fetch("/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      keepalive: true,
      body: JSON.stringify({
        ...properties,
        type: eventName,
        event_name: eventName,
        properties,
        timestamp,
      }),
    });

    if (!response.ok) {
      console.error(
        `Failed to track event "${eventName}": ${response.status}`
      );
    }
  } catch (error) {
    console.error(`Failed to track event "${eventName}":`, error);
  }
}
