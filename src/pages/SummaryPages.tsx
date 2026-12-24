import React from 'react';
import { Printer, Zap, FileText } from 'lucide-react';
import { TOPICS } from '../data/topics';
import { SUMMARIES_BY_TOPIC, CHEAT_SHEET_BLOCKS } from '../data/summaries';
import { StudyDiagramsSvg } from '../components/diagrams/StudyDiagramsSvg';
import { SourcesList } from '../components/shared/SourcesList';

export const FullSummaryPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6 print-surface">
        <div className="flex items-start gap-3">
          <FileText className="w-6 h-6 text-[var(--accent)] shrink-0 mt-0.5" />
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
              סיכום מלא ומפורט – כל 7 נושאי משיט 12
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] print-muted mt-1">
              מסמך לימוד מרכז אחד המכסה את כל סילבוס ימאות ב' של רספ"ן, מוכן להדפסה ולשמירה כ-PDF.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-slate-950 hover:opacity-90 cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>הדפסה / הורדה כ-PDF</span>
        </button>
      </header>

      {/* Table of Contents */}
      <nav className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 no-print">
        <div className="text-xs font-bold text-[var(--text-muted)] mb-2.5">תוכן עניינים ניווטי</div>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <a
              key={t.id}
              href={`#summary-topic-${t.id}`}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              {t.id}. {t.shortTitle}
            </a>
          ))}
        </div>
      </nav>

      {/* All 7 Topics */}
      <div className="space-y-8">
        {TOPICS.map((t) => {
          const sum = SUMMARIES_BY_TOPIC[t.id];
          return (
            <article
              key={t.id}
              id={`summary-topic-${t.id}`}
              className="scroll-mt-20 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6 space-y-5 print-surface"
            >
              <div className="border-b border-[var(--border-subtle)] pb-3">
                <div className="text-xs font-bold text-[var(--accent)]">פרק {t.id}</div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)]">{sum.title}</h2>
                <p className="text-xs text-[var(--text-muted)] print-muted mt-0.5">{sum.intro}</p>
              </div>

              {sum.sections.map((sec, idx) => (
                <div key={idx} className="space-y-3 avoid-break">
                  <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)]">{sec.heading}</h3>
                  <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)] print-muted">
                    {sec.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                        <span className="text-[var(--text-primary)]">{b}</span>
                      </li>
                    ))}
                  </ul>
                  {sec.diagramType && (
                    <div className="flex justify-center pt-2">
                      <StudyDiagramsSvg type={sec.diagramType} />
                    </div>
                  )}
                  {sec.table && (
                    <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
                      <table className="w-full text-right text-xs sm:text-sm border-collapse">
                        <thead className="bg-[var(--bg-elevated)]">
                          <tr>
                            {sec.table.headers.map((h, i) => (
                              <th key={i} className="px-3 py-2 font-semibold border-b border-[var(--border-subtle)]">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-subtle)]">
                          {sec.table.rows.map((r, rIdx) => (
                            <tr key={rIdx}>
                              {r.map((cell, cIdx) => (
                                <td key={cIdx} className={`px-3 py-2 ${cIdx === 0 ? 'font-semibold' : ''}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ))}
            </article>
          );
        })}
      </div>

      <SourcesList title="רשימת המקורות המלאה" />
    </div>
  );
};

export const CheatSheetPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6 print-surface">
        <div className="flex items-start gap-3">
          <Zap className="w-6 h-6 text-[var(--accent)] shrink-0 mt-0.5" />
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
              "שליף" מרוכז לפני מבחן התיאוריה – משיט 12
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] print-muted mt-1">
              כל חוקי הברזל, האורות, סימני היום, הצפירות, הדגלים, המרחקים והמספרים הקריטיים בדף אחד לקריאה מהירה.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-slate-950 hover:opacity-90 cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>הדפסה / שמירה כ-PDF</span>
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {CHEAT_SHEET_BLOCKS.map((block) => (
          <section
            key={block.title}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-3 print-surface print-card"
          >
            <h2 className="text-base font-extrabold text-[var(--accent)] border-b border-[var(--border-subtle)] pb-2">
              {block.title}
            </h2>
            <dl className="divide-y divide-[var(--border-subtle)] text-sm">
              {block.items.map((item) => (
                <div key={item.label} className="py-2.5 flex flex-col gap-0.5">
                  <dt className="font-bold text-[var(--text-primary)] text-xs sm:text-sm">{item.label}</dt>
                  <dd className="text-xs sm:text-sm text-[var(--text-secondary)] print-muted leading-relaxed">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <SourcesList title="מקורות המידע לשליף" compact />
    </div>
  );
};
