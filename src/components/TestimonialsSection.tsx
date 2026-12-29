import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PROCESS_BG_IMAGE, PROCESS_STEPS } from '../data/jiraniData';
import { PropertyImage } from './PropertyImage';

export function TestimonialsSection() {
  const [pageIndex, setPageIndex] = useState(0);
  const totalPages = Math.ceil(PROCESS_STEPS.length / 2);

  const handlePrev = () => {
    setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setPageIndex((prev) => (prev + 1) % totalPages);
  };

  const visibleSteps = PROCESS_STEPS.slice(pageIndex * 2, pageIndex * 2 + 2);

  return (
    <section id="process" className="mt-6 sm:mt-8 w-full">
      <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden min-h-[480px] sm:min-h-[540px] py-12 sm:py-16 px-4 sm:px-14 lg:px-20 flex flex-col justify-center">
        {/* Full-bleed Architectural Photo Backdrop */}
        <div className="absolute inset-0">
          <PropertyImage
            src={PROCESS_BG_IMAGE}
            alt="Architectural timber and glass home backdrop"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/65" />
        </div>

        {/* Left Edge White Semicircular Notch + Bright Green Carousel Arrow (Desktop/Tablet) */}
        <div className="hidden sm:flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white py-3 pr-3 pl-2 rounded-r-full shadow-md">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous process steps"
            className="w-9 h-9 rounded-full bg-[#16E616] hover:bg-[#12cf12] active:scale-95 text-[#0A0A0A] flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>

        {/* Right Edge White Semicircular Notch + Bright Green Carousel Arrow (Desktop/Tablet) */}
        <div className="hidden sm:flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white py-3 pl-3 pr-2 rounded-l-full shadow-md">
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next process steps"
            className="w-9 h-9 rounded-full bg-[#16E616] hover:bg-[#12cf12] active:scale-95 text-[#0A0A0A] flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>

        {/* Header */}
        <div className="relative z-10 text-center max-w-xl mx-auto">
          <h2
            className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-white"
            style={{ textWrap: 'balance' }}
          >
            How Jirani Estate Supports You
          </h2>
          <p className="text-xs sm:text-sm text-white/85 mt-2.5 leading-relaxed">
            Clear process steps covering land paperwork, survey, architecture, and
            property management across Kinyerezi and Dar es Salaam.
          </p>
        </div>

        {/* Two-Column Crisp White Process Cards */}
        <div className="relative z-10 mt-9 sm:mt-11 max-w-[920px] mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {visibleSteps.map((step) => (
            <div
              key={step.id}
              className="bg-white rounded-[22px] p-6 sm:p-8 flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.22)]"
            >
              <div>
                <h3 className="font-display text-[17px] sm:text-lg font-semibold text-[#111111] tracking-[-0.015em] leading-snug">
                  {step.headline}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-neutral-600 mt-3 leading-[1.65]">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-11 h-11 rounded-xl bg-[#0A0A0A] text-[#16E616] flex items-center justify-center font-display text-sm font-semibold shrink-0 tabular-nums"
                    aria-hidden="true"
                  >
                    {step.stepNumber}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#111111] truncate">
                      {step.service}
                    </p>
                    <p className="text-xs text-neutral-500 truncate">
                      Step {step.stepNumber} of 04 · Dar es Salaam
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="font-display text-4xl font-bold text-neutral-100 leading-none select-none tabular-nums shrink-0"
                >
                  {step.stepNumber}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Step Indicator Controls (All screens, prominent touch targets on mobile) */}
        <div className="relative z-10 mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous process steps"
            className="sm:hidden w-11 h-11 rounded-full bg-[#16E616] text-[#0A0A0A] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
          </button>

          <div className="flex items-center gap-2 bg-black/45 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs text-white/90 tabular-nums">
            <button
              type="button"
              onClick={() => setPageIndex(0)}
              className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                pageIndex === 0 ? 'bg-[#16E616] text-[#0A0A0A] font-medium' : 'text-white/80'
              }`}
            >
              Steps 01–02
            </button>
            <button
              type="button"
              onClick={() => setPageIndex(1)}
              className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                pageIndex === 1 ? 'bg-[#16E616] text-[#0A0A0A] font-medium' : 'text-white/80'
              }`}
            >
              Steps 03–04
            </button>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next process steps"
            className="sm:hidden w-11 h-11 rounded-full bg-[#16E616] text-[#0A0A0A] flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </section>
  );
}
