import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Button } from '@/shared/ui/Button';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full max-w-[1340px] mx-auto pt-4 pb-2 px-4 sm:px-6">
      <nav className="flex items-center justify-between h-16 sm:h-20 bg-transparent">
        {/* Brand Logo */}
        <a href="/" className="flex items-center gap-1 group">
          <span className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#EF4444]">
            RGPV
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] inline-block transform group-hover:scale-125 transition-transform duration-200" />
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 font-heading text-base font-semibold text-[#151313]">
          <li>
            <a
              href="#notes"
              className="flex items-center gap-1 hover:text-[#EF4444] transition-colors py-2"
            >
              RGPV Notes
              <ChevronDown className="w-4 h-4 text-[#5A5A5A]" />
            </a>
          </li>
          <li>
            <a
              href="#pyqs"
              className="flex items-center gap-1 hover:text-[#EF4444] transition-colors py-2"
            >
              PYQs & Papers
              <ChevronDown className="w-4 h-4 text-[#5A5A5A]" />
            </a>
          </li>
          <li>
            <a href="#btech-cse" className="hover:text-[#EF4444] transition-colors py-2">
              B.Tech CSE
            </a>
          </li>
          <li>
            <a href="#syllabus" className="hover:text-[#EF4444] transition-colors py-2">
              Syllabus
            </a>
          </li>
        </ul>

        {/* Action CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="md">
            Sign up
          </Button>
          <Button variant="primary" size="md">
            Login
          </Button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full border-2 border-[#151313] bg-white text-[#151313] active:scale-95 transition-transform"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 p-6 bg-white rounded-3xl border-2 border-[#151313] shadow-lg flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <a
            href="#notes"
            className="font-heading font-semibold text-lg py-2 border-b border-gray-100 flex items-center justify-between"
            onClick={() => setMobileMenuOpen(false)}
          >
            RGPV Notes <ChevronDown className="w-4 h-4" />
          </a>
          <a
            href="#pyqs"
            className="font-heading font-semibold text-lg py-2 border-b border-gray-100 flex items-center justify-between"
            onClick={() => setMobileMenuOpen(false)}
          >
            PYQs & Papers <ChevronDown className="w-4 h-4" />
          </a>
          <a
            href="#btech-cse"
            className="font-heading font-semibold text-lg py-2 border-b border-gray-100"
            onClick={() => setMobileMenuOpen(false)}
          >
            B.Tech CSE
          </a>
          <a
            href="#syllabus"
            className="font-heading font-semibold text-lg py-2 border-b border-gray-100"
            onClick={() => setMobileMenuOpen(false)}
          >
            Syllabus
          </a>
          <div className="flex flex-col gap-3 pt-2">
            <Button variant="outline" size="md" className="w-full">
              Sign up
            </Button>
            <Button variant="primary" size="md" className="w-full">
              Login
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
