import { Play, Eye, Star } from 'lucide-react';
import type { LectureItem } from '../types/lecture';

interface LectureCardProps {
  lecture: LectureItem;
  onSelectLecture: (lecture: LectureItem) => void;
}

export function LectureCard({ lecture, onSelectLecture }: LectureCardProps) {
  return (
    <div className="group relative bg-[#FFFFFF] rounded-3xl border-2 border-[#151313] p-5 flex flex-col justify-between h-full transition-all duration-300 hover:-translate-y-1.5 shadow-[4px_4px_0px_#151313] hover:shadow-[6px_6px_0px_#151313]">
      {/* Top Video Thumbnail Mockup Container */}
      <div className="relative mb-4 rounded-2xl border-2 border-[#151313] overflow-hidden bg-[#151313] aspect-video group-hover:shadow-md transition-shadow">
        {/* Mockup Video Thumbnail Background Image */}
        <img
          src={`https://img.youtube.com/vi/${lecture.youtubeId}/hqdefault.jpg`}
          alt={lecture.lectureTitle}
          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
          loading="lazy"
        />

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none z-10">
          <span
            className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-[#151313]"
            style={{ backgroundColor: lecture.badgeBgColor, color: '#151313' }}
          >
            {lecture.badgeText}
          </span>
          <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-black/80 text-white backdrop-blur-md border border-white/20">
            {lecture.duration}
          </span>
        </div>

        {/* Center Interactive Play Button Icon */}
        <button
          onClick={() => onSelectLecture(lecture)}
          className="absolute inset-0 flex items-center justify-center group/btn focus:outline-none"
          title="Play Video Lecture"
        >
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#FF5734] border-2 border-[#151313] flex items-center justify-center text-white shadow-[3px_3px_0px_#151313] group-hover/btn:scale-110 group-hover/btn:bg-[#E04828] transition-all duration-200">
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </div>
        </button>

        {/* Bottom Unit Label Overlay */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white pointer-events-none">
          <span className="text-[11px] font-mono font-bold text-[#FCCC42] block">
            {lecture.subjectCode} • {lecture.unitTitle}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-grow">
        {/* Rating & Subject Title */}
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-xs font-bold text-[#FF5734] bg-[#FF5734]/10 px-2.5 py-0.5 rounded-md border border-[#FF5734]/20">
            {lecture.subjectTitle}
          </span>
          <div className="flex items-center gap-1 bg-[#FCCC42]/20 px-2 py-0.5 rounded-full border border-[#FCCC42]/40">
            <Star className="w-3.5 h-3.5 fill-[#FCCC42] text-[#151313]" />
            <span className="text-xs font-bold text-[#151313]">{lecture.rating}</span>
          </div>
        </div>

        {/* Lecture Title */}
        <h3 className="font-['Kodchasan'] font-bold text-base text-[#151313] leading-snug line-clamp-2 mb-3 group-hover:text-[#FF5734] transition-colors">
          {lecture.lectureTitle}
        </h3>

        {/* Topics Covered Tag Pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {lecture.topicsCovered.slice(0, 3).map((topic, idx) => (
            <span
              key={idx}
              className="text-[10px] font-medium text-[#151313] bg-[#F7F7F5] border border-[#151313]/10 px-2 py-0.5 rounded-md"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2 shrink-0 mt-auto">
        <div className="flex items-center gap-1 text-xs font-medium text-[#5A5A5A]">
          <Eye className="w-3.5 h-3.5 text-[#BE94F5]" />
          <span>{lecture.viewsCount} views</span>
        </div>

        <button
          onClick={() => onSelectLecture(lecture)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#151313] hover:bg-[#FF5734] text-white font-bold text-xs border border-[#151313] shadow-[2px_2px_0px_#151313] active:translate-y-0.5 transition-all duration-150"
        >
          <Play className="w-3.5 h-3.5 fill-white" />
          <span>Watch Lecture</span>
        </button>
      </div>
    </div>
  );
}
