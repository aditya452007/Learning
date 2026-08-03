import { Send, GraduationCap, Sparkles, Heart, ExternalLink, BookOpen, ShieldCheck, Code } from 'lucide-react';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#F7F7F5] py-12 px-4 sm:px-6 md:px-12 border-t border-[#151313]/10 selection:bg-[#BE94F5] selection:text-[#151313]">
      <div className="max-w-7xl mx-auto">
        {/* Outer Container 1 (The Large Sun Yellow Container: #FCCC42) */}
        <div className="bg-[#FCCC42] rounded-[32px] sm:rounded-[40px] border-2 border-[#151313] p-4 sm:p-6 md:p-8 shadow-[8px_8px_0px_#151313] space-y-6">
          
          {/* Inner Divided Container 1 (Clean White Surface: #FFFFFF for Links & Content) */}
          <div className="bg-[#FFFFFF] rounded-2xl sm:rounded-3xl border-2 border-[#151313] p-6 sm:p-8 md:p-10 shadow-[4px_4px_0px_#151313]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 pb-8 border-b-2 border-gray-100">
              
              {/* Col 1 & 2: Brand Information & Telegram CTA */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#FF5734] border-2 border-[#151313] flex items-center justify-center text-white font-bold shadow-[2px_2px_0px_#151313]">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="font-['Kodchasan'] font-bold text-2xl text-[#151313] tracking-tight">
                    RGPV All Content<span className="text-[#FF5734]">.</span>
                  </span>
                </div>

                <p className="text-sm text-[#5A5A5A] font-medium leading-relaxed max-w-md">
                  100% toppers handwritten notes, solved unit-wise PYQs, video lectures, and syllabus guides for RGPV B.Tech Computer Science & Engineering (CSE) students.
                </p>

                {/* Developer Credit & Telegram Badges */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="https://t.me/mahigoyal0610"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#151313] hover:bg-[#FF5734] text-white font-bold text-xs sm:text-sm border border-[#151313] shadow-[2px_2px_0px_#FF5734] hover:shadow-[2px_2px_0px_#151313] active:translate-y-0.5 transition-all duration-150"
                  >
                    <Send className="w-4 h-4 text-[#FCCC42]" />
                    <span>Telegram (@mahigoyal0610)</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </a>

                  {/* Developed by Shodasha Badge */}
                  <a
                    href="https://shodasha.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#BE94F5] hover:bg-[#a674ee] text-[#151313] font-heading font-bold text-xs border-2 border-[#151313] shadow-[2px_2px_0px_#151313] active:translate-y-0.5 transition-all duration-150"
                  >
                    <Code className="w-3.5 h-3.5 text-[#151313]" />
                    <span>Developed by Shodasha</span>
                    <ExternalLink className="w-3 h-3 text-[#151313]" />
                  </a>
                </div>
              </div>

              {/* Col 3: Navigation Links */}
              <div>
                <h4 className="font-['Kodchasan'] font-bold text-base text-[#151313] mb-4 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#FF5734]" />
                  Navigation
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-[#5A5A5A]">
                  <li>
                    <button onClick={() => scrollToSection('hero')} className="hover:text-[#FF5734] transition-colors cursor-pointer">
                      Home Overview
                    </button>
                  </li>
                  <li>
                    <button onClick={() => scrollToSection('courses')} className="hover:text-[#FF5734] transition-colors cursor-pointer">
                      Courses & Semesters
                    </button>
                  </li>
                  <li>
                    <button onClick={() => scrollToSection('subjects')} className="hover:text-[#FF5734] transition-colors cursor-pointer">
                      Subjects Library
                    </button>
                  </li>
                  <li>
                    <button onClick={() => scrollToSection('lectures')} className="hover:text-[#FF5734] transition-colors cursor-pointer">
                      Video Lectures
                    </button>
                  </li>
                </ul>
              </div>

              {/* Col 4: Semester Quick Links */}
              <div>
                <h4 className="font-['Kodchasan'] font-bold text-base text-[#151313] mb-4 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#BE94F5]" />
                  Semesters
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-[#5A5A5A]">
                  <li><a href="#subjects" className="hover:text-[#FF5734] transition-colors">1st Year (Sem 1 & 2)</a></li>
                  <li><a href="#subjects" className="hover:text-[#FF5734] transition-colors">2nd Year (Sem 3 & 4)</a></li>
                  <li><a href="#subjects" className="hover:text-[#FF5734] transition-colors">3rd Year (Sem 5 & 6)</a></li>
                  <li><a href="#subjects" className="hover:text-[#FF5734] transition-colors">4th Year (Sem 7 & 8)</a></li>
                </ul>
              </div>

              {/* Col 5: Terms & Developer Credits */}
              <div>
                <h4 className="font-['Kodchasan'] font-bold text-base text-[#151313] mb-4 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#FCCC42]" />
                  Developer & Terms
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-[#5A5A5A]">
                  <li>
                    <a
                      href="https://shodasha.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FF5734] hover:underline font-bold flex items-center gap-1"
                    >
                      <span>Developed by Shodasha ↗</span>
                    </a>
                  </li>
                  <li><span className="hover:text-[#FF5734] cursor-pointer transition-colors">Privacy Policy</span></li>
                  <li><span className="hover:text-[#FF5734] cursor-pointer transition-colors">Terms of Service</span></li>
                  <li><span className="hover:text-[#FF5734] cursor-pointer transition-colors">Telegram Support</span></li>
                </ul>
              </div>
            </div>

            {/* Bottom Copyright Row inside White Container */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-[#5A5A5A]">
              <div className="flex items-center gap-1.5">
                <span>© {new Date().getFullYear()} RGPV All Content. All rights reserved.</span>
              </div>
              <div className="flex items-center gap-2 text-[#151313]">
                <span>Crafted with</span>
                <Heart className="w-3.5 h-3.5 fill-[#FF5734] text-[#FF5734]" />
                <span>by</span>
                <a
                  href="https://shodasha.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline text-[#FF5734] hover:text-[#151313] transition-colors"
                >
                  Shodasha
                </a>
              </div>
            </div>
          </div>

          {/* Inner Divided Container 2 (Reddish/Coral Container: #FF5734 with Centered RGPV Name & Logo) */}
          <div className="bg-[#FF5734] rounded-2xl sm:rounded-3xl border-2 border-[#151313] p-6 sm:p-8 text-center text-white shadow-[4px_4px_0px_#151313] relative overflow-hidden group">
            {/* Background Decorative Pattern Circles */}
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -left-8 -bottom-8 w-24 h-24 bg-[#FCCC42]/20 rounded-full blur-xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center justify-center space-y-3">
              {/* Centered Logo Badge */}
              <div className="w-14 h-14 rounded-2xl bg-[#FFFFFF] border-2 border-[#151313] flex items-center justify-center text-[#151313] shadow-[3px_3px_0px_#151313] transition-transform duration-300 group-hover:scale-105">
                <GraduationCap className="w-8 h-8 text-[#FF5734]" />
              </div>

              {/* RGPV Full University Name in Middle */}
              <h3 className="font-['Kodchasan'] font-bold text-xl sm:text-2xl md:text-3xl text-white tracking-wide uppercase drop-shadow-sm">
                RGPV ALL CONTENT
              </h3>

              {/* Subtitle Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#151313] text-[#FCCC42] text-xs font-bold border border-white/20 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV) B.Tech CSE Notes & Lectures</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
