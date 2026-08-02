import { BookOpen, Star, Video, ExternalLink, CheckCircle2, Eye } from 'lucide-react';
import type { SubjectItem } from '../types/subject';
import { DoodlePlaceholder } from './DoodlePlaceholder';

interface SubjectCardProps {
  subject: SubjectItem;
  onPreviewNotes?: (subjectId: string) => void;
}

export function SubjectCard({ subject, onPreviewNotes }: SubjectCardProps) {
  return (
    <div className="group relative bg-[#FFFFFF] rounded-3xl border-2 border-[#151313] p-5 flex flex-col justify-between h-full transition-all duration-300 hover:-translate-y-1.5 shadow-[4px_4px_0px_#151313] hover:shadow-[6px_6px_0px_#151313]">
      {/* Top Section */}
      <div className="flex flex-col flex-grow">
        {/* Doodle Illustration Header Container */}
        <div className="relative mb-4 shrink-0">
          <DoodlePlaceholder type={subject.doodleType} bgColor={subject.doodleBgColor} />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
            {/* Category / Badge Label */}
            <span
              className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase border border-[#151313] shadow-sm"
              style={{
                backgroundColor: subject.badgeBgColor,
                color: subject.badgeTextColor,
              }}
            >
              {subject.badgeText}
            </span>

            {/* Semester Tag Pill */}
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 text-[#151313] backdrop-blur-md border border-[#151313]/20 shadow-sm">
              {subject.semester}
            </span>
          </div>

          {/* FREE Unit 1 Overlay Pill */}
          <button
            type="button"
            onClick={() => onPreviewNotes?.(subject.id)}
            className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#151313] hover:bg-[#FF5734] text-white text-xs font-semibold shadow-md transition-colors duration-150 group/pill"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#FCCC42]" />
            <span>{subject.freeUnitLabel}</span>
            <Eye className="w-3.5 h-3.5 opacity-80 group-hover/pill:opacity-100" />
          </button>
        </div>

        {/* Subject Code & Rating Meta */}
        <div className="flex items-center justify-between mb-2 shrink-0">
          <span className="font-mono text-xs font-bold text-[#FF5734] bg-[#FF5734]/10 px-2.5 py-0.5 rounded-md border border-[#FF5734]/20">
            {subject.code}
          </span>
          <div className="flex items-center gap-1 bg-[#FCCC42]/20 px-2 py-0.5 rounded-full border border-[#FCCC42]/40">
            <Star className="w-3.5 h-3.5 fill-[#FCCC42] text-[#151313]" />
            <span className="text-xs font-bold text-[#151313]">{subject.rating}</span>
          </div>
        </div>

        {/* Subject Title (Fixed line-clamp and height for static uniform card size) */}
        <div className="min-h-[3.25rem] flex items-center mb-2">
          <h3 className="font-['Kodchasan'] font-bold text-xl text-[#151313] leading-snug line-clamp-2 group-hover:text-[#FF5734] transition-colors">
            {subject.title}
          </h3>
        </div>

        {/* Unit & Lecture Counts */}
        <div className="flex items-center gap-4 text-xs font-medium text-[#5A5A5A] mb-3 shrink-0">
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-[#FF5734]" />
            <span>{subject.notesCount} Units Notes</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Video className="w-4 h-4 text-[#BE94F5]" />
            <span>{subject.lecturesCount} Lectures</span>
          </div>
        </div>

        {/* Topic Tag Pills (Fixed height container so cards don't expand) */}
        <div className="min-h-[2.75rem] flex flex-wrap content-start gap-1.5 mb-4 overflow-hidden">
          {subject.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[11px] font-medium text-[#151313] bg-[#F7F7F5] border border-[#151313]/10 px-2.5 py-0.5 rounded-lg whitespace-nowrap"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2 shrink-0 mt-auto">
        {/* Preview Notes Button */}
        <button
          type="button"
          onClick={() => onPreviewNotes?.(subject.id)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#F7F7F5] hover:bg-[#FCCC42]/40 text-[#151313] font-bold text-xs border border-[#151313] transition-colors duration-150"
        >
          <Eye className="w-3.5 h-3.5 text-[#FF5734]" />
          <span>Preview Free</span>
        </button>

        {/* Telegram Storefront CTA Pill */}
        <a
          href={subject.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF5734] hover:bg-[#E04828] text-white font-bold text-xs sm:text-sm border border-[#151313] shadow-[2px_2px_0px_#151313] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-150"
        >
          <span>Get Notes</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
