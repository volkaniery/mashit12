import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Info,
  List,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { Slide, TopicMeta } from '../../types';
import { StudyDiagramsSvg } from '../diagrams/StudyDiagramsSvg';
import { OfficialImageSvg } from '../diagrams/OfficialImageSvg';
import { SailingWheelSvg } from '../diagrams/SailingWheelSvg';
import { SourcesList } from '../shared/SourcesList';

interface SlideViewerProps {
  topic: TopicMeta;
  slides: Slide[];
  slideVersion: 'interactive' | 'classic';
  onChangeSlideVersion: (version: 'interactive' | 'classic') => void;
  viewedSlideIds: string[];
  onSlideViewed: (slideId: string) => void;
  onFinishPresentation: () => void;
}

export const SlideViewer: React.FC<SlideViewerProps> = ({
  topic,
  slides,
  slideVersion,
  onChangeSlideVersion,
  viewedSlideIds,
  onSlideViewed,
  onFinishPresentation,
}) => {
  const [index, setIndex] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
  const [quickCheckAnswers, setQuickCheckAnswers] = useState<Record<string, number>>({});

  const safeIndex = Math.min(index, Math.max(0, slides.length - 1));
  const slide = slides[safeIndex];
  const isFirst = safeIndex === 0;
  const isLast = safeIndex === slides.length - 1;

  useEffect(() => {
    setIndex(0);
    setQuickCheckAnswers({});
  }, [topic.id, slideVersion]);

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

  const progressPct = Math.round(((safeIndex + 1) / slides.length) * 100);
  const qcSelected = quickCheckAnswers[slide.id] ?? null;

  return (
    <div className="space-y-4">
      {/* Top Progress, Mode Switcher & Menu Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowMenu((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
          >
            <List className="w-4 h-4" />
            <span>מפת השיעור ({slides.length})</span>
          </button>
          <span className="text-xs text-[var(--text-muted)] font-mono-num">
            שקף {safeIndex + 1} / {slides.length}
          </span>
        </div>

        {/* Segmented Step Dots */}
        <div className="hidden lg:flex items-center gap-1 flex-1 max-w-sm justify-center">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(idx)}
              title={`${idx + 1}. ${s.title}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === safeIndex
                  ? 'w-7 bg-[var(--accent)]'
                  : viewedSlideIds.includes(s.id)
                    ? 'w-2.5 bg-emerald-500/60 hover:bg-emerald-400'
                    : 'w-2.5 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          {/* Interactive vs Classic Presentation Toggle */}
          <div
            className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-0.5 text-[11px]"
            role="group"
            aria-label="בחירת סוג מצגת"
          >
            <button
              type="button"
              onClick={() => onChangeSlideVersion('interactive')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                slideVersion === 'interactive'
                  ? 'bg-[var(--accent)] text-slate-950 font-bold'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>ויזואלית</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeSlideVersion('classic')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                slideVersion === 'classic'
                  ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] font-bold border border-[var(--border-strong)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <BookOpen className="w-3 h-3" />
              <span>קלאסית (ישנה)</span>
            </button>
          </div>

          <span className="text-xs font-mono-num text-[var(--text-secondary)]">{progressPct}%</span>
        </div>
      </div>

      {/* Collapsible Lesson Map */}
      {showMenu && (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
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
      <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-8 shadow-sm min-h-[460px] flex flex-col justify-between">
        <div className="space-y-6">
          {/* Header */}
          <header className="border-b border-[var(--border-subtle)] pb-4">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-xs font-bold text-[var(--accent)]">
                נושא {topic.id} · {topic.shortTitle}
              </span>
              {slide.tag && (
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                  {slide.tag}
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] leading-snug">
              {slide.title}
            </h2>
            {slide.subtitle && (
              <p className="text-sm text-[var(--text-muted)] mt-1">{slide.subtitle}</p>
            )}
          </header>

          {slide.isSourcesSlide ? (
            <SourcesList sourceIds={topic.sourceIds} title={`מקורות המידע לנושא ${topic.id}: ${topic.shortTitle}`} />
          ) : (
            <div className="space-y-6">
              {/* Clear Intuitive Lead Paragraph */}
              {slide.lead && (
                <p className="text-base sm:text-lg leading-relaxed text-[var(--text-primary)] font-medium bg-[var(--bg-elevated)]/50 border-r-4 border-[var(--accent)] rounded-l-xl px-4 py-3">
                  {slide.lead}
                </p>
              )}

              {/* Visual Diagram + Optional Side-by-Side Content */}
              {(slide.diagramType || slide.sailingWheelDemo) && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className={slide.steps || (slide.bullets && slide.bullets.length > 0) ? 'lg:col-span-6 flex justify-center' : 'lg:col-span-12 flex justify-center'}>
                    {slide.sailingWheelDemo ? (
                      <SailingWheelSvg
                        mode="explanation"
                        highlightedBoats={slide.sailingWheelDemo.boats}
                        giveWayBoat={slide.sailingWheelDemo.giveWayBoat}
                        size="md"
                      />
                    ) : slide.diagramType ? (
                      <StudyDiagramsSvg type={slide.diagramType} />
                    ) : null}
                  </div>

                  {(slide.steps || (slide.bullets && slide.bullets.length > 0)) && (
                    <div className="lg:col-span-6 space-y-3">
                      {slide.steps && (
                        <ol className="space-y-2.5">
                          {slide.steps.map((st, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 p-3"
                            >
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-slate-950 text-xs font-extrabold font-mono-num">
                                {idx + 1}
                              </span>
                              <div className="text-sm leading-relaxed">
                                <span className="font-bold text-[var(--text-primary)]">{st.label}: </span>
                                <span className="text-[var(--text-secondary)]">{st.text}</span>
                              </div>
                            </li>
                          ))}
                        </ol>
                      )}

                      {!slide.steps && slide.bullets && slide.bullets.length > 0 && (
                        <ul className="space-y-2.5">
                          {slide.bullets.map((b, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-[var(--text-primary)]"
                            >
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Steps or Bullets when NO main diagram */}
              {!slide.diagramType && !slide.sailingWheelDemo && slide.steps && (
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {slide.steps.map((st, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-3.5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-slate-950 text-xs font-extrabold font-mono-num">
                        {idx + 1}
                      </span>
                      <div className="text-sm leading-relaxed">
                        <div className="font-bold text-[var(--text-primary)]">{st.label}</div>
                        <div className="text-[var(--text-secondary)] mt-0.5">{st.text}</div>
                      </div>
                    </li>
                  ))}
                </ol>
              )}

              {!slide.diagramType && !slide.sailingWheelDemo && !slide.steps && slide.bullets && slide.bullets.length > 0 && (
                <ul className="space-y-2.5">
                  {slide.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Visual Learning Cards (with inline Official SVGs!) */}
              {slide.visualCards && slide.visualCards.length > 0 && (
                <div
                  className={`grid gap-3.5 ${
                    slide.visualCards.length === 2
                      ? 'grid-cols-1 sm:grid-cols-2'
                      : slide.visualCards.length === 4
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {slide.visualCards.map((card, cIdx) => {
                    const toneBorder =
                      card.tone === 'danger'
                        ? 'border-red-500/40 bg-red-500/5'
                        : card.tone === 'warning'
                          ? 'border-amber-500/40 bg-amber-500/5'
                          : card.tone === 'success'
                            ? 'border-emerald-500/40 bg-emerald-500/5'
                            : card.tone === 'info'
                              ? 'border-sky-500/40 bg-sky-500/5'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40';

                    return (
                      <div
                        key={cIdx}
                        className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${toneBorder}`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-sm font-bold text-[var(--text-primary)]">{card.title}</h3>
                            {card.badge && (
                              <span className="shrink-0 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-subtle)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent)]">
                                {card.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                            {card.description}
                          </p>
                        </div>

                        {(card.imageNumber !== undefined || (card.imageNumbers && card.imageNumbers.length > 0)) && (
                          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-[var(--border-subtle)]/60">
                            {card.imageNumber !== undefined && (
                              <OfficialImageSvg imageNumber={card.imageNumber} size="sm" />
                            )}
                            {card.imageNumbers?.map((num) => (
                              <OfficialImageSvg key={num} imageNumber={num} size="sm" />
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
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
                            <td
                              key={cIdx}
                              className={`px-3.5 py-2.5 ${
                                cIdx === 0 ? 'font-bold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Memory Hook & Exam Trap Row */}
              {(slide.memoryHook || slide.examTrap) && (
                <div className={`grid gap-3 ${slide.memoryHook && slide.examTrap ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                  {slide.memoryHook && (
                    <div className="flex items-start gap-3 rounded-xl border border-sky-500/40 bg-sky-500/10 p-4 text-sm">
                      <Brain className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-sky-400 text-xs mb-0.5">{slide.memoryHook.title}</div>
                        <div className="text-[var(--text-primary)] leading-relaxed">{slide.memoryHook.text}</div>
                      </div>
                    </div>
                  )}

                  {slide.examTrap && (
                    <div className="flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
                      <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-amber-400 text-xs mb-0.5">{slide.examTrap.title}</div>
                        <div className="text-[var(--text-primary)] leading-relaxed">{slide.examTrap.text}</div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Legacy/Standard Highlight */}
              {slide.highlight && (
                <div
                  className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                    slide.highlight.tone === 'danger'
                      ? 'border-red-500/40 bg-red-500/10'
                      : slide.highlight.tone === 'warning'
                        ? 'border-amber-500/40 bg-amber-500/10'
                        : 'border-sky-500/40 bg-sky-500/10'
                  }`}
                >
                  {slide.highlight.tone === 'danger' ? (
                    <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  ) : slide.highlight.tone === 'warning' ? (
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  ) : (
                    <Info className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  )}
                  <div className="text-[var(--text-primary)]">
                    <strong className="font-bold">{slide.highlight.label}: </strong>
                    <span>{slide.highlight.text}</span>
                  </div>
                </div>
              )}

              {/* Interactive Active-Recall Micro-Check */}
              {slide.quickCheck && (
                <div className="rounded-xl border border-sky-500/35 bg-[var(--bg-primary)]/70 p-4 sm:p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent)]">
                    <HelpCircle className="w-4 h-4" />
                    <span>בדוק שהבנת (תרגול קצר לפני שממשיכים)</span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    {slide.quickCheck.imageNumber !== undefined && (
                      <div className="shrink-0 flex justify-center">
                        <OfficialImageSvg imageNumber={slide.quickCheck.imageNumber} size="sm" />
                      </div>
                    )}
                    <div className="flex-1 space-y-2.5">
                      <p className="text-sm font-bold text-[var(--text-primary)]">{slide.quickCheck.question}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {slide.quickCheck.options.map((opt, oIdx) => {
                          const answered = qcSelected !== null;
                          const isChosen = qcSelected === oIdx;
                          const isCorrectOpt = oIdx === slide.quickCheck!.correctIndex;

                          let btnStyle =
                            'border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent)] text-[var(--text-primary)]';
                          if (answered) {
                            if (isCorrectOpt) {
                              btnStyle = 'border-emerald-500 bg-emerald-500/15 text-emerald-400 font-bold';
                            } else if (isChosen) {
                              btnStyle = 'border-red-500 bg-red-500/15 text-red-400';
                            } else {
                              btnStyle = 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] opacity-55 text-[var(--text-muted)]';
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={answered}
                              onClick={() =>
                                setQuickCheckAnswers((prev) => ({ ...prev, [slide.id]: oIdx }))
                              }
                              className={`text-right rounded-lg border px-3 py-2 text-xs sm:text-sm transition-all ${btnStyle} ${
                                answered ? 'cursor-default' : 'cursor-pointer'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {qcSelected !== null && (
                        <div
                          className={`flex items-start gap-2 rounded-lg p-3 text-xs leading-relaxed ${
                            qcSelected === slide.quickCheck.correctIndex
                              ? 'bg-emerald-500/10 border border-emerald-500/30 text-[var(--text-primary)]'
                              : 'bg-red-500/10 border border-red-500/30 text-[var(--text-primary)]'
                          }`}
                        >
                          {qcSelected === slide.quickCheck.correctIndex ? (
                            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          )}
                          <span>{slide.quickCheck.explanation}</span>
                        </div>
                      )}
                    </div>
                  </div>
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
