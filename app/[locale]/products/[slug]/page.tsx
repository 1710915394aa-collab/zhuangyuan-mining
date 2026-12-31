import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { minerQuotes, quoteCondition, quoteHashrate, quoteLabel, formatUsd } from "@/lib/pricing";
import { quoteSlug, getReference } from "@/lib/product-reference";
import { isLocale, locales, localizedPath, type Locale } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => minerQuotes.map((q) => ({ locale, slug: quoteSlug(q) })));
}

export async function generateMetadata({ params }: Props) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const q = minerQuotes.find((item) => quoteSlug(item) === slug);
  if (!q) return {};
  const title = `${q.model} ${quoteHashrate(q)} | Zhongyuan Technology`;
  return createMetadata({ locale, path: `/products/${slug}`, title,
    description: locale === "zh" ? "查看矿机报价、参考规格及询盘信息。" : "View the miner quote, reference specifications and inquiry options.",
    keywords: [q.model, q.coin, "ASIC miner"] });
}

export default async function ProductDetail({ params }: Props) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const zh = locale === "zh";
  const q = minerQuotes.find((item) => quoteSlug(item) === slug);
  if (!q) notFound();
  const ref = getReference(q);
  return (
    <div className="section-shell py-12 md:py-16">
      <Link href={localizedPath(locale, "/products")} className="inline-flex items-center gap-2 text-sm text-gold-100">
        <ArrowLeft className="size-4" aria-hidden="true" /> {zh ? "返回产品列表" : "Back to products"}
      </Link>
      <p className="mt-8 text-sm font-semibold uppercase text-gold-500">{q.coin} · {quoteCondition(q.condition, locale)}</p>
      <h1 className="mt-3 text-4xl font-semibold text-white md:text-6xl">{q.model} {quoteHashrate(q)}</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="surface-panel rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-white">{zh ? "报价信息" : "Quote information"}</h2>
          <p className="mt-4 text-4xl font-semibold text-gold-100">{formatUsd(q.priceUsd)} USD</p>
          <p className="mt-4 text-sm leading-6 text-stone-400">{zh ? "库存、运费、批次及质保以书面报价确认。" : "Availability, shipping, batch and warranty are confirmed in the written quotation."}</p>
          <Link href={localizedPath(locale, "/contact") + "?from=product-detail&product=" + encodeURIComponent(quoteLabel(q))}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-3 font-semibold text-black">
            {zh ? "咨询此型号" : "Request a quote"} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </section>
        <section className="surface-panel rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-white">{zh ? "规格参考" : "Reference specifications"}</h2>
          <dl className="mt-5 grid gap-3 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-stone-400">{zh ? "算力" : "Hashrate"}</dt><dd>{quoteHashrate(q)}</dd></div>
            {ref && <>
              <div className="flex justify-between gap-3"><dt className="text-stone-400">{zh ? "典型功耗" : "Typical power"}</dt><dd>{ref.power} W</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-stone-400">{zh ? "典型能效" : "Typical efficiency"}</dt><dd>{ref.efficiency} J/TH</dd></div>
            </>}
          </dl>
          {ref ? <a href={ref.source} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-gold-100">{ref.label} <ExternalLink className="size-4" aria-hidden="true" /></a>
            : <p className="mt-5 text-sm text-stone-400">{zh ? "其他规格请向销售确认。" : "Please confirm additional specifications with sales."}</p>}
          {ref && <p className="mt-3 text-xs leading-5 text-stone-400">{zh ? "厂商典型值，实际设备表现可能不同。" : "Manufacturer typical values. Actual units may vary."}</p>}
        </section>
      </div>
    </div>
  );
}