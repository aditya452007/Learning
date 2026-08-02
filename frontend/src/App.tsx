import { Agentation } from 'agentation';
import { HeroSection } from '@/features/hero/HeroSection';
import { CoursesSection } from '@/features/courses';
import { SubjectsSection } from '@/features/subjects';
import { LecturesSection } from '@/features/lectures';
import { SEOHead } from '@/shared/seo/SEOHead';
import { Footer } from '@/shared/components/Footer';

export function App() {
  return (
    <div className="w-full min-h-screen bg-[#F7F7F5]">
      <SEOHead />
      <HeroSection />
      <CoursesSection />
      <SubjectsSection />
      <LecturesSection />
      <Footer />
      {import.meta.env.DEV && <Agentation />}
    </div>
  );
}

export default App;
