import { Agentation } from 'agentation';
import { HeroSection } from '@/features/hero/HeroSection';

export function App() {
  return (
    <div className="w-full min-h-screen">
      <HeroSection />
      {import.meta.env.DEV && <Agentation />}
    </div>
  );
}

export default App;
