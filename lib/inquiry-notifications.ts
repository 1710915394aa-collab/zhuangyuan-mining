import type { InquiryInsert } from "./supabase";

type NotificationResult = {
  attempted: boolean;
  delivered: string[];
};

function inquiryText(inquiry: InquiryInsert, inquiryId: string) {
  return [
    `New website inquiry ${inquiryId.slice(0, 8).toUpperCase()}`,
    `Type: ${inquiry.kind}`,
    `Name: ${inquiry.name}`,
    inquiry.company ? `Company: ${inquiry.company}` : "",
    inquiry.country ? `Country: ${inquiry.country}` : "",
    inquiry.product ? `Product: ${inquiry.product}` : "",
    inquiry.machine_type ? `Machine: ${inquiry.machine_type}` : "",
    inquiry.quantity ? `Quantity: ${inquiry.quantity}` : "",
    inquiry.purchase_timeline ? `Timeline: ${inquiry.purchase_timeline}` : "",
    inquiry.whatsapp ? `WhatsApp: ${inquiry.whatsapp}` : "",
    inquiry.email ? `Email: ${inquiry.email}` : "",
    inquiry.message ? `Message: ${inquiry.message}` : "",
    inquiry.page_url ? `Page: ${inquiry.page_url}` : ""
  ]
    .filter(Boolean)
    .join("\n");
}

async function sendWebhook(inquiry: InquiryInsert, inquiryId: string) {
  const url = process.env.INQUIRY_NOTIFICATION_WEBHOOK_URL;
  if (!url) return false;

  const token = process.env.INQUIRY_NOTIFICATION_WEBHOOK_TOKEN;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify({
      event: "inquiry.created",
      inquiry_id: inquiryId,
      inquiry
    }),
    signal: AbortSignal.timeout(5000)
  });

  return response.ok;
}

async function sendTelegram(inquiry: InquiryInsert, inquiryId: string) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) return false;

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: inquiryText(inquiry, inquiryId),
      disable_web_page_preview: true
    }),
    signal: AbortSignal.timeout(5000)
  });

  return response.ok;
}

export async function notifyNewInquiry(inquiry: InquiryInsert, inquiryId: string): Promise<NotificationResult> {
  const channels = [
    ["webhook", process.env.INQUIRY_NOTIFICATION_WEBHOOK_URL ? sendWebhook(inquiry, inquiryId) : null],
    ["telegram", process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID ? sendTelegram(inquiry, inquiryId) : null]
  ] as const;
  const enabled = channels.filter(([, promise]) => promise);

  if (!enabled.length) {
    return { attempted: false, delivered: [] };
  }

  const settled = await Promise.allSettled(enabled.map(([, promise]) => promise!));
  const delivered = settled.flatMap((result, index) =>
    result.status === "fulfilled" && result.value ? [enabled[index][0]] : []
  );

  return { attempted: true, delivered };
}
