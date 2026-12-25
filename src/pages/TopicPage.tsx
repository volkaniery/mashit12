import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  Layers,
  Presentation,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { ExamAttemptRecord, TopicId, UserProgress } from '../types';
import { getTopicById } from '../data/topics';
import { LEGACY_SLIDES_BY_TOPIC, SLIDES_BY_TOPIC } from '../data/slides';
import { SUMMARIES_BY_TOPIC } from '../data/summaries';
import { QUESTIONS_BY_TOPIC } from '../data/questions';
import { SlideViewer } from '../components/slides/SlideViewer';
import { PracticeEngine } from '../components/quiz/PracticeEngine';
import { ExamEngine } from '../components/quiz/ExamEngine';
import { StudyDiagramsSvg } from '../components/diagrams/StudyDiagramsSvg';
import { SourcesList } from '../components/shared/SourcesList';

export type TopicTab = 'slides' | 'summary' | 'practice' | 'exam' | 'mistakes';

interface TopicPageProps {
  topicId: TopicId;
  initialTab?: TopicTab;
  progress: UserProgress;
  onSlideViewed: (topicId: TopicId, slideId: string, totalSlides: number) => void;
  onAnswer: (questionId: number, isCorrect: boolean) => void;
  onExamFinish: (
    record: ExamAttemptRecord,
    results: Array<{ questionId: number; isCorrect: boolean; isUnanswered?: boolean }>
  ) => void;
}

