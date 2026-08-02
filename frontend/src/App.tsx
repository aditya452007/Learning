import { Agentation } from 'agentation';
import { HeroSection } from '@/features/hero/HeroSection';
import { CoursesSection } from '@/features/courses';

export function App() {
  return (
    <div className="w-full min-h-screen bg-[#F7F7F5]">
      <HeroSection />
      <CoursesSection />
      {import.meta.env.DEV && <Agentation />}
    </div>
  );
}

export default App;
