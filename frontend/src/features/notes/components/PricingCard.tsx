import { motion } from 'motion/react';
import { Check, Sparkles, Send, BookOpen } from 'lucide-react';
import type { PricingBundle } from '../data/pricingData';

interface PricingCardProps {
  bundle: PricingBundle;
  onPreviewUnit1?: () => void;
}

export const PricingCard = ({ bundle, onPreviewUnit1 }: PricingCardProps) => {
  const telegramUrl = `https://t.me/mahigoyal0610?text=${encodeURIComponent(bundle.telegramMessage)}`;

  return (
    <motion.div
      whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
      className={`relative rounded-3xl bg-white border-2 border-[#151313] p-6 sm:p-8 flex flex-col justify-between shadow-[4px_4px_0px_#151313] hover:shadow-[8px_8px_0px_#151313] transition-all duration-200 ${
        bundle.popular ? 'ring-2 ring-[#FF5734] ring-offset-2' : ''
      }`}
    >
      {/* Popular / Feature Badge */}
      {bundle.badgeText && (
        <div className="absolute -top-4 right-6">
          <span
            className="px-4 py-1.5 rounded-full text-xs font-bold font-heading text-[#151313] border-2 border-[#151313] uppercase tracking-wider shadow-[2px_2px_0px_#151313] inline-flex items-center gap-1.5"
            style={{ backgroundColor: bundle.badgeBgColor || '#FCCC42' }}
          >
            <Sparkles className="w-3.5 h-3.5 fill-[#151313]" />
            {bundle.badgeText}
          </span>
        </div>
      )}

      {/* Header Info */}
      <div className="space-y-4">
        <div className="space-y-1">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#F7F7F5] border border-[#151313] text-[#5A5A5A]">
            {bundle.subjectsCount} Subjects • Full 5-Unit Access
          </span>
          <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#151313] tracking-tight pt-1">
            {bundle.title}
          </h3>
          <p className="text-sm text-[#5A5A5A] font-body">
            {bundle.subtitle}
          </p>
        </div>

        {/* Pricing Block */}
        <div className="flex items-baseline gap-3 py-3 border-y border-dashed border-gray-200">
          <span className="text-4xl sm:text-5xl font-extrabold font-heading text-[#151313]">
            ₹{bundle.price}
          </span>
          <span className="text-lg text-gray-400 line-through font-body">
            ₹{bundle.originalPrice}
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#BE94F5]/30 text-[#151313] border border-[#151313]">
            Save {Math.round(((bundle.originalPrice - bundle.price) / bundle.originalPrice) * 100)}%
          </span>
        </div>

        {/* Included Subjects Pills */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-[#151313] uppercase tracking-wider">
            Included RGPV Subjects:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {bundle.includedSubjects.map((sub, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-[#F7F7F5] border border-gray-300 text-[#151313]"
              >
                {sub}
              </span>
            ))}
          </div>
        </div>

        {/* Features List */}
        <div className="space-y-2.5 pt-2">
          <p className="text-xs font-bold text-[#151313] uppercase tracking-wider">
            What You Get:
          </p>
          <ul className="space-y-2 text-sm text-[#151313] font-body">
            {bundle.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 p-0.5 rounded-full bg-[#BE94F5] text-[#151313] border border-[#151313] shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 pt-4 space-y-3">
        {/* Telegram Direct Buy Button */}
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-6 rounded-full font-heading font-bold text-sm bg-[#FF5734] hover:bg-[#e04827] text-white border-2 border-[#151313] shadow-[3px_3px_0px_#151313] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center gap-2 group"
        >
          <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          <span>Buy via Telegram (₹{bundle.price})</span>
        </a>

        {/* Free Preview Trigger */}
        {onPreviewUnit1 && (
          <button
            onClick={onPreviewUnit1}
            className="w-full py-2.5 px-4 rounded-full font-heading font-medium text-xs bg-[#F7F7F5] hover:bg-gray-100 text-[#151313] border border-[#151313] flex items-center justify-center gap-1.5 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#FF5734]" />
            <span>Sample Free Unit 1 Previewer</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};
