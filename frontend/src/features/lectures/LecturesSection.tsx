import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, ExternalLink } from 'lucide-react';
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

export function LecturesSection() {
  const [activeTab, setActiveTab] = useState<LectureCategory>('all');
  const [selectedLecture, setSelectedLecture] = useState<LectureItem | null>(null);

  // Filter lectures by active category
  const filteredLectures = useMemo(() => {
    if (activeTab === 'all') return LECTURES_DATA;
    return LECTURES_DATA.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const categories: { id: LectureCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Lectures', count: LECTURES_DATA.length },
    { id: 'cs-303', label: 'Data Structures (CS-303)', count: LECTURES_DATA.filter((l) => l.category === 'cs-303').length },
    { id: 'cs-404', label: 'DBMS (CS-404)', count: LECTURES_DATA.filter((l) => l.category === 'cs-404').length },
    { id: 'cs-403', label: 'Operating Systems (CS-403)', count: LECTURES_DATA.filter((l) => l.category === 'cs-403').length },
    { id: 'bt-104', label: 'BCE (BT-104)', count: LECTURES_DATA.filter((l) => l.category === 'bt-104').length },
  ];

  return (
    <section id="lectures" className="w-full bg-[#F7F7F5] py-16 md:py-24 px-4 sm:px-6 md:px-12 border-t border-[#151313]/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#BE94F5]/30 border border-[#151313] text-[#151313] text-xs font-bold mb-4 shadow-sm">
            <Video className="w-3.5 h-3.5 text-[#FF5734]" />
            <span>RGPV CSE Video Lecture Series</span>
          </div>

          <h2 className="font-['Kodchasan'] font-bold text-3xl sm:text-4xl md:text-5xl text-[#151313] tracking-tight max-w-3xl leading-tight mb-4">
            Watch & Master <span className="text-[#FF5734]">RGPV Video Lectures</span>
          </h2>

          <p className="text-base sm:text-lg text-[#5A5A5A] font-medium max-w-2xl">
            Unit-wise YouTube video tutorials aligned directly with your handwritten notes and semester syllabus.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full font-bold text-xs sm:text-sm transition-all duration-200 border border-[#151313] flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-[#151313] text-white shadow-[2px_2px_0px_#FF5734]'
                  : 'bg-white text-[#151313] hover:bg-gray-100 shadow-sm'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${activeTab === tab.id ? 'bg-[#FF5734] text-white' : 'bg-gray-200 text-[#151313]'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Lectures Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredLectures.map((lecture, index) => (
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

        {/* Video Player Modal */}
        <VideoPlayerModal
          isOpen={selectedLecture !== null}
          lecture={selectedLecture}
          onClose={() => setSelectedLecture(null)}
        />

        {/* YouTube Channel Callout Box */}
        <div className="mt-16 bg-[#FF5734] rounded-3xl border-2 border-[#151313] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[6px_6px_0px_#151313] text-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white text-[#FF5734] border border-[#151313] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#151313]">
              <YouTubeIcon className="w-7 h-7 fill-[#FF5734]" />
            </div>
            <div>
              <h3 className="font-['Kodchasan'] font-bold text-2xl text-white mb-1">
                Subscribe to Official RGPV CSE YouTube Playlists
              </h3>
              <p className="text-sm sm:text-base text-white/90 font-medium max-w-2xl">
                Get full Unit-by-Unit video lecture series, exam night revision marathons, and solved PYQ walk-throughs.
              </p>
            </div>
          </div>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-gray-100 text-[#151313] font-bold text-sm sm:text-base border border-[#151313] shadow-[3px_3px_0px_#151313] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-150 whitespace-nowrap"
          >
            <YouTubeIcon className="w-5 h-5 fill-[#FF5734]" />
            <span>Visit YouTube Channel</span>
            <ExternalLink className="w-4 h-4 text-[#151313]" />
          </a>
        </div>
      </div>
    </section>
  );
}
