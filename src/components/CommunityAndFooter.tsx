import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { BUSINESS, SERVICES } from '../data/jiraniData';
import { NavSection } from './HeroSection';

interface CommunityAndFooterProps {
  onNavigateSection: (section: NavSection) => void;
  onFilterListingType: (type: string) => void;
}

export function CommunityAndFooter({
  onNavigateSection,
  onFilterListingType,
}: CommunityAndFooterProps) {
  return (
    <>
      {/* Giant JOIN OUR COMMUNITY Section linking Instagram @jirani_estate_company */}
      <section className="py-12 sm:py-16 lg:py-20 px-1 sm:px-3">
        <a
          href={BUSINESS.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Join our community on Instagram ${BUSINESS.instagramHandle}`}
          className="group block select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16E616] rounded-3xl"
        >
          <div className="flex items-center justify-between gap-3 sm:gap-6">
            <span className="font-display font-bold tracking-[-0.045em] leading-[0.92] text-[#262626] text-[clamp(2.45rem,11.2vw,9.2rem)] whitespace-nowrap">
              JOIN OUR
            </span>
            <span className="bg-[#16E616] group-hover:bg-[#12cf12] text-[#0A0A0A] rounded-[16px] sm:rounded-[24px] lg:rounded-[28px] w-[clamp(3.1rem,11.2vw,9.5rem)] h-[clamp(2.5rem,8.4vw,6.8rem)] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-[1.03]">
              <ArrowUpRight
                className="w-[clamp(1.4rem,4.4vw,3.5rem)] h-[clamp(1.4rem,4.4vw,3.5rem)] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={2.2}
              />
            </span>
          </div>
          <div className="font-display font-bold tracking-[-0.045em] leading-[0.94] text-[#262626] text-[clamp(2.45rem,11.2vw,9.2rem)] mt-1 sm:mt-2 whitespace-nowrap">
            COMMUNITY
          </div>
          <p className="mt-4 text-xs sm:text-sm text-neutral-500 group-hover:text-[#111111] transition-colors">
            Follow <span className="font-medium text-[#111111]">{BUSINESS.instagramHandle}</span>{' '}
            on Instagram · 23K followers · 2,400+ posts
          </p>
        </a>
      </section>

      {/* Deep Black Rounded Footer */}
      <footer className="bg-[#0A0A0A] text-white rounded-[28px] sm:rounded-[32px] px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="font-display text-2xl font-medium tracking-[-0.02em] text-white inline-block"
            >
              {BUSINESS.shortName}
            </a>
            <p className="text-xs sm:text-[13px] font-medium text-white/90 mt-3 leading-relaxed">
              {BUSINESS.legalName}
            </p>
            <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#16E616] shrink-0 mt-0.5" />
              <span>{BUSINESS.location}</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-medium text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <a href="#top" className="hover:text-white transition-colors inline-block py-0.5">
                  Home
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('Listings')}
                  className="hover:text-white transition-colors cursor-pointer py-0.5"
                >
                  Featured Listings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('Services')}
                  className="hover:text-white transition-colors cursor-pointer py-0.5"
                >
                  Our 5 Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('Process')}
                  className="hover:text-white transition-colors cursor-pointer py-0.5"
                >
                  How We Work
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-medium text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              {SERVICES.map((service) => (
                <li key={service.name}>
                  <button
                    type="button"
                    onClick={() => {
                      if (service.name === 'Architecture') {
                        onFilterListingType('Architecture & Build');
                      } else if (service.name === 'Real estate') {
                        onFilterListingType('All Types');
                      } else {
                        onNavigateSection('Process');
                      }
                    }}
                    className="hover:text-white transition-colors cursor-pointer py-0.5"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-medium text-white mb-4">
              Contact Us
            </h3>
            <div className="space-y-4">
              <a
                href={BUSINESS.mailto}
                className="flex items-center gap-3.5 text-left group min-h-[44px]"
              >
                <span className="w-9 h-9 rounded-full bg-[#16E616] text-[#0A0A0A] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <Mail className="w-4 h-4" strokeWidth={2.2} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] text-neutral-400">Email</p>
                  <p className="text-xs sm:text-[13px] font-medium text-white group-hover:text-[#16E616] transition-colors truncate">
                    {BUSINESS.email}
                  </p>
                </div>
              </a>

              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 text-left group min-h-[44px]"
              >
                <span className="w-9 h-9 rounded-full bg-[#16E616] text-[#0A0A0A] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] text-neutral-400">Instagram</p>
                  <p className="text-xs sm:text-[13px] font-medium text-white group-hover:text-[#16E616] transition-colors truncate">
                    {BUSINESS.instagramHandle}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Attribution & Direct Channels Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Jirani Estate on Instagram ${BUSINESS.instagramHandle}`}
              className="w-9 h-9 rounded-full bg-[#16E616] hover:bg-[#12cf12] text-[#0A0A0A] flex items-center justify-center transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={BUSINESS.mailto}
              aria-label={`Email ${BUSINESS.email}`}
              className="w-9 h-9 rounded-full border border-white/15 hover:border-[#16E616] text-neutral-300 hover:text-[#16E616] flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <p className="text-xs text-neutral-400">
            {BUSINESS.legalName} · {BUSINESS.demoCredit}
          </p>
        </div>
      </footer>
    </>
  );
}
