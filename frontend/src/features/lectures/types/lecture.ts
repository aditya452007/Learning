export type LectureCategory =
  | 'all'
  | 'cs-501' // TOC
  | 'cs-502' // DBMS
  | 'cs-602' // CN
  | 'cs-403' // OS
  | 'cs-402' // ADA
  | 'cs-405' // COA
  | 'cs-503' // Cyber Security
  | 'cs-604' // Project Management
  | 'cs-601' // Machine Learning
  | 'cs-603' // Compiler Design
  | 'cs-504' // Data Analytics
  | 'bt-401' // Maths 3
  | 'cs-303' // Data Structures
  | 'cs-305' // OOPs
  | 'bt-104'; // BCE

export interface LectureItem {
  id: string;
  subjectCode: string;
  subjectTitle: string;
  unitNumber: number;
  unitTitle: string;
  lectureTitle: string;
  youtubeId: string;
  duration: string;
  viewsCount: string;
  rating: number;
  badgeText: string;
  badgeBgColor: string;
  category: LectureCategory;
  topicsCovered: string[];
}

export interface VideoPlayerModalProps {
  isOpen: boolean;
  lecture: LectureItem | null;
  onClose: () => void;
}
