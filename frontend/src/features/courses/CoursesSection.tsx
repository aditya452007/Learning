import { useState, useMemo } from 'react';
import { COURSES_DATA } from './data/coursesData';
import type { SemesterCategory } from './types/course';
import { CoursesHeader } from './components/CoursesHeader';
import { CourseFilterTabs } from './components/CourseFilterTabs';
import { CourseCarousel } from './components/CourseCarousel';

const CARDS_PER_PAGE = 4;

export function CoursesSection() {
  const [activeTab, setActiveTab] = useState<SemesterCategory>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Filter courses based on activeTab
  const filteredCourses = useMemo(() => {
    if (activeTab === 'all') return COURSES_DATA;
    return COURSES_DATA.filter((item) => item.category === activeTab);
  }, [activeTab]);

  // Calculate counts for tab badges
  const counts = useMemo(() => {
    return {
      all: COURSES_DATA.length,
      'sem3-4': COURSES_DATA.filter((i) => i.category === 'sem3-4').length,
      'sem5-6': COURSES_DATA.filter((i) => i.category === 'sem5-6').length,
      'exam-boosters': COURSES_DATA.filter((i) => i.category === 'exam-boosters').length,
    };
  }, []);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / CARDS_PER_PAGE));

  // Current visible slice of courses
  const visibleCourses = useMemo(() => {
    const startIdx = (currentPage - 1) * CARDS_PER_PAGE;
    return filteredCourses.slice(startIdx, startIdx + CARDS_PER_PAGE);
  }, [filteredCourses, currentPage]);

  const handleTabChange = (tab: SemesterCategory) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  return (
    <section id="courses" className="w-full bg-[#F7F7F5] py-16 md:py-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header (Heading + Subtitle + Badge) */}
        <CoursesHeader />

        {/* Controls: Filter Pills + Navigation Arrows */}
        <CourseFilterTabs
          activeTab={activeTab}
          onTabChange={handleTabChange}
          currentPage={currentPage}
          totalPages={totalPages}
          onPrevPage={handlePrevPage}
          onNextPage={handleNextPage}
          counts={counts}
        />

        {/* Carousel Grid */}
        <CourseCarousel
          courses={visibleCourses}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageSelect={(page) => setCurrentPage(page)}
        />
      </div>
    </section>
  );
}
