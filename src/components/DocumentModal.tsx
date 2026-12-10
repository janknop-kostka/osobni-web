import { ArrowUpRight, FileText, Mail, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { type UniversityProject } from '../data/portfolioData';

export type ModalState =
  | { type: 'closed' }
  | { type: 'project'; project: UniversityProject };

interface DocumentModalProps {
  modal: ModalState;
  onClose: () => void;
}

export function DocumentModal({ modal, onClose }: DocumentModalProps) {
  useEffect(() => {
    if (modal.type === 'closed') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modal.type, onClose]);

  if (modal.type === 'closed') return null;

  const { project } = modal;
  const isMock = project.isPlaceholder;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line bg-surface-soft px-6 py-4 no-print">
          <div className="min-w-0">
            <p className={`text-xs font-medium ${isMock ? 'text-red-600' : 'text-umber-600'}`}>
              {isMock ? 'Náhled smyšlené šablony' : 'Souhrn projektu'}
            </p>
            <h3 className={`truncate text-base font-semibold ${isMock ? 'text-red-600' : 'text-ink-950'}`}>
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.externalPdfUrl && (() => {
              const isMailto = project.externalPdfUrl.startsWith('mailto:');
              return (
                <a
                  href={project.externalPdfUrl}
                  target={isMailto ? undefined : '_blank'}
                  rel={isMailto ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-ink-800 px-3.5 py-2 text-xs font-medium text-white hover:bg-ink-950 whitespace-nowrap"
                >
                  {isMailto ? <Mail className="h-3.5 w-3.5" /> : <FileText className="h-3.5 w-3.5" />}
                  {isMailto ? 'Vyžádat PDF' : 'Celé PDF'}
                  {!isMailto && <ArrowUpRight className="h-3.5 w-3.5" />}
                </a>
              );
            })()}

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg border border-brass-500/60 bg-white px-3.5 py-2 text-xs font-medium text-ink-950 hover:bg-surface-soft whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Vytisknout
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Zavřít náhled"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white text-umber-600 hover:bg-surface-soft hover:text-ink-950 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className={`overflow-y-auto p-6 sm:p-8 space-y-6 ${isMock ? 'text-red-600' : 'text-ink-800'}`}>
          <div className="border-b border-line pb-4">
            <p className={`text-xs font-medium ${isMock ? 'text-red-600' : 'text-umber-600'}`}>
              {project.pdfPreview.subtitle}
            </p>
            <h2 className={`mt-1 text-xl font-bold sm:text-2xl ${isMock ? 'text-red-600' : 'text-ink-950'}`}>
              {project.title}
            </h2>
            <p className={`mt-2 text-xs ${isMock ? 'text-red-600' : 'text-umber-600'}`}>
              {project.pdfPreview.authorNote}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-xl bg-surface-soft p-4 sm:grid-cols-2">
            <div>
              <div className={`text-xs ${isMock ? 'text-red-600' : 'text-umber-600'}`}>Hlavní výsledek</div>
              <div className={`mt-0.5 font-display text-xl font-bold tabular-nums ${isMock ? 'text-red-600' : 'text-ink-950'}`}>
                {project.keyMetricValue}
              </div>
              <div className={`text-xs ${isMock ? 'text-red-600' : 'text-ink-800'}`}>{project.keyMetricLabel}</div>
            </div>
            <div>
              <div className={`text-xs ${isMock ? 'text-red-600' : 'text-umber-600'}`}>Doplňkový ukazatel</div>
              <div className={`mt-0.5 font-display text-xl font-bold tabular-nums ${isMock ? 'text-red-600' : 'text-ink-800'}`}>
                {project.secondaryMetricValue}
              </div>
              <div className={`text-xs ${isMock ? 'text-red-600' : 'text-ink-800'}`}>{project.secondaryMetricLabel}</div>
            </div>
          </div>

          <div className="space-y-4">
            {project.pdfPreview.sections.map((sec) => (
              <div key={sec.heading}>
                <h4 className={`text-sm font-semibold ${isMock ? 'text-red-600' : 'text-ink-950'}`}>{sec.heading}</h4>
                <p className={`mt-1 text-sm leading-relaxed ${isMock ? 'text-red-600' : 'text-ink-800'}`}>{sec.body}</p>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto border-t border-line pt-4">
            <h4 className={`mb-2.5 text-sm font-semibold ${isMock ? 'text-red-600' : 'text-ink-950'}`}>
              Shrnutí klíčových dat z modelu
            </h4>
            <table className="w-full border-collapse text-left text-xs tabular-nums">
              <thead>
                <tr className={`border-b border-line ${isMock ? 'text-red-600' : 'text-umber-600'}`}>
                  {project.pdfPreview.keyTable.headers.map((header) => (
                    <th key={header} className="py-2 pr-4 font-medium">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {project.pdfPreview.keyTable.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-2 pr-4 ${
                          cIdx === 0 ? 'font-medium' : 'font-mono'
                        } ${isMock ? 'text-red-600' : cIdx === 0 ? 'text-ink-950' : 'text-ink-800'}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
