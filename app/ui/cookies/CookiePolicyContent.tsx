"use client";

import { useTranslations } from "next-intl";
import { useCookieConsent } from "@/components/context/CookieConsentProvider";

interface CookieRow {
  name: string;
  provider: string;
  purpose: string;
  duration: string;
  type: string;
}

export default function CookiePolicyContent() {
  const t = useTranslations("CookiePolicy");
  const { openSettings } = useCookieConsent();

  const categories = ["necessary", "statistics", "marketing"] as const;

  const cookieTable = t.raw("table.rows") as CookieRow[];

  return (
    <article className="container mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-2">{t("title")}</h1>
      <p className="mb-8 text-sm text-[var(--background)]/70">
        {t("lastUpdated")}
      </p>

      <Section title={t("intro.title")}>
        <p>{t("intro.body")}</p>
      </Section>

      <Section title={t("what.title")}>
        <p>{t("what.body")}</p>
      </Section>

      <Section title={t("legalBasis.title")}>
        <p>{t("legalBasis.body")}</p>
      </Section>

      <Section title={t("categories.title")}>
        <div className="space-y-5">
          {categories.map((key) => (
            <div key={key}>
              <h3 className="text-lg font-semibold">
                {t(`categories.${key}.title`)}
              </h3>
              <p className="mt-1">{t(`categories.${key}.body`)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={t("table.title")}>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/20">
                <th className="py-2 pr-3 font-semibold">
                  {t("table.headers.name")}
                </th>
                <th className="py-2 pr-3 font-semibold">
                  {t("table.headers.provider")}
                </th>
                <th className="py-2 pr-3 font-semibold">
                  {t("table.headers.purpose")}
                </th>
                <th className="py-2 pr-3 font-semibold">
                  {t("table.headers.duration")}
                </th>
                <th className="py-2 font-semibold">
                  {t("table.headers.type")}
                </th>
              </tr>
            </thead>
            <tbody>
              {cookieTable.map((row, index) => (
                <tr key={index} className="border-b border-white/10 align-top">
                  <td className="py-2 pr-3">{row.name}</td>
                  <td className="py-2 pr-3">{row.provider}</td>
                  <td className="py-2 pr-3">{row.purpose}</td>
                  <td className="py-2 pr-3">{row.duration}</td>
                  <td className="py-2">{row.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title={t("thirdParties.title")}>
        <p>{t("thirdParties.body")}</p>
      </Section>

      <Section title={t("rights.title")}>
        <p className="mb-3">{t("rights.body")}</p>
        <ul className="list-disc space-y-1 pl-6">
          {(t.raw("rights.items") as string[]).map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={t("manage.title")}>
        <p className="mb-4">{t("manage.body")}</p>
        <button
          type="button"
          onClick={openSettings}
          className="rounded-lg bg-[var(--tertiary-color)] px-5 py-2 text-sm font-bold transition hover:bg-red-800"
        >
          {t("manage.button")}
        </button>
      </Section>

      <Section title={t("contact.title")}>
        <p>{t("contact.body")}</p>
      </Section>
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8 leading-relaxed">
      <h2 className="mb-3">{title}</h2>
      {children}
    </section>
  );
}
