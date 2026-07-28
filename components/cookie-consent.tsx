"use client";

import { Cookie, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { TrackingPixels } from "./tracking-pixels";

type Consent = "accepted" | "rejected" | null;

const storageKey = "zhongyuan-cookie-consent-v1";

export function CookieConsent({ trackingConfigured }: { trackingConfigured: boolean }) {
  const [consent, setConsent] = useState<Consent>(null);
  const [loaded, setLoaded] = useState(false);
  const pathname = usePathname();
  const locale = pathname.startsWith("/zh") ? "zh" : "en";

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    setConsent(stored === "accepted" || stored === "rejected" ? stored : null);
    setLoaded(true);
  }, []);

  function choose(value: Exclude<Consent, null>) {
    window.localStorage.setItem(storageKey, value);
    setConsent(value);
  }

  if (!trackingConfigured) return null;

  return (
    <>
      {consent === "accepted" ? <TrackingPixels /> : null}
      {loaded && consent === null ? (
        <aside
          aria-label={locale === "zh" ? "Cookie 设置" : "Cookie preferences"}
          className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-4xl rounded-lg border border-gold-500/30 bg-black/95 p-4 shadow-2xl backdrop-blur md:p-5"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-lg border border-gold-500/25 bg-gold-500/10">
                <Cookie className="size-5 text-gold-500" aria-hidden="true" />
              </div>
              <div>
                <p className="flex items-center gap-2 font-semibold text-white">
                  {locale === "zh" ? "网站统计与广告 Cookie" : "Analytics & advertising cookies"}
                  <ShieldCheck className="size-4 text-gold-500" aria-hidden="true" />
                </p>
                <p className="mt-1 max-w-2xl text-xs leading-5 text-stone-400">
                  {locale === "zh"
                    ? "经你同意后，我们会加载 Google、Meta 或 TikTok 统计工具，用于衡量询盘和改善广告效果。拒绝不会影响网站主要功能。"
                    : "With your consent, we load configured Google, Meta or TikTok tools to measure inquiries and improve advertising. Rejecting does not affect the website's main functions."}{" "}
                  <Link href={`/${locale}/privacy-policy`} className="font-semibold text-gold-100 hover:text-gold-300">
                    {locale === "zh" ? "查看隐私政策" : "Privacy Policy"}
                  </Link>
                </p>
              </div>
            </div>
            <div className="grid shrink-0 grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => choose("rejected")}
                className="min-h-10 rounded-lg border border-white/15 px-4 text-sm font-semibold text-stone-200 hover:border-gold-500/35"
              >
                {locale === "zh" ? "拒绝" : "Reject"}
              </button>
              <button
                type="button"
                onClick={() => choose("accepted")}
                className="min-h-10 rounded-lg bg-gold-500 px-4 text-sm font-semibold text-black hover:bg-gold-300"
              >
                {locale === "zh" ? "同意" : "Accept"}
              </button>
            </div>
          </div>
        </aside>
      ) : null}
    </>
  );
}
