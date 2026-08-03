import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { LECTURES_DATA } from './data/lecturesData';
import type { LectureCategory, LectureItem } from './types/lecture';
import { LectureCard } from './components/LectureCard';
import { VideoPlayerModal } from './components/VideoPlayerModal';

function YouTubeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const ITEMS_PER_PAGE = 6;

export function LecturesSection() {
  const [activeTab, setActiveTab] = useState<LectureCategory>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedLecture, setSelectedLecture] = useState<LectureItem | null>(null);

  // Filter lectures by active playlist category
  const filteredLectures = useMemo(() => {
    if (activeTab === 'all') return LECTURES_DATA;
    return LECTURES_DATA.filter((item) => item.category === activeTab);
  }, [activeTab]);

  // Handle Tab Switch: Reset to page 1
  const handleTabChange = (cat: LectureCategory) => {
    setActiveTab(cat);
    setCurrentPage(1);
  };

  // Pagination Math
  const totalPages = Math.ceil(filteredLectures.length / ITEMS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedLectures = filteredLectures.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const categories: { id: LectureCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Playlists', count: LECTURES_DATA.length },
    { id: 'cs-501', label: 'TOC (CS-501)', count: LECTURES_DATA.filter((l) => l.category === 'cs-501').length },
    { id: 'cs-502', label: 'DBMS (CS-502)', count: LECTURES_DATA.filter((l) => l.category === 'cs-502').length },
    { id: 'cs-602', label: 'Networks (CS-602)', count: LECTURES_DATA.filter((l) => l.category === 'cs-602').length },
    { id: 'cs-403', label: 'OS (CS-403)', count: LECTURES_DATA.filter((l) => l.category === 'cs-403').length },
    { id: 'cs-402', label: 'ADA (CS-402)', count: LECTURES_DATA.filter((l) => l.category === 'cs-402').length },
    { id: 'cs-405', label: 'COA (CS-405)', count: LECTURES_DATA.filter((l) => l.category === 'cs-405').length },
    { id: 'cs-503', label: 'Cyber Security (CS-503)', count: LECTURES_DATA.filter((l) => l.category === 'cs-503').length },
    { id: 'cs-604', label: 'Project Mgmt (CS-604)', count: LECTURES_DATA.filter((l) => l.category === 'cs-604').length },
    { id: 'cs-601', label: 'Machine Learning (CS-601)', count: LECTURES_DATA.filter((l) => l.category === 'cs-601').length },
    { id: 'cs-603', label: 'Compiler Design (CS-603)', count: LECTURES_DATA.filter((l) => l.category === 'cs-603').length },
    { id: 'cs-504', label: 'Data Analytics (CS-504)', count: LECTURES_DATA.filter((l) => l.category === 'cs-504').length },
    { id: 'bt-401', label: 'Maths-3 (BT-401)', count: LECTURES_DATA.filter((l) => l.category === 'bt-401').length },
    { id: 'cs-303', label: 'Data Structure (CS-303)', count: LECTURES_DATA.filter((l) => l.category === 'cs-303').length },
    { id: 'cs-305', label: 'OOPs (CS-305)', count: LECTURES_DATA.filter((l) => l.category === 'cs-305').length },
  ];

  return (
    <section id="lectures" className="w-full bg-[#F7F7F5] py-16 md:py-24 px-4 sm:px-6 md:px-12 border-t border-[#151313]/10 selection:bg-[#BE94F5] selection:text-[#151313]">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#BE94F5]/30 border border-[#151313] text-[#151313] text-xs font-bold mb-4 shadow-sm">
            <Video className="w-3.5 h-3.5 text-[#FF5734]" />
            <span>Official YouTube Channel: @MahiGoyal-r7y</span>
          </div>

          <h2 className="font-['Kodchasan'] font-bold text-3xl sm:text-4xl md:text-5xl text-[#151313] tracking-tight max-w-3xl leading-tight mb-4">
            Watch & Master <span className="text-[#FF5734]">RGPV Video Lectures</span>
          </h2>

          <p className="text-base sm:text-lg text-[#5A5A5A] font-medium max-w-2xl">
            Unit-wise YouTube video tutorials from <strong>@MahiGoyal-r7y</strong> aligned directly with your 
            handwritten notes and semester syllabus.
          </p>
        </div>

        {/* Subject Playlist Filter Tabs */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-heading text-[#151313] uppercase tracking-wider">
              Filter by Subject Playlist:
            </span>
            <span className="text-xs font-mono text-[#5A5A5A]">
              Showing {filteredLectures.length} Total Videos
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {categories.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`px-3.5 py-1.5 rounded-full font-bold text-xs whitespace-nowrap transition-all duration-200 border-2 border-[#151313] flex items-center gap-1.5 cursor-pointer shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-[#151313] text-white shadow-[2px_2px_0px_#FF5734]'
                    : 'bg-white text-[#151313] hover:bg-gray-100 shadow-[2px_2px_0px_#151313]'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${activeTab === tab.id ? 'bg-[#FF5734] text-white' : 'bg-gray-200 text-[#151313]'}`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Lectures Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 min-h-[500px]">
          <AnimatePresence mode="popLayout">
            {paginatedLectures.map((lecture, index) => (
              <motion.div
                key={lecture.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <LectureCard lecture={lecture} onSelectLecture={setSelectedLecture} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="p-4 rounded-2xl bg-white border-2 border-[#151313] shadow-[4px_4px_0px_#151313] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-mono font-medium text-[#5A5A5A]">
              Showing {startIndex + 1} to {Math.min(startIndex + ITEMS_PER_PAGE, filteredLectures.length)} of {filteredLectures.length} lectures
            </span>

            {/* Pagination Controls */}
            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                className="px-3 py-1.5 rounded-xl font-heading font-bold text-xs bg-[#F7F7F5] hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed text-[#151313] border border-[#151313] flex items-center gap-1 transition-colors cursor-pointer"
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
                className="px-3 py-1.5 rounded-xl font-heading font-bold text-xs bg-[#F7F7F5] hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed text-[#151313] border border-[#151313] flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Video Player Modal */}
        <VideoPlayerModal
          isOpen={selectedLecture !== null}
          lecture={selectedLecture}
          onClose={() => setSelectedLecture(null)}
        />

        {/* Official YouTube Channel Callout Box */}
        <div className="mt-12 bg-[#FF5734] rounded-3xl border-2 border-[#151313] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[6px_6px_0px_#151313] text-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white text-[#FF5734] border border-[#151313] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#151313]">
              <YouTubeIcon className="w-7 h-7 fill-[#FF5734]" />
            </div>
            <div>
              <h3 className="font-['Kodchasan'] font-bold text-2xl text-white mb-1">
                Subscribe to @MahiGoyal-r7y YouTube Channel
              </h3>
              <p className="text-sm sm:text-base text-white/90 font-medium max-w-2xl">
                Get full Unit-by-Unit video lecture series, exam night revision marathons, and solved PYQ walk-throughs across 300+ videos.
              </p>
            </div>
          </div>

          <a
            href="https://www.youtube.com/@MahiGoyal-r7y"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-gray-100 text-[#151313] font-bold text-sm sm:text-base border border-[#151313] shadow-[3px_3px_0px_#151313] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-150 whitespace-nowrap"
          >
            <YouTubeIcon className="w-5 h-5 fill-[#FF5734]" />
            <span>Visit @MahiGoyal-r7y</span>
            <ExternalLink className="w-4 h-4 text-[#151313]" />
          </a>
        </div>
      </div>
    </section>
  );
}
