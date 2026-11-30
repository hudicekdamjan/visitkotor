"use client";
import { useEffect, useState } from "react";

type PromptEvent = Event & { prompt: () => Promise<void> };
export type InstallLabels = { iosTop: string; iosMain: string; androidTop: string; androidMain: string; iosHelp: string; androidHelp: string };

// Store-style badges that really install the web app: Android/Chrome uses the browser's install prompt,
// iPhone gets the Safari "Add to Home Screen" steps (iOS offers no programmatic install).
export function InstallBadges({ t }: { t: InstallLabels }) {
  const [prompt, setPrompt] = useState<PromptEvent | null>(null);
  const [help, setHelp] = useState<string | null>(null);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPrompt(e as PromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  return (
    <div className="store-badges">
      <button type="button" className="store-badge" onClick={() => setHelp(help === t.iosHelp ? null : t.iosHelp)} aria-expanded={help === t.iosHelp}>
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2M12 7v6m-3-3 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span><small>{t.iosTop}</small>{t.iosMain}</span>
      </button>
      <button
        type="button"
        className="store-badge"
        onClick={async () => {
          if (prompt) {
            await prompt.prompt();
            setPrompt(null);
          } else setHelp(help === t.androidHelp ? null : t.androidHelp);
        }}
      >
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span><small>{t.androidTop}</small>{t.androidMain}</span>
      </button>
      {help && <p className="store-help" role="status">{help}</p>}
    </div>
  );
}
