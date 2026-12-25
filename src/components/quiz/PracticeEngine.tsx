import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  HelpCircle,
  Play,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { Question } from '../../types';
import { QuestionCard } from '../shared/QuestionCard';

interface PracticeEngineProps {
  questions: Question[];
  sessionKey?: string;
  title: string;
  subtitle?: string;
  onAnswer: (questionId: number, isCorrect: boolean) => void;
  onCompleteAll?: () => void;
  emptyMessage?: string;
}

export const PracticeEngine: React.FC<PracticeEngineProps> = ({
  questions,
  sessionKey,
  title,
  subtitle,
  onAnswer,
  onCompleteAll,
  emptyMessage = 'אין שאלות להצגה בסינון הנוכחי.',
}) => {
  const [deck, setDeck] = useState<Question[]>(questions);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<number, number>>({});
  const [isShuffled, setIsShuffled] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  // Only reset the practice session when sessionKey changes (or when no sessionKey is provided and questions change).
  // This prevents answering a question correctly in mistakes/unanswered practice from shrinking `deck` and jumping back to index 0!
  useEffect(() => {
    setDeck(questions);
    setCurrentIdx(0);
    setSelectedMap({});
    setIsShuffled(false);
    setShowSummary(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionKey !== undefined ? sessionKey : questions]);

  const currentQuestion = deck[currentIdx];
  const selectedIndex = currentQuestion ? (selectedMap[currentQuestion.id] ?? null) : null;
  const hasAnsweredCurrent = selectedIndex !== null;

  const handleSelect = (idx: number) => {
    if (!currentQuestion || hasAnsweredCurrent) return;
    setSelectedMap((prev) => ({ ...prev, [currentQuestion.id]: idx }));
    onAnswer(currentQuestion.id, idx === currentQuestion.correctIndex);
  };

  const handleFinishPractice = () => {
    setShowSummary(true);
    if (onCompleteAll) {
      onCompleteAll();
    }
  };

  const handleNext = () => {
    if (currentIdx < deck.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      handleFinishPractice();
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) setCurrentIdx((i) => i - 1);
  };

  const handleToggleShuffle = () => {
    if (!isShuffled) {
      const copy = [...deck];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      setDeck(copy);
      setIsShuffled(true);
    } else {
      setDeck(questions);
      setIsShuffled(false);
    }
    setCurrentIdx(0);
    setSelectedMap({});
    setShowSummary(false);
  };

  const handleRestart = () => {
    setDeck(questions);
    setIsShuffled(false);
    setCurrentIdx(0);
    setSelectedMap({});
    setShowSummary(false);
  };

  // Keyboard shortcuts: 1-4 select option, Enter next question or finish
  useEffect(() => {
    if (showSummary) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (!currentQuestion) return;

      if (!hasAnsweredCurrent && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        handleSelect(Number(e.key) - 1);
      } else if (e.key === 'Enter' && hasAnsweredCurrent) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (deck.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-8 text-center">
        <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
        <p className="text-base font-semibold text-[var(--text-primary)]">{emptyMessage}</p>
      </div>
    );
  }

  const answeredQuestions = deck.filter((q) => selectedMap[q.id] !== undefined);
  const correctQuestions = answeredQuestions.filter((q) => selectedMap[q.id] === q.correctIndex);
  const wrongQuestions = answeredQuestions.filter((q) => selectedMap[q.id] !== q.correctIndex);
  const unansweredQuestions = deck.filter((q) => selectedMap[q.id] === undefined);

  const answeredCount = answeredQuestions.length;
  const correctCount = correctQuestions.length;
  const wrongCount = wrongQuestions.length;
  const unansweredCount = unansweredQuestions.length;
  const sessionPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  // Practice Summary Screen
  if (showSummary) {
    const firstUnansweredIdx = deck.findIndex((q) => selectedMap[q.id] === undefined);

    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-3">
              {wrongCount === 0 && answeredCount > 0 ? (
                <CheckCircle2 className="w-9 h-9 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <Flag className="w-9 h-9 text-[var(--accent)] shrink-0 mt-0.5" />
              )}
              <div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)]">
                  סיכום תרגול – {title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  ענית על <strong className="font-mono-num text-[var(--text-primary)]">{answeredCount}</strong> מתוך{' '}
                  <strong className="font-mono-num text-[var(--text-primary)]">{deck.length}</strong> שאלות · אחוז הצלחה:{' '}
                  <strong className="font-mono-num text-[var(--accent)]">{sessionPct}%</strong>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {wrongCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setDeck(wrongQuestions);
                    setCurrentIdx(0);
                    setSelectedMap({});
                    setShowSummary(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-300 cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>תרגל את {wrongCount} הטעויות עכשיו</span>
                </button>
              )}
              {unansweredCount > 0 && firstUnansweredIdx !== -1 && (
                <button
                  type="button"
                  onClick={() => {
                    setCurrentIdx(firstUnansweredIdx);
                    setShowSummary(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-slate-950 hover:opacity-90 cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>המשך תרגול ({unansweredCount} נותרו)</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>התחל מחדש</span>
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-emerald-300">
                <CheckCircle2 className="w-4 h-4" />
                <span>תשובות נכונות</span>
              </div>
              <div className="text-2xl font-extrabold font-mono-num text-emerald-400 mt-1">{correctCount}</div>
            </div>
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-red-300">
                <XCircle className="w-4 h-4" />
                <span>טעויות</span>
              </div>
              <div className="text-2xl font-extrabold font-mono-num text-red-400 mt-1">{wrongCount}</div>
            </div>
            <div className="rounded-xl border border-slate-500/30 bg-slate-500/10 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-300">
                <HelpCircle className="w-4 h-4" />
                <span>לא נענו</span>
              </div>
              <div className="text-2xl font-extrabold font-mono-num text-slate-200 mt-1">{unansweredCount}</div>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
              <div className="text-xs text-[var(--text-muted)]">אחוז הצלחה</div>
              <div className="text-2xl font-extrabold font-mono-num text-[var(--accent)] mt-1">{sessionPct}%</div>
            </div>
          </div>
        </div>

        {/* Mistake Review List */}
        {wrongCount > 0 ? (
          <div className="space-y-4">
            <h4 className="text-base font-bold text-[var(--text-primary)]">
              פירוט הטעויות בסבב זה ({wrongCount})
            </h4>
            {wrongQuestions.map((q) => (
              <QuestionCard
                key={q.id}
                question={q}
                selectedIndex={selectedMap[q.id] ?? null}
                showFeedback={true}
                onSelect={() => {}}
                disabled={true}
              />
            ))}
          </div>
        ) : answeredCount > 0 ? (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center text-sm text-emerald-300 font-medium">
            מצוין! לא היו לך אף טעויות בשאלות שענית עליהן בסבב זה.
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
        <div>
          <h3 className="text-sm font-bold text-[var(--text-primary)]">{title}</h3>
          {subtitle && <p className="text-xs text-[var(--text-muted)]">{subtitle}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono-num">
            <span className="rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1 text-[var(--text-secondary)]">
              נענו: {answeredCount}/{deck.length}
            </span>
            <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-emerald-300">
              נכונות: {correctCount}
            </span>
            <span className="rounded-lg border border-red-500/30 bg-red-500/10 px-2 py-1 text-red-300">
              טעויות: {wrongCount}
            </span>
            <span className="rounded-lg bg-[var(--bg-elevated)] px-2 py-1 text-[var(--accent)] font-bold">
              {sessionPct}%
            </span>
          </div>
          <button
            type="button"
            onClick={handleToggleShuffle}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
              isShuffled
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>ערבוב</span>
          </button>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>התחל מחדש</span>
          </button>
          <button
            type="button"
            onClick={handleFinishPractice}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>סיים וצפה בסיכום</span>
          </button>
        </div>
      </div>

      {/* Question */}
      <QuestionCard
        question={currentQuestion}
        selectedIndex={selectedIndex}
        showFeedback={hasAnsweredCurrent}
        onSelect={handleSelect}
        questionNumberLabel={`שאלה ${currentIdx + 1} מתוך ${deck.length}`}
      />

      {/* Footer Nav */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={handlePrev}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-4 h-4" />
          <span>שאלה קודמת</span>
        </button>

        <span className="hidden sm:inline text-xs text-[var(--text-muted)]">
          מקלדת: 1–4 לבחירת תשובה · Enter להמשך
        </span>

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-bold text-slate-950 hover:opacity-90 cursor-pointer"
        >
          <span>{currentIdx === deck.length - 1 ? 'סיום תרגול וסיכום' : 'שאלה הבאה'}</span>
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
