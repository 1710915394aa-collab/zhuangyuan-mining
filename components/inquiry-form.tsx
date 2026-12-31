"use client";

import { MessageCircle, Send } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { dict, products, whatsappNumber } from "@/lib/content";
import { minerQuotes, quoteLabel } from "@/lib/pricing";
import { trackLead } from "@/lib/tracking";

type InquiryKind = "quote" | "hosting" | "contact";

type InquiryFormProps = {
  locale: Locale;
  kind: InquiryKind;
  defaultProduct?: string;
  entrySource?: string;
};

type FormState = "idle" | "submitting" | "success" | "error";

export function InquiryForm({ locale, kind, defaultProduct = "", entrySource }: InquiryFormProps) {
  const t = dict[locale];
  const [status, setStatus] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    setMessage("");
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const email = typeof payload.email === "string" ? payload.email.trim() : "";
    const whatsapp = typeof payload.whatsapp === "string" ? payload.whatsapp.trim() : "";

    if (!email && !whatsapp) {
      setStatus("error");
      setMessage(locale === "zh" ? "请填写 WhatsApp 或邮箱，至少保留一种联系方式。" : "Enter a WhatsApp number or email address.");
      return;
    }

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          kind,
          locale,
          source: entrySource ? entrySource.trim().slice(0, 100) : kind === "hosting" ? "hosting" : "website",
          page_url: typeof window !== "undefined" ? window.location.href : ""
        })
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; reference?: string } | null;

      if (!response.ok || !result?.ok) {
        throw new Error("request failed");
      }

      trackLead({
        kind,
        product: typeof payload.product === "string" ? payload.product : typeof payload.machine_type === "string" ? payload.machine_type : undefined,
        quantity: typeof payload.quantity === "string" ? payload.quantity : undefined,
        locale
      });
      setStatus("success");
      setMessage(
        result.reference
          ? `${t.common.sent} ${locale === "zh" ? "询盘编号" : "Reference"}: ${result.reference}`
          : t.common.sent
      );
      form.reset();
    } catch {
      setStatus("error");
      setMessage(t.common.failed);
    }
  }

  const intro =
    kind === "hosting" ? t.forms.hostingMessage : kind === "quote" ? t.forms.quoteMessage : t.forms.contactMessage;
  const whatsappText = encodeURIComponent(
    locale === "zh"
      ? `你好，我想咨询${defaultProduct ? ` ${defaultProduct}` : " ASIC 矿机"}的最新报价。`
      : `Hello, I would like a current quote for${defaultProduct ? ` ${defaultProduct}` : " ASIC miners"}.`
  );

  return (
    <form onSubmit={handleSubmit} className="surface-panel rounded-lg p-5">
      <p className="mb-5 text-sm leading-6 text-stone-400">{intro}</p>
      <input type="text" name="company_url" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.common.name} name="name" required autoComplete="name" />
        <Field label={locale === "zh" ? "公司名称（选填）" : "Company (optional)"} name="company" autoComplete="organization" />
        <Field label={t.common.country} name="country" autoComplete="country-name" />
        {kind === "hosting" ? (
          <Field label={t.common.machineType} name="machine_type" />
        ) : (
          <label className="grid gap-2">
            <span className="text-sm font-medium text-stone-300">{t.common.product}</span>
            <select
              name="product"
              defaultValue={defaultProduct}
              className="min-h-12 rounded-lg border border-white/10 bg-black/50 px-3 text-sm text-white outline-none focus:border-gold-500/60"
            >
              <option value="">{locale === "zh" ? "请选择产品" : "Select product"}</option>
              {minerQuotes.map((quote) => (
                <option key={quoteLabel(quote)} value={quoteLabel(quote)}>
                  {quoteLabel(quote)}
                </option>
              ))}
              {defaultProduct && !minerQuotes.some((quote) => quoteLabel(quote) === defaultProduct) && (
                <option value={defaultProduct}>{defaultProduct}</option>
              )}
              {products.filter((product) => product.model !== defaultProduct).map((product) => (
                <option key={product.id} value={product.model}>{product.model}</option>
              ))}
            </select>
          </label>
        )}
        <Field label={t.common.quantity} name="quantity" />
        <label className="grid gap-2">
          <span className="text-sm font-medium text-stone-300">{locale === "zh" ? "预计采购时间" : "Purchase timeline"}</span>
          <select
            name="purchase_timeline"
            defaultValue=""
            className="min-h-12 rounded-lg border border-white/10 bg-black/50 px-3 text-sm text-white outline-none focus:border-gold-500/60"
          >
            <option value="">{locale === "zh" ? "请选择" : "Select timeline"}</option>
            <option value="Within 7 days">{locale === "zh" ? "7 天内" : "Within 7 days"}</option>
            <option value="Within 30 days">{locale === "zh" ? "30 天内" : "Within 30 days"}</option>
            <option value="Researching">{locale === "zh" ? "正在了解" : "Researching"}</option>
          </select>
        </label>
        <Field label={`${t.common.whatsapp} (${locale === "zh" ? "或邮箱" : "or email"})`} name="whatsapp" autoComplete="tel" inputMode="tel" />
        <Field label={`${t.common.email} (${locale === "zh" ? "或 WhatsApp" : "or WhatsApp"})`} name="email" type="email" autoComplete="email" />
        <label className="grid gap-2 sm:col-span-2">
          <span className="text-sm font-medium text-stone-300">{t.common.message}</span>
          <textarea
            name="message"
            rows={5}
            className="rounded-lg border border-white/10 bg-black/50 px-3 py-3 text-sm text-white outline-none focus:border-gold-500/60"
          />
        </label>
      </div>

      <label className="mt-5 flex items-start gap-3 rounded-lg border border-white/10 bg-black/30 p-4">
        <input type="checkbox" name="privacy_consent" required className="mt-1 size-4 accent-[#D4AF37]" />
        <span className="text-xs leading-5 text-stone-400">
          {locale === "zh" ? "我同意中源科技使用以上信息处理报价，并已阅读" : "I agree that Zhongyuan Technology may use this information to handle my quotation request, and I have read the"}{" "}
          <Link href={localizedPath(locale, "/privacy-policy")} className="font-semibold text-gold-100 hover:text-gold-300">
            {locale === "zh" ? "隐私政策" : "Privacy Policy"}
          </Link>
          {locale === "zh" ? "。" : "."}
        </span>
      </label>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Send className="size-4" aria-hidden="true" />
          {status === "submitting" ? t.common.sending : t.common.sendInquiry}
        </button>
        <a
          href={`https://wa.me/${whatsappNumber}?text=${whatsappText}`}
          target="_blank"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-gold-500/35 px-5 py-3 text-sm font-semibold text-gold-100 hover:bg-gold-500/10"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>

      {message ? (
        <p
          role={status === "error" ? "alert" : "status"}
          aria-live="polite"
          className={`mt-4 rounded-lg border px-4 py-3 text-sm ${
            status === "success"
              ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-200"
              : "border-red-400/25 bg-red-400/10 text-red-200"
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
  inputMode
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-stone-300">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className="min-h-12 rounded-lg border border-white/10 bg-black/50 px-3 text-sm text-white outline-none focus:border-gold-500/60"
      />
    </label>
  );
}

