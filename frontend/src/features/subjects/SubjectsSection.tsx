import { useState, useMemo } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { SUBJECTS_DATA } from './data/subjectsData';
import type { SubjectCategory } from './types/subject';
import { SubjectsHeader } from './components/SubjectsHeader';
import { SubjectFilterTabs } from './components/SubjectFilterTabs';
import { SubjectGrid } from './components/SubjectGrid';
import { NotesPreviewModal } from '../notes';

export function SubjectsSection() {
  const [activeTab, setActiveTab] = useState<SubjectCategory>('all');
  const [selectedPreviewSubjectId, setSelectedPreviewSubjectId] = useState<string | null>(null);

  // Filter subjects based on activeTab
  const filteredSubjects = useMemo(() => {
    if (activeTab === 'all') return SUBJECTS_DATA;
    return SUBJECTS_DATA.filter((item) => item.category === activeTab);
  }, [activeTab]);

  // Compute counts for filter tabs
  const counts = useMemo(() => {
    return {
      all: SUBJECTS_DATA.length,
      'sem3-4': SUBJECTS_DATA.filter((s) => s.category === 'sem3-4').length,
      'sem5-6': SUBJECTS_DATA.filter((s) => s.category === 'sem5-6').length,
      'sem1-2': SUBJECTS_DATA.filter((s) => s.category === 'sem1-2').length,
      'sem7-8': SUBJECTS_DATA.filter((s) => s.category === 'sem7-8').length,
    };
  }, []);

  const handleOpenPreview = (subjectId: string) => {
    setSelectedPreviewSubjectId(subjectId);
  };

  const handleClosePreview = () => {
    setSelectedPreviewSubjectId(null);
  };

  return (
    <section id="subjects" className="w-full bg-[#F7F7F5] py-16 md:py-24 px-4 sm:px-6 md:px-12 border-t border-[#151313]/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <SubjectsHeader />

        {/* Filter Tabs */}
        <SubjectFilterTabs activeTab={activeTab} onTabChange={setActiveTab} counts={counts} />

        {/* Subjects Grid */}
        <SubjectGrid subjects={filteredSubjects} onPreviewNotes={handleOpenPreview} />

        {/* Notes Preview Modal */}
        <NotesPreviewModal
          isOpen={selectedPreviewSubjectId !== null}
          subjectId={selectedPreviewSubjectId}
          onClose={handleClosePreview}
        />

        {/* Bottom Direct Telegram Callout Banner */}
        <div className="mt-16 bg-[#FCCC42] rounded-3xl border-2 border-[#151313] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[6px_6px_0px_#151313]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FF5734] border border-[#151313] flex items-center justify-center text-white shrink-0 shadow-[2px_2px_0px_#151313]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-['Kodchasan'] font-bold text-2xl text-[#151313] mb-1">
                Looking for Full Semester Notes Bundles?
              </h3>
              <p className="text-sm sm:text-base text-[#151313]/80 font-medium max-w-2xl">
                Get complete Units 1 to 5 handwritten notes, solved PYQ banks, and handwritten formula cheat sheets delivered directly on Telegram.
              </p>
            </div>
          </div>

          <a
            href="https://t.me/mahigoyal0610"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#151313] hover:bg-[#2A2727] text-white font-bold text-sm sm:text-base border border-[#151313] shadow-[3px_3px_0px_#FF5734] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-150 whitespace-nowrap"
          >
            <Send className="w-4 h-4 text-[#FF5734]" />
            <span>Contact on Telegram (@mahigoyal0610)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
