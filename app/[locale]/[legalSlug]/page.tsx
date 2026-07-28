import { ArrowLeft, FileCheck2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/metadata";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { isLegalSlug, legalDocuments, legalSlugs } from "@/lib/legal";

type PageProps = {
  params: Promise<{ locale: string; legalSlug: string }>;
};

export function generateStaticParams() {
  return (["en", "zh"] as const).flatMap((locale) =>
    legalSlugs.map((legalSlug) => ({ locale, legalSlug }))
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { locale: rawLocale, legalSlug: rawSlug } = await params;
  if (!isLocale(rawLocale) || !isLegalSlug(rawSlug)) return {};
  const document = legalDocuments[rawLocale][rawSlug];

  return createMetadata({
    locale: rawLocale,
    path: `/${rawSlug}`,
    title: document.title,
    description: document.description,
    keywords: ["Zhongyuan Technology", "ASIC miner terms", "mining equipment policy"]
  });
}

export default async function LegalPage({ params }: PageProps) {
  const { locale: rawLocale, legalSlug: rawSlug } = await params;
  if (!isLocale(rawLocale) || !isLegalSlug(rawSlug)) notFound();

  const locale = rawLocale as Locale;
  const document = legalDocuments[locale][rawSlug];

  return (
    <div className="bg-ink-950">
      <section className="border-b border-gold-500/12 bg-black py-14">
        <div className="section-shell">
          <Link
            href={localizedPath(locale)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-100 hover:text-gold-300"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {locale === "zh" ? "返回首页" : "Back to home"}
          </Link>
          <div className="mt-8 flex max-w-4xl items-start gap-4">
            <div className="grid size-11 shrink-0 place-items-center rounded-lg border border-gold-500/30 bg-gold-500/10">
              <FileCheck2 className="size-5 text-gold-500" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase text-gold-500">
                {locale === "zh" ? "交易与网站政策" : "Business & Website Policy"}
              </p>
              <h1 className="mt-3 text-4xl font-semibold text-white md:text-6xl">{document.title}</h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-stone-300">{document.description}</p>
              <p className="mt-4 text-sm text-stone-500">{document.updated}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell grid gap-5 py-14">
        {document.sections.map((section) => (
          <article key={section.title} className="surface-panel rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-white">{section.title}</h2>
            <div className="mt-4 grid gap-3">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-4xl text-sm leading-7 text-stone-300 md:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
            {section.bullets ? (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {section.bullets.map((item) => (
                  <li key={item} className="rounded-lg border border-white/10 bg-black/35 px-4 py-3 text-sm text-stone-300">
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </section>
    </div>
  );
}
