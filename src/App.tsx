/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { CommunityAndFooter } from './components/CommunityAndFooter';
import { FeaturedHomesSection } from './components/FeaturedHomesSection';
import { HeroSection, NavSection } from './components/HeroSection';
import { HelpingSection } from './components/HelpingSection';
import { ListingDetailModal } from './components/ListingDetailModal';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BUDGET_OPTIONS, LISTINGS, Listing } from './data/jiraniData';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavSection>('Listings');
  const [location, setLocation] = useState('All Locations');
  const [listingType, setListingType] = useState('All Types');
  const [budget, setBudget] = useState('all');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigateSection = (section: NavSection) => {
    setActiveNav(section);
    if (section === 'Listings') scrollToId('featured-listings');
    if (section === 'Services') scrollToId('services');
    if (section === 'Process') scrollToId('process');
  };

  const hasActiveFilters =
    location !== 'All Locations' || listingType !== 'All Types' || budget !== 'all';

  const filteredListings = useMemo(() => {
    return LISTINGS.filter((item) => {
      if (location !== 'All Locations' && item.location !== location) return false;
      if (listingType !== 'All Types' && item.category !== listingType) return false;
      if (budget !== 'all') {
        if (budget === 'up-to-500m') {
          if (item.budgetTier !== 'from-16-5m' && item.budgetTier !== 'up-to-500m') {
            return false;
          }
        } else if (item.budgetTier !== budget) {
          return false;
        }
      }
      return true;
    });
  }, [location, listingType, budget]);

  const activeFilterSummary = useMemo(() => {
    const parts: string[] = [];
    if (location !== 'All Locations') parts.push(location);
    if (listingType !== 'All Types') parts.push(listingType);
    if (budget !== 'all') {
      const label = BUDGET_OPTIONS.find((b) => b.value === budget)?.label;
      if (label) parts.push(label);
    }
    return parts.join(' · ');
  }, [location, listingType, budget]);

  const handleResetFilters = () => {
    setLocation('All Locations');
    setListingType('All Types');
    setBudget('all');
  };

  const handleFilterListingType = (type: string) => {
    setListingType(type);
    setLocation('All Locations');
    setBudget('all');
    setActiveNav('Listings');
    scrollToId('featured-listings');
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#111111] overflow-x-clip">
      <main className="max-w-[1380px] mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-5">
        <HeroSection
          activeNav={activeNav}
          onNavigateSection={handleNavigateSection}
          location={location}
          onLocationChange={setLocation}
          listingType={listingType}
          onListingTypeChange={setListingType}
          budget={budget}
          onBudgetChange={setBudget}
          onSearch={() => {
            setActiveNav('Listings');
            scrollToId('featured-listings');
          }}
        />

        <HelpingSection onExploreListings={() => handleNavigateSection('Listings')} />

        <FeaturedHomesSection
          listings={filteredListings}
          hasActiveFilters={hasActiveFilters}
          activeFilterSummary={activeFilterSummary}
          onResetFilters={handleResetFilters}
          onSelectListing={setSelectedListing}
        />

        <TestimonialsSection />

        <CommunityAndFooter
          onNavigateSection={handleNavigateSection}
          onFilterListingType={handleFilterListingType}
        />
      </main>

      <ListingDetailModal
        listing={selectedListing}
        onClose={() => setSelectedListing(null)}
      />
    </div>
  );
}
