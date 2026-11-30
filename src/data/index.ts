import type { Lesson, Level, SubjectId } from '../types';
import { level1 } from './level1';
import { level2 } from './level2';
import { level3 } from './level3';
import { level4 } from './level4';
import { level5 } from './level5';
import { level6 } from './level6';
import { extras } from './extras';
import { l6ExamMath } from './l6-exam-math';
import { l6ExamArabic } from './l6-exam-arabic';
import { l6ExamFrench } from './l6-exam-french';
import { l6RestScience } from './l6-rest-science';
import { l6RestIslamic } from './l6-rest-islamic';
import { l6RestSocial } from './l6-rest-social';
import { l6ArabicTarkib } from './l6-arabic-tarkib';
import { l6ArabicSarf } from './l6-arabic-sarf';
import { l6ArabicImla } from './l6-arabic-imla';
import { l6FrenchGrammaire } from './l6-french-grammaire';
import { l6FrenchConjugaison } from './l6-french-conjugaison';
import { l6FrenchOrthographe } from './l6-french-orthographe';
import { l6MathGeometrie } from './l6-math-geometrie';
import { l6IslamicIbadat } from './l6-islamic-ibadat';
import { l6IslamicSira } from './l6-islamic-sira';
import { l6SocialGeo } from './l6-social-geo';
import { l6SocialHistory } from './l6-social-history';
import { l6SocialCivics } from './l6-social-civics';
import { l6MathDivFrac } from './l6-math-div-frac';
import { l6MathApplied } from './l6-math-applied';
import { l6MathPrismCylinder } from './l6-math-prism-cylinder';
import { l6ScienceEnvironment } from './l6-science-environment';
import { l6ScienceEnergy } from './l6-science-energy';
import { l6ScienceBody } from './l6-science-body';
import { l1ArabicLetters } from './l1-arabic-letters';
import { l1FrenchSounds } from './l1-french-sounds';
import { l1MathGaps } from './l1-math-gaps';
import { l1IslamicIbadat } from './l1-islamic-ibadat';
import { l1IslamicSiraValues } from './l1-islamic-sira-values';
import { l1IslamicSurahs } from './l1-islamic-surahs';
import { l1ScienceGaps } from './l1-science-gaps';
import { l2FrenchLetters } from './l2-french-letters';
import { l2MathGaps } from './l2-math-gaps';
import { l2ArabicGaps } from './l2-arabic-gaps';
import { l2ScienceGaps } from './l2-science-gaps';
import { l2IslamicGaps } from './l2-islamic-gaps';
import { l3FrenchGraphemes } from './l3-french-graphemes';
import { l3MathGaps } from './l3-math-gaps';
import { l3ScienceA } from './l3-science-a';
import { l3ScienceB } from './l3-science-b';
import { l3IslamicValues } from './l3-islamic-values';
import { l4ArabicTarkib } from './l4-arabic-tarkib';
import { l4ArabicSarf } from './l4-arabic-sarf';
import { l4ArabicImla } from './l4-arabic-imla';
import { l4FrenchGrammaire } from './l4-french-grammaire';
import { l4FrenchConjugaison } from './l4-french-conjugaison';
import { l4FrenchOrthographe } from './l4-french-orthographe';
import { l4FrenchGraphemes } from './l4-french-graphemes';
import { l4MathGaps } from './l4-math-gaps';
import { l4ScienceGaps } from './l4-science-gaps';
import { l4IslamicGaps } from './l4-islamic-gaps';
import { l4IslamicSurahs } from './l4-islamic-surahs';
import { l4SocialGaps } from './l4-social-gaps';
import { l5ArabicTarkib } from './l5-arabic-tarkib';
import { l5ArabicSarf } from './l5-arabic-sarf';
import { l5ArabicImla } from './l5-arabic-imla';
import { l5FrenchGrammaire } from './l5-french-grammaire';
import { l5FrenchConjugaison } from './l5-french-conjugaison';
import { l5FrenchOrthographe } from './l5-french-orthographe';
import { l5FrenchLexique } from './l5-french-lexique';
import { l5MathGaps } from './l5-math-gaps';
import { l5ScienceGaps } from './l5-science-gaps';
import { l5IslamicGaps } from './l5-islamic-gaps';
import { l5IslamicSurahs } from './l5-islamic-surahs';
import { l5SocialGaps } from './l5-social-gaps';

