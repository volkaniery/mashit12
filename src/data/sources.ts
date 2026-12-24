import { SourceItem } from '../types';

export const SOURCES: SourceItem[] = [
  {
    id: 'raspan-bank',
    title: 'מאגר שאלות רשמי למבחן הסמכה משיט 12 (סירת מנוע עוצמה א\')',
    organization: 'רשות הספנות והנמלים (רספ"ן) – משרד התחבורה',
    description: '315 השאלות הרשמיות ומפתח התשובות המלא של משרד התחבורה לבחינת התיאוריה ימאות ב\'.',
    url: 'https://www.gov.il/he/pages/exame_small_vessel',
    type: 'official',
  },
  {
    id: 'raspan-syllabus',
    title: 'סילבוס למשיטי כלי שייט קטנים – מהדורת 2026 (עמ\' 13–16)',
    organization: 'רשות הספנות והנמלים (רספ"ן) – אגף כלי שייט קטנים ומשיטים',
    description: 'דרישות ההסמכה, רמות ההכרה והבקיאות, נושאי הבחינה העיונית והמעשית והקשרים המחייבים למשיט 12.',
    url: 'https://www.gov.il/BlobFolder/guide/sailing-certificate/he/syllabus-meshitim-2026.pdf',
    type: 'official',
  },
  {
    id: 'missing-chapters',
    title: 'חומר לימוד משלים ומלא למשיט 12 – פרקים 3 עד 7',
    organization: 'קובץ השלמה תיאורטית (mashit12_missing_chapters_material.md)',
    description: 'ריכוז מלא של בטיחות והצלה, חוקים ורישוי, ניווט ומיצוף IALA-A, מטאורולוגיה ומכונאות בסיסית.',
    url: 'https://www.gov.il/he/pages/exame_small_vessel',
    type: 'attached',
  },
  {
    id: 'chips-sail',
    title: 'לוחות עזרי לימוד חזותיים (סימני יום, סימני לילה, דגלים ומצבי שיט A–P)',
    organization: 'צ\'יפס שייט (Chips Sail)',
    description: 'דפי העזר הגרפיים לתמונות 1–110 וגלגל מצבי השיט A–P המשמשים בבחינות רספ"ן.',
    url: 'https://chips-sail.co.il/%D7%A2%D7%96%D7%A8%D7%99-%D7%9C%D7%99%D7%9E%D7%95%D7%93-%D7%9C%D7%94%D7%95%D7%A8%D7%93%D7%94-%D7%A7%D7%95%D7%A8%D7%A1-%D7%9E%D7%A9%D7%99%D7%98/',
    type: 'attached',
  },
  {
    id: 'seastudies-deck',
    title: 'מצגת לימוד "סירה מהירה" (משיט 12) + לוח אותות קוליים 111–126',
    organization: 'SeaStudies – מערך שיעור עיוני למשיט 12',
    description: 'מצגת מקיפה בנושאי חוקי הדרך, הסכימה, סימני יום ולילה, דגלי קוד, אותות מצוקה ולוח הצפירות 111–126.',
    url: 'https://seastudies.weebly.com/uploads/4/5/8/8/45885107/%D7%A1%D7%99%D7%A8%D7%94_%D7%9E%D7%94%D7%99%D7%A8%D7%94.pdf',
    type: 'attached',
  },
  {
    id: 'seaschool',
    title: 'מאגר תרגול ואימות נוסחים – סירת מנוע עוצמה א\'',
    organization: 'SeaSchool',
    description: 'מקור עזר לאימות נוסחי שאלות ומבנה סימולציית מבחן משיט 12.',
    url: 'https://www.seaschool.co.il/questionsBoat.php',
    type: 'reference',
  },
  {
    id: 'skippy',
    title: 'סביבת תרגול תיאוריה ימית – Skippy',
    organization: 'Skippy',
    description: 'מקור עזר משלים להסברים ואימות שאלות ימאות ב\'.',
    url: 'https://skippyapp.co.il/',
    type: 'reference',
  },
  {
    id: 'sail-coil',
    title: 'מאגר שאלות סירה מהירה עוצמה א\'',
    organization: 'Sail.co.il',
    description: 'מקור עזר משלים לאימות נוסחי המאגר וסימולציות מבחן.',
    url: 'https://www.sail.co.il/%D7%9E%D7%90%D7%92%D7%A8-%D7%A9%D7%90%D7%9C%D7%95%D7%AA-%D7%A1%D7%99%D7%A8%D7%94-%D7%9E%D7%94%D7%99%D7%A8%D7%94-%D7%A2%D7%95%D7%A6%D7%9E%D7%94-%D7%90/',
    type: 'reference',
  },
  {
    id: 'posidon',
    title: 'מבחני תאוריה לסירה עוצמה א\' (משיט 12) וקריטריוני שאלות פסילה',
    organization: 'פוסידון (Posidon)',
    description: 'מקור עזר לאימות סיווג שאלות החובה (טעויות מהותיות) ונושאי הליבה בבחינה.',
    url: 'https://www.posidon.co.il/%D7%9E%D7%91%D7%97%D7%A0%D7%99-%D7%AA%D7%90%D7%95%D7%A8%D7%99%D7%94-%D7%9C%D7%A1%D7%99%D7%A8%D7%94-%D7%A2%D7%95%D7%A6%D7%9E%D7%94-%D7%90-%D7%9E%D7%A9%D7%99%D7%98-12/',
    type: 'reference',
  },
];

export const MANDATORY_CRITERIA_LABELS: Record<string, { title: string; short: string }> = {
  collision_prevention: {
    title: 'מניעת התנגשות וזכויות קדימה קריטיות',
    short: 'מניעת התנגשות',
  },
  divers_safety: {
    title: 'בטיחות צוללנים (דגל A / צוללן ושמירת 200 מטר)',
    short: 'בטיחות צוללנים',
  },
  bathing_beaches: {
    title: 'חופי רחצה ומתרחצים (300 מטר ומהירות מוגבלת)',
    short: 'חופי רחצה',
  },
  distress_emergency: {
    title: 'אותות מצוקה, הושטת עזרה וחירום בים (MOB, שריפה, הצלה)',
    short: 'מצוקה וחירום',
  },
  critical_lights_sounds: {
    title: 'אורות, סימני יום ואותות קוליים קריטיים לבטיחות',
    short: 'אורות ואותות קריטיים',
  },
  severe_safety_offenses: {
    title: 'עבירות בטיחות ורישוי חמורות (ציוד הצלה, מדומם, רישוי)',
    short: 'בטיחות ורישוי חמור',
  },
};

export function getSourcesByIds(ids: string[]): SourceItem[] {
  return ids
    .map((id) => SOURCES.find((s) => s.id === id))
    .filter((s): s is SourceItem => Boolean(s));
}
