import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { SemesterCategory } from '../types/course';

interface CourseFilterTabsProps {
  activeTab: SemesterCategory;
  onTabChange: (tab: SemesterCategory) => void;
  currentPage: number;
  totalPages: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  counts: Record<SemesterCategory, number>;
}

export function CourseFilterTabs({
  activeTab,
  onTabChange,
  currentPage,
  totalPages,
  onPrevPage,
  onNextPage,
  counts,
}: CourseFilterTabsProps) {
  const tabs: { id: SemesterCategory; label: string }[] = [
    { id: 'all', label: `New courses (${counts.all || 12})` },
    { id: 'sem3-4', label: `Recommended (${counts['sem3-4'] || 8})` },
    { id: 'sem5-6', label: `Most popular (${counts['sem5-6'] || 22})` },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
      {/* Category / Semester Filter Tabs (Left) */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative px-4 sm:px-5 py-2.5 rounded-full font-heading font-bold text-xs sm:text-sm border-1.5 border-[#151313] transition-all cursor-pointer select-none ${
                isActive
                  ? 'bg-[#151313] text-white shadow-[2px_2px_0px_#151313]'
                  : 'bg-white text-[#151313] hover:bg-[#F7F7F5] shadow-[2px_2px_0px_#151313] active:translate-y-0.5'
              }`}
            >
              {tab.label}
              {isActive && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 rounded-full bg-[#151313] -z-10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Carousel Controls: Arrows + Counter (Right) */}
      <div className="flex items-center gap-3 self-end sm:self-auto">
        {/* Left Arrow Button */}
        <button
          onClick={onPrevPage}
          disabled={currentPage === 1}
          aria-label="Previous courses"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border-1.5 border-[#151313] flex items-center justify-center text-[#151313] shadow-[2px_2px_0px_#151313] hover:bg-[#F7F7F5] disabled:opacity-40 disabled:cursor-not-allowed active:translate-y-0.5 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Counter Indicator (e.g. 1/6) */}
        <span className="font-heading font-bold text-sm text-[#151313] min-w-[36px] text-center">
          {currentPage}/{totalPages}
        </span>

        {/* Right Arrow Button */}
        <button
          onClick={onNextPage}
          disabled={currentPage === totalPages}
          aria-label="Next courses"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border-1.5 border-[#151313] flex items-center justify-center text-[#151313] shadow-[2px_2px_0px_#151313] hover:bg-[#F7F7F5] disabled:opacity-40 disabled:cursor-not-allowed active:translate-y-0.5 transition-all cursor-pointer"
        >
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </div>
  );
}
