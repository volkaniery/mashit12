import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, Shuffle } from 'lucide-react';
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

  // Only reset the practice session when sessionKey changes (or when no sessionKey is provided and questions change).
  // This prevents answering a question correctly in mistakes/unanswered practice from shrinking `deck` and jumping back to index 0!
  useEffect(() => {
    setDeck(questions);
    setCurrentIdx(0);
    setSelectedMap({});
    setIsShuffled(false);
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

  const handleNext = () => {
    if (currentIdx < deck.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else if (onCompleteAll) {
      onCompleteAll();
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
  };

  const handleRestart = () => {
    setDeck(questions);
    setIsShuffled(false);
    setCurrentIdx(0);
    setSelectedMap({});
  };

  // Keyboard shortcuts: 1-4 select option, Enter next question
  useEffect(() => {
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

  const answeredCount = Object.keys(selectedMap).length;
  const correctCount = deck.filter((q) => selectedMap[q.id] === q.correctIndex).length;
  const sessionPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
        <div>
          <h3 className="text-sm font-bold text-[var(--text-primary)]">{title}</h3>
          {subtitle && <p className="text-xs text-[var(--text-muted)]">{subtitle}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="text-xs font-mono-num rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1.5 text-[var(--text-secondary)]">
            נענו: {answeredCount}/{deck.length} · הצלחה: {sessionPct}%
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
          disabled={currentIdx === deck.length - 1 && !onCompleteAll}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-bold text-slate-950 hover:opacity-90 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <span>{currentIdx === deck.length - 1 ? 'סיום תרגול' : 'שאלה הבאה'}</span>
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
