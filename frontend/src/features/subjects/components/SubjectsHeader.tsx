export function SubjectsHeader() {
  return (
    <div className="flex flex-col items-center text-center mb-10 md:mb-14">
      {/* Badge Pill */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCCC42] border border-[#151313] text-[#151313] text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4 shadow-[2px_2px_0px_#151313]">
        <span className="w-2 h-2 rounded-full bg-[#FF5734] animate-pulse" />
        RGPV ALL CONTENT SUBJECTS
      </div>

      {/* Main Title */}
      <h2 className="font-['Kodchasan'] font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#151313] tracking-tight max-w-4xl leading-[1.15] mb-4">
        Master every <span className="text-[#FF5734]">subject</span> with handwritten notes
      </h2>

      {/* Subtitle Description */}
      <p className="text-base sm:text-lg text-[#5A5A5A] max-w-2xl font-normal leading-relaxed">
        Unit-wise handwritten notes, key PYQ solutions, and video lecture series tailored specifically for RGPV B.Tech Computer Science & Engineering students on RGPV All Content.
      </p>
    </div>
  );
}
