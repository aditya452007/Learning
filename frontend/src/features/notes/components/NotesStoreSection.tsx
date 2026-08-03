import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Sparkles, Send, ShieldCheck, Zap, BookOpen, Layers } from 'lucide-react';
import { PRICING_BUNDLES, FAQ_ITEMS } from '../data/pricingData';
import { PricingCard } from './PricingCard';
import { FAQAccordion } from './FAQAccordion';

interface NotesStoreSectionProps {
  onOpenPreviewer?: () => void;
}

export const NotesStoreSection = ({ onOpenPreviewer }: NotesStoreSectionProps) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredBundles = PRICING_BUNDLES.filter((bundle) => {
    if (activeCategory === 'all') return true;
    return bundle.yearCategory === activeCategory;
  });

  const categories = [
    { id: 'all', label: 'All Bundles' },
    { id: '2nd-year', label: '2nd Year CSE (Sem 3-4)' },
    { id: '3rd-year', label: '3rd Year CSE (Sem 5-6)' },
    { id: '1st-year', label: '1st Year Foundation' },
    { id: '4th-year', label: '4th Year Electives' },
    { id: 'all-access', label: '★ All-Access Pass' },
  ];

  return (
    <section
      id="notes-store"
      className="relative py-16 sm:py-24 bg-[#F7F7F5] border-t-2 border-[#151313] selection:bg-[#BE94F5] selection:text-[#151313]"
    >
      <div className="w-full max-w-[1340px] mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#BE94F5] text-[#151313] border-2 border-[#151313] text-xs font-heading font-bold shadow-[2px_2px_0px_#151313]">
            <Sparkles className="w-3.5 h-3.5 fill-[#151313]" />
            <span>RGPV CSE NOTES CATALOG & PRICING</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#151313] tracking-tight leading-tight">
            Get complete <span className="text-[#FF5734]">handwritten notes</span> & PYQ bundles
          </h2>

          <p className="text-base sm:text-lg text-[#5A5A5A] font-body leading-relaxed">
            Units 1 to 5 crafted by RGPV toppers. Free Unit 1 PDF preview for every subject, 
            full semester bundles delivered instantly via Telegram.
          </p>

          {/* Category Filter Tabs */}
          <div className="pt-4 flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full font-heading font-bold text-xs sm:text-sm border-2 border-[#151313] transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#151313] text-white shadow-[3px_3px_0px_#FF5734]'
                    : 'bg-white text-[#151313] hover:bg-gray-100 shadow-[2px_2px_0px_#151313]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredBundles.map((bundle) => (
              <PricingCard
                key={bundle.id}
                bundle={bundle}
                onPreviewUnit1={onOpenPreviewer}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Interactive Highlight Banner with Doodle Placeholder */}
        <div className="relative rounded-3xl bg-[#FCCC42] border-2 border-[#151313] p-8 sm:p-12 shadow-[6px_6px_0px_#151313] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-heading font-bold bg-[#151313] text-white border border-[#151313] inline-flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#FCCC42]" />
                100% RGPV SYLLABUS GUARANTEE
              </span>

              <h3 className="text-2xl sm:text-4xl font-extrabold font-heading text-[#151313] leading-tight">
                Upgrade your exam prep with <span className="underline decoration-[#FF5734] decoration-4">FREE Unit 1 Notes</span>
              </h3>

              <p className="text-base text-[#151313]/90 font-body leading-relaxed max-w-2xl">
                Don't buy blindly! Test the handwriting quality, diagram clarity, and solved 
                RGPV PYQs right now using our interactive 2-page handwritten notebook viewer.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={onOpenPreviewer}
                  className="px-6 py-3.5 rounded-full font-heading font-bold text-sm bg-[#151313] hover:bg-gray-800 text-white border-2 border-[#151313] shadow-[3px_3px_0px_#FFFFFF] active:translate-x-[1px] active:translate-y-[1px] transition-all flex items-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#FCCC42]" />
                  <span>Launch Free Unit 1 Previewer</span>
                </button>

                <a
                  href="https://t.me/mahigoyal0610"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full font-heading font-bold text-sm bg-white hover:bg-gray-100 text-[#151313] border-2 border-[#151313] shadow-[3px_3px_0px_#151313] active:translate-x-[1px] active:translate-y-[1px] transition-all flex items-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#FF5734]" />
                  <span>Ask Questions on Telegram</span>
                </a>
              </div>
            </div>

            {/* Right Side: Doodle Placeholder Box */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-full max-w-[280px] sm:max-w-[320px] aspect-square rounded-2xl bg-[#BE94F5] border-2 border-dashed border-[#151313] p-6 flex flex-col items-center justify-center text-center shadow-[4px_4px_0px_#151313] relative group">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-[#151313] flex items-center justify-center mb-3">
                  <Layers className="w-8 h-8 text-[#FF5734]" />
                </div>
                <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#151313] bg-white px-3 py-1 rounded-full border border-[#151313] mb-1">
                  Doodle Placeholder
                </span>
                <p className="text-xs text-[#151313]/80 font-body">
                  [ Insert Vector SVG Illustration / Hand-Drawn Annotation Here ]
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Trust Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border-2 border-[#151313] shadow-[3px_3px_0px_#151313] space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#BE94F5] border border-[#151313] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#151313]" />
            </div>
            <h4 className="font-heading font-bold text-base text-[#151313]">100% RGPV Syllabus Match</h4>
            <p className="text-xs text-[#5A5A5A] font-body">
              Structured according to official university syllabus schemes (Units 1 to 5).
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border-2 border-[#151313] shadow-[3px_3px_0px_#151313] space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#FCCC42] border border-[#151313] flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#151313]" />
            </div>
            <h4 className="font-heading font-bold text-base text-[#151313]">Instant Telegram Delivery</h4>
            <p className="text-xs text-[#5A5A5A] font-body">
              Receive high-resolution DRM-free PDF files directly in your Telegram chat within 2 minutes.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border-2 border-[#151313] shadow-[3px_3px_0px_#151313] space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#FF5734] border border-[#151313] flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-heading font-bold text-base text-[#151313]">92% PYQ Repeat Rate</h4>
            <p className="text-xs text-[#5A5A5A] font-body">
              Integrated 10-year solved previous year question answers to maximize exam marks.
            </p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="space-y-8 pt-6 max-w-4xl mx-auto">
          <div className="text-center space-y-2">
            <h3 className="text-2xl sm:text-4xl font-bold font-heading text-[#151313]">
              Frequently Asked <span className="text-[#FF5734]">Questions</span>
            </h3>
            <p className="text-sm text-[#5A5A5A] font-body">
              Everything you need to know about buying notes and downloading PDFs.
            </p>
          </div>

          <FAQAccordion items={FAQ_ITEMS} />
        </div>
      </div>
    </section>
  );
};
