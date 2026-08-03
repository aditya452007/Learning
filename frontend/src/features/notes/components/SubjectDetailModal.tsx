import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, Download, BookOpen, Send, CheckCircle, Sparkles } from 'lucide-react';
import type { SubjectNotePreview } from '../types/note';

interface SubjectDetailModalProps {
  isOpen: boolean;
  subject: SubjectNotePreview | null;
  onClose: () => void;
  onOpenPreviewer: () => void;
}

export const SubjectDetailModal = ({
  isOpen,
  subject,
  onClose,
  onOpenPreviewer,
}: SubjectDetailModalProps) => {
  if (!isOpen || !subject) return null;

  const telegramUrl = `https://t.me/mahigoyal0610?text=${encodeURIComponent(
    `Hi! I want to buy the full 5 Units Handwritten Notes for ${subject.subjectCode}: ${subject.subjectTitle}. Please share details.`
  )}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop Scrim */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#151313]/70 backdrop-blur-sm"
        />

        {/* Modal Surface */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl bg-white rounded-3xl border-2 border-[#151313] shadow-[8px_8px_0px_#151313] z-10 overflow-hidden my-auto max-h-[90vh] flex flex-col"
        >
          {/* Top Header Banner */}
          <div className="p-6 sm:p-8 bg-[#F7F7F5] border-b-2 border-[#151313] flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#BE94F5] text-[#151313] border border-[#151313]">
                  {subject.subjectCode}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-heading font-medium bg-white text-[#5A5A5A] border border-[#151313]">
                  {subject.semester}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#151313]">
                {subject.subjectTitle}
              </h2>
              <p className="text-sm text-[#5A5A5A] font-body">
                Official RGPV CSE 5-Unit Handwritten Notes & Solved PYQ Bundle
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-white hover:bg-gray-100 text-[#151313] border-2 border-[#151313] shadow-[2px_2px_0px_#151313] active:translate-x-[1px] active:translate-y-[1px] transition-all cursor-pointer shrink-0"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
            {/* Quick Action Banner */}
            <div className="p-5 rounded-2xl bg-[#FCCC42] border-2 border-[#151313] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[3px_3px_0px_#151313]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white text-[#151313] border border-[#151313] shrink-0">
                  <Sparkles className="w-5 h-5 text-[#FF5734]" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-base text-[#151313]">
                    Try FREE Unit 1 Notes First!
                  </h4>
                  <p className="text-xs text-[#151313]/80 font-body">
                    Read handwritten pages, formulas, and PYQ solutions in interactive canvas preview.
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onOpenPreviewer();
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-full font-heading font-bold text-xs bg-[#151313] hover:bg-gray-800 text-white border border-[#151313] flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-[2px_2px_0px_#FFFFFF]"
              >
                <BookOpen className="w-4 h-4 text-[#FCCC42]" />
                <span>Open Unit 1 Previewer</span>
              </button>
            </div>

            {/* Units Breakdown Grid */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold font-heading text-[#151313] flex items-center justify-between">
                <span>RGPV Syllabus Unit Breakdown</span>
                <span className="text-xs font-mono font-normal text-[#5A5A5A]">
                  5 Total Units
                </span>
              </h3>

              {/* Unit 1 Card (FREE) */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-[#151313] flex items-center justify-between gap-4 shadow-[2px_2px_0px_#151313]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#BE94F5] border border-[#151313] flex items-center justify-center font-mono font-bold text-sm text-[#151313]">
                    U1
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-heading font-bold text-sm text-[#151313]">
                        Unit 1: Fundamentals & Basic Concepts
                      </h4>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#4ADE80] text-[#151313] border border-[#151313]">
                        FREE UNLOCKED
                      </span>
                    </div>
                    <p className="text-xs text-[#5A5A5A] font-body mt-0.5">
                      Includes definitions, diagrams, and RGPV 2023 solved question.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onOpenPreviewer();
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-heading font-bold bg-[#F7F7F5] hover:bg-gray-100 text-[#151313] border border-[#151313] flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#FF5734]" />
                  <span className="hidden sm:inline">Preview PDF</span>
                </button>
              </div>

              {/* Units 2 to 5 (LOCKED) */}
              {[2, 3, 4, 5].map((unitNum) => (
                <div
                  key={unitNum}
                  className="p-4 sm:p-5 rounded-2xl bg-[#F7F7F5]/80 border-2 border-dashed border-gray-300 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gray-200 border border-gray-400 flex items-center justify-center font-mono font-bold text-sm text-gray-500">
                      U{unitNum}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-heading font-semibold text-sm text-gray-600">
                          Unit {unitNum}: Advanced Syllabus Topics & PYQ Solutions
                        </h4>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-200 text-gray-700 border border-gray-400 flex items-center gap-1">
                          <Lock className="w-2.5 h-2.5" /> LOCKED
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 font-body mt-0.5">
                        Available in the full subject bundle PDF on Telegram.
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Included Extras */}
            <div className="p-5 rounded-2xl bg-white border-2 border-[#151313] space-y-3">
              <h4 className="font-heading font-bold text-sm text-[#151313] uppercase tracking-wider">
                What's included in this Subject Note:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#151313]">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#FF5734]" />
                  <span>100% RGPV Syllabus Unit 1-5 Coverage</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#FF5734]" />
                  <span>10-Year Solved PYQ Answers (2014-2024)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#FF5734]" />
                  <span>Clean Handwriting & Clear Vector Diagrams</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#FF5734]" />
                  <span>High-Resolution Print-Ready PDF</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Call To Action */}
          <div className="p-6 bg-white border-t-2 border-[#151313] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs text-[#5A5A5A] font-body block">Individual Subject Price</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold font-heading text-[#151313]">₹49</span>
                <span className="text-xs text-gray-400 line-through">₹99</span>
                <span className="text-xs font-bold text-[#FF5734]">50% Off</span>
              </div>
            </div>

            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-full font-heading font-bold text-sm bg-[#FF5734] hover:bg-[#e04827] text-white border-2 border-[#151313] shadow-[3px_3px_0px_#151313] active:translate-x-[1px] active:translate-y-[1px] transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Get Full PDF on Telegram</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
