import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL } from "../../config/site";

/**
 * Cloudflare Turnstile widget. Rendered only when the server hands out a site
 * key, so no third-party script loads while bot protection is switched off.
 *
 * A token is single-use: the parent remounts this component (by changing its
 * key) after a failed submission to get a fresh one.
 */

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let scriptPromise: Promise<void> | null = null;

const loadScript = () => {
  if (window.turnstile) return Promise.resolve();
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      script.remove();
      reject(new Error("turnstile script failed to load"));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
};

const Turnstile = ({ siteKey, onToken }: { siteKey: string; onToken: (token: string) => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let widgetId: string | undefined;
    let cancelled = false;

    loadScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;
        widgetId = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          callback: onToken,
          "expired-callback": () => onToken(""),
          "error-callback": () => {
            onToken("");
            setFailed(true);
          },
        });
      })
      .catch(() => setFailed(true));

    return () => {
      cancelled = true;
      if (widgetId) window.turnstile?.remove(widgetId);
    };
  }, [siteKey, onToken]);

  return (
    <div className="mt-5">
      <div ref={containerRef} />
      {failed && (
        <p className="text-[13px] leading-relaxed text-muted">
          The automated check couldn't load. Turn off content blocking for this page and reload, or email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-[var(--primary)] underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}
    </div>
  );
};

export default Turnstile;
