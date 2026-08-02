export type SubjectCategory = 'all' | 'sem3-4' | 'sem5-6' | 'sem1-2' | 'sem7-8';

export interface SubjectItem {
  id: string;
  code: string; // e.g. 'CS-303'
  title: string;
  semester: string; // e.g. 'Sem 3'
  category: SubjectCategory;
  doodleBgColor: string; // '#BE94F5' | '#FCCC42' | '#FF5734' | '#E2E8F0' | '#151313'
  doodleType: 'data-structures' | 'database' | 'operating-system' | 'networks' | 'algorithms' | 'discrete' | 'software-eng' | 'computer-arch' | 'foundation';
  notesCount: number; // e.g. 5 (5 Units)
  lecturesCount: number; // e.g. 18
  rating: number; // e.g. 4.9
  freeUnitLabel: string; // e.g. 'FREE Unit 1 Notes'
  telegramUrl: string;
  tags: string[]; // e.g. ['Arrays', 'Trees', 'Graphs', 'Hashing']
  badgeText: string; // e.g. 'CORE CSE' | 'HIGH YIELD' | 'FOUNDATION' | 'ELECTIVE'
  badgeBgColor: string;
  badgeTextColor: string;
}

export interface FilterCounts {
  all: number;
  'sem3-4': number;
  'sem5-6': number;
  'sem1-2': number;
  'sem7-8': number;
}
