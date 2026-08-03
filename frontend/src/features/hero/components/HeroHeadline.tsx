import { ArrowUpRight, Sparkles } from 'lucide-react';

export const HeroHeadline = () => {
  return (
    <div className="flex flex-col items-start gap-6 max-w-2xl">
      {/* Brand Pill Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#BE94F5]/30 border border-[#151313] text-[#151313] text-xs font-bold shadow-sm">
        <Sparkles className="w-3.5 h-3.5 text-[#FF5734]" />
        <span>RGPV ALL CONTENT — OFFICIAL CSE HUB</span>
      </div>

      {/* Display Headline */}
      <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[76px] xl:text-[84px] font-bold text-[#151313] tracking-tight leading-[1.02] text-balance">
        Ace your{' '}
        <span className="text-[#FF5734] relative inline-block">
          RGPV CSE
          {/* Subtle hand-drawn underline arc SVG */}
          <svg
            className="absolute -bottom-1.5 left-0 w-full h-3 text-[#FF5734] overflow-visible"
            viewBox="0 0 100 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 9C25 3.5 75 3.5 97 9"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </span>{' '}
        exams
      </h1>

      {/* CTAs Row */}
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <a
          href="#courses"
          className="px-6 py-3 rounded-full font-heading font-bold text-sm bg-[#FF5734] hover:bg-[#e04827] text-white border-2 border-[#151313] shadow-[3px_3px_0px_#151313] active:translate-x-[1px] active:translate-y-[1px] transition-all"
        >
          Explore Courses
        </a>
        <a
          href="#subjects"
          className="inline-flex items-center gap-1 font-heading text-sm sm:text-base font-bold text-[#FF5734] hover:text-[#e04827] transition-colors py-1.5 group"
        >
          Download PYQs & Notes
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* Subheading using H3 tag */}
      <h3 className="font-body text-base sm:text-lg text-[#5A5A5A] font-medium leading-relaxed max-w-[44ch]">
        Get high-yield handwritten notes, solved previous year question papers (PYQs), and video lectures for RGPV CSE.
      </h3>
    </div>
  );
};
