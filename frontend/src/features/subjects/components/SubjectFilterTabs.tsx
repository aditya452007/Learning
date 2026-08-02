import type { SubjectCategory, FilterCounts } from '../types/subject';

interface SubjectFilterTabsProps {
  activeTab: SubjectCategory;
  onTabChange: (tab: SubjectCategory) => void;
  counts: FilterCounts;
}

const TABS: { key: SubjectCategory; label: string }[] = [
  { key: 'all', label: 'All Subjects' },
  { key: 'sem1-2', label: '1st Year (Sem 1-2)' },
  { key: 'sem3-4', label: '2nd Year (Sem 3-4)' },
  { key: 'sem5-6', label: '3rd Year (Sem 5-6)' },
  { key: 'sem7-8', label: '4th Year (Sem 7-8)' },
];

export function SubjectFilterTabs({ activeTab, onTabChange, counts }: SubjectFilterTabsProps) {
  return (
    <div className="w-full flex items-center justify-center mb-10 overflow-x-auto pb-2 scrollbar-none">
      <div className="inline-flex items-center gap-2 sm:gap-3 p-1.5 bg-[#FFFFFF] border border-[#151313] rounded-full shadow-[3px_3px_0px_#151313]">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          const count = counts[tab.key] || 0;

          return (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={`relative px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap flex items-center gap-2 ${
                isActive
                  ? 'bg-[#151313] text-[#FFFFFF] shadow-inner'
                  : 'bg-transparent text-[#151313] hover:bg-[#F7F7F5]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  isActive ? 'bg-[#FF5734] text-white' : 'bg-[#151313]/10 text-[#151313]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
