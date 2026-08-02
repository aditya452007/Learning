export interface NoteDiagram {
  title: string;
  type: 'tree' | 'er-diagram' | 'process-state' | 'stack-queue' | 'formula';
  caption: string;
}

export interface NotePage {
  pageNumber: number;
  unitTitle: string;
  topicTitle: string;
  handwrittenContent: {
    heading: string;
    bulletPoints: string[];
    highlightText?: string;
    diagram?: NoteDiagram;
    examTip?: string;
    pyqQuestion?: string;
    pyqAnswer?: string;
  };
}

export interface SubjectNotePreview {
  subjectId: string;
  subjectCode: string;
  subjectTitle: string;
  semester: string;
  totalUnits: number;
  freeUnitNumber: number;
  telegramUrl: string;
  pages: NotePage[];
}

export interface NotesModalProps {
  isOpen: boolean;
  subjectId: string | null;
  onClose: () => void;
}
