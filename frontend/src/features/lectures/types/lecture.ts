export type LectureCategory = 'all' | 'cs-303' | 'cs-404' | 'cs-403' | 'bt-104' | 'cs-402';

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
