type LeadPayload = {
  kind: string;
  product?: string;
  quantity?: string;
  locale?: string;
};

type TrackingWindow = Window & {
  fbq?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
  ttq?: {
    track?: (eventName: string, params?: Record<string, unknown>) => void;
  };
  gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
};

export function trackLead(payload: LeadPayload) {
  if (typeof window === "undefined") return;

  const trackingWindow = window as TrackingWindow;
  const eventPayload = {
    content_name: payload.product || payload.kind,
    content_category: payload.kind,
    value: 1,
    currency: "USD",
    quantity: payload.quantity || undefined,
    locale: payload.locale
  };

  trackingWindow.fbq?.("track", "Lead", eventPayload);
  trackingWindow.ttq?.track?.("SubmitForm", eventPayload);
  trackingWindow.gtag?.("event", "generate_lead", {
    event_category: "inquiry",
    event_label: payload.product || payload.kind,
    value: 1
  });
}
