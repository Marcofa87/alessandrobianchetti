"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";

export type ConsentCategory = "necessary" | "statistics" | "marketing";

export interface ConsentPreferences {
  necessary: true;
  statistics: boolean;
  marketing: boolean;
}

export interface StoredConsent extends ConsentPreferences {
  timestamp: number;
}

interface CookieConsentContextType {
  consent: StoredConsent | null;
  hasDecided: boolean;
  isBannerVisible: boolean;
  isSettingsOpen: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  savePreferences: (preferences: Omit<ConsentPreferences, "necessary">) => void;
  openSettings: () => void;
  closeSettings: () => void;
}

const CONSENT_COOKIE_NAME = "cookie_consent";
// Il consenso deve essere rinnovato almeno ogni 12 mesi (GDPR).
const CONSENT_MAX_AGE_DAYS = 365;

const CookieConsentContext = createContext<CookieConsentContextType | undefined>(
  undefined
);

type GtagConsentValue = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function pushConsentUpdate(preferences: ConsentPreferences) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  const statistics: GtagConsentValue = preferences.statistics
    ? "granted"
    : "denied";
  const marketing: GtagConsentValue = preferences.marketing
    ? "granted"
    : "denied";

  // Formato richiesto da Google Consent Mode v2.
  window.dataLayer.push([
    "consent",
    "update",
    {
      analytics_storage: statistics,
      ad_storage: marketing,
      ad_user_data: marketing,
      ad_personalization: marketing,
    },
  ]);
}

function readStoredConsent(): StoredConsent | null {
  if (typeof document === "undefined") return null;

  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${CONSENT_COOKIE_NAME}=`));

  if (!match) return null;

  try {
    const value = decodeURIComponent(match.split("=").slice(1).join("="));
    const parsed = JSON.parse(value) as Partial<StoredConsent>;

    if (typeof parsed.timestamp !== "number") return null;

    const ageMs = Date.now() - parsed.timestamp;
    const maxAgeMs = CONSENT_MAX_AGE_DAYS * 24 * 60 * 60 * 1000;
    // Consenso scaduto: va richiesto di nuovo.
    if (ageMs > maxAgeMs) return null;

    return {
      necessary: true,
      statistics: Boolean(parsed.statistics),
      marketing: Boolean(parsed.marketing),
      timestamp: parsed.timestamp,
    };
  } catch {
    return null;
  }
}

function writeStoredConsent(consent: StoredConsent) {
  if (typeof document === "undefined") return;

  const value = encodeURIComponent(JSON.stringify(consent));
  const maxAge = CONSENT_MAX_AGE_DAYS * 24 * 60 * 60;
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";

  document.cookie = `${CONSENT_COOKIE_NAME}=${value}; path=/; max-age=${maxAge}; SameSite=Lax${secure}`;
}

export const CookieConsentProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [consent, setConsent] = useState<StoredConsent | null>(null);
  const [hasDecided, setHasDecided] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    const stored = readStoredConsent();
    if (stored) {
      setConsent(stored);
      setHasDecided(true);
      pushConsentUpdate(stored);
    } else {
      setIsBannerVisible(true);
    }
  }, []);

  const persist = useCallback(
    (preferences: ConsentPreferences) => {
      const stored: StoredConsent = {
        ...preferences,
        timestamp: Date.now(),
      };
      writeStoredConsent(stored);
      pushConsentUpdate(stored);
      setConsent(stored);
      setHasDecided(true);
      setIsBannerVisible(false);
      setIsSettingsOpen(false);
    },
    []
  );

  const acceptAll = useCallback(() => {
    persist({ necessary: true, statistics: true, marketing: true });
  }, [persist]);

  const rejectAll = useCallback(() => {
    persist({ necessary: true, statistics: false, marketing: false });
  }, [persist]);

  const savePreferences = useCallback(
    (preferences: Omit<ConsentPreferences, "necessary">) => {
      persist({ necessary: true, ...preferences });
    },
    [persist]
  );

  const openSettings = useCallback(() => {
    setIsSettingsOpen(true);
    setIsBannerVisible(true);
  }, []);

  const closeSettings = useCallback(() => {
    setIsSettingsOpen(false);
    // Se l'utente non ha ancora deciso, il banner resta visibile.
    if (hasDecided) {
      setIsBannerVisible(false);
    }
  }, [hasDecided]);

  const value = useMemo(
    () => ({
      consent,
      hasDecided,
      isBannerVisible,
      isSettingsOpen,
      acceptAll,
      rejectAll,
      savePreferences,
      openSettings,
      closeSettings,
    }),
    [
      consent,
      hasDecided,
      isBannerVisible,
      isSettingsOpen,
      acceptAll,
      rejectAll,
      savePreferences,
      openSettings,
      closeSettings,
    ]
  );

  return (
    <CookieConsentContext.Provider value={value}>
      {children}
    </CookieConsentContext.Provider>
  );
};

export const useCookieConsent = () => {
  const context = useContext(CookieConsentContext);
  if (!context) {
    throw new Error(
      "useCookieConsent must be used within a CookieConsentProvider"
    );
  }
  return context;
};
