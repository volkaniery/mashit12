import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Layers,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { ExamAttemptRecord, Question, TopicId, UserProgress } from '../types';
import { ALL_QUESTIONS, sampleOfficialExamQuestions } from '../data/questions';
import { TOPICS } from '../data/topics';
import { PracticeEngine } from '../components/quiz/PracticeEngine';
import { ExamEngine } from '../components/quiz/ExamEngine';

interface FullBankPracticePageProps {
  progress: UserProgress;
  initialFilter?: 'all' | 'unanswered' | 'mistakes' | 'mandatory';
  onAnswer: (questionId: number, isCorrect: boolean) => void;
}

export const FullBankPracticePage: React.FC<FullBankPracticePageProps> = ({
  progress,
  initialFilter = 'all',
  onAnswer,
}) => {
  const [filter, setFilter] = useState<'all' | 'unanswered' | 'mistakes' | 'exam_unanswered' | 'mandatory'>(
    initialFilter
  );
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>('all');

  const filteredQuestions = useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      if (topicFilter !== 'all' && q.topicId !== topicFilter) return false;
      if (filter === 'unanswered') return !progress.answeredQuestions[q.id];
      if (filter === 'mistakes') return progress.activeMistakeIds.includes(q.id);
      if (filter === 'exam_unanswered') return progress.activeUnansweredIds.includes(q.id);
      if (filter === 'mandatory') return q.isMandatory;
      return true;
    });
  }, [filter, topicFilter, progress.answeredQuestions, progress.activeMistakeIds, progress.activeUnansweredIds]);

  const counts = useMemo(
    () => ({
      all: ALL_QUESTIONS.length,
      unanswered: ALL_QUESTIONS.filter((q) => !progress.answeredQuestions[q.id]).length,
      mistakes: progress.activeMistakeIds.length,
      examUnanswered: progress.activeUnansweredIds.length,
      mandatory: ALL_QUESTIONS.filter((q) => q.isMandatory).length,
    }),
    [progress.answeredQuestions, progress.activeMistakeIds, progress.activeUnansweredIds]
  );

  return (
    <div className="space-y-5">
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4">
        <div className="flex items-start gap-3">
          <Layers className="w-6 h-6 text-[var(--accent)] shrink-0 mt-0.5" />
          <div>
            <h1 className="text-xl font-extrabold text-[var(--text-primary)]">
              מבחן תרגול מסכם של כל המאגר ({ALL_QUESTIONS.length} שאלות)
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
              תרגול רציף על 100% ממאגר רספ"ן הרשמי עם פידבק מיידי, הסברים, תרשימי SVG וסינון חכם.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `הכל (${counts.all})` },
                { id: 'unanswered', label: `טרם נענו (${counts.unanswered})` },
                { id: 'mistakes', label: `שגויות בלבד (${counts.mistakes})` },
                { id: 'exam_unanswered', label: `לא נענו במבחנים (${counts.examUnanswered})` },
                { id: 'mandatory', label: `שאלות חובה בלבד (${counts.mandatory})` },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                  filter === btn.id
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-slate-950'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <select
            value={topicFilter}
            onChange={(e) =>
              setTopicFilter(e.target.value === 'all' ? 'all' : (Number(e.target.value) as TopicId))
            }
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs text-[var(--text-primary)]"
          >
            <option value="all">כל 7 הנושאים</option>
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.id}. {t.shortTitle}
              </option>
            ))}
          </select>
        </div>
      </header>

      <PracticeEngine
        sessionKey={`fullbank-${filter}-${topicFilter}`}
        questions={filteredQuestions}
        title="תרגול כלל המאגר"
        subtitle={`מוצגות ${filteredQuestions.length} שאלות לפי הסינון הנבחר`}
        onAnswer={onAnswer}
        emptyMessage="כל הכבוד! אין שאלות פתוחות בסינון שבחרת."
      />
    </div>
  );
};

interface ExamSimulatorPageProps {
  progress: UserProgress;
  onAnswer: (questionId: number, isCorrect: boolean) => void;
  onExamFinish: (
    record: ExamAttemptRecord,
    results: Array<{ questionId: number; isCorrect: boolean; isUnanswered?: boolean }>
  ) => void;
}

