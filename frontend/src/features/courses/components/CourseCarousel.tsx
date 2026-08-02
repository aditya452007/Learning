import { motion, AnimatePresence } from 'motion/react';
import type { CourseItem } from '../types/course';
import { CourseCard } from './CourseCard';

interface CourseCarouselProps {
  courses: CourseItem[];
  currentPage: number;
  totalPages: number;
  onPageSelect: (page: number) => void;
}

export function CourseCarousel({
  courses,
  currentPage,
  totalPages,
  onPageSelect,
}: CourseCarouselProps) {
  return (
    <div className="w-full">
      {/* Cards Grid Container with AnimatePresence for smooth slide transitions */}
      <div className="relative overflow-hidden min-h-[460px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
          >
            {courses.map((course, idx) => (
              <CourseCard key={course.id} course={course} index={idx} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Carousel Indicator Dots */}
      <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10">
        {Array.from({ length: totalPages }).map((_, idx) => {
          const pageNum = idx + 1;
          const isActive = pageNum === currentPage;
          return (
            <button
              key={idx}
              onClick={() => onPageSelect(pageNum)}
              aria-label={`Go to page ${pageNum}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                isActive
                  ? 'w-7 h-3 bg-[#151313] border border-[#151313]'
                  : 'w-3 h-3 bg-[#D1D5DB] hover:bg-[#9CA3AF]'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
