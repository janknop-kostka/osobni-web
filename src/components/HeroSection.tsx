import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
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
    <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-stretch">
        {/* Left Column: Name, Role, Summary & Highlighted Email Contact */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-sm font-semibold text-umber-600">
            {PROFILE.fullName} · {PROFILE.role}
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12] text-balance">
            {PROFILE.heroHeadline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-800 sm:text-lg">
            {PROFILE.heroDescription}
          </p>

          <p className="mt-4 text-sm text-umber-600">
            {PROFILE.location}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-ink-950 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-umber-600"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-brass-500/60 bg-white px-4 py-2.5 text-sm font-medium text-ink-950 hover:border-ink-800 hover:bg-surface-soft transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-umber-600"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-umber-600" />
                  Adresa zkopírována
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-umber-600" />
                  Kopírovat adresu
                </>
              )}
            </button>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2.5 py-2.5 text-sm font-medium text-umber-600 hover:text-ink-950 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-umber-600"
            >
              LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right Column: User's Real Portrait Photo */}
        <div className="lg:col-span-5">
          <div className="relative h-80 sm:h-96 lg:h-full lg:min-h-[380px] overflow-hidden rounded-2xl border border-line bg-surface-soft">
            {!imgError ? (
              <img
                src={PROFILE.portraitUrl}
                alt={PROFILE.portraitAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-[50%_18%]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-surface-soft to-sand-300/30 p-6 text-center">
                <span className="font-display text-2xl font-semibold text-ink-950">
                  {PROFILE.fullName}
                </span>
                <span className="mt-1 text-sm text-umber-600">
                  {PROFILE.role}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-width 4-Column Quantitative Proof Strip */}
      <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {HERO_METRICS.map((item) => (
          <div key={item.label} className="bg-white px-5 py-4 sm:px-6 sm:py-5">
            <div className="font-display text-2xl font-bold tracking-tight text-ink-950 tabular-nums">
              {item.value}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-umber-600">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
