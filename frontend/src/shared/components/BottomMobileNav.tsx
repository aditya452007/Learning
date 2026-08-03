import { useState, useEffect } from 'react';
import { Home, BookOpen, Video, ShoppingBag, UserCheck, Search } from 'lucide-react';

interface BottomMobileNavProps {
  onOpenSearch: () => void;
}

export const BottomMobileNav = ({ onOpenSearch }: BottomMobileNavProps) => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'courses', 'subjects', 'lectures', 'notes-store', 'about'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home', icon: Home, href: '#hero' },
    { id: 'subjects', label: 'Subjects', icon: BookOpen, href: '#subjects' },
    { id: 'lectures', label: 'Lectures', icon: Video, href: '#lectures' },
    { id: 'notes-store', label: 'Store', icon: ShoppingBag, href: '#notes-store' },
    { id: 'about', label: 'About', icon: UserCheck, href: '#about' },
  ];

  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 md:hidden">
      <nav className="mx-auto max-w-md bg-white/95 backdrop-blur-md rounded-2xl border-2 border-[#151313] p-1.5 shadow-[4px_4px_0px_#151313] flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 py-1.5 px-2.5 rounded-xl transition-all ${
                isActive
                  ? 'bg-[#FF5734] text-white font-bold border border-[#151313] shadow-[1px_1px_0px_#151313]'
                  : 'text-[#151313] hover:bg-gray-100 font-medium'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] font-heading leading-none">{item.label}</span>
            </a>
          );
        })}

        {/* Search Trigger Tab */}
        <button
          onClick={onOpenSearch}
          className="flex flex-col items-center gap-0.5 py-1.5 px-2.5 rounded-xl bg-[#FCCC42] text-[#151313] font-bold border border-[#151313] shadow-[1px_1px_0px_#151313] active:translate-x-[1px] active:translate-y-[1px] transition-all cursor-pointer"
          aria-label="Open subject search"
        >
          <Search className="w-4 h-4 text-[#151313]" />
          <span className="text-[10px] font-heading leading-none">Search</span>
        </button>
      </nav>
    </div>
  );
};
