import { motion } from 'motion/react';
import { ExternalLink, BookOpen, Video } from 'lucide-react';
import type { CourseItem } from '../types/course';
import { CourseDoodle } from './CourseDoodle';

interface CourseCardProps {
  course: CourseItem;
  index: number;
}

export function CourseCard({ course, index }: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: 'easeOut' } }}
      className="group relative flex flex-col justify-between h-full bg-white rounded-3xl p-3.5 sm:p-4 border-2 border-[#151313] shadow-[4px_4px_0px_#151313] hover:shadow-[6px_6px_0px_#151313] transition-shadow duration-200"
    >
      <div>
        {/* Top Illustration Box */}
        <div
          className="relative w-full h-48 sm:h-52 rounded-2xl overflow-hidden flex items-center justify-center border-1.5 border-[#151313] transition-transform duration-300 group-hover:scale-[1.01]"
          style={{ backgroundColor: course.cardBgColor }}
        >
          {/* Badge Tag Pill (Top Left) */}
          <div
            className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold border border-[#151313] shadow-sm z-10 tracking-tight"
            style={{
              backgroundColor: course.badgeBgColor,
              color: course.badgeTextColor,
            }}
          >
            {course.badgeLabel}
          </div>

          {/* Subject Code (Top Right) */}
          <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-white/80 backdrop-blur-xs text-[#151313] border border-[#151313]/30">
            {course.subjectCode}
          </div>

          {/* Center Doodle Illustration */}
          <div className="w-full h-full p-2 flex items-center justify-center">
            <CourseDoodle type={course.doodleType} isDark={course.isFeaturedDark} />
          </div>
        </div>

        {/* Card Title & Meta Info */}
        <div className="pt-4 pb-3 px-1">
          <h3 className="font-heading font-bold text-lg sm:text-xl text-[#151313] leading-snug line-clamp-2 min-h-[52px] group-hover:text-[#FF5734] transition-colors">
            {course.title}
          </h3>

          <p className="text-xs sm:text-sm text-[#5A5A5A] mt-1.5 line-clamp-2 leading-relaxed">
            {course.subtitle}
          </p>

          {/* Notes & Video Stats Badges */}
          <div className="flex items-center gap-3 mt-3 text-xs font-medium text-[#151313]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F7F7F5] border border-[#151313]/20">
              <BookOpen className="w-3.5 h-3.5 text-[#FF5734]" />
              {course.notesCount} Unit Notes
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F7F7F5] border border-[#151313]/20">
              <Video className="w-3.5 h-3.5 text-[#BE94F5]" />
              {course.lectureCount} Lectures
            </span>
          </div>
        </div>
      </div>

      {/* CTA Button ("More details" or "View Notes & Lectures") */}
      <div className="pt-2">
        <a
          href={course.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-4 rounded-full font-heading font-bold text-sm text-white bg-[#FF5734] hover:bg-[#e04827] border-1.5 border-[#151313] shadow-[2px_2px_0px_#151313] active:translate-y-0.5 active:shadow-[1px_1px_0px_#151313] flex items-center justify-center gap-2 transition-all group-hover:bg-[#FF5734]"
        >
          <span>More details</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </motion.div>
  );
}
