import Link from "next/link";
import { Clock3, Mail, MapPin, MessageCircle, Send, Smartphone } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import {
  dict,
  navItems,
  salesEmail,
  telegramHandle,
  wechatNumber,
  whatsappDisplay,
  whatsappNumber
} from "@/lib/content";
import { CookiePreferencesButton } from "./cookie-preferences-button";
import { Logo } from "./logo";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = dict[locale];
  const policyLinks = [
    ["privacy-policy", locale === "zh" ? "隐私政策" : "Privacy Policy"],
    ["terms", locale === "zh" ? "条款与条件" : "Terms & Conditions"],
    ["shipping-policy", locale === "zh" ? "运输政策" : "Shipping Policy"],
    ["warranty-policy", locale === "zh" ? "质保与售后" : "Warranty & After-sales"],
    ["payment-security", locale === "zh" ? "付款安全" : "Payment Security"]
  ] as const;

  return (
    <footer className="border-t border-gold-500/15 bg-black">
      <div className="section-shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.9fr_1.2fr]">
        <div>
          <Logo locale={locale} />
          <p className="mt-5 max-w-md text-sm leading-6 text-stone-400">
            {locale === "zh"
              ? "中源科技为海外客户提供全新与二手 ASIC 矿机、发货前验机、全球运输和矿机托管服务。"
              : "Zhongyuan Technology supplies new and used ASIC miners, pre-shipment inspection, global logistics and mining hosting for international buyers."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-gold-500/35 px-4 py-2 text-sm font-semibold text-gold-100 hover:bg-gold-500/10"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {whatsappDisplay}
            </Link>
            <Link
              href={`mailto:${salesEmail}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-stone-200 hover:border-gold-500/35 hover:text-gold-100"
            >
              <Mail className="size-4" aria-hidden="true" />
              Email
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase text-gold-500">
            {locale === "zh" ? "政策" : "Policies"}
          </h2>
          <nav className="mt-4 grid gap-2">
            {policyLinks.map(([slug, label]) => (
              <Link
                key={slug}
                href={localizedPath(locale, `/${slug}`)}
                className="text-sm text-stone-400 hover:text-gold-100"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase text-gold-500">Navigation</h2>
          <nav className="mt-4 grid gap-2">
            {navItems.map((item) => (
              <Link key={item.key} href={localizedPath(locale, item.href)} className="text-sm text-stone-400 hover:text-gold-100">
                {t.nav[item.key]}
              </Link>
            ))}
            <Link href="/antminer-s21-200t" className="text-sm text-stone-400 hover:text-gold-100">
              Antminer S21 200T
            </Link>
            <Link href="/asic-miner-hosting" className="text-sm text-stone-400 hover:text-gold-100">
              ASIC Miner Hosting
            </Link>
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase text-gold-500">Contact</h2>
          <div className="mt-4 grid gap-3 text-sm text-stone-400">
            <p className="flex items-center gap-2">
              <Mail className="size-4 text-gold-500" aria-hidden="true" />
              {salesEmail}
            </p>
            <p className="flex items-center gap-2">
              <MessageCircle className="size-4 text-gold-500" aria-hidden="true" />
              WhatsApp: {whatsappDisplay}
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
              <MapPin className="size-4 text-gold-500" aria-hidden="true" />
              Shenzhen, Guangdong, China
            </p>
            <p className="flex items-center gap-2">
              <Clock3 className="size-4 text-gold-500" aria-hidden="true" />
              Mon-Sat, 09:00-22:00 UTC+8
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="section-shell flex flex-col gap-2 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Zhongyuan Technology. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <CookiePreferencesButton locale={locale} />
            <p>ASIC Miner Supplier & Mining Hosting Service</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
