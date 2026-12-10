import { ArrowUpRight, ChevronDown, ChevronUp, FileText, Mail } from 'lucide-react';
import { useState } from 'react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type UniversityProject,
} from '../data/portfolioData';
import {
  EconometricsRealEstateVisual,
  FundamentalCocaColaVisual,
  VarThesisVisual,
} from './ProjectVisuals';

interface ProjectsSectionProps {
  activeFilter: ProjectCategory;
  onFilterChange: (filter: ProjectCategory) => void;
  onSelectProjectPdf: (project: UniversityProject) => void;
}

export function ProjectsSection({
  activeFilter,
  onFilterChange,
  onSelectProjectPdf,
}: ProjectsSectionProps) {
  const [expandedDiagnostics, setExpandedDiagnostics] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const toggleDiagnostic = (projectId: string) => {
    setExpandedDiagnostics((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }));
  };

  const renderVisual = (project: UniversityProject) => {
    switch (project.visualType) {
      case 'econometrics-real-estate':
        return <EconometricsRealEstateVisual />;
      case 'fundamental-coca-cola':
        return <FundamentalCocaColaVisual />;
      case 'var-sensitivity':
        return <VarThesisVisual />;
    }
  };

  return (
    <section
      id="projekty"
      className="mx-auto max-w-[1200px] border-t border-line px-5 py-14 sm:px-8 sm:py-16"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl text-balance">
            Vybrané projekty z VŠ
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-800 sm:text-base">
            Tři reálné odborné práce z VŠB-TUO postavené na principu obrácené pyramidy — hlavní závěr a klíčová čísla hned na první pohled, interaktivní data uvnitř karty a podrobné PDF jedním klikem.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-1 rounded-lg bg-sand-300/35 p-1 self-start md:self-auto"
          role="tablist"
          aria-label="Filtrovat projekty podle zaměření"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(filter.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-ink-950 shadow-xs'
                    : 'text-ink-800 hover:text-ink-950'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {visibleProjects.map((project) => {
          const isMock = project.isPlaceholder;
          const isDiagnosticOpen = Boolean(expandedDiagnostics[project.id]);

          return (
            <article
              key={project.id}
              className="rounded-2xl border border-line bg-white p-6 sm:p-8 transition-colors"
            >
              {/* 1. Kicker */}
              <p className={`text-xs font-medium ${isMock ? 'text-red-600' : 'text-umber-600'}`}>
                {project.kicker}
              </p>

              {/* 2. Inverted Pyramid Top: Executive Summary + Key Figures First */}
              <div className="mt-3 rounded-xl bg-sand-300/18 p-4 sm:p-5">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-umber-600">
                      Hlavní výsledek (Executive Summary)
                    </div>
                    <p
                      className={`mt-1.5 text-sm font-semibold leading-relaxed sm:text-base ${
                        isMock ? 'text-red-600' : 'text-ink-950'
                      }`}
                    >
                      {project.executiveSummary}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-brass-500/25 pt-3.5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-5 lg:pt-0">
                    <div>
                      <div
                        className={`font-display text-xl font-bold tracking-tight sm:text-2xl tabular-nums ${
                          isMock ? 'text-red-600' : 'text-ink-950'
                        }`}
                      >
                        {project.keyMetricValue}
                      </div>
                      <p
                        className={`mt-1 text-xs leading-snug ${
                          isMock ? 'text-red-600' : 'text-umber-600'
                        }`}
                      >
                        {project.keyMetricLabel}
                      </p>
                    </div>
                    <div>
                      <div
                        className={`font-display text-xl font-bold tracking-tight sm:text-2xl tabular-nums ${
                          isMock ? 'text-red-600' : 'text-ink-800'
                        }`}
                      >
                        {project.secondaryMetricValue}
                      </div>
                      <p
                        className={`mt-1 text-xs leading-snug ${
                          isMock ? 'text-red-600' : 'text-umber-600'
                        }`}
                      >
                        {project.secondaryMetricLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Title & Inline Tools Metadata (no pills) */}
              <div className="mt-5">
                <h3
                  className={`text-xl font-semibold tracking-tight sm:text-2xl text-balance ${
                    isMock ? 'text-red-600' : 'text-ink-950'
                  }`}
                >
                  {project.title}
                </h3>

                <p className={`mt-2 text-xs ${isMock ? 'text-red-600' : 'text-umber-600'}`}>
                  <span className={`font-semibold ${isMock ? 'text-red-700' : 'text-ink-800'}`}>
                    Použité nástroje a metody:
                  </span>{' '}
                  {project.tools.join(' · ')}
                </p>

                {/* 4. Concise Context */}
                <p
                  className={`mt-2.5 max-w-4xl text-sm leading-relaxed ${
                    isMock ? 'text-red-600' : 'text-ink-800'
                  }`}
                >
                  {project.summary}
                </p>
              </div>

              {/* 5. Interactive Chart / Table / Visual */}
              <div className="mt-5">
                {renderVisual(project)}
              </div>

              {/* 6. Inline Diagnostic Micro-interaction + PDF Actions */}
              <div className="mt-5 border-t border-line pt-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    aria-expanded={isDiagnosticOpen}
                    onClick={() => toggleDiagnostic(project.id)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-line bg-surface-soft px-3.5 py-2 text-xs font-medium text-ink-800 hover:border-brass-500 hover:text-ink-950 transition-colors cursor-pointer"
                  >
                    {isDiagnosticOpen ? (
                      <ChevronUp className="h-4 w-4 text-umber-600 shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-umber-600 shrink-0" />
                    )}
                    <span>{project.diagnosticToggleLabel}</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.externalPdfUrl && (() => {
                      const isMailto = project.externalPdfUrl.startsWith('mailto:');
                      return (
                        <a
                          href={project.externalPdfUrl}
                          target={isMailto ? undefined : '_blank'}
                          rel={isMailto ? undefined : 'noopener noreferrer'}
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-ink-800 px-4 py-2 text-xs font-medium text-white hover:bg-ink-950 transition-colors whitespace-nowrap shrink-0"
                        >
                          {isMailto ? <Mail className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                          {project.pdfButtonLabel ?? 'Otevřít celou studii (PDF)'}
                          {!isMailto && <ArrowUpRight className="h-3.5 w-3.5" />}
                        </a>
                      );
                    })()}

                    <button
                      type="button"
                      onClick={() => onSelectProjectPdf(project)}
                      className={`inline-flex min-h-10 items-center gap-2 rounded-lg border border-brass-500/60 bg-white px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-umber-600 ${
                        isMock
                          ? 'text-red-600 hover:border-red-500'
                          : 'text-ink-950 hover:border-ink-800 hover:bg-surface-soft'
                      }`}
                    >
                      <FileText className={`h-4 w-4 ${isMock ? 'text-red-600' : 'text-umber-600'}`} />
                      {project.externalPdfUrl ? 'Stručný souhrn' : 'Otevřít náhled'}
                    </button>
                  </div>
                </div>

                {isDiagnosticOpen && (
                  <div className="mt-4 grid grid-cols-1 gap-4 rounded-xl bg-surface-soft p-4 md:grid-cols-3">
                    {project.diagnosticDetails.map((detail, idx) => (
                      <div
                        key={detail.step}
                        className="border-b border-line pb-3 last:border-b-0 last:pb-0 md:border-b-0 md:border-r md:pr-4 md:pb-0 md:last:border-r-0 md:last:pr-0"
                      >
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-[11px] font-semibold text-umber-600 tabular-nums">
                            0{idx + 1}.
                          </span>
                          <h4 className="text-xs font-semibold text-ink-950">
                            {detail.step}
                          </h4>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-800">
                          {detail.note}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

