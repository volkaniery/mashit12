import { Question, TopicId } from '../../types';
import { TOPIC_1_QUESTIONS } from './topic1_rules';
import { TOPIC_2_QUESTIONS_A } from './topic2_signals_a';
import { TOPIC_2_QUESTIONS_B } from './topic2_signals_b';
import { TOPIC_3_QUESTIONS } from './topic3_safety';
import { TOPIC_4_QUESTIONS } from './topic4_laws';
import { TOPIC_5_QUESTIONS } from './topic5_navigation';
import { TOPIC_6_QUESTIONS } from './topic6_weather';
import { TOPIC_7_QUESTIONS } from './topic7_engine';

export const TOPIC_2_QUESTIONS: Question[] = [...TOPIC_2_QUESTIONS_A, ...TOPIC_2_QUESTIONS_B];

export const ALL_QUESTIONS: Question[] = [
  ...TOPIC_1_QUESTIONS,
  ...TOPIC_2_QUESTIONS,
  ...TOPIC_3_QUESTIONS,
  ...TOPIC_4_QUESTIONS,
  ...TOPIC_5_QUESTIONS,
  ...TOPIC_6_QUESTIONS,
  ...TOPIC_7_QUESTIONS,
].sort((a, b) => a.id - b.id);

export const QUESTIONS_BY_TOPIC: Record<TopicId, Question[]> = {
  1: TOPIC_1_QUESTIONS,
  2: TOPIC_2_QUESTIONS,
  3: TOPIC_3_QUESTIONS,
  4: TOPIC_4_QUESTIONS,
  5: TOPIC_5_QUESTIONS,
  6: TOPIC_6_QUESTIONS,
  7: TOPIC_7_QUESTIONS,
};

export function getQuestionById(id: number): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}

/**
 * Samples 50 questions proportionally across all 7 topics,
 * guaranteeing representation from every topic (including smaller topics).
 */
export function sampleOfficialExamQuestions(count = 50): Question[] {
  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const totalBank = ALL_QUESTIONS.length;
  const topicIds: TopicId[] = [1, 2, 3, 4, 5, 6, 7];

  // Start with proportional quotas (minimum 2 per topic where available)
  const quotas: Record<TopicId, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
  let assigned = 0;
  for (const tid of topicIds) {
    const bankLen = QUESTIONS_BY_TOPIC[tid].length;
    const proportional = Math.max(Math.min(2, bankLen), Math.round((bankLen / totalBank) * count));
    quotas[tid] = Math.min(bankLen, proportional);
    assigned += quotas[tid];
  }

  // Adjust diff to hit exact count (usually +/- 1 or 2)
  while (assigned > count) {
    // Reduce from largest topic
    const largest = topicIds.reduce((a, b) => (quotas[a] >= quotas[b] ? a : b));
    quotas[largest] -= 1;
    assigned -= 1;
  }
  while (assigned < count) {
    const largest = topicIds.find((tid) => quotas[tid] < QUESTIONS_BY_TOPIC[tid].length) ?? 2;
    quotas[largest] += 1;
    assigned += 1;
  }

  const selected: Question[] = [];
  for (const tid of topicIds) {
    const pool = shuffle(QUESTIONS_BY_TOPIC[tid]);
    selected.push(...pool.slice(0, quotas[tid]));
  }

  return shuffle(selected);
}
