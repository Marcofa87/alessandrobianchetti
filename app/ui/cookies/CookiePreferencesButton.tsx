"use client";

import { useTranslations } from "next-intl";
import { useCookieConsent } from "@/components/context/CookieConsentProvider";

export default function CookiePreferencesButton() {
  const t = useTranslations("CookieBanner");
  const { openSettings } = useCookieConsent();

  return (
    <button
      type="button"
      onClick={openSettings}
      className="transition-colors duration-200 hover:text-[var(--tertiary-color)]"
    >
      {t("manageButton")}
    </button>
  );
}
