import { Star } from 'lucide-react';
import { Badge } from '@/shared/ui/Badge';

export const BentoStatCards = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 w-full max-w-xl">
      {/* Card 1: CSE Subjects (+40) */}
      <div className="bg-white rounded-3xl p-5 border-2 border-[#151313] shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between items-start gap-4">
        <Badge variant="purple" className="font-heading font-bold text-xs">
          RGPV CSE
        </Badge>
        <div className="flex flex-col gap-0.5">
          <span className="font-body text-sm font-semibold text-[#5A5A5A]">
            CSE subjects
          </span>
          <span className="font-heading text-4xl sm:text-5xl font-bold text-[#151313] tracking-tight">
            +40
          </span>
        </div>
      </div>

      {/* Card 2: Solved PYQs (+120) */}
      <div className="bg-[#BE94F5] rounded-3xl p-5 border-2 border-[#151313] shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between items-start gap-4">
        <Badge variant="yellow" className="font-heading font-bold text-xs">
          Solved PYQs
        </Badge>
        <div className="flex flex-col gap-0.5">
          <span className="font-body text-sm font-semibold text-[#151313]/80">
            paper solutions
          </span>
          <span className="font-heading text-4xl sm:text-5xl font-bold text-[#151313] tracking-tight">
            +120
          </span>
        </div>
      </div>

      {/* Card 3: RGPV Engineers (+180k) */}
      <div className="bg-[#FCCC42] rounded-3xl p-5 border-2 border-[#151313] shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between items-start gap-4">
        <Badge variant="white" className="font-heading font-bold text-xs flex items-center gap-1.5 px-2.5">
          <div className="flex items-center text-[#EF4444]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-[#EF4444] text-[#EF4444]" />
            ))}
          </div>
          <span className="text-[#151313] font-bold">5.0</span>
        </Badge>
        <div className="flex flex-col gap-0.5">
          <span className="font-body text-sm font-semibold text-[#151313]/80">
            RGPV students
          </span>
          <span className="font-heading text-4xl sm:text-5xl font-bold text-[#151313] tracking-tight">
            +180k
          </span>
        </div>
      </div>
    </div>
  );
};
