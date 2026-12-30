"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useCookieConsent } from "@/components/context/CookieConsentProvider";

export default function CookieBanner() {
  const t = useTranslations("CookieBanner");
  const {
    isBannerVisible,
    isSettingsOpen,
    consent,
    acceptAll,
    rejectAll,
    savePreferences,
    openSettings,
    closeSettings,
    hasDecided,
  } = useCookieConsent();

  const [statistics, setStatistics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (isSettingsOpen) {
      setStatistics(consent?.statistics ?? false);
      setMarketing(consent?.marketing ?? false);
    }
  }, [isSettingsOpen, consent]);

  if (!isBannerVisible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("title")}
      className="fixed inset-x-0 bottom-0 z-50 flex justify-center p-4"
    >
      <div className="w-full max-w-3xl rounded-2xl border border-white/15 bg-[var(--color)] p-6 shadow-2xl">
        <h2 className="mb-2 text-xl font-bold">{t("title")}</h2>
        <p className="mb-4 text-sm leading-relaxed text-[var(--background)]/90">
          {t("description")}{" "}
          <Link
            href="/cookie-policy"
            className="underline hover:text-[var(--tertiary-color)]"
          >
            {t("policyLink")}
          </Link>
          .
        </p>

        {isSettingsOpen && (
          <div className="mb-4 space-y-3">
            <CategoryRow
              title={t("categories.necessary.title")}
              description={t("categories.necessary.description")}
              checked
              disabled
              alwaysOnLabel={t("alwaysActive")}
            />
            <CategoryRow
              title={t("categories.statistics.title")}
              description={t("categories.statistics.description")}
              checked={statistics}
              onChange={setStatistics}
            />
            <CategoryRow
              title={t("categories.marketing.title")}
              description={t("categories.marketing.description")}
              checked={marketing}
              onChange={setMarketing}
            />
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-end">
          {isSettingsOpen ? (
            <>
              {hasDecided && (
                <button
                  type="button"
                  onClick={closeSettings}
                  className="order-3 rounded-lg border border-white/30 px-5 py-2 text-sm font-semibold transition hover:border-white/60 sm:order-none"
                >
                  {t("close")}
                </button>
              )}
              <button
                type="button"
                onClick={rejectAll}
                className="rounded-lg border border-white/30 px-5 py-2 text-sm font-semibold transition hover:border-white/60"
              >
                {t("rejectAll")}
              </button>
              <button
                type="button"
                onClick={() => savePreferences({ statistics, marketing })}
                className="rounded-lg bg-[var(--tertiary-color)] px-5 py-2 text-sm font-bold transition hover:bg-red-800"
              >
                {t("savePreferences")}
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-lg bg-[var(--tertiary-color)] px-5 py-2 text-sm font-bold transition hover:bg-red-800"
              >
                {t("acceptAll")}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={openSettings}
                className="rounded-lg border border-white/30 px-5 py-2 text-sm font-semibold transition hover:border-white/60"
              >
                {t("customize")}
              </button>
              <button
                type="button"
                onClick={rejectAll}
                className="rounded-lg border border-white/30 px-5 py-2 text-sm font-semibold transition hover:border-white/60"
              >
                {t("rejectAll")}
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-lg bg-[var(--tertiary-color)] px-5 py-2 text-sm font-bold transition hover:bg-red-800"
              >
                {t("acceptAll")}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

interface CategoryRowProps {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  alwaysOnLabel?: string;
  onChange?: (value: boolean) => void;
}

function CategoryRow({
  title,
  description,
  checked,
  disabled,
  alwaysOnLabel,
  onChange,
}: CategoryRowProps) {
  return (
    <label
      className={`flex items-start gap-3 rounded-lg border border-white/10 p-3 ${
        disabled ? "opacity-80" : "cursor-pointer"
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="mt-1 h-4 w-4 accent-[var(--tertiary-color)]"
      />
      <span className="flex-1">
        <span className="flex items-center justify-between gap-2">
          <span className="font-semibold">{title}</span>
          {disabled && alwaysOnLabel && (
            <span className="text-xs uppercase tracking-wide text-[var(--tertiary-color)]">
              {alwaysOnLabel}
            </span>
          )}
        </span>
        <span className="mt-1 block text-sm text-[var(--background)]/80">
          {description}
        </span>
      </span>
    </label>
  );
}
