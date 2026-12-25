import { Slide, TopicId } from '../../types';
import { TOPIC_1_SLIDES } from './topic1_slides';
import { TOPIC_2_SLIDES } from './topic2_slides';
import { TOPIC_3_SLIDES } from './topic3_slides';
import { TOPIC_4_SLIDES } from './topic4_slides';
import { TOPIC_5_SLIDES } from './topic5_slides';
import { TOPIC_6_SLIDES } from './topic6_slides';
import { TOPIC_7_SLIDES } from './topic7_slides';
import { LEGACY_SLIDES_BY_TOPIC } from './legacy_slides';

export { LEGACY_SLIDES_BY_TOPIC };

export const SLIDES_BY_TOPIC: Record<TopicId, Slide[]> = {
  1: TOPIC_1_SLIDES,
  2: TOPIC_2_SLIDES,
  3: TOPIC_3_SLIDES,
  4: TOPIC_4_SLIDES,
  5: TOPIC_5_SLIDES,
  6: TOPIC_6_SLIDES,
  7: TOPIC_7_SLIDES,
};
