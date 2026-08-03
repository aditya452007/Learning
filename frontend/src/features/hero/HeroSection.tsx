import { motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroHeadline } from './components/HeroHeadline';
import { TeacherTrustStack } from './components/TeacherTrustStack';
import { HeroIllustration } from './components/HeroIllustration';
import { BentoStatCards } from './components/BentoStatCards';

interface HeroSectionProps {
  onOpenSearch?: () => void;
}

export const HeroSection = ({ onOpenSearch }: HeroSectionProps) => {
  return (
    <div
      id="hero"
      className="relative min-h-[100dvh] bg-[#F7F7F5] text-[#151313] flex flex-col justify-between overflow-x-hidden selection:bg-[#BE94F5] selection:text-[#151313]"
    >
      {/* Interactive Transparent SVG Background Paths */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <svg
          className="w-full h-full opacity-40"
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Dynamic sweeping wave path 1 */}
          <motion.path
            d="M -100 250 C 300 50, 700 450, 1100 150 C 1300 25, 1500 200, 1600 300"
            stroke="url(#gradient-path-1)"
            strokeWidth="3.5"
            strokeDasharray="12 12"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 2.5, ease: 'easeInOut' }}
          />

          {/* Secondary ambient curve path 2 */}
          <motion.path
            d="M -50 600 C 400 750, 850 400, 1550 650"
            stroke="#BE94F5"
            strokeWidth="2.5"
            strokeDasharray="8 8"
            strokeOpacity="0.5"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.5 }}
            transition={{ duration: 3, delay: 0.4, ease: 'easeInOut' }}
          />

          {/* Subtle accent loops */}
          <motion.path
            d="M 200 120 Q 250 80 300 120 T 400 120"
            stroke="#EF4444"
            strokeWidth="2"
            strokeOpacity="0.35"
            fill="none"
          />

          <defs>
            <linearGradient id="gradient-path-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#BE94F5" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FCCC42" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Top Navigation */}
      <div className="relative z-10">
        <Navbar onOpenSearch={onOpenSearch} />
      </div>

      {/* Hero Content Area */}
      <main className="relative z-10 w-full max-w-[1340px] mx-auto px-4 sm:px-6 py-8 sm:py-12 flex-1 flex flex-col justify-center gap-6 lg:gap-8">
        {/* Hero Grid: Left Content (Headline + Stat Cards) vs Right Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column (Headline & Bento Stat Cards) */}
          <div className="lg:col-span-7 flex flex-col gap-8 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <HeroHeadline />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <BentoStatCards />
            </motion.div>
          </div>

          {/* Right Column (Hero Vector Illustration + Teacher Trust Stack) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end gap-6 justify-center">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <TeacherTrustStack />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <HeroIllustration />
            </motion.div>
          </div>
        </div>
      </main>

      {/* Soft Bottom Spacing */}
      <footer className="relative z-10 w-full py-4 text-center text-xs text-[#5A5A5A] font-body">
        <p>© 2026 RGPV Educational Platform • B.Tech CSE Handwritten Notes & PYQs</p>
      </footer>
    </div>
  );
};
