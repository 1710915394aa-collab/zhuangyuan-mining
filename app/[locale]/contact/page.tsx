import { Clock3, Mail, MessageCircle, Send, Smartphone } from "lucide-react";
import { notFound } from "next/navigation";
import { InquiryForm } from "@/components/inquiry-form";
import { ButtonLink } from "@/components/button-link";
import {
  dict,
  salesEmail,
  telegramHandle,
  wechatNumber,
  whatsappDisplay,
  whatsappNumber
} from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ product?: string; from?: string; utm_source?: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const t = dict[locale];

  return createMetadata({
    locale,
    path: "/contact",
    title: t.pages.contactTitle,
    description: t.pages.contactSub,
    keywords: ["ASIC miner quote", "WhatsApp ASIC supplier", "mining hosting contact", "global shipping miner"]
  });
}

export default async function ContactPage({ params, searchParams }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const t = dict[locale];
  const query = searchParams ? await searchParams : {};

  return (
    <div className="bg-ink-950">
      <section className="border-b border-gold-500/15 bg-black py-16">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold uppercase text-gold-500">
              <Send className="size-4" aria-hidden="true" />
              Contact
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold text-white md:text-6xl">{t.pages.contactTitle}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-7 text-stone-300">{t.pages.contactSub}</p>
          </div>
          <div className="surface-panel rounded-lg p-6">
            <p className="text-sm font-semibold uppercase text-gold-500">WhatsApp</p>
            <p className="mt-3 text-3xl font-semibold text-white">{whatsappDisplay}</p>
            <div className="mt-5">
              <ButtonLink href={`https://wa.me/${whatsappNumber}`} target="_blank" icon={MessageCircle}>
                {t.common.whatsappContact}
              </ButtonLink>
            </div>
            <div className="mt-6 grid gap-3 text-sm text-stone-300">
              <p className="flex items-center gap-2">
                <Mail className="size-4 text-gold-500" aria-hidden="true" />
                Email: {salesEmail}
              </p>
              <p className="flex items-center gap-2">
                <Send className="size-4 text-gold-500" aria-hidden="true" />
                Telegram: {telegramHandle}
              </p>
              <p className="flex items-center gap-2">
                <Smartphone className="size-4 text-gold-500" aria-hidden="true" />
                WeChat: {wechatNumber}
              </p>
              <p className="flex items-center gap-2">
                <Clock3 className="size-4 text-gold-500" aria-hidden="true" />
                {locale === "zh" ? "工作时间内尽快回复" : "Replies during business hours, UTC+8"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-14">
        <div className="grid gap-6 lg:grid-cols-[0.68fr_1.32fr]">
          <aside className="rounded-lg border border-gold-500/20 bg-gold-500/[0.06] p-6">
            <p className="text-sm font-semibold uppercase text-gold-500">
              {locale === "zh" ? "快速获得准确报价" : "For an accurate quote"}
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              {locale === "zh" ? "请准备以下信息" : "Include these details"}
            </h2>
            <ul className="mt-5 grid gap-3 text-sm leading-6 text-stone-300">
              {(locale === "zh"
                ? ["矿机型号与数量", "全新或二手机需求", "目的地国家和城市", "是否需要矿机托管", "预计采购时间"]
                : ["Miner model and quantity", "New or used condition", "Destination country and city", "Whether hosting is required", "Expected purchase timeline"]
              ).map((item) => (
                <li key={item} className="rounded-lg border border-white/10 bg-black/25 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </aside>
          <InquiryForm locale={locale} kind="contact" defaultProduct={query.product || ""} entrySource={query.utm_source || query.from} />
        </div>
      </section>
    </div>
  );
}
