import { motion, AnimatePresence } from 'motion/react';
import type { SubjectItem } from '../types/subject';
import { SubjectCard } from './SubjectCard';

interface SubjectGridProps {
  subjects: SubjectItem[];
  onPreviewNotes?: (subjectId: string) => void;
}

export function SubjectGrid({ subjects, onPreviewNotes }: SubjectGridProps) {
  if (subjects.length === 0) {
    return (
      <div className="w-full py-16 text-center bg-white rounded-3xl border-2 border-[#151313] p-8 shadow-[4px_4px_0px_#151313]">
        <h3 className="font-['Kodchasan'] font-bold text-xl text-[#151313] mb-2">No subjects found</h3>
        <p className="text-sm text-[#5A5A5A]">Try selecting a different semester category above.</p>
      </div>
    );
  }

  return (
    <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 items-stretch">
      <AnimatePresence mode="popLayout">
        {subjects.map((subject, index) => (
          <motion.div
            key={subject.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{
              duration: 0.35,
              delay: index * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="h-full flex flex-col"
          >
            <SubjectCard subject={subject} onPreviewNotes={onPreviewNotes} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
