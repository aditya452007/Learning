import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, ExternalLink, BookOpen } from 'lucide-react';
import type { VideoPlayerModalProps } from '../types/lecture';

function YouTubeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function VideoPlayerModal({ isOpen, lecture, onClose }: VideoPlayerModalProps) {
  // ESC key listener to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !lecture) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#151313]/80 backdrop-blur-md transition-opacity"
        />

        {/* Modal Dialog Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-[#FFFFFF] rounded-3xl border-2 border-[#151313] shadow-[8px_8px_0px_#151313] overflow-hidden z-10 flex flex-col"
        >
          {/* Header Bar */}
          <div className="bg-[#F7F7F5] border-b-2 border-[#151313] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#FF5734] border border-[#151313] flex items-center justify-center text-white shrink-0 shadow-sm">
                <Play className="w-4 h-4 fill-white ml-0.5" />
              </div>
              <div>
                <span className="font-mono text-xs font-bold text-[#FF5734] block uppercase">
                  {lecture.subjectCode} • {lecture.unitTitle}
                </span>
                <h3 className="font-['Kodchasan'] font-bold text-sm sm:text-base text-[#151313] line-clamp-1">
                  {lecture.lectureTitle}
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#151313] hover:bg-[#FF5734] text-white transition-colors duration-150 shadow-sm shrink-0"
              title="Close Video"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* YouTube Video Embed Container */}
          <div className="relative w-full aspect-video bg-black border-b-2 border-[#151313]">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${lecture.youtubeId}?autoplay=1&modestbranding=1&rel=0`}
              title={lecture.lectureTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>

          {/* Video Metadata & Topics Covered Footer */}
          <div className="p-5 sm:p-6 bg-[#FFFFFF] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FCCC42] text-[#151313] border border-[#151313]">
                  {lecture.duration} duration
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#BE94F5] text-[#151313] border border-[#151313]">
                  {lecture.viewsCount} students watched
                </span>
              </div>

              <a
                href={`https://www.youtube.com/watch?v=${lecture.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF5734] hover:bg-[#E04828] text-white font-bold text-xs border border-[#151313] shadow-[2px_2px_0px_#151313] active:translate-y-0.5 transition-all duration-150"
              >
                <YouTubeIcon className="w-4 h-4 fill-white" />
                <span>Open in YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Topics Covered Pills */}
            <div>
              <span className="text-xs font-bold text-[#151313] uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#FF5734]" />
                Key Topics Covered in this Video
              </span>
              <div className="flex flex-wrap gap-2">
                {lecture.topicsCovered.map((topic, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-semibold text-[#151313] bg-[#F7F7F5] border border-[#151313]/15 px-3 py-1 rounded-lg"
                  >
                    ✓ {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
