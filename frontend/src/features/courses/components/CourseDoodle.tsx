interface CourseDoodleProps {
  type: 'writing' | 'clapping' | 'tech' | 'illustration' | 'code' | 'network';
  isDark?: boolean;
}

export function CourseDoodle({ type, isDark = false }: CourseDoodleProps) {
  const strokeColor = isDark ? '#FFFFFF' : '#151313';
  const fillColor = isDark ? '#151313' : '#FFFFFF';

  if (type === 'clapping') {
    return (
      <svg
        viewBox="0 0 200 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-contain p-2"
      >
        {/* Celebration Rays */}
        <path d="M100 20V10" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
        <path d="M70 30L60 20" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
        <path d="M130 30L140 20" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
        <path d="M50 50L40 45" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
        <path d="M150 50L160 45" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />

        {/* Left Hand */}
        <path
          d="M65 140C65 140 60 100 70 80C75 70 85 65 90 70C95 75 90 90 90 90C90 90 98 75 104 80C108 84 102 95 102 95C102 95 110 85 114 90C118 95 110 105 110 105C110 105 116 100 118 106C120 112 110 118 100 120C90 122 80 140 80 140"
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Right Hand */}
        <path
          d="M135 140C135 140 140 100 130 80C125 70 115 65 110 70C105 75 110 90 110 90C110 90 102 75 96 80C92 84 98 95 98 95C98 95 90 85 86 90C82 95 90 105 90 105C90 105 84 100 82 106C80 112 90 118 100 120C110 122 120 140 120 140"
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Clap Sparkles */}
        <path d="M96 45L100 40L104 45L100 50Z" fill={strokeColor} />
      </svg>
    );
  }

  if (type === 'tech') {
    return (
      <svg
        viewBox="0 0 200 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-contain p-2"
      >
        {/* Browser Window */}
        <rect
          x="35"
          y="35"
          width="130"
          height="90"
          rx="10"
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="3.5"
        />
        <circle cx="50" cy="48" r="4" fill={strokeColor} />
        <circle cx="62" cy="48" r="4" fill={strokeColor} />
        <circle cx="74" cy="48" r="4" fill={strokeColor} />
        <line x1="35" y1="58" x2="165" y2="58" stroke={strokeColor} strokeWidth="2.5" />

        {/* Cursor & Gear */}
        <path
          d="M80 75L105 105L95 108L102 125L94 128L87 111L75 120V75Z"
          fill={isDark ? '#FCCC42' : '#151313'}
          stroke={strokeColor}
          strokeWidth="2.5"
        />

        {/* Floating Gear */}
        <circle cx="130" cy="85" r="14" fill="#FF5734" stroke={strokeColor} strokeWidth="3" />
        <circle cx="130" cy="85" r="5" fill="#FFFFFF" />

        {/* Floating Photo Card */}
        <rect
          x="110"
          y="95"
          width="35"
          height="28"
          rx="5"
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="3"
        />
        <circle cx="120" cy="104" r="3" stroke={strokeColor} strokeWidth="2" />
        <path d="M113 118L122 110L135 120" stroke={strokeColor} strokeWidth="2.5" />
      </svg>
    );
  }

  if (type === 'illustration') {
    return (
      <svg
        viewBox="0 0 200 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-contain p-2"
      >
        {/* Giant Pencil */}
        <path
          d="M40 130L130 40L155 65L65 155Z"
          fill="#FCCC42"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M40 130L25 145L65 155Z" fill="#FF5734" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M25 145L20 150L30 152Z" fill="#FFFFFF" />

        {/* Seated Person / Designer */}
        <circle cx="135" cy="70" r="14" fill="#BE94F5" stroke="#FFFFFF" strokeWidth="3" />
        <path
          d="M120 115C120 95 130 85 145 85C160 85 170 95 170 115L150 145H110Z"
          fill="#BE94F5"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Floating UI Elements */}
        <rect x="25" y="25" width="40" height="30" rx="6" fill="#151313" stroke="#FFFFFF" strokeWidth="2.5" />
        <text x="32" y="45" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
          A<tspan fontSize="8">a</tspan>
        </text>

        <rect x="145" y="20" width="35" height="35" rx="6" fill="#151313" stroke="#FFFFFF" strokeWidth="2.5" />
        <circle cx="158" cy="32" r="5" fill="#FCCC42" />

        {/* Sparkle */}
        <path d="M90 25L93 18L96 25L103 28L96 31L93 38L90 31L83 28Z" fill="#FCCC42" />
      </svg>
    );
  }

  if (type === 'code' || type === 'network') {
    return (
      <svg
        viewBox="0 0 200 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-contain p-2"
      >
        {/* Node Network / Code Board */}
        <rect
          x="30"
          y="30"
          width="140"
          height="100"
          rx="12"
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="3.5"
        />
        <path d="M50 60L75 75L50 90" stroke="#FF5734" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="85" y1="90" x2="110" y2="90" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />

        <circle cx="140" cy="55" r="8" fill="#FCCC42" stroke={strokeColor} strokeWidth="2.5" />
        <circle cx="120" cy="85" r="10" fill="#BE94F5" stroke={strokeColor} strokeWidth="2.5" />
        <line x1="140" y1="55" x2="120" y2="85" stroke={strokeColor} strokeWidth="2.5" strokeDasharray="4 4" />
      </svg>
    );
  }

  // Default: 'writing'
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-contain p-2"
    >
      {/* Document / Paper Sheet */}
      <rect
        x="45"
        y="30"
        width="90"
        height="110"
        rx="8"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="3.5"
      />
      <line x1="60" y1="50" x2="105" y2="50" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="68" x2="115" y2="68" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="86" x2="95" y2="86" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />

      {/* Hand holding Pen */}
      <path
        d="M130 135L165 75C168 70 160 65 155 70L115 115"
        stroke={strokeColor}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M125 105C125 105 145 95 140 120C135 145 105 130 105 130"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Sparkles / Doodles */}
      <path d="M30 40C25 45 35 55 25 60" stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M165 35C160 40 170 50 160 55" stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
