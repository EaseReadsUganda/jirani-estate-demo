import { useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  BUSINESS,
  HERO_IMAGE,
  LOCATION_OPTIONS,
  TYPE_OPTIONS,
} from '../data/jiraniData';
import { PropertyImage } from './PropertyImage';

export type NavSection = 'Listings' | 'Services' | 'Process';

interface HeroSectionProps {
  activeNav: NavSection;
  onNavigateSection: (section: NavSection) => void;
  location: string;
  onLocationChange: (value: string) => void;
  listingType: string;
  onListingTypeChange: (value: string) => void;
  budget: string;
  onBudgetChange: (value: string) => void;
  onSearch: () => void;
}

export function HeroSection({
  activeNav,
  onNavigateSection,
  location,
  onLocationChange,
  listingType,
  onListingTypeChange,
  budget,
  onBudgetChange,
  onSearch,
}: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSectionClick = (section: NavSection) => {
    onNavigateSection(section);
    setMobileMenuOpen(false);
  };

  return (
    <section id="top" className="w-full">
      <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden bg-neutral-900 min-h-[580px] sm:min-h-[640px] lg:min-h-[690px] flex flex-col justify-between">
        {/* Full-bleed Architectural Hero Photograph */}
        <div className="absolute inset-0">
          <PropertyImage
            src={HERO_IMAGE}
            alt="Modern architectural residence showcasing Jirani Estate & Construction Company Ltd"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-black/30" />
        </div>

        {/* Embedded 3-Zone Top Navigation Bar */}
        <header className="relative z-20 flex items-center justify-between gap-3 sm:gap-8 px-4 sm:px-8 lg:px-10 pt-5 sm:pt-7">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg sm:text-2xl font-medium tracking-[-0.02em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16E616] rounded-md"
          >
            {BUSINESS.shortName}
          </a>

          {/* Zone 2: Frosted Center Navigation Capsule (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 bg-white/20 backdrop-blur-md border border-white/20 rounded-full p-1"
          >
            {(['Listings', 'Services', 'Process'] as NavSection[]).map((item) => {
              const isActive = activeNav === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleSectionClick(item)}
                  className={`px-4 lg:px-5 py-1.5 rounded-full text-xs lg:text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16E616] ${
                    isActive
                      ? 'bg-white text-neutral-950 shadow-sm'
                      : 'text-white/95 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item}
                </button>
              );
            })}
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 lg:px-5 py-1.5 rounded-full text-xs lg:text-[13px] font-medium text-white/95 hover:text-white hover:bg-white/10 whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16E616]"
            >
              Instagram
            </a>
            <a
              href={BUSINESS.mailto}
              className="px-4 lg:px-5 py-1.5 rounded-full text-xs lg:text-[13px] font-medium text-white/95 hover:text-white hover:bg-white/10 whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16E616]"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Bright Green Primary CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={BUSINESS.mailto}
              className="bg-[#16E616] hover:bg-[#12cf12] active:scale-[0.98] text-[#0A0A0A] font-medium text-xs sm:text-sm px-4 sm:px-6 py-2.5 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Email Us
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-11 h-11 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16E616]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden relative z-30 mx-4 mt-3 bg-[#0A0A0A]/95 backdrop-blur-xl border border-white/15 rounded-2xl p-2 flex flex-col gap-1 shadow-2xl">
            {(['Listings', 'Services', 'Process'] as NavSection[]).map((item) => {
              const isActive = activeNav === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleSectionClick(item)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#16E616] text-[#0A0A0A]'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  {item}
                </button>
              );
            })}
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/90 hover:bg-white/10 transition-colors"
            >
              Instagram ({BUSINESS.instagramHandle})
            </a>
            <a
              href={BUSINESS.mailto}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-[#16E616] hover:bg-white/10 transition-colors"
            >
              Email: {BUSINESS.email}
            </a>
          </div>
        )}

        {/* Lower Hero Content + Sculpted Cutout Black Search Bar */}
        <div className="relative z-10 mt-auto pt-20 sm:pt-28 lg:pt-36 flex flex-col">
          {/* Headline & Supporting Copy Row */}
          <div className="px-4 sm:px-8 lg:px-10 pb-6 sm:pb-8 lg:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
            <div className="lg:col-span-7">
              <h1
                className="font-display text-[32px] sm:text-[46px] lg:text-[56px] font-medium text-white tracking-[-0.03em] leading-[1.08] max-w-[640px]"
                style={{ textWrap: 'balance' }}
              >
                Find Land &amp; Homes in Dar es Salaam
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-1 flex flex-col lg:items-end gap-3.5">
              <p className="text-sm sm:text-[15px] text-white/90 leading-[1.55] max-w-[390px]">
                Jirani Estate &amp; Construction Company Ltd in Kinyerezi, Dar es Salaam.
                Real estate, land paperwork, survey, architecture, and property management
                in one place.
              </p>

              {/* Direct Tappable Hero Contact & Instagram CTAs */}
              <div className="flex flex-wrap items-center gap-2.5 w-full max-w-[390px]">
                <a
                  href={BUSINESS.mailto}
                  className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-full bg-white text-[#0A0A0A] hover:bg-neutral-100 text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap"
                >
                  {BUSINESS.email}
                </a>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap"
                >
                  Instagram {BUSINESS.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          {/* Desktop Bottom-Right Inverted-Corner White Cutout + Black Search Bar */}
          <div className="flex justify-end px-4 pb-4 sm:px-6 sm:pb-6 lg:p-0">
            <div className="relative w-full lg:w-auto lg:min-w-[660px] xl:min-w-[700px] lg:bg-white lg:pt-3.5 lg:pl-3.5 lg:rounded-tl-[28px]">
              {/* Concave SVG Fillet: Top-Right of Cutout (Desktop only) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 28"
                className="hidden lg:block absolute bottom-full right-0 w-7 h-7 text-white pointer-events-none"
              >
                <path d="M28 0 L28 28 L0 28 A28 28 0 0 0 28 0 Z" fill="currentColor" />
              </svg>

              {/* Concave SVG Fillet: Bottom-Left of Cutout (Desktop only) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 28"
                className="hidden lg:block absolute bottom-0 right-full w-7 h-7 text-white pointer-events-none"
              >
                <path d="M28 0 L28 28 L0 28 A28 28 0 0 0 28 0 Z" fill="currentColor" />
              </svg>

              {/* Black Search Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onSearch();
                }}
                className="bg-[#0A0A0A] text-white rounded-[20px] sm:rounded-[22px] p-4 sm:px-6 sm:py-4 grid grid-cols-1 sm:grid-cols-3 lg:flex lg:items-center gap-4 lg:gap-0 shadow-2xl lg:shadow-none"
              >
                {/* Location Select */}
                <div className="lg:flex-1 lg:pr-5 lg:border-r lg:border-white/15 min-w-0">
                  <label
                    htmlFor="hero-location"
                    className="flex items-center justify-between text-xs font-medium text-white mb-1"
                  >
                    <span>Location</span>
                    <ChevronDown className="w-3.5 h-3.5 text-white/60 shrink-0" />
                  </label>
                  <select
                    id="hero-location"
                    value={location}
                    onChange={(e) => onLocationChange(e.target.value)}
                    className="w-full min-h-[36px] bg-transparent text-xs sm:text-[13px] text-neutral-300 focus:text-white outline-none appearance-none cursor-pointer truncate pr-2"
                  >
                    {LOCATION_OPTIONS.map((loc) => (
                      <option key={loc} value={loc} className="bg-[#111111] text-white">
                        {loc === 'All Locations' ? 'Kinyerezi / Dar es Salaam' : loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Type Select */}
                <div className="lg:flex-1 lg:px-5 lg:border-r lg:border-white/15 min-w-0">
                  <label
                    htmlFor="hero-type"
                    className="flex items-center justify-between text-xs font-medium text-white mb-1"
                  >
                    <span>Type</span>
                    <ChevronDown className="w-3.5 h-3.5 text-white/60 shrink-0" />
                  </label>
                  <select
                    id="hero-type"
                    value={listingType}
                    onChange={(e) => onListingTypeChange(e.target.value)}
                    className="w-full min-h-[36px] bg-transparent text-xs sm:text-[13px] text-neutral-300 focus:text-white outline-none appearance-none cursor-pointer truncate pr-2"
                  >
                    {TYPE_OPTIONS.map((type) => (
                      <option key={type} value={type} className="bg-[#111111] text-white">
                        {type === 'All Types' ? 'Plots & Homes' : type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Budget Select */}
                <div className="lg:flex-1 lg:px-5 min-w-0">
                  <label
                    htmlFor="hero-budget"
                    className="flex items-center justify-between text-xs font-medium text-white mb-1"
                  >
                    <span>Budget</span>
                    <ChevronDown className="w-3.5 h-3.5 text-white/60 shrink-0" />
                  </label>
                  <select
                    id="hero-budget"
                    value={budget}
                    onChange={(e) => onBudgetChange(e.target.value)}
                    className="w-full min-h-[36px] bg-transparent text-xs sm:text-[13px] text-neutral-300 focus:text-white outline-none appearance-none cursor-pointer truncate pr-2 tabular-nums"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        className="bg-[#111111] text-white"
                      >
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Bright Green Circular Search Button */}
                <div className="sm:col-span-3 lg:col-span-1 lg:pl-3 flex justify-end">
                  <button
                    type="submit"
                    aria-label="Search plots and listings"
                    className="w-full sm:w-auto lg:w-12 min-h-[44px] lg:h-12 px-6 lg:px-0 rounded-full bg-[#16E616] hover:bg-[#12cf12] active:scale-[0.97] text-[#0A0A0A] flex items-center justify-center gap-2 font-medium text-sm transition-all duration-200 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Search className="w-5 h-5" strokeWidth={2.2} />
                    <span className="lg:hidden">Search Listings</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
