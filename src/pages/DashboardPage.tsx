import React from 'react';
import {
  AlertTriangle,
  Anchor,
  Award,
  BookOpen,
  BookText,
  CheckCircle2,
  ClipboardCheck,
  CloudRain,
  Compass,
  FileText,
  Layers,
  LifeBuoy,
  Lightbulb,
  Scale,
  ShieldAlert,
  Wrench,
  Zap,
} from 'lucide-react';
import { Question, TopicId, TopicMeta, UserProgress } from '../types';
import { TOPICS } from '../data/topics';
import { QUESTIONS_BY_TOPIC } from '../data/questions';
import { computeReadinessScore } from '../hooks/useProgress';

const TOPIC_ICONS: Record<TopicMeta['iconName'], React.FC<{ className?: string }>> = {
  Compass,
  Lightbulb,
  LifeBuoy,
  Scale,
  Anchor,
  CloudRain,
  Wrench,
};

export type AppRoute =
  | { view: 'dashboard' }
  | { view: 'topic'; topicId: TopicId; tab?: 'slides' | 'summary' | 'practice' | 'exam' | 'mistakes' }
  | { view: 'full-summary' }
  | { view: 'cheat-sheet' }
  | { view: 'glossary' }
  | { view: 'full-bank'; initialFilter?: 'all' | 'unanswered' | 'mistakes' | 'mandatory' }
  | { view: 'simulator' };

