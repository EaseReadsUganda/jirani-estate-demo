import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, X } from 'lucide-react';
import { BUSINESS, Listing } from '../data/jiraniData';
import { PropertyImage } from './PropertyImage';

interface ListingDetailModalProps {
  listing: Listing | null;
  onClose: () => void;
}

export function ListingDetailModal({ listing, onClose }: ListingDetailModalProps) {
  useEffect(() => {
    if (!listing) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [listing, onClose]);

  if (!listing) return null;

  const enquireHref = `${BUSINESS.mailto}?subject=${encodeURIComponent(
    listing.mailtoSubject
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={listing.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-[28px] shadow-2xl overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close listing details"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-neutral-100 text-[#111111] border border-neutral-200/80 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Header */}
        <div className="relative h-56 sm:h-72 bg-neutral-900">
          <PropertyImage
            src={listing.image}
            alt={`${listing.title} — ${listing.location}`}
            className={`w-full h-full object-cover ${listing.imagePosition ?? 'object-center'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-5 left-5 sm:left-6 right-5 sm:right-6 text-white">
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <span className="font-medium text-[#16E616]">{listing.badge}</span>
              <span aria-hidden="true">·</span>
              <span>{listing.category}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium mt-1">
              {listing.title}
            </h2>
            <p className="text-xs sm:text-sm text-white/85 flex items-center gap-1.5 mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#16E616] shrink-0" />
              <span>{listing.location}</span>
            </p>
          </div>
        </div>

        {/* Details Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-100">
            <div>
              <p className="text-xs text-neutral-500">
                {listing.isRealExample ? 'Real Price Example' : 'Illustrative Listing'}
              </p>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#111111] tabular-nums mt-0.5">
                {listing.priceDisplay}
              </p>
            </div>
            <span className="text-xs text-neutral-500">
              {BUSINESS.location}
            </span>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-[#111111]">
              Overview
            </h3>
            <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
              {listing.details}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#111111] mb-3">
              Supporting Jirani Estate Services
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {listing.relatedServices.map((service) => (
                <div
                  key={service}
                  className="bg-[#F4F5F6] rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-xs sm:text-sm text-[#111111]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#16E616] shrink-0" />
                  <span>{service}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Factual Contact Actions */}
          <div className="bg-[#0A0A0A] text-white rounded-[22px] p-5 sm:p-6 flex flex-col gap-4">
            <div>
              <h4 className="font-display text-base font-medium">
                Contact {BUSINESS.legalName}
              </h4>
              <p className="text-xs text-neutral-400 mt-1">
                {BUSINESS.location} · {BUSINESS.email}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={enquireHref}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#16E616] hover:bg-[#12cf12] text-[#0A0A0A] font-medium text-sm px-5 py-2.5 rounded-full transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Enquire via Email</span>
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] bg-white/10 hover:bg-white/20 text-white font-medium text-sm px-5 py-2.5 rounded-full transition-colors"
              >
                <span>Instagram {BUSINESS.instagramHandle}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
