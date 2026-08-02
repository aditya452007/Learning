import type { SubjectItem } from '../types/subject';

interface DoodlePlaceholderProps {
  type: SubjectItem['doodleType'];
  bgColor: string;
}

export function DoodlePlaceholder({ type, bgColor }: DoodlePlaceholderProps) {
  return (
    <div
      className="w-full h-44 rounded-2xl flex items-center justify-center relative overflow-hidden transition-colors duration-300 border border-[#151313]/10"
      style={{ backgroundColor: bgColor }}
    >
      {/* Decorative Background Accents */}
      <div className="absolute top-3 left-4 w-6 h-6 rounded-full bg-white/30 backdrop-blur-sm" />
      <div className="absolute bottom-3 right-4 w-10 h-10 rounded-full border-2 border-dashed border-[#151313]/20" />

      {/* SVG Vector Graphic Slot */}
      <div className="relative z-10 p-4 flex flex-col items-center justify-center">
        {type === 'data-structures' && (
          <svg className="w-24 h-24 text-[#151313]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Tree / Node Network Illustration */}
            <circle cx="50" cy="22" r="10" fill="#FFFFFF" />
            <circle cx="28" cy="55" r="9" fill="#FFFFFF" />
            <circle cx="72" cy="55" r="9" fill="#FFFFFF" />
            <circle cx="18" cy="82" r="7" fill="#FFFFFF" />
            <circle cx="38" cy="82" r="7" fill="#FFFFFF" />
            <line x1="43" y1="30" x2="33" y2="47" />
            <line x1="57" y1="30" x2="67" y2="47" />
            <line x1="23" y1="63" x2="19" y2="75" />
            <line x1="32" y1="63" x2="36" y2="75" />
            {/* Hand-drawn accent doodle */}
            <path d="M78 72 Q88 65 92 78" stroke="#151313" strokeWidth="3" fill="none" />
          </svg>
        )}

        {type === 'database' && (
          <svg className="w-24 h-24 text-[#151313]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Cylindrical Database Stack */}
            <ellipse cx="50" cy="25" rx="30" ry="10" fill="#FFFFFF" />
            <path d="M20 25 v24 c0 6 13 10 30 10 s30 -4 30 -10 v-24" fill="none" />
            <path d="M20 49 v24 c0 6 13 10 30 10 s30 -4 30 -10 v-24" fill="none" />
            <line x1="35" y1="40" x2="45" y2="40" strokeWidth="3" />
            <line x1="35" y1="64" x2="45" y2="64" strokeWidth="3" />
          </svg>
        )}

        {type === 'operating-system' && (
          <svg className="w-24 h-24 text-[#151313]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Terminal Window & CPU Gear */}
            <rect x="18" y="20" width="64" height="52" rx="8" fill="#FFFFFF" />
            <line x1="18" y1="34" x2="82" y2="34" />
            <circle cx="28" cy="27" r="2.5" fill="#151313" />
            <circle cx="36" cy="27" r="2.5" fill="#151313" />
            <path d="M28 46 l8 6 l-8 6" strokeWidth="3" />
            <line x1="42" y1="58" x2="56" y2="58" strokeWidth="3" />
            <circle cx="70" cy="74" r="14" fill="#FCCC42" stroke="#151313" strokeWidth="2.5" />
          </svg>
        )}

        {type === 'networks' && (
          <svg className="w-24 h-24 text-[#151313]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Network Mesh & Router Signal */}
            <circle cx="50" cy="50" r="14" fill="#FFFFFF" />
            <circle cx="22" cy="26" r="8" fill="#FFFFFF" />
            <circle cx="78" cy="26" r="8" fill="#FFFFFF" />
            <circle cx="22" cy="74" r="8" fill="#FFFFFF" />
            <circle cx="78" cy="74" r="8" fill="#FFFFFF" />
            <line x1="28" y1="31" x2="40" y2="42" />
            <line x1="72" y1="31" x2="60" y2="42" />
            <line x1="28" y1="69" x2="40" y2="58" />
            <line x1="72" y1="69" x2="60" y2="58" />
          </svg>
        )}

        {type === 'algorithms' && (
          <svg className="w-24 h-24 text-[#151313]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Sorting / Graph Analysis */}
            <rect x="20" y="50" width="12" height="30" rx="3" fill="#FFFFFF" />
            <rect x="38" y="35" width="12" height="45" rx="3" fill="#FFFFFF" />
            <rect x="56" y="20" width="12" height="60" rx="3" fill="#FFFFFF" />
            <rect x="74" y="40" width="12" height="40" rx="3" fill="#FFFFFF" />
            <path d="M16 45 Q 40 15, 84 30" stroke="#FF5734" strokeWidth="3" fill="none" strokeDasharray="4 4" />
          </svg>
        )}

        {type === 'discrete' && (
          <svg className="w-24 h-24 text-[#151313]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Venn Diagram / Logic Symbols */}
            <circle cx="38" cy="50" r="22" fill="#FFFFFF" fillOpacity="0.8" />
            <circle cx="62" cy="50" r="22" fill="#FFFFFF" fillOpacity="0.8" />
            <path d="M 45 34 A 22 22 0 0 1 45 66 A 22 22 0 0 1 45 34 Z" fill="#BE94F5" />
            <text x="50" y="88" textAnchor="middle" fontSize="13" fontWeight="bold" fontFamily="Kodchasan, sans-serif" fill="#151313">A ∩ B</text>
          </svg>
        )}

        {type === 'software-eng' && (
          <svg className="w-24 h-24 text-[#151313]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* SDLC Cycle & Gear */}
            <circle cx="50" cy="50" r="28" fill="#FFFFFF" />
            <path d="M50 18 A32 32 0 0 1 82 50" stroke="#FF5734" strokeWidth="3.5" fill="none" />
            <path d="M82 50 A32 32 0 0 1 50 82" stroke="#BE94F5" strokeWidth="3.5" fill="none" />
            <path d="M50 82 A32 32 0 0 1 18 50" stroke="#FCCC42" strokeWidth="3.5" fill="none" />
            <path d="M18 50 A32 32 0 0 1 50 18" stroke="#151313" strokeWidth="3.5" fill="none" />
            <text x="50" y="55" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#151313">SDLC</text>
          </svg>
        )}

        {(type === 'computer-arch' || type === 'foundation') && (
          <svg className="w-24 h-24 text-[#151313]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Microchip / Hardware Architecture */}
            <rect x="30" y="30" width="40" height="40" rx="6" fill="#FFFFFF" />
            <text x="50" y="55" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#151313">CPU</text>
            <line x1="38" y1="18" x2="38" y2="30" strokeWidth="3" />
            <line x1="50" y1="18" x2="50" y2="30" strokeWidth="3" />
            <line x1="62" y1="18" x2="62" y2="30" strokeWidth="3" />
            <line x1="38" y1="70" x2="38" y2="82" strokeWidth="3" />
            <line x1="50" y1="70" x2="50" y2="82" strokeWidth="3" />
            <line x1="62" y1="70" x2="62" y2="82" strokeWidth="3" />
            <line x1="18" y1="38" x2="30" y2="38" strokeWidth="3" />
            <line x1="18" y1="50" x2="30" y2="50" strokeWidth="3" />
            <line x1="18" y1="62" x2="30" y2="62" strokeWidth="3" />
            <line x1="70" y1="38" x2="82" y2="38" strokeWidth="3" />
            <line x1="70" y1="50" x2="82" y2="50" strokeWidth="3" />
            <line x1="70" y1="62" x2="82" y2="62" strokeWidth="3" />
          </svg>
        )}
      </div>
    </div>
  );
}
