import { ArrowUpRight } from 'lucide-react';
import { FACTUAL_STATS, HELPING_IMAGE, SERVICES } from '../data/jiraniData';
import { PropertyImage } from './PropertyImage';

interface HelpingSectionProps {
  onExploreListings: () => void;
}

export function HelpingSection({ onExploreListings }: HelpingSectionProps) {
  return (
    <section id="services" className="py-16 sm:py-24 lg:py-28 px-2 sm:px-6 lg:px-10">
      {/* Centered Editorial Section Heading */}
      <div className="max-w-2xl mx-auto text-center">
        <h2
          className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.025em] leading-[1.15] text-[#111111]"
          style={{ textWrap: 'balance' }}
        >
          Helping you buy land, build, and manage property in Dar es Salaam
        </h2>
      </div>

      {/* Asymmetric 3-Column Showcase Composition */}
      <div className="mt-12 sm:mt-16 max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* Left Column: 5 Services Card + Real Estate & Land Paperwork */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-8 lg:gap-16 order-2 lg:order-1">
          <div className="flex justify-start lg:justify-end lg:pr-6">
            <div className="bg-white border border-neutral-100 shadow-[0_12px_36px_rgba(0,0,0,0.05)] rounded-[20px] px-7 py-6 text-center min-w-[148px]">
              <div className="font-display text-[42px] leading-none font-semibold text-[#16E616] tabular-nums">
                5
              </div>
              <p className="text-xs font-medium text-neutral-700 mt-2 leading-snug">
                Integrated
                <br />
                Services
              </p>
            </div>
          </div>

          <div className="max-w-[270px]">
            <h3 className="font-display text-xl font-medium text-[#111111] tracking-[-0.015em] leading-snug">
              Real Estate &amp;
              <br />
              Land Paperwork
            </h3>
            <p className="text-sm text-neutral-500 mt-2.5 leading-relaxed">
              Plot and parcel opportunities across Dar es Salaam backed by structured
              land paperwork support.
            </p>
          </div>
        </div>

        {/* Center Column: Architectural Photo + Overlapping Bright Green Card */}
        <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center">
          <div className="relative w-full max-w-[380px] lg:max-w-none pb-6 sm:pb-0">
            <div className="aspect-[4/4.3] rounded-[28px] overflow-hidden bg-neutral-100 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
              <PropertyImage
                src={HELPING_IMAGE}
                alt="Architectural home design and land development example"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Bright Green Callout Card Overlapping Bottom-Right */}
            <button
              type="button"
              onClick={onExploreListings}
              className="group text-left absolute bottom-0 right-2 sm:-right-7 lg:-right-10 sm:bottom-6 bg-[#16E616] hover:bg-[#12cf12] rounded-[22px] p-5 w-[195px] sm:w-[210px] shadow-[0_18px_40px_rgba(22,230,22,0.22)] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
            >
              <p className="font-display text-[17px] font-medium text-[#0A0A0A] leading-[1.22] tracking-[-0.015em]">
                Kinyerezi,
                <br />
                Dar es Salaam
                <br />
                Real Estate
                <br />
                &amp; Build.
              </p>
              <div className="mt-4 flex justify-end">
                <span className="w-9 h-9 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Right Column: Survey, Architecture & Property Management */}
        <div className="lg:col-span-4 order-3 flex lg:justify-end lg:self-start lg:pt-8">
          <div className="max-w-[270px]">
            <h3 className="font-display text-xl font-medium text-[#111111] tracking-[-0.015em] leading-snug">
              Survey, Architecture
              <br />
              &amp; Management
            </h3>
            <p className="text-sm text-neutral-500 mt-2.5 leading-relaxed">
              Boundary survey, architectural planning, and ongoing property management
              delivered from Kinyerezi, Dar es Salaam.
            </p>
          </div>
        </div>
      </div>

      {/* Explicit 5 Services Hairline Row */}
      <div className="mt-14 sm:mt-20 max-w-[1140px] mx-auto border-t border-b border-neutral-200/80 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {SERVICES.map((service) => (
          <div key={service.number} className="min-w-0">
            <span className="text-xs font-medium text-neutral-400 tabular-nums">
              {service.number}.
            </span>
            <h3 className="font-display text-base font-medium text-[#111111] mt-1">
              {service.name}
            </h3>
            <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
              {service.summary}
            </p>
          </div>
        ))}
      </div>

      {/* Fact-Only Stats Strip: 23K Instagram Followers, 2,400+ Instagram Posts, 5 Core Services */}
      <div className="mt-12 sm:mt-16 max-w-[980px] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-y-7 gap-x-6">
        {FACTUAL_STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center justify-start sm:justify-center gap-2.5"
          >
            <div className="font-display text-[40px] sm:text-[48px] xl:text-[54px] leading-none font-medium tracking-[-0.03em] text-[#C8CCD0] tabular-nums inline-flex items-start shrink-0">
              <span>{stat.value}</span>
              {stat.showPlus && (
                <span className="text-[#16E616] text-xl sm:text-2xl font-bold ml-0.5 -mt-0.5">
                  +
                </span>
              )}
            </div>
            <span className="bg-[#0A0A0A] text-white text-[11px] font-medium px-3 py-1 rounded-full whitespace-nowrap shrink-0">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