export const ExamSimulatorPage: React.FC<ExamSimulatorPageProps> = ({
  progress,
  onAnswer,
  onExamFinish,
}) => {
  const [stage, setStage] = useState<'setup' | 'running' | 'mistakes'>('setup');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [mistakePracticeQs, setMistakePracticeQs] = useState<Question[]>([]);
  const [mistakePracticeLabel, setMistakePracticeLabel] = useState<string>('');

  const simHistory = progress.examHistory.filter((e) => e.mode === 'simulator');

  const startSimulator = () => {
    setExamQuestions(sampleOfficialExamQuestions(50));
    setStage('running');
  };

  if (stage === 'running') {
    return (
      <ExamEngine
        mode="simulator"
        questions={examQuestions}
        timed={true}
        timeLimitMinutes={60}
        passThresholdPercent={90}
        onFinish={onExamFinish}
        onStartMistakesPractice={(questionIds, label) => {
          setMistakePracticeQs(ALL_QUESTIONS.filter((q) => questionIds.includes(q.id)));
          setMistakePracticeLabel(label ?? `${questionIds.length} הטעויות ממבחן הסימולציה האחרון`);
          setStage('mistakes');
        }}
        onResetToSetup={() => setStage('setup')}
      />
    );
  }

  if (stage === 'mistakes') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>תרגול ממוקד על {mistakePracticeLabel}.</span>
          </div>
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="underline font-bold cursor-pointer"
          >
            חזרה למסך הסימולטור
          </button>
        </div>
        <PracticeEngine
          sessionKey={`sim-mistakes-${mistakePracticeQs.map((q) => q.id).join(',')}`}
          questions={mistakePracticeQs}
          title="תרגול חוזר מהסימולטור"
          subtitle="עבור על כל השאלות עם פידבק מיידי והסברים"
          onAnswer={onAnswer}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
            <ClipboardCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-[var(--text-primary)]">
              מבחן תיאוריה אמיתי – סימולטור רספ"ן (משיט 12)
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              מדמה באופן מלא את מבחן התיאוריה הרשמי של רשות הספנות והנמלים לסירת מנוע עוצמה א' (ימאות ב').
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4">
            <div className="text-xs text-[var(--text-muted)]">מספר שאלות</div>
            <div className="text-xl font-extrabold font-mono-num text-[var(--text-primary)] mt-1">50 שאלות</div>
            <div className="text-[11px] text-[var(--text-muted)] mt-0.5">דגימה יחסית מכל 7 הנושאים</div>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4">
            <div className="text-xs text-[var(--text-muted)]">מגבלת זמן קשיחה</div>
            <div className="text-xl font-extrabold font-mono-num text-[var(--text-primary)] mt-1 flex items-center gap-1.5">
              <Clock className="w-5 h-5 text-[var(--accent)]" />
              <span>60 דקות</span>
            </div>
            <div className="text-[11px] text-[var(--text-muted)] mt-0.5">ללא פידבק תוך כדי המבחן</div>
          </div>
          <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4">
            <div className="text-xs text-red-300">תנאי מעבר קשיחים</div>
            <div className="text-xl font-extrabold font-mono-num text-red-400 mt-1">90% + 0 חובה</div>
            <div className="text-[11px] text-[var(--text-muted)] mt-0.5">עד 5 טעויות, אפס טעויות חובה</div>
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200 leading-relaxed">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <span>
            <strong>שים לב לתיוג שאלות החובה:</strong> התיוג מבוסס על 6 קריטריוני הבטיחות המהותית של רספ"ן (מניעת התנגשות, בטיחות צוללנים, חופי רחצה, אותות מצוקה וחירום, אורות ואותות קריטיים ועבירות בטיחות ורישוי חמורות). טעות אחת בשאלת חובה תסמן את המבחן כנכשל ותציג פירוט מלא בסיום.
          </span>
        </div>

        <button
          type="button"
          onClick={startSimulator}
          className="w-full rounded-xl bg-[var(--accent)] py-3.5 text-base font-extrabold text-slate-950 hover:opacity-90 cursor-pointer"
        >
          התחל מבחן סימולציה (50 שאלות / 60 דקות)
        </button>
      </section>

      {/* Simulator History */}
      {simHistory.length > 0 && (
        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-3">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">היסטוריית מבחני סימולציה ({simHistory.length})</h2>
          <div className="space-y-2">
            {simHistory.slice(0, 10).map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 px-4 py-2.5 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  {item.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-400" />
                  )}
                  <span className={`font-bold ${item.passed ? 'text-emerald-400' : 'text-red-400'}`}>
                    {item.passed ? 'עבר' : 'נכשל'}
                  </span>
                  <span className="font-mono-num font-bold text-[var(--text-primary)]">
                    {item.scorePercent}% ({item.correctCount}/{item.totalQuestions})
                  </span>
                  {item.mandatoryFailedIds.length > 0 && (
                    <span className="rounded bg-red-500/15 px-2 py-0.5 text-red-300">
                      {item.mandatoryFailedIds.length} טעויות חובה
                    </span>
                  )}
                </div>
                <span className="text-[var(--text-muted)] font-mono-num">
                  {new Date(item.date).toLocaleDateString('he-IL')}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
