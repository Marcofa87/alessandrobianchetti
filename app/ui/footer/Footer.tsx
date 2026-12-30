import { FaWhatsapp } from "react-icons/fa";
import { FiFacebook, FiInstagram, FiLinkedin } from "react-icons/fi";
import { useTranslations } from "next-intl";
import Link from "next/link";
import CookiePreferencesButton from "../cookies/CookiePreferencesButton";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="w-3/4 md:max-w-3xl mx-auto mt-12 pb-8">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          <Link
            href="/cookie-policy"
            className="transition-colors duration-200 hover:text-[var(--tertiary-color)]"
          >
            {t("cookiePolicy")}
          </Link>
          <CookiePreferencesButton />
        </div>

        <div className="flex">
          <a
            href="https://www.instagram.com/alexroma84/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my Instagram profile"
          >
            <FiInstagram className="mr-4 text-2xl transform transition-transform duration-200 hover:-translate-y-1 hover:text-[var(--tertiary-color)]" />
          </a>
          <a
            href="https://www.linkedin.com/in/alessandro-bianchetti-53562a88/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my LinkedIn profile"
          >
            <FiLinkedin className="text-2xl mr-3 transform transition-transform duration-200 hover:-translate-y-1 hover:text-[var(--tertiary-color)]" />
          </a>
          <a
            href="https://www.facebook.com/alessandro.bianchetti.39/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my Facebook profile"
          >
            <FiFacebook className="text-2xl mr-3 transform transition-transform duration-200 hover:-translate-y-1 hover:text-[var(--tertiary-color)]" />
          </a>
          <a
            href="https://wa.me/393394955810"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact me on WhatsApp"
          >
            <FaWhatsapp className="text-2xl transform transition-transform duration-200 hover:-translate-y-1 hover:text-[var(--tertiary-color)]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
