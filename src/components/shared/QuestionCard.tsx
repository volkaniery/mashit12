import React from 'react';
import { AlertTriangle, CheckCircle2, Flag, HelpCircle, Info, ShieldAlert, XCircle } from 'lucide-react';
import { Question } from '../../types';
import { OfficialImageSvg } from '../diagrams/OfficialImageSvg';
import { SailingWheelSvg } from '../diagrams/SailingWheelSvg';
import { MANDATORY_CRITERIA_LABELS } from '../../data/sources';

const HEB_LETTERS = ['א', 'ב', 'ג', 'ד'] as const;

interface QuestionCardProps {
  question: Question;
  selectedIndex: number | null;
  showFeedback: boolean;
  onSelect: (index: number) => void;
  disabled?: boolean;
  questionNumberLabel?: string;
  isFlagged?: boolean;
  isUnanswered?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedIndex,
  showFeedback,
  onSelect,
  disabled = false,
  questionNumberLabel,
  isFlagged = false,
  isUnanswered = false,
}) => {
  const isCorrect = selectedIndex === question.correctIndex;
  const effectiveUnanswered = isUnanswered || (showFeedback && selectedIndex === null);
  const hasImages = Boolean(question.diagram?.imageNumbers && question.diagram.imageNumbers.length > 0);
  const hasWheel = Boolean(question.diagram?.sailingWheel);

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-6 shadow-sm">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          {questionNumberLabel && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] text-[var(--text-secondary)] font-mono-num">
              {questionNumberLabel}
            </span>
          )}
          <span className="text-xs text-[var(--text-muted)] font-mono-num">
            שאלת רספ"ן #{question.id}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {isFlagged && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/50 bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
              <Flag className="w-3 h-3" />
              <span>סומנה לבדיקה</span>
            </span>
          )}
          {showFeedback && effectiveUnanswered && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-400/40 bg-slate-500/15 px-2.5 py-0.5 text-xs font-semibold text-slate-300">
              <HelpCircle className="w-3 h-3" />
              <span>לא נענה</span>
            </span>
          )}
          {question.isMandatory && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/10 px-2.5 py-0.5 text-xs font-semibold text-red-400"
              title={question.mandatoryReason}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>שאלת חובה</span>
            </span>
          )}
        </div>
      </div>

      {/* Question text */}
      <h2 className="text-base sm:text-lg font-semibold leading-relaxed text-[var(--text-primary)] mb-5">
        {question.text}
      </h2>

      {/* Diagrams area */}
      {(hasImages || hasWheel) && (
        <div className="mb-6 flex flex-wrap items-center justify-center gap-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-4">
          {hasImages &&
            question.diagram!.imageNumbers!.map((imgNum) => (
              <OfficialImageSvg
                key={imgNum}
                imageNumber={imgNum}
                size={question.diagram!.imageNumbers!.length > 2 ? 'sm' : 'md'}
              />
            ))}

          {hasWheel && (
            <SailingWheelSvg
              mode={showFeedback ? 'explanation' : 'exam'}
              highlightedBoats={question.diagram!.sailingWheel!.boats}
              giveWayBoat={question.diagram!.sailingWheel!.giveWayBoat}
              size="md"
            />
          )}
        </div>
      )}

      {/* Options list */}
      <div className="space-y-2.5">
        {question.options.map((opt, idx) => {
          const isSelected = selectedIndex === idx;
          const isOptionCorrect = idx === question.correctIndex;

          let containerClass =
            'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 hover:border-[var(--accent)]/60 hover:bg-[var(--bg-elevated)]';
          let badgeClass = 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-subtle)]';

          if (showFeedback) {
            if (isOptionCorrect) {
              containerClass = 'border-emerald-500/70 bg-emerald-500/10';
              badgeClass = 'bg-emerald-500 text-slate-950 border-emerald-400';
            } else if (isSelected && !isOptionCorrect) {
              containerClass = 'border-red-500/70 bg-red-500/10';
              badgeClass = 'bg-red-500 text-white border-red-400';
            } else {
              containerClass = 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/20 opacity-65';
            }
          } else if (isSelected) {
            containerClass = 'border-[var(--accent)] bg-[var(--accent-soft)]';
            badgeClass = 'bg-[var(--accent)] text-slate-950 border-[var(--accent)]';
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={disabled || showFeedback}
              onClick={() => onSelect(idx)}
              className={`w-full text-right flex items-start gap-3 rounded-xl border p-3.5 transition-all ${containerClass} ${
                disabled || showFeedback ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-sm font-bold ${badgeClass}`}
              >
                {HEB_LETTERS[idx]}
              </span>
              <span className="flex-1 text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
                {opt}
              </span>
              <span className="hidden sm:inline-flex items-center justify-center text-[11px] font-mono-num text-[var(--text-muted)] px-1.5 py-0.5 rounded border border-[var(--border-subtle)]">
                {idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Explanation Panel */}
      {showFeedback && (
        <div
          className={`mt-5 rounded-xl border p-4 ${
            isCorrect
              ? 'border-emerald-500/40 bg-emerald-500/10'
              : effectiveUnanswered
                ? 'border-slate-500/40 bg-slate-500/10'
                : 'border-red-500/40 bg-red-500/10'
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : effectiveUnanswered ? (
              <HelpCircle className="w-5 h-5 text-slate-300 shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 text-red-400 shrink-0" />
            )}
            <span
              className={`font-bold text-sm ${
                isCorrect ? 'text-emerald-400' : effectiveUnanswered ? 'text-slate-200' : 'text-red-400'
              }`}
            >
              {isCorrect
                ? 'תשובה נכונה'
                : effectiveUnanswered
                  ? `לא נענה · התשובה הנכונה היא ${HEB_LETTERS[question.correctIndex]}`
                  : `תשובה שגויה · התשובה הנכונה היא ${HEB_LETTERS[question.correctIndex]}`}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-primary)]">{question.explanation}</p>

          {question.raspanNote && (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>דגש למבחן רספ"ן:</strong> {question.raspanNote}
              </span>
            </div>
          )}

          {question.isMandatory && question.mandatoryReason && (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">
              <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>
                <strong>שאלת חובה ({question.mandatoryCriterion ? MANDATORY_CRITERIA_LABELS[question.mandatoryCriterion]?.short : 'טעות מהותית'}):</strong>{' '}
                {question.mandatoryReason}
              </span>
            </div>
          )}

          <div className="mt-3 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>מקור: {question.sourceRef}</span>
          </div>
        </div>
      )}
    </div>
  );
};
