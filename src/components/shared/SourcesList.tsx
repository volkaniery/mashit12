import React from 'react';
import { BookOpen, ExternalLink, ShieldCheck } from 'lucide-react';
import { SOURCES, getSourcesByIds } from '../../data/sources';

interface SourcesListProps {
  sourceIds?: string[];
  title?: string;
  compact?: boolean;
}

export const SourcesList: React.FC<SourcesListProps> = ({
  sourceIds,
  title = 'מקורות המידע והסמכות',
  compact = false,
}) => {
  const items = sourceIds ? getSourcesByIds(sourceIds) : SOURCES;

  return (
    <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5 print-surface avoid-break">
      <div className="flex items-center gap-2 mb-3">
        <BookOpen className="w-4 h-4 text-[var(--accent)] shrink-0" />
        <h3 className="text-sm font-bold text-[var(--text-primary)]">{title}</h3>
      </div>
      <ul className={`space-y-2 ${compact ? 'text-xs' : 'text-sm'}`}>
        {items.map((src) => (
          <li
            key={src.id}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3 py-2 print-surface"
          >
            <div>
              <div className="font-medium text-[var(--text-primary)]">{src.title}</div>
              <div className="text-xs text-[var(--text-muted)] print-muted">
                {src.organization}
                {!compact && ` · ${src.description}`}
              </div>
            </div>
            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline shrink-0"
            >
              <span>קישור למקור</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-start gap-2 rounded-lg bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--text-muted)] print-muted">
        <ShieldCheck className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
        <span>
          תיוג "שאלות חובה" (טעות מהותית) מבוסס על 6 קריטריוני הבטיחות המהותית של רספ"ן: מניעת התנגשות, בטיחות צוללנים (200 מ'), חופי רחצה (300 מ'), אותות מצוקה וחירום, אורות ואותות קריטיים, ועבירות בטיחות ורישוי חמורות.
        </span>
      </div>
    </section>
  );
};
