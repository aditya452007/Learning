import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Download,
  ExternalLink,
  CheckCircle2,
  BookOpen,
  Sparkles,
  FileText,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';
import type { NotesModalProps } from '../types/note';
import { getSubjectNotePreview } from '../data/sampleNotesData';
import { SUBJECTS_DATA } from '../../subjects/data/subjectsData';

export function NotesPreviewModal({ isOpen, subjectId, onClose }: NotesModalProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100);

  // Find active subject details
  const activeSubject = SUBJECTS_DATA.find((s) => s.id === subjectId) || SUBJECTS_DATA[0];
  const noteData = getSubjectNotePreview(
    activeSubject.id,
    activeSubject.code,
    activeSubject.title,
    activeSubject.semester
  );

  const activePageData = noteData.pages.find((p) => p.pageNumber === currentPage) || noteData.pages[0];

  // Keyboard shortcut for ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Reset zoom & page when modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentPage(1);
      setZoomLevel(100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, subjectId]);

  if (!isOpen) return null;

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 15, 140));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 15, 85));
  const handleZoomReset = () => setZoomLevel(100);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#151313]/75 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-[#FFFFFF] rounded-3xl border-2 border-[#151313] shadow-[8px_8px_0px_#151313] overflow-hidden z-10 flex flex-col max-h-[92vh]"
        >
          {/* Header Bar */}
          <div className="bg-[#F7F7F5] border-b-2 border-[#151313] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
            {/* Left: Subject Metadata */}
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#FF5734] text-white border border-[#151313]">
                {activeSubject.code}
              </div>
              <div>
                <h3 className="font-['Kodchasan'] font-bold text-base sm:text-lg text-[#151313] leading-tight">
                  {activeSubject.title}
                </h3>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#5A5A5A]">
                  <span className="text-[#BE94F5] font-bold">Unit {activeSubject.freeUnitLabel}</span>
                  <span>•</span>
                  <span>{activeSubject.semester}</span>
                </div>
              </div>
            </div>

            {/* Middle: Page & Zoom Controls */}
            <div className="flex items-center gap-2 sm:gap-3 bg-white px-3 py-1.5 rounded-full border border-[#151313] shadow-sm">
              {/* Page Switcher */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-1 rounded-full hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent transition"
                  title="Previous Page"
                >
                  <ChevronLeft className="w-4 h-4 text-[#151313]" />
                </button>
                <span className="text-xs font-bold font-mono px-1">
                  Page {currentPage} of {noteData.pages.length}
                </span>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, noteData.pages.length))}
                  disabled={currentPage === noteData.pages.length}
                  className="p-1 rounded-full hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent transition"
                  title="Next Page"
                >
                  <ChevronRight className="w-4 h-4 text-[#151313]" />
                </button>
              </div>

              <div className="w-px h-4 bg-gray-300 hidden sm:block" />

              {/* Zoom Controls */}
              <div className="hidden sm:flex items-center gap-1">
                <button
                  onClick={handleZoomOut}
                  className="p-1 rounded-md hover:bg-gray-100 transition"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5 text-[#151313]" />
                </button>
                <span className="text-[11px] font-mono font-bold w-10 text-center">{zoomLevel}%</span>
                <button
                  onClick={handleZoomIn}
                  className="p-1 rounded-md hover:bg-gray-100 transition"
                  title="Zoom In"
                >
                  <ZoomIn className="w-3.5 h-3.5 text-[#151313]" />
                </button>
                <button
                  onClick={handleZoomReset}
                  className="p-1 rounded-md hover:bg-gray-100 transition"
                  title="Reset Zoom"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#151313]" />
                </button>
              </div>
            </div>

            {/* Right: Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#151313] hover:bg-[#FF5734] text-white transition-colors duration-150 shadow-sm"
              title="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Page Switcher Tabs */}
          <div className="bg-[#FFFFFF] border-b border-gray-200 px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto text-xs shrink-0">
            {noteData.pages.map((page) => (
              <button
                key={page.pageNumber}
                onClick={() => setCurrentPage(page.pageNumber)}
                className={`px-3.5 py-1.5 rounded-full font-bold transition-all duration-150 whitespace-nowrap flex items-center gap-1.5 ${
                  currentPage === page.pageNumber
                    ? 'bg-[#151313] text-white shadow-sm'
                    : 'bg-[#F7F7F5] text-[#151313] hover:bg-gray-200 border border-gray-300'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Page {page.pageNumber}: {page.topicTitle.split(':')[0]}</span>
              </button>
            ))}
            <span className="ml-auto text-[11px] font-semibold text-[#5A5A5A] hidden md:inline-flex items-center gap-1 bg-[#FCCC42]/20 px-2.5 py-1 rounded-full border border-[#FCCC42]/40">
              <Sparkles className="w-3 h-3 text-[#151313]" />
              <span>100% Authentic Toppers Notes</span>
            </span>
          </div>

          {/* Notebook Preview Area (Scrollable Canvas) */}
          <div className="flex-1 overflow-auto p-4 sm:p-6 bg-[#EFEFEA] flex justify-center">
            {/* Realistic Notebook Page Frame */}
            <div
              style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
              className="w-full max-w-3xl bg-[#FFFDF7] rounded-2xl border-2 border-[#151313] shadow-[6px_6px_0px_rgba(21,19,19,0.15)] relative min-h-[580px] p-6 sm:p-10 transition-transform duration-200 flex flex-col justify-between"
            >
              {/* Spiral Notebook Ring Binding Visual (Left Side Margin) */}
              <div className="absolute left-2 top-0 bottom-0 flex flex-col justify-between py-6 pointer-events-none">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="w-4 h-2.5 bg-gradient-to-r from-gray-700 via-gray-400 to-gray-800 rounded-full border border-black/40 shadow-sm"
                  />
                ))}
              </div>

              {/* Red Vertical Left Margin Line */}
              <div className="absolute left-10 sm:left-14 top-0 bottom-0 w-0.5 bg-red-300/80 pointer-events-none" />

              {/* Top Page Header Line */}
              <div className="pl-6 sm:pl-10 pb-4 border-b border-blue-200 mb-6 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono font-bold uppercase text-[#FF5734] tracking-wider block">
                    {activePageData.unitTitle}
                  </span>
                  <h4 className="font-['Kodchasan'] font-bold text-xl text-[#151313]">
                    {activePageData.topicTitle}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#BE94F5] text-[#151313] border border-[#151313]">
                    RGPV B.Tech CSE
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#FCCC42] text-[#151313] border border-[#151313]">
                    Page 0{activePageData.pageNumber}
                  </span>
                </div>
              </div>

              {/* Handwritten Content Area */}
              <div className="pl-6 sm:pl-10 flex-grow space-y-6">
                {/* Section Heading */}
                <div>
                  <h5 className="font-['Caveat',_cursive] text-2xl font-bold text-[#1E293B] mb-2 leading-tight">
                    {activePageData.handwrittenContent.heading}
                  </h5>
                  {/* Highlight Callout Pill */}
                  {activePageData.handwrittenContent.highlightText && (
                    <div className="inline-block px-3 py-1 rounded-md bg-[#FCCC42]/40 border-l-4 border-[#FCCC42] text-[#151313] text-xs font-bold my-1">
                      {activePageData.handwrittenContent.highlightText}
                    </div>
                  )}
                </div>

                {/* Bullet Points in Authentic Handwritten Style */}
                <div className="space-y-2.5 bg-blue-50/30 p-4 rounded-xl border border-blue-100/80">
                  {activePageData.handwrittenContent.bulletPoints.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#FF5734] font-bold font-mono text-sm mt-0.5">•</span>
                      <p className="font-['Caveat',_cursive] text-xl font-bold text-[#151313] leading-relaxed">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Interactive Handwritten Diagram / Formula Box */}
                {activePageData.handwrittenContent.diagram && (
                  <div className="my-4 p-4 rounded-2xl bg-[#F7F7F5] border-2 border-[#151313] shadow-[3px_3px_0px_#151313]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold font-mono text-[#151313] uppercase tracking-wider flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-[#FF5734]" />
                        {activePageData.handwrittenContent.diagram.title}
                      </span>
                      <span className="text-[10px] font-bold bg-[#BE94F5]/30 text-[#151313] px-2 py-0.5 rounded-full border border-[#BE94F5]">
                        Diagram Illustration
                      </span>
                    </div>

                    {/* Render Diagram Graphic based on Type */}
                    <div className="bg-white p-4 rounded-xl border border-gray-300 text-center font-mono text-xs my-2 flex flex-col items-center justify-center min-h-[100px]">
                      {activePageData.handwrittenContent.diagram.type === 'stack-queue' && (
                        <div className="flex items-center justify-center gap-3 my-1">
                          <div className="w-24 border-2 border-[#151313] rounded-lg p-2 bg-[#FCCC42]/20 flex flex-col gap-1">
                            <div className="bg-[#FF5734] text-white p-1 rounded font-bold text-[11px]">TOP: Item 3</div>
                            <div className="bg-white p-1 rounded border border-gray-300 font-semibold">Item 2</div>
                            <div className="bg-white p-1 rounded border border-gray-300 font-semibold">Item 1</div>
                          </div>
                          <div className="text-left font-sans text-xs">
                            <span className="text-[#FF5734] font-bold block">➔ Push(X): Stack[Top++]</span>
                            <span className="text-[#BE94F5] font-bold block">➔ Pop(): return Stack[Top--]</span>
                          </div>
                        </div>
                      )}

                      {activePageData.handwrittenContent.diagram.type === 'er-diagram' && (
                        <div className="flex items-center justify-center gap-2 my-1 flex-wrap">
                          <div className="px-3 py-1.5 border-2 border-[#151313] bg-[#BE94F5]/30 font-bold rounded">
                            STUDENT [Entity]
                          </div>
                          <div className="text-sm font-bold text-[#FF5734]">◇ ENROLLS ◇</div>
                          <div className="px-3 py-1.5 border-2 border-[#151313] bg-[#FCCC42]/30 font-bold rounded">
                            COURSE [Entity]
                          </div>
                        </div>
                      )}

                      {activePageData.handwrittenContent.diagram.type === 'process-state' && (
                        <div className="flex items-center justify-center gap-1.5 my-1 flex-wrap text-[11px]">
                          <span className="px-2 py-1 bg-gray-100 border border-black rounded-full font-bold">New</span>
                          <span>➔</span>
                          <span className="px-2 py-1 bg-[#FCCC42]/30 border border-black rounded-full font-bold">Ready</span>
                          <span>➔</span>
                          <span className="px-2 py-1 bg-[#FF5734] text-white border border-black rounded-full font-bold">Running</span>
                          <span>➔</span>
                          <span className="px-2 py-1 bg-[#BE94F5]/30 border border-black rounded-full font-bold">Terminated</span>
                        </div>
                      )}

                      {(activePageData.handwrittenContent.diagram.type === 'formula' ||
                        activePageData.handwrittenContent.diagram.type === 'tree') && (
                        <div className="font-['Caveat',_cursive] text-2xl font-bold text-[#151313] py-2">
                          {activePageData.handwrittenContent.diagram.caption}
                        </div>
                      )}

                      <p className="text-[11px] font-sans font-medium text-[#5A5A5A] mt-2">
                        {activePageData.handwrittenContent.diagram.caption}
                      </p>
                    </div>
                  </div>
                )}

                {/* Exam Tip Callout Box */}
                {activePageData.handwrittenContent.examTip && (
                  <div className="p-3.5 rounded-xl bg-[#BE94F5]/20 border border-[#BE94F5] flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-[#151313] shrink-0 mt-0.5" />
                    <p className="text-xs font-semibold text-[#151313] leading-relaxed">
                      {activePageData.handwrittenContent.examTip}
                    </p>
                  </div>
                )}

                {/* Solved PYQ Block */}
                {activePageData.handwrittenContent.pyqQuestion && (
                  <div className="p-4 rounded-xl bg-white border-2 border-dashed border-[#FF5734] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#FF5734] uppercase tracking-wider flex items-center gap-1">
                        <HelpCircle className="w-4 h-4" />
                        RGPV Exam Solved PYQ
                      </span>
                      <span className="text-[10px] font-bold bg-[#FF5734] text-white px-2 py-0.5 rounded-full">
                        7 Marks
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#151313]">
                      {activePageData.handwrittenContent.pyqQuestion}
                    </p>
                    <p className="font-['Caveat',_cursive] text-xl font-bold text-[#1E293B] leading-relaxed pt-1">
                      {activePageData.handwrittenContent.pyqAnswer}
                    </p>
                  </div>
                )}
              </div>

              {/* Notebook Footer Note */}
              <div className="pl-6 sm:pl-10 pt-6 mt-6 border-t border-gray-200 flex items-center justify-between text-xs text-[#5A5A5A]">
                <span className="font-mono font-semibold text-[11px]">
                  RGPV CSE Toppers Handwritten Notes • Unit 1 Free Sample
                </span>
                <span className="font-mono font-bold text-[#FF5734] text-[11px]">
                  {activeSubject.code} ({activeSubject.semester})
                </span>
              </div>
            </div>
          </div>

          {/* Modal Bottom Action Bar */}
          <div className="bg-[#F7F7F5] border-t-2 border-[#151313] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 shrink-0">
            {/* Left: Unit Access Info */}
            <div className="flex items-center gap-2">
              <div className="p-2 bg-[#FCCC42] rounded-full border border-[#151313]">
                <CheckCircle2 className="w-4 h-4 text-[#151313]" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#151313] block">Unit 1 100% Free Preview</span>
                <span className="text-[11px] font-medium text-[#5A5A5A]">Unlock complete 5 Units PDF on Telegram</span>
              </div>
            </div>

            {/* Right CTAs */}
            <div className="flex items-center gap-3 flex-wrap">
              {/* Download Free Sample PDF */}
              <a
                href={activeSubject.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white hover:bg-gray-100 text-[#151313] font-bold text-xs sm:text-sm border border-[#151313] shadow-[2px_2px_0px_#151313] active:translate-y-0.5 transition-all duration-150"
              >
                <Download className="w-4 h-4 text-[#151313]" />
                <span>Download Unit 1 Sample PDF</span>
              </a>

              {/* Primary Storefront Telegram CTA */}
              <a
                href={activeSubject.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5734] hover:bg-[#E04828] text-white font-bold text-xs sm:text-sm border border-[#151313] shadow-[3px_3px_0px_#151313] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-150"
              >
                <span>Get All 5 Units on Telegram</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
