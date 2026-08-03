import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import { SUBJECTS_DATA } from '@/features/subjects/data/subjectsData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSubject?: (subjectId: string) => void;
}

export const SearchModal = ({ isOpen, onClose, onSelectSubject }: SearchModalProps) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Keyboard shortcut listener (Escape to close, Cmd/Ctrl+K to open)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredSubjects = SUBJECTS_DATA.filter((sub) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      sub.code.toLowerCase().includes(q) ||
      sub.title.toLowerCase().includes(q) ||
      sub.semester.toLowerCase().includes(q) ||
      sub.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 overflow-y-auto">
        {/* Backdrop Scrim */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#151313]/70 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl border-2 border-[#151313] shadow-[8px_8px_0px_#151313] z-10 overflow-hidden my-auto max-h-[80vh] flex flex-col"
        >
          {/* Search Input Bar */}
          <div className="p-4 sm:p-5 bg-[#F7F7F5] border-b-2 border-[#151313] flex items-center gap-3">
            <Search className="w-5 h-5 text-[#FF5734] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by code (CS-301, CS-404), subject name, or topic..."
              className="w-full bg-transparent font-heading font-semibold text-base sm:text-lg text-[#151313] placeholder-gray-400 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="p-1 rounded-full text-gray-400 hover:text-[#151313]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-white text-[#151313] border border-[#151313] shrink-0 hover:bg-gray-100"
            >
              ESC
            </button>
          </div>

          {/* Quick Suggestions & Results */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-4 max-h-[60vh] flex-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#5A5A5A] uppercase tracking-wider font-heading">
                {query ? `Found ${filteredSubjects.length} Matching RGPV Subjects` : 'Popular RGPV CSE Subjects'}
              </span>
              <span className="text-[11px] font-mono text-gray-400">
                Units 1-5 Complete Notes
              </span>
            </div>

            {filteredSubjects.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#FCCC42] border border-[#151313] flex items-center justify-center text-[#151313]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-bold text-lg text-[#151313]">No matching subjects found</h4>
                <p className="text-xs text-[#5A5A5A] font-body max-w-sm mx-auto">
                  Try searching for subject codes like <code className="font-mono text-[#FF5734]">CS-303</code>, <code className="font-mono text-[#FF5734]">CS-404</code>, or <code className="font-mono text-[#FF5734]">BT-104</code>.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredSubjects.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-3.5 sm:p-4 rounded-2xl bg-white hover:bg-[#F7F7F5] border-2 border-[#151313] transition-all flex items-center justify-between gap-3 group shadow-[2px_2px_0px_#151313]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-[#BE94F5] text-[#151313] border border-[#151313] shrink-0">
                        {sub.code}
                      </span>
                      <div>
                        <h4 className="font-heading font-bold text-sm sm:text-base text-[#151313] group-hover:text-[#FF5734] transition-colors">
                          {sub.title}
                        </h4>
                        <p className="text-xs text-[#5A5A5A] font-body">
                          {sub.semester} • {sub.notesCount} Units • {sub.lecturesCount} Video Lectures
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          onClose();
                          if (onSelectSubject) onSelectSubject(sub.id);
                        }}
                        className="px-3 py-1.5 rounded-full text-xs font-heading font-bold bg-[#FF5734] hover:bg-[#e04827] text-white border border-[#151313] flex items-center gap-1 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Callout */}
          <div className="p-4 bg-[#F7F7F5] border-t-2 border-[#151313] flex items-center justify-between text-xs text-[#5A5A5A]">
            <span>Need custom notes? Request directly on Telegram</span>
            <a
              href="https://t.me/mahigoyal0610"
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading font-bold text-[#FF5734] hover:underline flex items-center gap-1"
            >
              <span>@mahigoyal0610</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
