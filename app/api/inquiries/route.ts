import { NextResponse } from "next/server";
import { notifyNewInquiry } from "@/lib/inquiry-notifications";
import { getSupabaseAdmin, type InquiryInsert } from "@/lib/supabase";

const allowedKinds = new Set(["quote", "hosting", "contact"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, 1200) : "";
}

export async function GET() {
  const configured = Boolean(getSupabaseAdmin());

  return NextResponse.json({
    ok: true,
    service: "inquiries",
    configured,
    storage: configured ? "supabase" : "missing-env"
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const kind = clean(body.kind) as InquiryInsert["kind"];

    if (!allowedKinds.has(kind)) {
      return NextResponse.json({ ok: false, error: "Invalid inquiry type" }, { status: 400 });
    }

    if (clean(body.company_url)) {
      return NextResponse.json({ ok: true, stored: false });
    }

    const email = clean(body.email);
    const whatsapp = clean(body.whatsapp);

    if (email && !emailPattern.test(email)) {
      return NextResponse.json({ ok: false, error: "Invalid email address" }, { status: 400 });
    }

    const payload: InquiryInsert = {
      kind,
      name: clean(body.name),
      company: clean(body.company),
      country: clean(body.country),
      whatsapp,
      email,
      product: clean(body.product),
      machine_type: clean(body.machine_type),
      quantity: clean(body.quantity),
      purchase_timeline: clean(body.purchase_timeline),
      message: clean(body.message),
      locale: clean(body.locale),
      source: clean(body.source) || "website",
      page_url: clean(body.page_url),
      user_agent: request.headers.get("user-agent")?.slice(0, 500) || "",
      referrer: request.headers.get("referer")?.slice(0, 500) || ""
    };

    if (!payload.name || (!payload.whatsapp && !payload.email)) {
      return NextResponse.json({ ok: false, error: "Name and contact are required" }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json({ ok: false, error: "Inquiry storage is not configured", stored: false }, { status: 503 });
    }

    const { data, error } = await supabase.from("inquiries").insert(payload).select("id").single();

    if (error || !data?.id) {
      return NextResponse.json({ ok: false, error: "Database insert failed" }, { status: 500 });
    }

    const notification = await notifyNewInquiry(payload, data.id);

    return NextResponse.json({
      ok: true,
      stored: true,
      reference: data.id.slice(0, 8).toUpperCase(),
      notified: notification.delivered.length > 0
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
