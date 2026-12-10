import { ABOUT_CONTENT } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="o-mne"
      className="mx-auto max-w-[1200px] border-t border-line px-5 py-14 sm:px-8 sm:py-16"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium text-umber-600">O mně</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl text-balance">
            {ABOUT_CONTENT.heading}
          </h2>
        </div>

        <div className="lg:col-span-8 space-y-5">
          {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-base leading-relaxed text-ink-800">
              {paragraph}
            </p>
          ))}

          <div className="border-t border-line pt-5">
            <h3 className="text-sm font-semibold text-ink-950">
              {ABOUT_CONTENT.personalDetailTitle}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-umber-600">
              {ABOUT_CONTENT.personalDetailText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