interface DashboardPageProps {
  progress: UserProgress;
  allQuestions: Question[];
  onNavigate: (route: AppRoute) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  progress,
  allQuestions,
  onNavigate,
}) => {
  const readiness = computeReadinessScore(progress, allQuestions);
  const totalAnswered = Object.keys(progress.answeredQuestions).length;
  const totalCorrect = allQuestions.filter((q) => progress.answeredQuestions[q.id]?.lastCorrect).length;
  const mandatoryQs = allQuestions.filter((q) => q.isMandatory);
  const mandatoryCorrect = mandatoryQs.filter((q) => progress.answeredQuestions[q.id]?.lastCorrect).length;
  const passedSimulators = progress.examHistory.filter((e) => e.mode === 'simulator' && e.passed).length;

  return (
    <div className="space-y-8">
      {/* Hero Readiness Banner */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-400">
              <Anchor className="w-3.5 h-3.5" />
              <span>סירת מנוע עוצמה א' · ימאות ב' · מאגר רספ"ן המלא (315 שאלות)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
              מערכת לימוד ותרגול לתיאוריה – משיט 12
            </h1>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              למד בצורה מסודרת לפי 7 נושאי הסילבוס (מצגת, סיכום, תרגול מלא, מבחן מסכם ותרגול טעויות), ולאחר מכן היבחן בסימולטור הרשמי (50 שאלות ב-60 דקות, סף מעבר 90% ו-0 טעויות חובה).
            </p>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate({ view: 'simulator' })}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-slate-950 hover:opacity-90 cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>התחל מבחן תיאוריה אמיתי</span>
              </button>
              {progress.activeMistakeIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'full-bank', initialFilter: 'mistakes' })}
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-300 hover:bg-amber-500/20 cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>תרגול {progress.activeMistakeIds.length} טעויות פתוחות</span>
                </button>
              )}
            </div>
          </div>

          {/* Readiness Gauge Card */}
          <div className="flex items-center gap-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-4 sm:p-5 shrink-0">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border-strong)" strokeWidth="8" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke={readiness >= 85 ? '#22C55E' : readiness >= 50 ? '#38BDF8' : '#F59E0B'}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${(readiness / 100) * 264} 264`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-extrabold font-mono-num text-[var(--text-primary)]">{readiness}%</span>
                <span className="text-[10px] text-[var(--text-muted)]">מוכנות</span>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[var(--text-muted)]">שליטה במאגר:</span>
                <span className="font-mono-num font-bold text-[var(--text-primary)]">
                  {totalCorrect}/{allQuestions.length}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[var(--text-muted)]">שאלות חובה:</span>
                <span className="font-mono-num font-bold text-red-400">
                  {mandatoryCorrect}/{mandatoryQs.length}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[var(--text-muted)]">מצגות שהושלמו:</span>
                <span className="font-mono-num font-bold text-[var(--text-primary)]">
                  {progress.completedPresentations.length}/7
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[var(--text-muted)]">סימולציות שעברו:</span>
                <span className="font-mono-num font-bold text-emerald-400">{passedSimulators}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Learning Topics Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[var(--text-primary)]">7 נושאי הלימוד (לפי סילבוס רספ"ן)</h2>
            <p className="text-xs text-[var(--text-muted)]">
              בכל נושא: מצגת לימוד, סיכום להדפסה, תרגול כל שאלות הנושא, מבחן מסכם ותרגול טעויות אוטומטי.
            </p>
          </div>
          <span className="text-xs font-mono-num text-[var(--text-muted)] hidden sm:inline">
            נענו סה"כ {totalAnswered} שאלות
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {TOPICS.map((topic) => {
            const Icon = TOPIC_ICONS[topic.iconName];
            const topicQs = QUESTIONS_BY_TOPIC[topic.id];
            const topicCorrect = topicQs.filter((q) => progress.answeredQuestions[q.id]?.lastCorrect).length;
            const topicPct = topicQs.length > 0 ? Math.round((topicCorrect / topicQs.length) * 100) : 0;
            const presDone = progress.completedPresentations.includes(topic.id);
            const topicPassedExam = progress.examHistory.some(
              (e) => e.mode === 'topic' && e.topicId === topic.id && e.passed
            );
            const topicMistakes = topicQs.filter((q) => progress.activeMistakeIds.includes(q.id)).length;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => onNavigate({ view: 'topic', topicId: topic.id, tab: 'slides' })}
                className="group text-right rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 hover:border-[var(--accent)]/70 transition-all cursor-pointer flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono-num text-[var(--text-muted)]">
                      <span>נושא {topic.id}</span>
                      <span>·</span>
                      <span>{topicQs.length} שאלות</span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1.5 line-clamp-2 leading-relaxed">
                    {topic.subtitle}
                  </p>
                </div>

                {/* Progress bar + 3 status badges */}
                <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--text-muted)]">שליטה בתרגול</span>
                    <span className="font-mono-num font-semibold text-[var(--text-primary)]">
                      {topicCorrect}/{topicQs.length} ({topicPct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                    <div
                      className="h-full bg-[var(--accent)] transition-all"
                      style={{ width: `${topicPct}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md ${
                        presDone
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>מצגת</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md ${
                        topicPassedExam
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                      }`}
                    >
                      <Award className="w-3 h-3" />
                      <span>מבחן מסכם</span>
                    </span>
                    {topicMistakes > 0 && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 font-mono-num">
                        <AlertTriangle className="w-3 h-3" />
                        <span>{topicMistakes} טעויות</span>
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5 Cross-Topic Summary Tools */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">אזור כלים מסכמים (חוצי-נושאים)</h2>
          <p className="text-xs text-[var(--text-muted)]">
            סיכומים להדפסת PDF, שליף לפני הבחינה, מילון מושגים, תרגול כלל המאגר וסימולטור מבחן רשמי.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {[
            {
              title: 'סיכום מלא ומפורט',
              desc: 'כל 7 הנושאים במסמך אחד עם תוכן עניינים והדפסת PDF',
              icon: FileText,
              route: { view: 'full-summary' } as AppRoute,
            },
            {
              title: 'שליף לפני התיאוריה',
              desc: 'חוקי ברזל, אורות, סימני יום, צפירות ומספרים קריטיים',
              icon: Zap,
              route: { view: 'cheat-sheet' } as AppRoute,
            },
            {
              title: 'מילון מושגים ימי',
              desc: 'הסברים פשוטים ל-58 מושגים ימיים וטכניים עם חיפוש',
              icon: BookText,
              route: { view: 'glossary' } as AppRoute,
            },
            {
              title: 'תרגול כל המאגר (315)',
              desc: 'סינון לפי טרם נענו, שגויות בלבד או שאלות חובה בלבד',
              icon: Layers,
              route: { view: 'full-bank' } as AppRoute,
            },
            {
              title: 'מבחן תיאוריה אמיתי',
              desc: 'סימולטור רספ"ן: 50 שאלות, 60 דקות, סף 90% ושאלות חובה',
              icon: ClipboardCheck,
              route: { view: 'simulator' } as AppRoute,
              highlight: true,
            },
          ].map((tool) => {
            const ToolIcon = tool.icon;
            return (
              <button
                key={tool.title}
                type="button"
                onClick={() => onNavigate(tool.route)}
                className={`text-right rounded-xl border p-4 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  tool.highlight
                    ? 'border-sky-500/50 bg-sky-500/10 hover:bg-sky-500/15'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent)]/70'
                }`}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent)]">
                  <ToolIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">{tool.title}</div>
                  <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">{tool.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Mandatory Questions Filter CTA */}
      <section className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              מיקוד בשאלות חובה – טעות מהותית ({mandatoryQs.length} שאלות במאגר)
            </h3>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              במבחן רספ"ן טעות אחת בשאלת בטיחות מהותית (מניעת התנגשות, צוללים, חופי רחצה, מצוקה) מכשילה את המבחן. תרגל אותן במרוכז!
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ view: 'full-bank', initialFilter: 'mandatory' })}
          className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/40 bg-red-500/15 px-4 py-2 text-xs font-bold text-red-300 hover:bg-red-500/25 shrink-0 cursor-pointer"
        >
          <BookOpen className="w-4 h-4" />
          <span>תרגל שאלות חובה בלבד</span>
        </button>
      </section>
    </div>
  );
};
