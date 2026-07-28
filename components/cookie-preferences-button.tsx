"use client";

import type { Locale } from "@/lib/i18n";

export function CookiePreferencesButton({ locale }: { locale: Locale }) {
  function resetConsent() {
    window.localStorage.removeItem("zhongyuan-cookie-consent-v1");
    window.location.reload();
  }

  return (
    <button type="button" onClick={resetConsent} className="text-left text-xs text-stone-500 hover:text-gold-100">
      {locale === "zh" ? "Cookie 设置" : "Cookie preferences"}
    </button>
  );
}
