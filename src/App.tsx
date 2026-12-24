import React, { useEffect, useState } from 'react';
import {
  Anchor,
  BookOpen,
  BookText,
  ClipboardCheck,
  FileText,
  Home,
  Layers,
  Menu,
  Moon,
  Sun,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import { TOPICS } from './data/topics';
import { ALL_QUESTIONS } from './data/questions';
import { useProgress } from './hooks/useProgress';
import { DashboardPage, AppRoute } from './pages/DashboardPage';
import { TopicPage } from './pages/TopicPage';
import { FullSummaryPage, CheatSheetPage } from './pages/SummaryPages';
import { GlossaryPage } from './pages/GlossaryPage';
import { FullBankPracticePage, ExamSimulatorPage } from './pages/GlobalQuizPages';
import { SourcesList } from './components/shared/SourcesList';

export function App() {
  const [route, setRoute] = useState<AppRoute>({ view: 'dashboard' });
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sourcesModalOpen, setSourcesModalOpen] = useState(false);
  const { progress, markSlideViewed, recordAnswer, recordExamAttempt, resetProgress } = useProgress();

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [darkMode]);

  const navigate = (next: AppRoute) => {
    setRoute(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetConfirm = () => {
    if (window.confirm('האם לאפס את כל נתוני ההתקדמות השמורים במכשיר זה?')) {
      resetProgress();
    }
  };

  const navContent = (
    <div className="flex flex-col h-full justify-between">
      <div className="space-y-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => navigate({ view: 'dashboard' })}
          className="flex items-center gap-2.5 text-right w-full px-2 py-1 cursor-pointer"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-slate-950 shrink-0">
            <Anchor className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-[var(--text-primary)] leading-tight">משיט 12</div>
            <div className="text-[11px] text-[var(--text-muted)]">תיאוריה · ימאות ב'</div>
          </div>
        </button>

        {/* Main */}
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => navigate({ view: 'dashboard' })}
            className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
              route.view === 'dashboard'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>מסך הבית</span>
          </button>
        </div>

        {/* 7 Topics */}
        <div className="space-y-1">
          <div className="px-3 text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider mb-1.5">
            7 נושאי הלימוד
          </div>
          {TOPICS.map((t) => {
            const active = route.view === 'topic' && route.topicId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => navigate({ view: 'topic', topicId: t.id, tab: 'slides' })}
                className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs sm:text-sm transition-colors text-right cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="font-mono-num text-xs opacity-70 w-4">{t.id}.</span>
                <span className="truncate">{t.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* 5 Global Tools */}
        <div className="space-y-1">
          <div className="px-3 text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider mb-1.5">
            כלים מסכמים
          </div>
          {[
            { view: 'full-summary' as const, label: 'סיכום מלא (PDF)', icon: FileText },
            { view: 'cheat-sheet' as const, label: 'שליף לפני מבחן', icon: Zap },
            { view: 'glossary' as const, label: 'מילון מושגים', icon: BookText },
            { view: 'full-bank' as const, label: 'תרגול 315 שאלות', icon: Layers },
            { view: 'simulator' as const, label: 'סימולטור 50 שאלות', icon: ClipboardCheck },
          ].map((item) => {
            const Icon = item.icon;
            const active = route.view === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => navigate({ view: item.view })}
                className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs sm:text-sm transition-colors text-right cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sidebar Bottom Actions */}
      <div className="pt-4 mt-6 border-t border-[var(--border-subtle)] space-y-1.5">
        <button
          type="button"
          onClick={() => setSourcesModalOpen(true)}
          className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <BookOpen className="w-4 h-4" />
          <span>מקורות המידע</span>
        </button>
        <button
          type="button"
          onClick={handleResetConfirm}
          className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-[var(--text-muted)] hover:bg-red-500/10 hover:text-red-400 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>איפוס התקדמות</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sticky top-0 h-screen overflow-y-auto no-print">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div className="w-72 max-w-[85vw] bg-[var(--bg-secondary)] border-l border-[var(--border-subtle)] p-4 h-full overflow-y-auto shadow-2xl">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                aria-label="סגור תפריט"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {navContent}
          </div>
          <div className="flex-1 bg-black/60" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 backdrop-blur px-4 sm:px-6 h-14 no-print">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] cursor-pointer"
              aria-label="פתח תפריט ניווט"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] truncate">
              {route.view === 'dashboard' && 'לוח בקרה והתקדמות'}
              {route.view === 'topic' && `נושא ${route.topicId}: ${TOPICS[route.topicId - 1].shortTitle}`}
              {route.view === 'full-summary' && 'סיכום מלא ומפורט'}
              {route.view === 'cheat-sheet' && 'שליף לפני מבחן התיאוריה'}
              {route.view === 'glossary' && 'מילון מושגים'}
              {route.view === 'full-bank' && 'תרגול כלל המאגר (315 שאלות)'}
              {route.view === 'simulator' && 'סימולטור מבחן רספ"ן (50 שאלות)'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              title={darkMode ? 'מעבר למצב בהיר לקריאה בשמש' : 'מעבר למצב כהה'}
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-sky-500" />}
              <span className="hidden sm:inline">{darkMode ? 'מצב בהיר' : 'מצב כהה'}</span>
            </button>
          </div>
        </header>

        {/* Page Container */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6">
          {route.view === 'dashboard' && (
            <DashboardPage progress={progress} allQuestions={ALL_QUESTIONS} onNavigate={navigate} />
          )}
          {route.view === 'topic' && (
            <TopicPage
              key={`${route.topicId}-${route.tab ?? 'slides'}`}
              topicId={route.topicId}
              initialTab={route.tab}
              progress={progress}
              onSlideViewed={markSlideViewed}
              onAnswer={recordAnswer}
              onExamFinish={recordExamAttempt}
            />
          )}
          {route.view === 'full-summary' && <FullSummaryPage />}
          {route.view === 'cheat-sheet' && <CheatSheetPage />}
          {route.view === 'glossary' && <GlossaryPage />}
          {route.view === 'full-bank' && (
            <FullBankPracticePage
              progress={progress}
              initialFilter={route.initialFilter}
              onAnswer={recordAnswer}
            />
          )}
          {route.view === 'simulator' && (
            <ExamSimulatorPage
              progress={progress}
              onAnswer={recordAnswer}
              onExamFinish={recordExamAttempt}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 px-4 sm:px-6 py-4 text-xs text-[var(--text-muted)] no-print">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>מערכת לימוד עצמי למבחן התיאוריה משיט 12 (ימאות ב') · מבוסס על מאגר רספ"ן (315 שאלות) וסילבוס 2026</span>
            <button
              type="button"
              onClick={() => setSourcesModalOpen(true)}
              className="text-[var(--accent)] font-semibold hover:underline cursor-pointer"
            >
              מקורות המידע והסמכות
            </button>
          </div>
        </footer>
      </div>

      {/* Sources Modal */}
      {sourcesModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 no-print">
          <div className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">מקורות המידע והסמכות</h2>
              <button
                type="button"
                onClick={() => setSourcesModalOpen(false)}
                className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="סגור חלון מקורות"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <SourcesList title="רשימת המקורות המאושרים שמהם הופק התוכן באתר" />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
