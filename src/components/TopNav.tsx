import { Mail, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#projekty', label: 'Projekty' },
  { href: '#dovednosti', label: 'Dovednosti & Praxe' },
  { href: '#o-mne', label: 'O mně' },
  { href: '#kontakt', label: 'Kontakt' },
];

interface TopNavProps {
  onShowAllProjects: () => void;
}

export function TopNav({ onShowAllProjects }: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#"
          className="font-display text-lg font-semibold tracking-tight text-ink-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-umber-600 rounded"
        >
          {PROFILE.brandName}
        </a>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav
          aria-label="Hlavní navigace"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-umber-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={link.href === '#projekty' ? onShowAllProjects : undefined}
              className="whitespace-nowrap shrink-0 py-1 text-umber-600 hover:text-ink-950 underline-offset-4 hover:underline decoration-brass-500 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-umber-600 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Email CTA) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`mailto:${PROFILE.email}`}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-lg bg-ink-800 px-4 py-2 text-sm font-medium text-white hover:bg-ink-950 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-umber-600"
          >
            <Mail className="h-4 w-4" />
            Napsat e-mail
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Zavřít menu' : 'Otevřít menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-ink-800 hover:bg-surface-soft md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-line bg-white px-5 py-4 md:hidden">
          <nav aria-label="Mobilní navigace" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  if (link.href === '#projekty') onShowAllProjects();
                  setMobileMenuOpen(false);
                }}
                className="py-2 text-base font-medium text-ink-800 hover:text-ink-950"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-ink-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-ink-950"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