export const TopicPage: React.FC<TopicPageProps> = ({
  topicId,
  initialTab = 'slides',
  progress,
  onSlideViewed,
  onAnswer,
  onExamFinish,
}) => {
  const [tab, setTab] = useState<TopicTab>(initialTab);
  const [examConfig, setExamConfig] = useState<{
    started: boolean;
    timed: boolean;
    scope: 'focused' | 'full';
    questions: typeof QUESTIONS_BY_TOPIC[1];
  }>({
    started: false,
    timed: true,
    scope: 'focused',
    questions: [],
  });
  const [focusedMistakeIds, setFocusedMistakeIds] = useState<number[] | null>(null);
  const [focusedMistakeLabel, setFocusedMistakeLabel] = useState<string | null>(null);
  const [mistakeFilter, setMistakeFilter] = useState<'mistakes' | 'unanswered' | 'both'>('mistakes');
  const [slideVersion, setSlideVersion] = useState<'interactive' | 'classic'>(() => {
    try {
      return localStorage.getItem('mashit12_slide_version') === 'classic' ? 'classic' : 'interactive';
    } catch {
      return 'interactive';
    }
  });

  const handleSlideVersionChange = (version: 'interactive' | 'classic') => {
    setSlideVersion(version);
    try {
      localStorage.setItem('mashit12_slide_version', version);
    } catch {
      // ignore storage errors
    }
  };

  const topic = getTopicById(topicId);
  const slides = slideVersion === 'classic' ? LEGACY_SLIDES_BY_TOPIC[topicId] : SLIDES_BY_TOPIC[topicId];
  const summary = SUMMARIES_BY_TOPIC[topicId];
  const topicQuestions = QUESTIONS_BY_TOPIC[topicId];

  const topicWrongCount = useMemo(
    () => topicQuestions.filter((q) => progress.activeMistakeIds.includes(q.id)).length,
    [topicQuestions, progress.activeMistakeIds]
  );

  const topicUnansweredCount = useMemo(
    () => topicQuestions.filter((q) => progress.activeUnansweredIds.includes(q.id)).length,
    [topicQuestions, progress.activeUnansweredIds]
  );

  const topicCombinedCount = useMemo(
    () =>
      topicQuestions.filter(
        (q) => progress.activeMistakeIds.includes(q.id) || progress.activeUnansweredIds.includes(q.id)
      ).length,
    [topicQuestions, progress.activeMistakeIds, progress.activeUnansweredIds]
  );

  const topicMistakeQuestions = useMemo(() => {
    if (focusedMistakeIds && focusedMistakeIds.length > 0) {
      return topicQuestions.filter((q) => focusedMistakeIds.includes(q.id));
    }
    if (mistakeFilter === 'unanswered') {
      return topicQuestions.filter((q) => progress.activeUnansweredIds.includes(q.id));
    }
    if (mistakeFilter === 'both') {
      return topicQuestions.filter(
        (q) => progress.activeMistakeIds.includes(q.id) || progress.activeUnansweredIds.includes(q.id)
      );
    }
    return topicQuestions.filter((q) => progress.activeMistakeIds.includes(q.id));
  }, [
    topicQuestions,
    progress.activeMistakeIds,
    progress.activeUnansweredIds,
    focusedMistakeIds,
    mistakeFilter,
  ]);

  const startTopicExam = () => {
    const copy = [...topicQuestions];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    const chosen = examConfig.scope === 'focused' ? copy.slice(0, Math.min(25, copy.length)) : copy;
    setExamConfig((prev) => ({ ...prev, started: true, questions: chosen }));
  };

  const tabs: Array<{ id: TopicTab; label: string; icon: React.FC<{ className?: string }>; badge?: number }> = [
    { id: 'slides', label: '1. מצגת לימוד', icon: Presentation },
    { id: 'summary', label: '2. סיכום קצר', icon: FileText },
    { id: 'practice', label: `3. תרגול מלא (${topicQuestions.length})`, icon: Layers },
    { id: 'exam', label: '4. מבחן מסכם', icon: ClipboardCheck },
    {
      id: 'mistakes',
      label: '5. תרגול טעויות',
      icon: RotateCcw,
      badge: topicCombinedCount > 0 ? topicCombinedCount : undefined,
    },
  ];

  const calculatedMinutes = Math.max(
    5,
    Math.round(
      (examConfig.scope === 'focused' ? Math.min(25, topicQuestions.length) : topicQuestions.length) * 1.2
    )
  );

  return (
    <div className="space-y-6">
      {/* Topic Header */}
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 no-print">
        <div className="text-xs font-semibold text-[var(--accent)]">
          נושא {topic.id} מתוך 7 · {topic.syllabusRef}
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] mt-1">{topic.title}</h1>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">{topic.subtitle}</p>

        {/* 5-Stage Nav Tabs */}
        <nav className="mt-4 flex flex-wrap gap-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  if (t.id !== 'mistakes') setFocusedMistakeIds(null);
                  if (t.id !== 'exam') setExamConfig((p) => ({ ...p, started: false }));
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-slate-950 font-bold'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
                {t.badge !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-mono-num font-bold ${
                      active ? 'bg-slate-950/20 text-slate-950' : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {t.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Stage 1: Slides */}
      {tab === 'slides' && (
        <SlideViewer
          topic={topic}
          slides={slides}
          slideVersion={slideVersion}
          onChangeSlideVersion={handleSlideVersionChange}
          viewedSlideIds={progress.completedSlidesByTopic[topicId] ?? []}
          onSlideViewed={(slideId) => onSlideViewed(topicId, slideId, slides.length)}
          onFinishPresentation={() => setTab('summary')}
        />
      )}

      {/* Stage 2: Short Summary + PDF Print */}
      {tab === 'summary' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-4 print-surface">
            <div>
              <h2 className="text-lg font-bold text-[var(--text-primary)]">{summary.title}</h2>
              <p className="text-xs text-[var(--text-muted)] print-muted mt-0.5">{summary.intro}</p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 hover:opacity-90 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>הדפסה / שמירה כ-PDF</span>
            </button>
          </div>

          {summary.sections.map((sec, idx) => (
            <section
              key={idx}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4 print-surface print-card"
            >
              <h3 className="text-base font-bold text-[var(--accent)] border-b border-[var(--border-subtle)] pb-2">
                {sec.heading}
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-primary)]">
                {sec.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                    <span>{b}</span>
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
                            <td key={cIdx} className={`px-3 py-2 ${cIdx === 0 ? 'font-semibold' : 'text-[var(--text-secondary)] print-muted'}`}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.callout && (
                <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs sm:text-sm">
                  <strong className="font-bold text-amber-300">{sec.callout.title}: </strong>
                  <span className="text-[var(--text-primary)]">{sec.callout.text}</span>
                </div>
              )}
            </section>
          ))}

          <SourcesList sourceIds={summary.sourceIds} title={`מקורות המידע לסיכום נושא ${topic.id}`} compact />
        </div>
      )}

      {/* Stage 3: Full Topic Practice */}
      {tab === 'practice' && (
        <PracticeEngine
          sessionKey={`topic-${topicId}-practice`}
          questions={topicQuestions}
          title={`מבחן תרגול מלא – ${topic.shortTitle}`}
          subtitle={`כל ${topicQuestions.length} השאלות מהמאגר הרשמי של רספ"ן בנושא זה, עם פידבק מיידי והסברים`}
          onAnswer={onAnswer}
        />
      )}

      {/* Stage 4: Topic Summary Exam */}
      {tab === 'exam' && (
        <>
          {!examConfig.started ? (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 max-w-2xl mx-auto space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  מבחן מסכם לנושא {topic.id}: {topic.shortTitle}
                </h2>
                <p className="text-sm text-[var(--text-muted)] mt-1">
                  במהלך המבחן אין פידבק או חשיפת תשובות. בסיום יוצגו הציון, סטטוס עובר/נכשל (סף 90% ו-0 טעויות חובה) ופירוט מלא של כל הטעויות.
                </p>
              </div>

              {/* Scope choice */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[var(--text-secondary)]">בחר היקף שאלות:</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setExamConfig((p) => ({ ...p, scope: 'focused' }))}
                    className={`rounded-xl border p-4 text-right cursor-pointer transition-all ${
                      examConfig.scope === 'focused'
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40'
                    }`}
                  >
                    <div className="text-sm font-bold text-[var(--text-primary)]">
                      מבחן ממוקד (עד {Math.min(25, topicQuestions.length)} שאלות)
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-1">
                      דגימה אקראית ממוקדת מתוך הנושא
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExamConfig((p) => ({ ...p, scope: 'full' }))}
                    className={`rounded-xl border p-4 text-right cursor-pointer transition-all ${
                      examConfig.scope === 'full'
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40'
                    }`}
                  >
                    <div className="text-sm font-bold text-[var(--text-primary)]">
                      מבחן מלא ({topicQuestions.length} שאלות)
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-1">
                      כל שאלות הנושא במאגר רספ"ן
                    </div>
                  </button>
                </div>
              </div>

              {/* Timer choice */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[var(--text-secondary)]">מגבלת זמן (1.2 דקות לשאלה):</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setExamConfig((p) => ({ ...p, timed: true }))}
                    className={`rounded-xl border p-4 text-right cursor-pointer transition-all flex items-start gap-3 ${
                      examConfig.timed
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40'
                    }`}
                  >
                    <Clock className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-[var(--text-primary)]">
                        עם מגבלת זמן ({calculatedMinutes} דקות)
                      </div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">מדמה לחץ זמן של מבחן אמיתי</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExamConfig((p) => ({ ...p, timed: false }))}
                    className={`rounded-xl border p-4 text-right cursor-pointer transition-all flex items-start gap-3 ${
                      !examConfig.timed
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40'
                    }`}
                  >
                    <BookOpen className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-[var(--text-primary)]">ללא מגבלת זמן</div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">פתרון רגוע בקצב אישי</div>
                    </div>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={startTopicExam}
                className="w-full rounded-xl bg-[var(--accent)] py-3 text-sm font-bold text-slate-950 hover:opacity-90 cursor-pointer"
              >
                התחל מבחן מסכם עכשיו
              </button>
            </div>
          ) : (
            <ExamEngine
              mode="topic"
              topicId={topicId}
              questions={examConfig.questions}
              timed={examConfig.timed}
              timeLimitMinutes={Math.max(5, Math.round(examConfig.questions.length * 1.2))}
              passThresholdPercent={90}
              onFinish={onExamFinish}
              onStartMistakesPractice={(questionIds, label) => {
                setFocusedMistakeIds(questionIds);
                setFocusedMistakeLabel(label ?? null);
                setExamConfig((p) => ({ ...p, started: false }));
                setTab('mistakes');
              }}
              onResetToSetup={() => setExamConfig((p) => ({ ...p, started: false }))}
            />
          )}
        </>
      )}

      {/* Stage 5: Automatic Mistakes & Unanswered Practice */}
      {tab === 'mistakes' && (
        <div className="space-y-4">
          {focusedMistakeIds ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>
                  מציג {focusedMistakeLabel ?? `את ${focusedMistakeIds.length} השאלות מהמבחן המסכם האחרון`} לתרגול ממוקד עד לפתרון נכון.
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFocusedMistakeIds(null);
                  setFocusedMistakeLabel(null);
                }}
                className="underline font-semibold cursor-pointer"
              >
                הצג את כל הטעויות והשאלות שלא נענו בנושא
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'mistakes', label: `טעויות בלבד (${topicWrongCount})` },
                    { id: 'unanswered', label: `לא נענו במבחנים (${topicUnansweredCount})` },
                    { id: 'both', label: `טעויות + לא נענו (${topicCombinedCount})` },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMistakeFilter(opt.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                      mistakeFilter === opt.id
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-slate-950'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <span className="text-xs text-[var(--text-muted)]">
                פתרון נכון יסיר את השאלה מהרשימה בלי לקפוץ אחורה
              </span>
            </div>
          )}

          <PracticeEngine
            sessionKey={`topic-${topicId}-mistakes-${focusedMistakeIds ? `focused-${focusedMistakeIds.join(',')}` : mistakeFilter}`}
            questions={topicMistakeQuestions}
            title={
              mistakeFilter === 'unanswered' && !focusedMistakeIds
                ? `תרגול שאלות שלא נענו – ${topic.shortTitle}`
                : mistakeFilter === 'both' && !focusedMistakeIds
                  ? `תרגול טעויות ושאלות שלא נענו – ${topic.shortTitle}`
                  : `תרגול חוזר על טעויות – ${topic.shortTitle}`
            }
            subtitle="פתרון נכון של שאלה יסיר אותה אוטומטית מהרשימה תוך המשך חלק לשאלה הבאה"
            onAnswer={onAnswer}
            emptyMessage={
              mistakeFilter === 'unanswered'
                ? `אין כרגע שאלות שלא נענו במבחנים בנושא ${topic.shortTitle}.`
                : `אין כרגע טעויות פתוחות בנושא ${topic.shortTitle}.`
            }
          />
        </div>
      )}
    </div>
  );
};
