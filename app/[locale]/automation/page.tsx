import { notFound } from "next/navigation";
import { AutomationConsole } from "@/components/automation-console";
import { createMetadata } from "@/lib/metadata";
import { isLocale, type Locale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    return {};
  }

  const locale = rawLocale as Locale;

  return {
    ...createMetadata({
      locale,
      path: "/automation",
      title: locale === "zh" ? "AI 销售自动化控制台 | 中源科技" : "AI Sales Automation Console | Zhongyuan Technology",
      description:
        locale === "zh"
          ? "中源科技矿机销售与矿场托管的本地 AI 自动化控制台。"
          : "Local AI automation console for ASIC miner sales and mining hosting."
    }),
    robots: {
      index: false,
      follow: false
    }
  };
}

export default async function AutomationPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  return <AutomationConsole />;
}
