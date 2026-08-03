import { motion } from 'motion/react';

export const HeroIllustration = () => {
  return (
    <div className="relative w-full max-w-[560px] aspect-square flex items-center justify-center">
      {/* Background Soft Arc & Star Doodles */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-60"
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft background circle arc */}
        <circle
          cx="250"
          cy="250"
          r="210"
          stroke="#151313"
          strokeWidth="2"
          strokeDasharray="8 8"
          strokeOpacity="0.15"
        />

        {/* Yellow Star 1 (Top Center) */}
        <g transform="translate(230, 40) scale(0.9)">
          <path
            d="M20 0L26 14L40 20L26 26L20 40L14 26L0 20L14 14L20 0Z"
            fill="#FCCC42"
            stroke="#151313"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>

        {/* Yellow Star 2 (Right Center) */}
        <g transform="translate(440, 180) scale(0.7)">
          <path
            d="M20 0L26 14L40 20L26 26L20 40L14 26L0 20L14 14L20 0Z"
            fill="#FCCC42"
            stroke="#151313"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>

        {/* Lavender Star 3 (Bottom Left) */}
        <g transform="translate(40, 360) scale(0.7)">
          <path
            d="M20 0L26 14L40 20L26 26L20 40L14 26L0 20L14 14L20 0Z"
            fill="#BE94F5"
            stroke="#151313"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      {/* Hero Custom Doodle Image Container with Swinging Motion */}
      <motion.div
        className="relative z-10 w-full h-full flex items-center justify-center p-4 origin-top"
        initial={{ y: 0, rotate: 0 }}
        animate={{
          y: [-6, 6, -6],
          rotate: [-5, 5, -5],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <img
          src="/Swinging.png"
          alt="RGPV All Content Student Doodle"
          className="w-full h-full max-w-[480px] max-h-[480px] object-contain drop-shadow-[4px_4px_0px_rgba(21,19,19,0.1)] transition-transform duration-300"
        />
      </motion.div>
    </div>
  );
};