export const LESSONS: Lesson[] = [
  // دروس المستوى الأول حسب التوزيع السنوي الرسمي — أولًا في ترتيب المستوى.
  ...l1ArabicLetters,
  ...l1FrenchSounds,
  ...l1MathGaps,
  ...l1IslamicIbadat,
  ...l1IslamicSiraValues,
  ...l1IslamicSurahs,
  ...l1ScienceGaps,
  ...level1,
  ...extras[1],
  // دروس المستوى الثاني حسب التوزيع السنوي الرسمي — أولًا في ترتيب المستوى.
  ...l2FrenchLetters,
  ...l2MathGaps,
  ...l2ArabicGaps,
  ...l2ScienceGaps,
  ...l2IslamicGaps,
  ...level2,
  ...extras[2],
  // دروس المستوى الثالث حسب التوزيع السنوي الرسمي — أولًا في ترتيب المستوى (الظواهر الـ43 مدمجة غير ظاهرة داخل الدروس).
  ...l3FrenchGraphemes,
  ...l3MathGaps,
  ...l3ScienceA,
  ...l3ScienceB,
  ...l3IslamicValues,
  ...level3,
  ...extras[3],
  // دروس المستوى الرابع حسب التوزيع السنوي الرسمي — أولًا في ترتيب المستوى (الظواهر الـ32 دروس مستقلة).
  ...l4ArabicTarkib,
  ...l4ArabicSarf,
  ...l4ArabicImla,
  ...l4FrenchGrammaire,
  ...l4FrenchConjugaison,
  ...l4FrenchOrthographe,
  ...l4FrenchGraphemes,
  ...l4MathGaps,
  ...l4ScienceGaps,
  ...l4IslamicGaps,
  ...l4IslamicSurahs,
  ...l4SocialGaps,
  ...level4,
  ...extras[4],
  // دروس المستوى الخامس حسب التوزيع السنوي الرسمي — أولًا في ترتيب المستوى (الظواهر الـ30 دروس مستقلة).
  ...l5ArabicTarkib,
  ...l5ArabicSarf,
  ...l5ArabicImla,
  ...l5FrenchGrammaire,
  ...l5FrenchConjugaison,
  ...l5FrenchOrthographe,
  ...l5FrenchLexique,
  ...l5MathGaps,
  ...l5ScienceGaps,
  ...l5IslamicGaps,
  ...l5IslamicSurahs,
  ...l5SocialGaps,
  ...level5,
  ...extras[5],
  // قواعد العربية للسادس حسب التوزيع السنوي الرسمي — أولًا في ترتيب المستوى.
  ...l6ArabicTarkib,
  ...l6ArabicSarf,
  ...l6ArabicImla,
  // قواعد وتصريف وإملاء الفرنسية للسادس حسب التوزيع السنوي الرسمي — بعد العربية.
  ...l6FrenchGrammaire,
  ...l6FrenchConjugaison,
  ...l6FrenchOrthographe,
  // الهندسة للسادس حسب التوزيع السنوي الرسمي — بعد الفرنسية.
  ...l6MathGeometrie,
  // التربية الإسلامية للسادس حسب التوزيع السنوي الرسمي — بعد الهندسة.
  ...l6IslamicIbadat,
  ...l6IslamicSira,
  // الاجتماعيات للسادس حسب التوزيع السنوي الرسمي — بعد الإسلامية.
  ...l6SocialGeo,
  ...l6SocialHistory,
  ...l6SocialCivics,
  // الرياضيات للسادس (باقي الفجوات) حسب التوزيع السنوي الرسمي — بعد الاجتماعيات.
  ...l6MathDivFrac,
  ...l6MathApplied,
  ...l6MathPrismCylinder,
  // النشاط العلمي للسادس (باقي الفجوات) حسب التوزيع السنوي الرسمي — بعد الرياضيات.
  ...l6ScienceEnvironment,
  ...l6ScienceEnergy,
  ...l6ScienceBody,
  ...level6,
  ...extras[6],
  ...l6ExamMath,
  ...l6ExamArabic,
  ...l6ExamFrench,
  ...l6RestScience,
  ...l6RestIslamic,
  ...l6RestSocial,
];

export const LESSON_BY_ID: Record<string, Lesson> = LESSONS.reduce((acc, lesson) => {
  acc[lesson.id] = lesson;
  return acc;
}, {} as Record<string, Lesson>);

export function lessonsFor(level: Level, subject?: SubjectId): Lesson[] {
  return LESSONS.filter((lesson) => lesson.level === level && (!subject || lesson.subject === subject));
}

export function nextLesson(current: Lesson): Lesson | undefined {
  const sameLevel = lessonsFor(current.level);
  const index = sameLevel.findIndex((lesson) => lesson.id === current.id);
  return sameLevel[index + 1];
}

export function lessonCountForSubject(level: Level, subject: SubjectId): number {
  return lessonsFor(level, subject).length;
}
