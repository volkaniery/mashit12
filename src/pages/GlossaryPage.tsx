import React, { useMemo, useState } from 'react';
import { BookText, Search } from 'lucide-react';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { TOPICS, getTopicById } from '../data/topics';
import { TopicId } from '../types';

export const GlossaryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<TopicId | 'all'>('all');
  const [selectedLetter, setSelectedLetter] = useState<string>('all');

  const availableLetters = useMemo(() => {
    const letters = new Set<string>();
    GLOSSARY_ENTRIES.forEach((e) => letters.add(e.term[0]));
    return Array.from(letters).sort((a, b) => a.localeCompare(b, 'he'));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (selectedTopic !== 'all' && entry.topicId !== selectedTopic) return false;
      if (selectedLetter !== 'all' && entry.term[0] !== selectedLetter) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        (entry.english?.toLowerCase().includes(q) ?? false)
      );
    }).sort((a, b) => a.term.localeCompare(b.term, 'he'));
  }, [query, selectedTopic, selectedLetter]);

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <BookText className="w-6 h-6 text-[var(--accent)] shrink-0 mt-0.5" />
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
              מילון מושגים ימי וטכני ({GLOSSARY_ENTRIES.length} מונחים)
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
              הסברים פשוטים וברורים לכל המונחים המקצועיים שמופיעים בשאלון משיט 12 ובסילבוס רספ"ן.
            </p>
          </div>
        </div>

        {/* Search + Topic Filter */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="חפש מושג בעברית או באנגלית (למשל: שוקע, אימפלר, NUC, מכמורתן)..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] pr-10 pl-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>

          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value === 'all' ? 'all' : (Number(e.target.value) as TopicId))}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
          >
            <option value="all">כל 7 הנושאים</option>
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.id}. {t.shortTitle}
              </option>
            ))}
          </select>
        </div>

        {/* Hebrew Letter Pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedLetter('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
              selectedLetter === 'all'
                ? 'bg-[var(--accent)] text-slate-950'
                : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            הכל
          </button>
          {availableLetters.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => setSelectedLetter(letter)}
              className={`w-7 h-7 rounded-lg text-xs font-semibold cursor-pointer ${
                selectedLetter === letter
                  ? 'bg-[var(--accent)] text-slate-950'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </header>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-8 text-center text-sm text-[var(--text-muted)]">
          לא נמצאו מונחים התואמים לחיפוש שלך.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-base font-bold text-[var(--text-primary)]">
                    {entry.term}
                    {entry.english && (
                      <span className="mr-2 text-xs font-normal font-mono-num text-[var(--text-muted)]">
                        ({entry.english})
                      </span>
                    )}
                  </h2>
                  <span className="shrink-0 rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent)]">
                    {getTopicById(entry.topicId).shortTitle}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mt-2">
                  {entry.definition}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
