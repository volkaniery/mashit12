import { useState, useEffect, useCallback } from 'react';
import { ExamAttemptRecord, Question, TopicId, UserProgress } from '../types';

const STORAGE_KEY = 'mashit12_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedSlidesByTopic: {},
  completedPresentations: [],
  answeredQuestions: {},
  activeMistakeIds: [],
  activeUnansweredIds: [],
  examHistory: [],
};

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      completedSlidesByTopic: parsed.completedSlidesByTopic ?? {},
      completedPresentations: parsed.completedPresentations ?? [],
      answeredQuestions: parsed.answeredQuestions ?? {},
      activeMistakeIds: parsed.activeMistakeIds ?? [],
      activeUnansweredIds: parsed.activeUnansweredIds ?? [],
      examHistory: parsed.examHistory ?? [],
      lastVisitedRoute: parsed.lastVisitedRoute,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const markSlideViewed = useCallback((topicId: TopicId, slideId: string, totalSlidesInTopic: number) => {
    setProgress((prev) => {
      const existing = prev.completedSlidesByTopic[topicId] ?? [];
      if (existing.includes(slideId) && (existing.length < totalSlidesInTopic || prev.completedPresentations.includes(topicId))) {
        return prev;
      }
      const nextSlides = existing.includes(slideId) ? existing : [...existing, slideId];
      const nextCompletedPres =
        nextSlides.length >= totalSlidesInTopic && !prev.completedPresentations.includes(topicId)
          ? [...prev.completedPresentations, topicId]
          : prev.completedPresentations;
      return {
        ...prev,
        completedSlidesByTopic: {
          ...prev.completedSlidesByTopic,
          [topicId]: nextSlides,
        },
        completedPresentations: nextCompletedPres,
      };
    });
  }, []);

  const recordAnswer = useCallback((questionId: number, isCorrect: boolean, removeMistakeOnCorrect = true) => {
    setProgress((prev) => {
      const current = prev.answeredQuestions[questionId];
      const updatedRecord = {
        lastCorrect: isCorrect,
        attempts: (current?.attempts ?? 0) + 1,
        wrongCount: (current?.wrongCount ?? 0) + (isCorrect ? 0 : 1),
        lastAnsweredAt: new Date().toISOString(),
      };

      let nextMistakes = prev.activeMistakeIds;
      if (!isCorrect && !nextMistakes.includes(questionId)) {
        nextMistakes = [...nextMistakes, questionId];
      } else if (isCorrect && removeMistakeOnCorrect && nextMistakes.includes(questionId)) {
        nextMistakes = nextMistakes.filter((id) => id !== questionId);
      }

      const nextUnanswered = prev.activeUnansweredIds.includes(questionId)
        ? prev.activeUnansweredIds.filter((id) => id !== questionId)
        : prev.activeUnansweredIds;

      return {
        ...prev,
        answeredQuestions: {
          ...prev.answeredQuestions,
          [questionId]: updatedRecord,
        },
        activeMistakeIds: nextMistakes,
        activeUnansweredIds: nextUnanswered,
      };
    });
  }, []);

  const recordExamAttempt = useCallback(
    (
      attempt: ExamAttemptRecord,
      questionResults: Array<{ questionId: number; isCorrect: boolean; isUnanswered?: boolean }>
    ) => {
      setProgress((prev) => {
        const nextAnswered = { ...prev.answeredQuestions };
        const mistakeSet = new Set(prev.activeMistakeIds);
        const unansweredSet = new Set(prev.activeUnansweredIds);

        for (const item of questionResults) {
          if (item.isUnanswered) {
            unansweredSet.add(item.questionId);
            continue;
          }

          unansweredSet.delete(item.questionId);
          const cur = nextAnswered[item.questionId];
          nextAnswered[item.questionId] = {
            lastCorrect: item.isCorrect,
            attempts: (cur?.attempts ?? 0) + 1,
            wrongCount: (cur?.wrongCount ?? 0) + (item.isCorrect ? 0 : 1),
            lastAnsweredAt: attempt.date,
          };
          if (!item.isCorrect) {
            mistakeSet.add(item.questionId);
          }
        }

        return {
          ...prev,
          answeredQuestions: nextAnswered,
          activeMistakeIds: Array.from(mistakeSet),
          activeUnansweredIds: Array.from(unansweredSet),
          examHistory: [attempt, ...prev.examHistory].slice(0, 50),
        };
      });
    },
    []
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    progress,
    markSlideViewed,
    recordAnswer,
    recordExamAttempt,
    resetProgress,
  };
}

export function computeReadinessScore(progress: UserProgress, allQuestions: Question[]): number {
  if (allQuestions.length === 0) return 0;

  // 20%: Presentations completed (7 topics)
  const presScore = (progress.completedPresentations.length / 7) * 20;

  // 45%: Questions answered correctly at last attempt
  const correctCount = allQuestions.filter((q) => progress.answeredQuestions[q.id]?.lastCorrect).length;
  const bankScore = (correctCount / allQuestions.length) * 45;

  // 20%: Mandatory questions mastery
  const mandatoryQuestions = allQuestions.filter((q) => q.isMandatory);
  const mandatoryCorrect = mandatoryQuestions.filter((q) => progress.answeredQuestions[q.id]?.lastCorrect).length;
  const mandatoryScore = mandatoryQuestions.length > 0 ? (mandatoryCorrect / mandatoryQuestions.length) * 20 : 20;

  // 15%: Passed at least 2 simulator exams (7.5% each, max 15%)
  const passedSims = progress.examHistory.filter((e) => e.mode === 'simulator' && e.passed).length;
  const simScore = Math.min(2, passedSims) * 7.5;

  return Math.round(presScore + bankScore + mandatoryScore + simScore);
}
