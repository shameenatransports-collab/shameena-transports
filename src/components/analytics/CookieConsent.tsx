import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { initTagManager, trackPageView } from "@/lib/analytics";

interface ConsentPreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

interface StoredConsent extends ConsentPreferences {
  ts: string; // ISO timestamp — DPDP audit trail
  version: number;
}

const CONSENT_KEY = "sta_corporate_cookie_consent";
const CONSENT_VERSION = 2; // bump on policy change to re-prompt users

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState<ConsentPreferences>({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    try {
      const savedRaw = localStorage.getItem(CONSENT_KEY);
      if (!savedRaw) {
        const timer = setTimeout(() => setOpen(true), 1500);
        return () => clearTimeout(timer);
      }
      const parsed = JSON.parse(savedRaw) as Partial<StoredConsent>;
      // Re-prompt if user consented before the current policy version
      if (!parsed.version || parsed.version < CONSENT_VERSION) {
        const timer = setTimeout(() => setOpen(true), 1500);
        return () => clearTimeout(timer);
      }
      updateGoogleConsent(parsed as ConsentPreferences);
    } catch {
      const timer = setTimeout(() => setOpen(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const updateGoogleConsent = (prefs: ConsentPreferences) => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: prefs.analytics ? "granted" : "denied",
        ad_storage: prefs.marketing ? "granted" : "denied",
        ad_user_data: prefs.marketing ? "granted" : "denied",
        ad_personalization: prefs.marketing ? "granted" : "denied",
      });
    }

    // Consent updates precede the container bootstrap, including saved choices.
    initTagManager(prefs);

    // The initial SPA page view can run while Consent Mode is still denied.
    // Send it again after analytics consent so GA4 records the visit normally.
    if (prefs.analytics && typeof window !== "undefined") {
      window.setTimeout(() => {
        trackPageView(window.location.pathname, document.title);
      }, 0);
    }
  };

  const persist = (prefs: ConsentPreferences) => {
    const stored: StoredConsent = { ...prefs, ts: new Date().toISOString(), version: CONSENT_VERSION };
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(stored)); } catch { /* noop */ }
    updateGoogleConsent(prefs);
    setOpen(false);
  };

  const handleAcceptAll = () => persist({ necessary: true, analytics: true, marketing: true });
  const handleRejectAll = () => persist({ necessary: true, analytics: false, marketing: false });
  const handleSavePreferences = () => persist(preferences);

  // A light panel at the bottom of the screen rather than a full-screen pop-up: it does not block
  // the page or lock scrolling, and needs none of the pop-up library's code. Wording is unchanged.
  if (!open) return null;

  return (
    <section
      role="region"
      aria-labelledby="cookie-consent-title"
      className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4 lg:inset-x-auto lg:left-6 lg:bottom-6"
    >
      <div className="relative mx-auto max-h-[85svh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-background p-5 sm:p-6 shadow-2xl">
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute right-3 top-3 rounded-md p-1.5 text-muted-foreground hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="pr-6">
          <h2 id="cookie-consent-title" className="text-xl font-bold text-foreground">
            Your privacy choices
          </h2>
          <p className="text-base pt-2 text-muted-foreground">
            STA Corporate Solutions is the Data Fiduciary for this site. Under the
            Digital Personal Data Protection Act 2023, we ask for your free, specific
            and informed consent before using non-essential cookies. You can withdraw
            consent anytime — your right.
          </p>
        </div>

        {showDetails ? (
          <div className="space-y-4 py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <Label className="font-semibold">Essential</Label>
                <p className="text-sm text-muted-foreground">
                  Required for site functionality, security and consent storage.
                  Lawful basis: legitimate use (DPDP §7).
                </p>
              </div>
              <Switch checked disabled />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <Label className="font-semibold">Analytics</Label>
                <p className="text-sm text-muted-foreground">
                  Google Analytics 4 — anonymised page-view, scroll and time-on-page
                  metrics so we can improve the site. Purpose: service improvement.
                </p>
              </div>
              <Switch
                checked={preferences.analytics}
                onCheckedChange={(checked) =>
                  setPreferences((p) => ({ ...p, analytics: checked }))
                }
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <Label className="font-semibold">Marketing</Label>
                <p className="text-sm text-muted-foreground">
                  Re-targeting and ad-campaign measurement. Purpose: relevant
                  advertising. You can opt out anytime without losing access.
                </p>
              </div>
              <Switch
                checked={preferences.marketing}
                onCheckedChange={(checked) =>
                  setPreferences((p) => ({ ...p, marketing: checked }))
                }
              />
            </div>

            <p className="text-xs text-muted-foreground pt-2">
              Read our{" "}
              <a href="/privacy" className="underline hover:text-foreground">Privacy Policy</a>{" "}
              · File a request via{" "}
              <a href="/data-request" className="underline hover:text-foreground">Data Request</a>.
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground py-2">
            We use essential cookies to run the site, and optional analytics &amp; marketing
            cookies only with your consent. Choose below — you can change this anytime
            from the Privacy Policy page.
          </p>
        )}

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-end gap-2 pt-2">
          {showDetails ? (
            <>
              <Button variant="outline" onClick={() => setShowDetails(false)}>Back</Button>
              <Button onClick={handleSavePreferences}>Save preferences</Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={handleRejectAll}>Reject all</Button>
              <Button variant="secondary" onClick={() => setShowDetails(true)}>Customise</Button>
              <Button onClick={handleAcceptAll}>Accept all</Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

// Export function to reset consent (useful for footer privacy link)
export const resetCookieConsent = () => {
  localStorage.removeItem(CONSENT_KEY);
  window.location.reload();
};
