export type SemesterCategory = 'all' | 'sem3-4' | 'sem5-6' | 'exam-boosters';

export interface CourseItem {
  id: string;
  title: string;
  subtitle: string;
  category: SemesterCategory;
  badgeLabel: string;
  badgeBgColor: string; // e.g. '#FCCC42' | '#151313' | '#BE94F5' | '#FF5734'
  badgeTextColor: string; // e.g. '#151313' | '#FFFFFF'
  cardBgColor: string; // Top illustration box background color: '#BE94F5' | '#FCCC42' | '#E5E7EB' | '#151313'
  isFeaturedDark?: boolean;
  doodleType: 'writing' | 'clapping' | 'tech' | 'illustration' | 'code' | 'network';
  subjectCode: string;
  notesCount: number;
  lectureCount: number;
  telegramUrl: string;
}
