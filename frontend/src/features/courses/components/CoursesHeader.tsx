import { motion } from 'motion/react';

export function CoursesHeader() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 md:mb-14">
      {/* Left Column: Big Display Title */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="lg:col-span-7"
      >
        <h2 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-[#151313] leading-[1.12] tracking-tight">
          Take your <span className="text-[#FF5734]">knowledge</span>
          <br className="hidden sm:block" /> a degree further
        </h2>
      </motion.div>

      {/* Right Column: Badge Pill + Description Subtitle */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
        className="lg:col-span-5 flex flex-col items-start lg:items-end text-left lg:text-right"
      >
        {/* Yellow Badge Pill ("Our courses") */}
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#FCCC42] text-[#151313] font-heading font-bold text-xs sm:text-sm border-1.5 border-[#151313] shadow-[2px_2px_0px_#151313] mb-3">
          Our courses
        </div>

        {/* Description Subtitle */}
        <p className="text-base sm:text-lg text-[#5A5A5A] font-medium leading-relaxed max-w-md">
          Make education work for you with flexible online courses & handwritten notes for RGPV CSE semesters.
        </p>
      </motion.div>
    </div>
  );
}
