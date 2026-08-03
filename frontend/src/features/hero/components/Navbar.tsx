import { useState } from 'react';
import { Search, Send, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenSearch?: () => void;
}

export const Navbar = ({ onOpenSearch }: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Semesters', href: '#courses' },
    { label: 'Subjects', href: '#subjects' },
    { label: 'Lectures', href: '#lectures' },
    { label: 'Notes Catalog', href: '#notes-store' },
    { label: 'About Creator', href: '#about' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b-2 border-[#151313] transition-all selection:bg-[#BE94F5] selection:text-[#151313]">
      <nav className="w-full max-w-[1340px] mx-auto h-16 sm:h-20 px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-[#FF5734] border-2 border-[#151313] flex items-center justify-center text-white font-heading font-bold text-base shadow-[2px_2px_0px_#151313] group-hover:scale-105 transition-transform">
            R
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#151313]">
                RGPV All Content
              </span>
              <span className="w-2 h-2 rounded-full bg-[#FF5734] inline-block group-hover:scale-125 transition-transform" />
            </div>
            <span className="text-[10px] font-mono font-semibold text-[#5A5A5A] leading-none">
              B.Tech CSE Notes & Video Hub
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden lg:flex items-center gap-6 font-heading text-sm font-bold text-[#151313]">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-[#FF5734] transition-colors py-2 px-1 relative group"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF5734] group-hover:w-full transition-all duration-200" />
              </a>
            </li>
          ))}
        </ul>

        {/* Action CTAs */}
        <div className="flex items-center gap-3">
          {/* Live Search Bar Trigger Button */}
          <button
            onClick={onOpenSearch}
            className="px-3.5 py-2 rounded-full font-heading font-bold text-xs bg-[#F7F7F5] hover:bg-gray-100 text-[#151313] border-2 border-[#151313] shadow-[2px_2px_0px_#151313] active:translate-x-[1px] active:translate-y-[1px] transition-all flex items-center gap-2 cursor-pointer"
            aria-label="Open search dialog"
          >
            <Search className="w-4 h-4 text-[#FF5734]" />
            <span className="hidden sm:inline">Search Subject...</span>
            <span className="hidden md:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono bg-white border border-[#151313] text-gray-400">
              ⌘K
            </span>
          </button>

          {/* Telegram Buy CTA */}
          <a
            href="https://t.me/mahigoyal0610"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full font-heading font-bold text-xs bg-[#FF5734] hover:bg-[#e04827] text-white border-2 border-[#151313] shadow-[2px_2px_0px_#151313] active:translate-x-[1px] active:translate-y-[1px] transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Buy Notes</span>
          </a>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl border-2 border-[#151313] bg-white text-[#151313] active:scale-95 transition-transform"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden p-6 bg-white border-t-2 border-[#151313] shadow-lg flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-heading font-bold text-base py-2 border-b border-gray-100 text-[#151313] hover:text-[#FF5734]"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSearch?.();
              }}
              className="w-full py-3 rounded-full font-heading font-bold text-xs bg-[#F7F7F5] text-[#151313] border-2 border-[#151313] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#FF5734]" />
              <span>Search Subjects by Code</span>
            </button>

            <a
              href="https://t.me/mahigoyal0610"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-full font-heading font-bold text-xs bg-[#FF5734] text-white border-2 border-[#151313] flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Buy Notes on Telegram</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
