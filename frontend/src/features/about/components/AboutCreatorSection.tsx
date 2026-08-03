import { Send, Award, CheckCircle2, Layers, PlayCircle } from 'lucide-react';

export const AboutCreatorSection = () => {
  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 bg-[#F7F7F5] border-t-2 border-[#151313] selection:bg-[#BE94F5] selection:text-[#151313]"
    >
      <div className="w-full max-w-[1340px] mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCCC42] text-[#151313] border-2 border-[#151313] text-xs font-heading font-bold shadow-[2px_2px_0px_#151313]">
            <Award className="w-3.5 h-3.5 fill-[#151313]" />
            <span>ABOUT THE CREATOR & YOUTUBE HUB</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#151313] tracking-tight leading-tight">
            Crafted by an RGPV CSE topper for <span className="text-[#FF5734]">students like you</span>
          </h2>

          <p className="text-base sm:text-lg text-[#5A5A5A] font-body leading-relaxed">
            Personal story, RGPV exam valuation secrets, and YouTube lecture series trusted by over 15,000+ engineering students across Madhya Pradesh.
          </p>
        </div>

        {/* Story & YouTube Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Main Card: Creator Story */}
          <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-[#151313] p-8 sm:p-10 shadow-[6px_6px_0px_#151313] flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#FF5734] border-2 border-[#151313] flex items-center justify-center text-white font-heading font-bold text-xl shadow-[2px_2px_0px_#151313]">
                  MG
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-[#151313]">Mahi Goyal</h3>
                  <p className="text-xs text-[#5A5A5A] font-mono">RGPV CSE Topper & Educational Educator</p>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#151313] font-body leading-relaxed">
                <p>
                  "When I was in my 2nd Year B.Tech CSE at RGPV, I struggled to find crisp, unit-wise notes that matched the exact valuation rules of university exams. Generic textbooks had 600 pages, while exam papers repeated the same 10-year PYQ patterns."
                </p>
                <p>
                  "I decided to write handwritten notes for every single subject (Data Structures, OS, DBMS, TOC, Networks) with clear vector diagrams, red margin highlights, and solved PYQ boxes. These exact notes helped me score top grades — and now they're helping thousands of RGPV students."
                </p>
              </div>

              {/* RGPV Exam Tips Bullet Points */}
              <div className="p-5 rounded-2xl bg-[#F7F7F5] border-2 border-[#151313] space-y-3">
                <h4 className="font-heading font-bold text-sm text-[#151313] uppercase tracking-wider">
                  Why these notes score higher in RGPV evaluations:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#151313]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF5734]" />
                    <span>Exact RGPV 5-Unit Scheme Match</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF5734]" />
                    <span>Step-by-Step Solved 10-Yr PYQs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF5734]" />
                    <span>Clean Hand-Drawn Diagrams</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FF5734]" />
                    <span>Formula Cheat Sheets & Proofs</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-dashed border-gray-200">
              <a
                href="https://t.me/mahigoyal0610"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full font-heading font-bold text-xs sm:text-sm bg-[#FF5734] hover:bg-[#e04827] text-white border-2 border-[#151313] shadow-[3px_3px_0px_#151313] active:translate-x-[1px] active:translate-y-[1px] transition-all flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Join Telegram Channel (@mahigoyal0610)</span>
              </a>
            </div>
          </div>

          {/* Right Column: YouTube Integration & Stats */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* YouTube Channel Stats Box */}
            <div className="bg-[#BE94F5] rounded-3xl border-2 border-[#151313] p-8 shadow-[6px_6px_0px_#151313] space-y-6">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-white border-2 border-[#151313] shadow-[2px_2px_0px_#151313]">
                  <PlayCircle className="w-7 h-7 text-[#FF0000]" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-heading font-bold bg-white text-[#151313] border border-[#151313]">
                  OFFICIAL CHANNEL
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-bold font-heading text-[#151313]">
                  YouTube Video Lectures
                </h3>
                <p className="text-xs text-[#151313]/80 font-body">
                  Free unit-by-unit video series explaining difficult CSE concepts step-by-step.
                </p>
              </div>

              {/* YouTube Channel Quick Stats */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-2xl bg-white border-2 border-[#151313] text-center space-y-0.5 shadow-[2px_2px_0px_#151313]">
                  <span className="text-2xl sm:text-3xl font-extrabold font-heading text-[#151313] block">
                    180k+
                  </span>
                  <span className="text-[11px] font-mono text-[#5A5A5A] uppercase tracking-wider">
                    Total Views
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-white border-2 border-[#151313] text-center space-y-0.5 shadow-[2px_2px_0px_#151313]">
                  <span className="text-2xl sm:text-3xl font-extrabold font-heading text-[#FF5734] block">
                    15k+
                  </span>
                  <span className="text-[11px] font-mono text-[#5A5A5A] uppercase tracking-wider">
                    Students Reach
                  </span>
                </div>
              </div>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full font-heading font-bold text-xs sm:text-sm bg-white hover:bg-gray-100 text-[#151313] border-2 border-[#151313] shadow-[3px_3px_0px_#151313] active:translate-x-[1px] active:translate-y-[1px] transition-all flex items-center justify-center gap-2"
              >
                <PlayCircle className="w-4 h-4 text-[#FF0000]" />
                <span>Subscribe on YouTube</span>
              </a>
            </div>

            {/* Doodle Placeholder Slot */}
            <div className="rounded-3xl bg-[#FCCC42] border-2 border-dashed border-[#151313] p-6 shadow-[4px_4px_0px_#151313] flex flex-col items-center justify-center text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#151313] flex items-center justify-center text-[#151313]">
                <Layers className="w-6 h-6 text-[#FF5734]" />
              </div>
              <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#151313] bg-white px-3 py-0.5 rounded-full border border-[#151313]">
                Doodle Placeholder
              </span>
              <p className="text-xs text-[#151313]/80 font-body">
                [ Insert Vector SVG Illustration / Hand-Drawn Doodle Here ]
              </p>
            </div>
          </div>
        </div>

        {/* Platform Stat Counters Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white border-2 border-[#151313] shadow-[3px_3px_0px_#151313] space-y-1 text-center">
            <span className="text-3xl sm:text-4xl font-extrabold font-heading text-[#FF5734] block">40+</span>
            <span className="text-xs font-mono font-semibold text-[#5A5A5A] uppercase">RGPV Subjects Covered</span>
          </div>

          <div className="p-6 rounded-2xl bg-white border-2 border-[#151313] shadow-[3px_3px_0px_#151313] space-y-1 text-center">
            <span className="text-3xl sm:text-4xl font-extrabold font-heading text-[#BE94F5] block">120+</span>
            <span className="text-xs font-mono font-semibold text-[#5A5A5A] uppercase">Units Handwritten Notes</span>
          </div>

          <div className="p-6 rounded-2xl bg-white border-2 border-[#151313] shadow-[3px_3px_0px_#151313] space-y-1 text-center">
            <span className="text-3xl sm:text-4xl font-extrabold font-heading text-[#FCCC42] block">92%</span>
            <span className="text-xs font-mono font-semibold text-[#5A5A5A] uppercase">PYQ Repeat Score</span>
          </div>

          <div className="p-6 rounded-2xl bg-white border-2 border-[#151313] shadow-[3px_3px_0px_#151313] space-y-1 text-center">
            <span className="text-3xl sm:text-4xl font-extrabold font-heading text-[#151313] block">5.0 ★</span>
            <span className="text-xs font-mono font-semibold text-[#5A5A5A] uppercase">Student Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  );
};
