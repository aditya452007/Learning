import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/shared/ui/Button';

export const HeroHeadline = () => {
  return (
    <div className="flex flex-col items-start gap-6 max-w-2xl">
      {/* Display Headline */}
      <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[76px] xl:text-[84px] font-bold text-[#151313] tracking-tight leading-[1.02] text-balance">
        Ace your{' '}
        <span className="text-[#EF4444] relative inline-block">
          RGPV B.Tech
          {/* Subtle hand-drawn underline arc SVG */}
          <svg
            className="absolute -bottom-1.5 left-0 w-full h-3 text-[#EF4444] overflow-visible"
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

      {/* CTAs Row (Smaller size and placed on top above subheading) */}
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Button variant="primary" size="md">
          Find RGPV Course
        </Button>
        <a
          href="#pyqs"
          className="inline-flex items-center gap-1 font-heading text-sm sm:text-base font-bold text-[#EF4444] hover:text-[#dc2626] transition-colors py-1.5 group"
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
