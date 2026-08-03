import { useState, useMemo } from 'react';
import { Send, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { SUBJECTS_DATA } from './data/subjectsData';
import type { SubjectCategory } from './types/subject';
import { SubjectsHeader } from './components/SubjectsHeader';
import { SubjectFilterTabs } from './components/SubjectFilterTabs';
import { SubjectGrid } from './components/SubjectGrid';
import { NotesPreviewModal } from '../notes';

const ITEMS_PER_PAGE = 6;

export function SubjectsSection() {
  const [activeTab, setActiveTab] = useState<SubjectCategory>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedPreviewSubjectId, setSelectedPreviewSubjectId] = useState<string | null>(null);

  // Filter subjects based on activeTab
  const filteredSubjects = useMemo(() => {
    if (activeTab === 'all') return SUBJECTS_DATA;
    return SUBJECTS_DATA.filter((item) => item.category === activeTab);
  }, [activeTab]);

  // Tab change resets page to 1
  const handleTabChange = (cat: SubjectCategory) => {
    setActiveTab(cat);
    setCurrentPage(1);
  };

  // Pagination Math
  const totalPages = Math.ceil(filteredSubjects.length / ITEMS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedSubjects = filteredSubjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);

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
    <section id="subjects" className="w-full bg-[#F7F7F5] py-16 md:py-24 px-4 sm:px-6 md:px-12 border-t border-[#151313]/10 selection:bg-[#BE94F5] selection:text-[#151313]">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Section Header */}
        <SubjectsHeader />

        {/* Filter Tabs */}
        <SubjectFilterTabs activeTab={activeTab} onTabChange={handleTabChange} counts={counts} />

        {/* Subjects Grid */}
        <SubjectGrid subjects={paginatedSubjects} onPreviewNotes={handleOpenPreview} />

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="p-4 rounded-2xl bg-white border-2 border-[#151313] shadow-[4px_4px_0px_#151313] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-mono font-medium text-[#5A5A5A]">
              Showing {startIndex + 1} to {Math.min(startIndex + ITEMS_PER_PAGE, filteredSubjects.length)} of {filteredSubjects.length} subjects
            </span>

            {/* Pagination Controls */}
            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                className="px-3.5 py-2 rounded-xl font-heading font-bold text-xs bg-[#F7F7F5] hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed text-[#151313] border border-[#151313] flex items-center gap-1 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>

              {/* Page Number Pills */}
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 rounded-xl font-mono font-bold text-xs border transition-all cursor-pointer ${
                      currentPage === pageNum
                        ? 'bg-[#FF5734] text-white border-[#151313] shadow-[1px_1px_0px_#151313]'
                        : 'bg-white text-[#151313] border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                className="px-3.5 py-2 rounded-xl font-heading font-bold text-xs bg-[#F7F7F5] hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed text-[#151313] border border-[#151313] flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Notes Preview Modal */}
        <NotesPreviewModal
          isOpen={selectedPreviewSubjectId !== null}
          subjectId={selectedPreviewSubjectId}
          onClose={handleClosePreview}
        />

        {/* Bottom Direct Telegram Callout Banner */}
        <div className="mt-12 bg-[#FCCC42] rounded-3xl border-2 border-[#151313] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[6px_6px_0px_#151313]">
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
