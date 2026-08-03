import { useState } from 'react';
import { Agentation } from 'agentation';
import { HeroSection } from '@/features/hero/HeroSection';
import { CoursesSection } from '@/features/courses';
import { SubjectsSection } from '@/features/subjects';
import { LecturesSection } from '@/features/lectures';
import { NotesStoreSection, NotesPreviewModal, SubjectDetailModal, SAMPLE_NOTES_DATA } from '@/features/notes';
import { AboutCreatorSection } from '@/features/about';
import { SEOHead } from '@/shared/seo/SEOHead';
import { Footer } from '@/shared/components/Footer';
import { SearchModal } from '@/shared/components/SearchModal';
import { BottomMobileNav } from '@/shared/components/BottomMobileNav';

export function App() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('cs303-ds');
  const [isSubjectDetailOpen, setIsSubjectDetailOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleOpenPreviewer = (subjectId?: string) => {
    if (subjectId) {
      setSelectedSubjectId(subjectId);
    }
    setIsPreviewOpen(true);
  };

  const handleClosePreviewer = () => {
    setIsPreviewOpen(false);
  };

  const currentSubjectPreview = SAMPLE_NOTES_DATA[selectedSubjectId] || SAMPLE_NOTES_DATA['cs303-ds'];

  return (
    <div className="w-full min-h-screen bg-[#F7F7F5] selection:bg-[#BE94F5] selection:text-[#151313] pb-16 md:pb-0">
      <SEOHead />
      <HeroSection onOpenSearch={() => setIsSearchOpen(true)} />
      <CoursesSection />
      <SubjectsSection />
      <LecturesSection />
      <NotesStoreSection onOpenPreviewer={() => handleOpenPreviewer('cs303-ds')} />
      <AboutCreatorSection />
      <Footer />

      {/* App-Style Bottom Mobile Navigation Bar */}
      <BottomMobileNav onOpenSearch={() => setIsSearchOpen(true)} />

      {/* Global Interactive Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectSubject={(subjectId) => handleOpenPreviewer(subjectId)}
      />

      <NotesPreviewModal
        isOpen={isPreviewOpen}
        subjectId={selectedSubjectId}
        onClose={handleClosePreviewer}
      />

      <SubjectDetailModal
        isOpen={isSubjectDetailOpen}
        subject={currentSubjectPreview}
        onClose={() => setIsSubjectDetailOpen(false)}
        onOpenPreviewer={() => handleOpenPreviewer(selectedSubjectId)}
      />

      {import.meta.env.DEV && <Agentation />}
    </div>
  );
}

export default App;
