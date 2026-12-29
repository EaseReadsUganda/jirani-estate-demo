import { ArrowUpRight, Mail, RotateCcw } from 'lucide-react';
import { BUSINESS, Listing } from '../data/jiraniData';
import { PropertyImage } from './PropertyImage';

interface FeaturedHomesSectionProps {
  listings: Listing[];
  hasActiveFilters: boolean;
  activeFilterSummary: string;
  onResetFilters: () => void;
  onSelectListing: (listing: Listing) => void;
}

export function FeaturedHomesSection({
  listings,
  hasActiveFilters,
  activeFilterSummary,
  onResetFilters,
  onSelectListing,
}: FeaturedHomesSectionProps) {
  return (
    <section id="featured-listings" className="w-full">
      <div className="bg-[#F4F5F6] rounded-[28px] sm:rounded-[36px] px-4 sm:px-8 lg:px-10 py-10 sm:py-14">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div>
            <h2
              className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#111111]"
              style={{ textWrap: 'balance' }}
            >
              Featured Plots &amp; Listings
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-2.5 max-w-[500px] leading-relaxed">
              Real pricing examples from {BUSINESS.legalName} alongside illustrative
              listings across Kinyerezi and Dar es Salaam.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 min-h-[42px] text-xs sm:text-sm font-medium text-neutral-700 hover:text-neutral-950 bg-white border border-neutral-200 px-4 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear filters</span>
              </button>
            )}
            <a
              href={`${BUSINESS.mailto}?subject=${encodeURIComponent(
                'Property Enquiry — Jirani Estate & Construction Company Ltd'
              )}`}
              className="inline-flex items-center justify-center min-h-[42px] bg-[#16E616] hover:bg-[#12cf12] active:scale-[0.98] text-[#0A0A0A] font-medium text-xs sm:text-sm px-6 py-2.5 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
            >
              Enquire by Email
            </a>
          </div>
        </div>

        {/* Active Filter Context Bar */}
        {hasActiveFilters && (
          <div className="mb-7 flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-neutral-200/80 text-xs sm:text-sm text-neutral-600">
            <span>
              Showing <strong className="text-neutral-950 tabular-nums">{listings.length}</strong>{' '}
              {listings.length === 1 ? 'listing' : 'listings'} for {activeFilterSummary}
            </span>
          </div>
        )}

        {/* Listings Grid */}
        {listings.length === 0 ? (
          <div className="bg-white rounded-[24px] p-8 sm:p-14 text-center max-w-lg mx-auto my-6">
            <h3 className="font-display text-xl font-medium text-[#111111]">
              No matching listings found
            </h3>
            <p className="text-sm text-neutral-500 mt-2">
              Reset your search filters or email {BUSINESS.email} directly to ask about
              current plots and properties in Dar es Salaam.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="min-h-[44px] bg-[#16E616] hover:bg-[#12cf12] text-[#0A0A0A] font-medium text-sm px-6 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                Reset filters
              </button>
              <a
                href={BUSINESS.mailto}
                className="inline-flex items-center justify-center min-h-[44px] bg-[#0A0A0A] text-white font-medium text-sm px-6 py-2.5 rounded-full transition-colors"
              >
                Email Jirani Estate
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-9 sm:gap-y-10">
            {listings.map((listing) => {
              const enquireHref = `${BUSINESS.mailto}?subject=${encodeURIComponent(
                listing.mailtoSubject
              )}`;

              return (
                <article
                  key={listing.id}
                  className="group flex flex-col rounded-[24px]"
                >
                  {/* Photo Container with Top-Left Factual Label & Sculpted Bottom-Right Cutout Button */}
                  <div
                    onClick={() => onSelectListing(listing)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectListing(listing);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`View details for ${listing.title} (${listing.badge})`}
                    className="relative aspect-[4/3.6] rounded-[22px] overflow-hidden bg-neutral-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16E616]"
                  >
                    <PropertyImage
                      src={listing.image}
                      alt={`${listing.title} — ${listing.location}`}
                      className={`w-full h-full object-cover ${listing.imagePosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-105`}
                    />

                    {/* Clear Top-Left Badge: Real example vs Illustrative listing */}
                    <span
                      className={`absolute top-3.5 left-3.5 backdrop-blur-sm text-[11px] font-medium px-3 py-1 rounded-full shadow-sm ${
                        listing.isRealExample
                          ? 'bg-[#0A0A0A]/90 text-white'
                          : 'bg-white/92 text-[#111111]'
                      }`}
                    >
                      {listing.badge}
                    </span>

                    {/* Sculpted Bottom-Right Inverted-Corner Cutout + Circular Arrow Action */}
                    <div className="absolute bottom-0 right-0 bg-[#F4F5F6] pt-2.5 pl-2.5 rounded-tl-[26px]">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 22 22"
                        className="absolute bottom-full right-0 w-[22px] h-[22px] text-[#F4F5F6] pointer-events-none"
                      >
                        <path
                          d="M22 0 L22 22 L0 22 A22 22 0 0 0 22 0 Z"
                          fill="currentColor"
                        />
                      </svg>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 22 22"
                        className="absolute bottom-0 right-full w-[22px] h-[22px] text-[#F4F5F6] pointer-events-none"
                      >
                        <path
                          d="M22 0 L22 22 L0 22 A22 22 0 0 0 22 0 Z"
                          fill="currentColor"
                        />
                      </svg>

                      <span
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm ${
                          listing.highlightAction
                            ? 'bg-[#16E616] text-[#0A0A0A] group-hover:bg-[#12cf12]'
                            : 'bg-white text-[#111111] group-hover:bg-[#16E616] group-hover:text-[#0A0A0A]'
                        }`}
                      >
                        <ArrowUpRight
                          className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={2}
                        />
                      </span>
                    </div>
                  </div>

                  {/* Card Copy Details */}
                  <div className="pt-3.5 px-0.5 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-500">
                      {listing.summaryMeta.map((meta, idx) => (
                        <span key={meta} className="inline-flex items-center gap-2">
                          {idx > 0 && (
                            <span className="text-neutral-300" aria-hidden="true">
                              |
                            </span>
                          )}
                          <span>{meta}</span>
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectListing(listing)}
                      className="text-left font-display text-lg sm:text-[20px] font-medium text-[#111111] tracking-[-0.015em] mt-1.5 hover:text-neutral-700 transition-colors cursor-pointer"
                    >
                      {listing.title}
                    </button>

                    <p className="text-xs sm:text-[13px] text-neutral-500 mt-1.5 leading-relaxed">
                      {listing.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-neutral-200/70 flex items-center justify-between gap-3">
                      <p className="text-sm font-medium text-[#111111] tabular-nums">
                        <span className="font-semibold">{listing.priceDisplay}</span>
                      </p>

                      <a
                        href={enquireHref}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#0A0A0A] hover:bg-[#16E616] text-white hover:text-[#0A0A0A] text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
