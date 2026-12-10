import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="kontakt"
      className="border-t border-line bg-white no-print"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="text-xs font-medium text-umber-600">Kontakt</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl text-balance">
              Rád se potkám u pohovoru nebo nad konkrétním analytickým zadáním.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-800 sm:text-base">
              Hledám příležitost na juniorní pozici ve finanční nebo rizikové analytice v Brně či okolí (případně hybridně). Nejrychlejší cestou je e-mail nebo zpráva na LinkedInu.
            </p>
          </div>

          <div className="md:col-span-5 flex flex-col gap-3 md:items-end">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-ink-950 transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-brass-500/60 bg-white px-3.5 py-2.5 text-sm font-medium text-ink-950 hover:bg-surface-soft transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-umber-600" />
                    Zkopírováno
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-umber-600" />
                    Kopírovat e-mail
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm font-medium text-ink-800">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-umber-600 hover:text-ink-950 transition-colors"
              >
                LinkedIn profil
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-umber-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.role}
          </p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
