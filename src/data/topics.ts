import { TopicMeta, TopicId } from '../types';

export const TOPICS: TopicMeta[] = [
  {
    id: 1,
    shortTitle: 'חוקי הדרך',
    title: 'חוקי הדרך ומניעת התנגשויות',
    subtitle: 'תקנות COLREG 1972, תצפית, מהירות בטוחה, היררכיית משפחות, מפגשי A–P ומפרשיות',
    iconName: 'Compass',
    syllabusRef: 'סילבוס רספ"ן 2026: תקנות 1–21 למניעת התנגשויות בים',
    sourceIds: ['raspan-bank', 'raspan-syllabus', 'seastudies-deck', 'chips-sail', 'posidon'],
  },
  {
    id: 2,
    shortTitle: 'אורות, סימנים וקול',
    title: 'אורות ניווט, סימני יום, דגלים ואותות קוליים',
    subtitle: 'זיהוי והתנהלות לפי תמונות 1–74 (לילה), 75–90 (יום), 91–110 (דגלים) ו-111–126 (צפירות)',
    iconName: 'Lightbulb',
    syllabusRef: 'סילבוס רספ"ן 2026: תקנות 23–36, נספח 2 ודגלי הקוד A, B, O, N, C, Q',
    sourceIds: ['raspan-bank', 'raspan-syllabus', 'chips-sail', 'seastudies-deck'],
  },
  {
    id: 3,
    shortTitle: 'בטיחות והצלה',
    title: 'בטיחות, הצלה, אותות מצוקה ועזרה ראשונה',
    subtitle: 'ציוד חובה ופירוטכניקה, נספח 4 אותות מצוקה, אדם בים (MOB), כיבוי אש והחייאה',
    iconName: 'LifeBuoy',
    syllabusRef: 'סילבוס רספ"ן 2026: נספח 4 אותות מצוקה, ציוד בטיחות, כיבוי אש ועזרה ראשונה',
    sourceIds: ['raspan-bank', 'raspan-syllabus', 'missing-chapters', 'seastudies-deck'],
  },
  {
    id: 4,
    shortTitle: 'חוקים ורישוי',
    title: 'חוקים, רישוי, אזורי שיט וחופי רחצה',
    subtitle: 'גבולות משיט 12, מסמכי חובה, דיווח תאונות, חופי רחצה (300 מ\'), צוללנים (200 מ\') ושטחי אש',
    iconName: 'Scale',
    syllabusRef: 'סילבוס רספ"ן 2026: תקנות הנמלים (בטיחות השיט), רישוי, גרירת סקי ואיכות הסביבה',
    sourceIds: ['raspan-bank', 'raspan-syllabus', 'missing-chapters', 'posidon'],
  },
  {
    id: 5,
    shortTitle: 'ניווט וימאות מעשית',
    title: 'ניווט, מצופים וימאות מעשית (עגינה, קשרים, תמרון)',
    subtitle: 'חופי ישראל והמרינות, קורסים וזמן-דרך-מהירות, מיצוף IALA-A, עגינה, קשרים והיגוי חירום',
    iconName: 'Anchor',
    syllabusRef: 'סילבוס רספ"ן 2026: הכרת חופי המדינה, מפה ומצפן, מיצוף, עוגנים וקשרים',
    sourceIds: ['raspan-bank', 'raspan-syllabus', 'missing-chapters', 'seaschool'],
  },
  {
    id: 6,
    shortTitle: 'מזג אוויר וים',
    title: 'מזג אוויר וים',
    subtitle: 'בריזה, רוח שרקיה, שקע ברומטרי ושרבי, עננים, סימני סערה ותמרון בגלים',
    iconName: 'CloudRain',
    syllabusRef: 'סילבוס רספ"ן 2026: מטאורולוגיה בחופי ישראל, סימני סערה ואזהרות במרינות',
    sourceIds: ['raspan-bank', 'raspan-syllabus', 'missing-chapters'],
  },
  {
    id: 7,
    shortTitle: 'מנוע ותחזוקה',
    title: 'מנוע ותחזוקה בסיסית',
    subtitle: 'בדיקות לפני ואחרי הנעה, מערכת קירור, תקלות מדחף ועשן, בטיחות בתדלוק ומדומם חירום',
    iconName: 'Wrench',
    syllabusRef: 'סילבוס רספ"ן 2026: מכונאות בסיסית, מערכת היגוי, תדלוק והנעת מנוע',
    sourceIds: ['raspan-bank', 'raspan-syllabus', 'missing-chapters'],
  },
];

export function getTopicById(id: TopicId): TopicMeta {
  return TOPICS.find((t) => t.id === id) ?? TOPICS[0];
}
