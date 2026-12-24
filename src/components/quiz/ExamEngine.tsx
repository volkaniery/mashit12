import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { ExamAttemptRecord, Question, TopicId } from '../../types';
import { QuestionCard } from '../shared/QuestionCard';
import { getTopicById } from '../../data/topics';

interface ExamEngineProps {
  mode: 'topic' | 'simulator';
  topicId?: TopicId;
  questions: Question[];
  timed: boolean;
  timeLimitMinutes: number;
  passThresholdPercent?: number; // Strict 90% per user decision
  onFinish: (
    record: ExamAttemptRecord,
    results: Array<{ questionId: number; isCorrect: boolean }>
  ) => void;
  onStartMistakesPractice: (wrongIds: number[]) => void;
  onResetToSetup: () => void;
}

export const ExamEngine: React.FC<ExamEngineProps> = ({
  mode,
  topicId,
  questions,
  timed,
  timeLimitMinutes,
  passThresholdPercent = 90,
  onFinish,
  onStartMistakesPractice,
  onResetToSetup,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<number[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(Math.round(timeLimitMinutes * 60));
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const currentQ = questions[currentIdx];

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);

    const results = questions.map((q) => ({
      questionId: q.id,
      isCorrect: answers[q.id] === q.correctIndex,
    }));
    const correctCount = results.filter((r) => r.isCorrect).length;
    const scorePercent = Math.round((correctCount / questions.length) * 100);
    const wrongQuestionIds = results.filter((r) => !r.isCorrect).map((r) => r.questionId);
    const mandatoryFailedIds = questions
      .filter((q) => q.isMandatory && answers[q.id] !== q.correctIndex)
      .map((q) => q.id);

    const passed = scorePercent >= passThresholdPercent && mandatoryFailedIds.length === 0;

    const record: ExamAttemptRecord = {
      id: `exam-${Date.now()}`,
      date: new Date().toISOString(),
      mode,
      topicId,
      totalQuestions: questions.length,
      correctCount,
      scorePercent,
      mandatoryFailedIds,
      passed,
      durationSeconds: elapsedSeconds,
      wrongQuestionIds,
    };

    onFinish(record, results);
  };

  // Timer tick
  useEffect(() => {
    if (submitted) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
      if (timed) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [submitted, timed]);

  // Auto-submit when timer hits 0
  useEffect(() => {
    if (timed && secondsLeft === 0 && !submitted) {
      handleSubmit();
    }
  }, [timed, secondsLeft, submitted]);

  // Keyboard shortcuts: 1-4 select answer, Enter next question
  useEffect(() => {
    if (submitted || !currentQ) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        setAnswers((prev) => ({ ...prev, [currentQ.id]: Number(e.key) - 1 }));
      } else if (e.key === 'Enter' && currentIdx < questions.length - 1) {
        e.preventDefault();
        setCurrentIdx((i) => i + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitted, currentQ, currentIdx, questions.length]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const summary = useMemo(() => {
    const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const wrongQuestions = questions.filter((q) => answers[q.id] !== q.correctIndex);
    const mandatoryFailed = wrongQuestions.filter((q) => q.isMandatory);
    const scorePercent = Math.round((correctCount / questions.length) * 100);
    const passed = scorePercent >= passThresholdPercent && mandatoryFailed.length === 0;
    return { correctCount, wrongQuestions, mandatoryFailed, scorePercent, passed };
  }, [questions, answers, passThresholdPercent]);

  if (submitted) {
    return (
      <div className="space-y-6">
        {/* Result Banner */}
        <div
          className={`rounded-2xl border p-6 ${
            summary.passed
              ? 'border-emerald-500/50 bg-emerald-500/10'
              : 'border-red-500/50 bg-red-500/10'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-3">
              {summary.passed ? (
                <CheckCircle2 className="w-9 h-9 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-9 h-9 text-red-400 shrink-0 mt-0.5" />
              )}
              <div>
                <h2 className={`text-2xl font-extrabold ${summary.passed ? 'text-emerald-400' : 'text-red-400'}`}>
                  {summary.passed ? 'עברת את המבחן בהצלחה!' : 'לא עברת את המבחן'}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  ציון סופי: <strong className="font-mono-num text-[var(--text-primary)]">{summary.scorePercent}%</strong> ({summary.correctCount} מתוך {questions.length} נכונות) · סף מעבר: {passThresholdPercent}% ואפס טעויות בשאלות חובה.
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  זמן ביצוע: <span className="font-mono-num">{formatTime(elapsedSeconds)}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {summary.wrongQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => onStartMistakesPractice(summary.wrongQuestions.map((q) => q.id))}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-300 cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>תרגול חוזר על {summary.wrongQuestions.length} הטעויות</span>
                </button>
              )}
              <button
                type="button"
                onClick={onResetToSetup}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>מבחן חדש</span>
              </button>
            </div>
          </div>

          {summary.mandatoryFailed.length > 0 && (
            <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/15 p-4">
              <div className="flex items-center gap-2 text-red-500 font-bold text-sm mb-2">
                <ShieldAlert className="w-4 h-4 text-red-500" />
                <span>הכשלה אוטומטית: נמצאו {summary.mandatoryFailed.length} טעויות בשאלות חובה (טעות מהותית)</span>
              </div>
              <ul className="space-y-1 text-xs text-[var(--text-primary)] list-disc list-inside">
                {summary.mandatoryFailed.map((q) => (
                  <li key={q.id}>
                    שאלה #{q.id}: {q.mandatoryReason ?? q.text}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Topic Breakdown for Simulator */}
        {mode === 'simulator' && (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
            <h3 className="text-sm font-bold text-[var(--text-primary)] mb-3">פילוח ביצועים לפי 7 הנושאים</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {([1, 2, 3, 4, 5, 6, 7] as TopicId[]).map((tid) => {
                const tQs = questions.filter((q) => q.topicId === tid);
                if (tQs.length === 0) return null;
                const tOk = tQs.filter((q) => answers[q.id] === q.correctIndex).length;
                const pct = Math.round((tOk / tQs.length) * 100);
                return (
                  <div key={tid} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3">
                    <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                      {tid}. {getTopicById(tid).shortTitle}
                    </div>
                    <div className="mt-1 flex items-center justify-between text-xs font-mono-num">
                      <span className="text-[var(--text-muted)]">{tOk}/{tQs.length}</span>
                      <span className={pct >= 90 ? 'text-emerald-400 font-bold' : pct >= 70 ? 'text-amber-400' : 'text-red-400'}>
                        {pct}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Full Mistake Review */}
        {summary.wrongQuestions.length > 0 ? (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              פירוט הטעויות והסבר התשובה הנכונה ({summary.wrongQuestions.length})
            </h3>
            {summary.wrongQuestions.map((q) => (
              <QuestionCard
                key={q.id}
                question={q}
                selectedIndex={answers[q.id] ?? null}
                showFeedback={true}
                onSelect={() => {}}
                disabled={true}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center text-sm text-emerald-300 font-medium">
            מושלם! ענית נכון על כל השאלות במבחן ללא אף טעות.
          </div>
        )}
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const isLowTime = timed && secondsLeft <= 300;

  return (
    <div className="space-y-4">
      {/* Exam Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-[var(--text-primary)]">
            {mode === 'simulator' ? 'סימולטור מבחן רספ"ן (50 שאלות)' : 'מבחן מסכם לנושא'}
          </span>
          <span className="text-xs font-mono-num rounded-md bg-[var(--bg-elevated)] px-2.5 py-1 text-[var(--text-secondary)]">
            נענו {answeredCount}/{questions.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {timed && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-bold font-mono-num ${
                isLowTime
                  ? 'border-red-500/60 bg-red-500/15 text-red-400'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTime(secondsLeft)}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-lg bg-emerald-500 px-4 py-1.5 text-xs sm:text-sm font-bold text-slate-950 hover:bg-emerald-400 cursor-pointer"
          >
            הגש מבחן
          </button>
        </div>
      </div>

      {/* Question Card (NO FEEDBACK during exam!) */}
      <QuestionCard
        question={currentQ}
        selectedIndex={answers[currentQ.id] ?? null}
        showFeedback={false}
        onSelect={(idx) => setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))}
        questionNumberLabel={`שאלה ${currentIdx + 1} מתוך ${questions.length}`}
      />

      {/* Nav + Flag row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-4 h-4" />
          <span>קודמת</span>
        </button>

        <button
          type="button"
          onClick={() =>
            setFlagged((prev) =>
              prev.includes(currentQ.id) ? prev.filter((id) => id !== currentQ.id) : [...prev, currentQ.id]
            )
          }
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium cursor-pointer ${
            flagged.includes(currentQ.id)
              ? 'border-amber-500/60 bg-amber-500/15 text-amber-400'
              : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
          }`}
        >
          <Flag className="w-3.5 h-3.5" />
          <span>{flagged.includes(currentQ.id) ? 'מסומנת לבדיקה' : 'סמן לבדיקה'}</span>
        </button>

        {currentIdx < questions.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentIdx((i) => i + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-bold text-slate-950 hover:opacity-90 cursor-pointer"
          >
            <span>הבאה</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-5 py-2 text-sm font-bold text-slate-950 hover:bg-emerald-400 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>סיים והגש מבחן</span>
          </button>
        )}
      </div>

      {/* Question Navigator Grid */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
        <div className="text-xs font-semibold text-[var(--text-muted)] mb-2.5">ניווט מהיר בין שאלות</div>
        <div className="grid grid-cols-10 sm:grid-cols-12 md:grid-cols-15 gap-1.5">
          {questions.map((q, idx) => {
            const isAns = answers[q.id] !== undefined;
            const isFlag = flagged.includes(q.id);
            const isCur = idx === currentIdx;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`h-8 rounded-md text-xs font-mono-num font-semibold border transition-all cursor-pointer ${
                  isCur
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-slate-950'
                    : isFlag
                      ? 'border-amber-500/70 bg-amber-500/15 text-amber-300'
                      : isAns
                        ? 'border-sky-500/40 bg-sky-500/15 text-sky-300'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 text-[var(--text-muted)]'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
