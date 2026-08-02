import { Agentation } from 'agentation';
import { HeroSection } from '@/features/hero/HeroSection';
import { CoursesSection } from '@/features/courses';
import { SubjectsSection } from '@/features/subjects';
import { SEOHead } from '@/shared/seo/SEOHead';

export function App() {
  return (
    <div className="w-full min-h-screen bg-[#F7F7F5]">
      <SEOHead />
      <HeroSection />
      <CoursesSection />
      <SubjectsSection />
      {import.meta.env.DEV && <Agentation />}
    </div>
  );
}

export default App;
