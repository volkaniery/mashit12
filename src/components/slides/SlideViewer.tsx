import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  List,
  ShieldAlert,
} from 'lucide-react';
import { Slide, TopicMeta } from '../../types';
import { StudyDiagramsSvg } from '../diagrams/StudyDiagramsSvg';
import { OfficialImageSvg } from '../diagrams/OfficialImageSvg';
import { SourcesList } from '../shared/SourcesList';

interface SlideViewerProps {
  topic: TopicMeta;
  slides: Slide[];
  viewedSlideIds: string[];
  onSlideViewed: (slideId: string) => void;
  onFinishPresentation: () => void;
}

export const SlideViewer: React.FC<SlideViewerProps> = ({
  topic,
  slides,
  viewedSlideIds,
  onSlideViewed,
  onFinishPresentation,
}) => {
  const [index, setIndex] = useState(0);
  const [showMenu, setShowMenu] = useState(false);

  const slide = slides[index];
  const isFirst = index === 0;
  const isLast = index === slides.length - 1;

  useEffect(() => {
    setIndex(0);
  }, [topic.id]);

  useEffect(() => {
    if (slide) {
      onSlideViewed(slide.id);
    }
  }, [slide, onSlideViewed]);

  // RTL Keyboard navigation: ArrowLeft = Next slide, ArrowRight = Prev slide
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIndex((i) => Math.min(slides.length - 1, i + 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides.length]);

  if (!slide) return null;

  const progressPct = Math.round(((index + 1) / slides.length) * 100);

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowMenu((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
          >
            <List className="w-4 h-4" />
            <span>תפריט שקפים</span>
          </button>
          <span className="text-xs text-[var(--text-muted)] font-mono-num">
            שקף {index + 1} מתוך {slides.length}
          </span>
        </div>

        <div className="flex items-center gap-3 flex-1 max-w-xs">
          <div className="h-2 flex-1 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs font-mono-num text-[var(--text-secondary)]">{progressPct}%</span>
        </div>
      </div>

      {/* Collapsible Slide Menu */}
      {showMenu && (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {slides.map((s, idx) => {
            const viewed = viewedSlideIds.includes(s.id);
            const active = idx === index;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setIndex(idx);
                  setShowMenu(false);
                }}
                className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-right text-xs transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)] font-semibold'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                <span className="font-mono-num text-[var(--text-muted)]">{idx + 1}.</span>
                <span className="flex-1 truncate">{s.title}</span>
                {viewed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Slide Canvas */}
      <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-8 shadow-sm min-h-[420px] flex flex-col justify-between">
        <div>
          <header className="border-b border-[var(--border-subtle)] pb-4 mb-5">
            <div className="text-xs font-semibold text-[var(--accent)] mb-1">
              נושא {topic.id} · {topic.shortTitle}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">{slide.title}</h2>
            {slide.subtitle && (
              <p className="text-sm text-[var(--text-muted)] mt-1">{slide.subtitle}</p>
            )}
          </header>

          {slide.isSourcesSlide ? (
            <SourcesList sourceIds={topic.sourceIds} title={`מקורות המידע לנושא ${topic.id}: ${topic.shortTitle}`} />
          ) : (
            <div className="space-y-6">
              {/* Bullets */}
              {slide.bullets.length > 0 && (
                <ul className="space-y-3">
                  {slide.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Highlight Box */}
              {slide.highlight && (
                <div
                  className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                    slide.highlight.tone === 'danger'
                      ? 'border-red-500/40 bg-red-500/10 text-red-200'
                      : slide.highlight.tone === 'warning'
                        ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                        : 'border-sky-500/40 bg-sky-500/10 text-sky-200'
                  }`}
                >
                  {slide.highlight.tone === 'danger' ? (
                    <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  ) : slide.highlight.tone === 'warning' ? (
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  ) : (
                    <Info className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <strong className="font-bold">{slide.highlight.label}: </strong>
                    <span>{slide.highlight.text}</span>
                  </div>
                </div>
              )}

              {/* Diagram */}
              {slide.diagramType && (
                <div className="flex justify-center pt-1">
                  <StudyDiagramsSvg type={slide.diagramType} />
                </div>
              )}

              {slide.imageNumbers && slide.imageNumbers.length > 0 && (
                <div className="flex flex-wrap justify-center gap-3">
                  {slide.imageNumbers.map((num) => (
                    <OfficialImageSvg key={num} imageNumber={num} size="sm" />
                  ))}
                </div>
              )}

              {/* Comparison Table */}
              {slide.table && (
                <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
                  <table className="w-full text-right text-xs sm:text-sm border-collapse">
                    <thead className="bg-[var(--bg-elevated)] text-[var(--text-secondary)]">
                      <tr>
                        {slide.table.headers.map((h, i) => (
                          <th key={i} className="px-3.5 py-2.5 font-semibold border-b border-[var(--border-subtle)]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {slide.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[var(--bg-elevated)]/40">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={`px-3.5 py-2.5 ${cIdx === 0 ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>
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
          )}
        </div>

        {/* Navigation Footer */}
        <footer className="mt-8 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
            <span>שקף קודם</span>
          </button>

          <span className="hidden md:inline text-xs text-[var(--text-muted)]">
            ניווט במקלדת: חץ ימינה / שמאלה
          </span>

          {isLast ? (
            <button
              type="button"
              onClick={onFinishPresentation}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-bold text-slate-950 hover:opacity-90 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>סיום המצגת ומעבר לסיכום</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIndex((i) => Math.min(slides.length - 1, i + 1))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-bold text-slate-950 hover:opacity-90 cursor-pointer"
            >
              <span>שקף הבא</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </footer>
      </article>
    </div>
  );
};
