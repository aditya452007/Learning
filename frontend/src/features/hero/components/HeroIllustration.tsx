import { motion } from 'motion/react';

export const HeroIllustration = () => {
  return (
    <div className="relative w-full max-w-[560px] aspect-[4/3] sm:aspect-square flex items-center justify-center">
      {/* Background Soft Arc & Star Doodles */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft background circle arc */}
        <circle
          cx="250"
          cy="250"
          r="210"
          stroke="#F0F0EC"
          strokeWidth="3"
          strokeDasharray="8 8"
        />

        {/* Yellow Star 1 (Top Center) */}
        <g transform="translate(230, 60) scale(0.9)">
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

        {/* Yellow Star 3 (Bottom Left Small) */}
        <g transform="translate(280, 420) scale(0.6)">
          <path
            d="M20 0L26 14L40 20L26 26L20 40L14 26L0 20L14 14L20 0Z"
            fill="#FCCC42"
            stroke="#151313"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>

        {/* Cloud Doodle (Right) */}
        <g transform="translate(390, 310) scale(0.85)">
          <path
            d="M10 35C5 35 0 30 0 25C0 20 5 15 10 15C12 8 18 2 28 2C36 2 43 8 45 15C50 15 55 20 55 25C55 30 50 35 45 35H10Z"
            fill="#FFFFFF"
            stroke="#151313"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      {/* Main Character riding Pencil Vector Illustration */}
      <motion.div
        className="relative z-10 w-full h-full flex items-center justify-center"
        initial={{ y: 0 }}
        animate={{ y: [-6, 6, -6] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <svg
          className="w-[90%] h-[90%] max-w-[500px]"
          viewBox="0 0 450 350"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* GIANT PENCIL */}
          {/* Pencil Body (Lavender #BE94F5) */}
          <path
            d="M 60 250 L 370 310 C 390 314, 405 300, 400 280 L 380 250 Z"
            fill="#BE94F5"
            stroke="#151313"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect
            x="60"
            y="235"
            width="320"
            height="55"
            rx="27"
            transform="rotate(11 60 235)"
            fill="#BE94F5"
            stroke="#151313"
            strokeWidth="3.5"
          />

          {/* Pencil Tip Cone (Wood color / Light Cream) */}
          <path
            d="M 60 247 L 5 210 L 38 285 Z"
            fill="#FFF"
            stroke="#151313"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Pencil Lead Tip (Dark Charcoal #151313) */}
          <path
            d="M 22 222 L 5 210 L 15 235 Z"
            fill="#151313"
            stroke="#151313"
            strokeWidth="2"
          />

          {/* CHARACTER (Open Doodles Style - Line Art + White Fill) */}
          {/* Legs & Torso Positioned on top of Pencil */}
          {/* Back Leg */}
          <path
            d="M 330 255 C 335 240, 340 230, 320 220 C 300 210, 280 200, 260 200"
            fill="none"
            stroke="#151313"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Shoes */}
          <rect
            x="320"
            y="255"
            width="28"
            height="14"
            rx="7"
            fill="#151313"
            stroke="#151313"
          />

          {/* Body / Torso (White fill + Charcoal outline) */}
          <path
            d="M 230 190 C 220 160, 210 120, 240 100 C 275 80, 320 120, 330 170 C 340 220, 280 240, 230 190 Z"
            fill="#FFFFFF"
            stroke="#151313"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Front Bent Knee / Leg */}
          <path
            d="M 250 200 C 240 220, 235 240, 255 245 C 275 250, 300 235, 305 215"
            fill="#FFFFFF"
            stroke="#151313"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Head & Hair */}
          {/* Hair (Black Charcoal #151313) */}
          <path
            d="M 255 60 C 240 40, 270 30, 290 45 C 310 30, 330 50, 320 70 C 335 85, 325 105, 305 100 C 280 110, 250 95, 255 60 Z"
            fill="#151313"
          />

          {/* Face Profile (White fill) */}
          <path
            d="M 270 65 C 265 75, 275 85, 285 85 C 295 85, 300 75, 295 65 Z"
            fill="#FFFFFF"
            stroke="#151313"
            strokeWidth="3"
          />

          {/* Eye & Smile */}
          <circle cx="280" cy="72" r="2.5" fill="#151313" />
          <path
            d="M 285 78 Q 290 82 293 76"
            stroke="#151313"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Arms (Stretched for balance riding pencil) */}
          {/* Left Arm extended back */}
          <path
            d="M 240 125 C 210 120, 180 110, 160 120 C 155 125, 170 135, 190 135"
            fill="#FFFFFF"
            stroke="#151313"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Right Arm extended forward */}
          <path
            d="M 275 130 C 310 130, 340 150, 370 145 C 378 142, 365 160, 340 155"
            fill="#FFFFFF"
            stroke="#151313"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </div>
  );
};
