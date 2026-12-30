// app/cookie-policy/page.tsx
import CookiePolicyContent from "@/components/ui/cookies/CookiePolicyContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy - Alessandro Bianchetti Personal Trainer",
  description:
    "Informativa sui cookie conforme al GDPR e alla Direttiva ePrivacy: tipologie di cookie, finalità, durata e gestione del consenso.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <CookiePolicyContent />;
}
