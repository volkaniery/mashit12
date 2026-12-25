export type TopicId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type MandatoryCriterionId =
  | 'collision_prevention'
  | 'divers_safety'
  | 'bathing_beaches'
  | 'distress_emergency'
  | 'critical_lights_sounds'
  | 'severe_safety_offenses';

export type BoatLetter =
  | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H'
  | 'I' | 'J' | 'K' | 'L' | 'M' | 'N' | 'O' | 'P';

export interface QuestionDiagramRef {
  imageNumbers?: number[];
  sailingWheel?: {
    boats: BoatLetter[];
    giveWayBoat?: BoatLetter | 'both' | 'none';
  };
}

export interface Question {
  id: number;
  topicId: TopicId;
  text: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  raspanNote?: string;
  sourceRef: string;
  isMandatory: boolean;
  mandatoryCriterion?: MandatoryCriterionId;
  mandatoryReason?: string;
  diagram?: QuestionDiagramRef;
}

export interface TopicMeta {
  id: TopicId;
  shortTitle: string;
  title: string;
  subtitle: string;
  iconName: 'Compass' | 'Lightbulb' | 'LifeBuoy' | 'Scale' | 'Anchor' | 'CloudRain' | 'Wrench';
  syllabusRef: string;
  sourceIds: string[];
}

export interface SourceItem {
  id: string;
  title: string;
  organization: string;
  description: string;
  url: string;
  type: 'official' | 'attached' | 'reference';
}

export interface SlideTable {
  headers: string[];
  rows: string[][];
}

export interface SlideVisualCard {
  title: string;
  description: string;
  badge?: string;
  imageNumber?: number;
  imageNumbers?: number[];
  tone?: 'neutral' | 'info' | 'warning' | 'danger' | 'success';
}

export interface SlideStep {
  label: string;
  text: string;
}

export interface SlideQuickCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  imageNumber?: number;
}

export interface Slide {
  id: string;
  tag?: string;
  title: string;
  subtitle?: string;
  lead?: string;
  bullets?: string[];
  steps?: SlideStep[];
  visualCards?: SlideVisualCard[];
  memoryHook?: {
    title: string;
    text: string;
  };
  examTrap?: {
    title: string;
    text: string;
  };
  highlight?: {
    label: string;
    text: string;
    tone: 'info' | 'warning' | 'danger' | 'success';
  };
  table?: SlideTable;
  diagramType?:
    | 'nav_sectors'
    | 'hierarchy_pyramid'
    | 'sailing_wheel'
    | 'day_shapes_overview'
    | 'night_lights_overview'
    | 'flags_overview'
    | 'sound_signals_overview'
    | 'fire_triangle'
    | 'mob_maneuver'
    | 'beach_distances'
    | 'iala_buoys'
    | 'israel_coast'
    | 'anchoring_scope'
    | 'knots_overview'
    | 'breeze_weather'
    | 'engine_checks';
  sailingWheelDemo?: {
    boats: BoatLetter[];
    giveWayBoat?: BoatLetter | 'both' | 'none';
  };
  imageNumbers?: number[];
  quickCheck?: SlideQuickCheck;
  isSourcesSlide?: boolean;
}

export interface SummarySection {
  heading: string;
  bullets: string[];
  table?: SlideTable;
  callout?: {
    title: string;
    text: string;
    tone: 'info' | 'warning' | 'danger';
  };
  diagramType?: Slide['diagramType'];
}

export interface TopicSummary {
  topicId: TopicId;
  title: string;
  intro: string;
  sections: SummarySection[];
  sourceIds: string[];
}

export interface GlossaryEntry {
  id: string;
  term: string;
  english?: string;
  topicId: TopicId;
  definition: string;
  examTip?: string;
}

export interface QuestionAnswerRecord {
  lastCorrect: boolean;
  attempts: number;
  wrongCount: number;
  lastAnsweredAt: string;
}

export interface ExamAttemptRecord {
  id: string;
  date: string;
  mode: 'topic' | 'simulator';
  topicId?: TopicId;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  mandatoryFailedIds: number[];
  passed: boolean;
  durationSeconds: number;
  wrongQuestionIds: number[];
  unansweredQuestionIds?: number[];
}

export interface UserProgress {
  completedSlidesByTopic: Record<number, string[]>;
  completedPresentations: TopicId[];
  answeredQuestions: Record<number, QuestionAnswerRecord>;
  activeMistakeIds: number[];
  activeUnansweredIds: number[];
  examHistory: ExamAttemptRecord[];
  lastVisitedRoute?: string;
}
