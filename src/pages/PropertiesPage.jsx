import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  LayoutGrid, 
  List, 
  SlidersHorizontal, 
  ArrowUpDown, 
  X, 
  Building2 
} from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { PropertyCard } from '../components/property/PropertyCard';
import { PropertyFilter } from '../components/property/PropertyFilter';

export const PropertiesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { properties } = useProperty();

  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  // Initialize filters from query params
  const [filters, setFilters] = useState(() => {
    const rentOrBuy = searchParams.get('rentOrBuy') || 'all';
    const city = searchParams.get('city') || '';
    const searchQuery = searchParams.get('q') || '';
    const typeParam = searchParams.get('type');
    const budgetParam = searchParams.get('budget');

    let maxPrice = rentOrBuy === 'rent' ? 250000 : 200000000;
    if (budgetParam) {
      const parts = budgetParam.split('-');
      if (parts[1]) maxPrice = Number(parts[1]);
    }

    return {
      searchQuery,
      rentOrBuy,
      city,
      propertyTypes: typeParam ? [typeParam] : [],
      bhks: [],
      maxPrice,
      verifiedOnly: false,
      sortBy: 'recommended',
    };
  });

  // Keep state synced if URL params change externally
  useEffect(() => {
    const rentOrBuy = searchParams.get('rentOrBuy');
    const city = searchParams.get('city');
    const q = searchParams.get('q');
    const type = searchParams.get('type');

    if (rentOrBuy || city || q || type) {
      setFilters((prev) => ({
        ...prev,
        rentOrBuy: rentOrBuy || prev.rentOrBuy,
        city: city || prev.city,
        searchQuery: q !== null ? q : prev.searchQuery,
        propertyTypes: type ? [type] : prev.propertyTypes,
      }));
    }
  }, [searchParams]);

  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      rentOrBuy: 'all',
      city: '',
      propertyTypes: [],
      bhks: [],
      maxPrice: 200000000,
      verifiedOnly: false,
      sortBy: 'recommended',
    });
    setSearchParams({});
  };

  // Filter & Sort Logic
  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      // 1. Keyword search (title, locality, city, address)
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesQuery = 
          p.title.toLowerCase().includes(query) ||
          p.locality.toLowerCase().includes(query) ||
          p.city.toLowerCase().includes(query) ||
          p.address.toLowerCase().includes(query) ||
          p.propertyType.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      // 2. Buy vs Rent
      if (filters.rentOrBuy !== 'all') {
        if (p.rentOrBuy !== filters.rentOrBuy) return false;
      }

      // 3. City
      if (filters.city) {
        const pCity = (p.cityId || p.city || '').toLowerCase();
        const fCity = filters.city.toLowerCase();
        if (!pCity.includes(fCity) && !fCity.includes(pCity)) return false;
      }

      // 4. Property Types
      if (filters.propertyTypes.length > 0) {
        if (!filters.propertyTypes.includes(p.propertyType)) return false;
      }

      // 5. BHKs
      if (filters.bhks.length > 0) {
        const matchesBhk = filters.bhks.some((b) => {
          if (b === 4) return p.bhk >= 4;
          return p.bhk === b;
        });
        if (!matchesBhk) return false;
      }

      // 6. Max Budget
      if (p.price > filters.maxPrice) return false;

      // 7. Verified Only
      if (filters.verifiedOnly && !p.verified) return false;

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'area-desc') return b.areaSqFt - a.areaSqFt;
      if (filters.sortBy === 'newest') return (b.createdAt || '').localeCompare(a.createdAt || '');
      return 0; // recommended
    });
  }, [properties, filters]);

  // Remove individual filter helper
  const removeFilterTag = (key, val) => {
    if (key === 'rentOrBuy') setFilters({ ...filters, rentOrBuy: 'all' });
    if (key === 'city') setFilters({ ...filters, city: '' });
    if (key === 'searchQuery') setFilters({ ...filters, searchQuery: '' });
    if (key === 'propertyType') {
      setFilters({
        ...filters,
        propertyTypes: filters.propertyTypes.filter(t => t !== val)
      });
    }
    if (key === 'bhk') {
      setFilters({
        ...filters,
        bhks: filters.bhks.filter(b => b !== val)
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 py-8 font-sans transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Title */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-black text-navy-950 dark:text-white tracking-tight">
            Explore Residential Properties Across India
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Browse verified flats, luxury villas, independent houses and penthouse listings.
          </p>
        </div>

        {/* Top Control Bar */}
        <div className="bg-white dark:bg-navy-900 p-4 rounded-2xl border border-slate-200/80 dark:border-navy-800 shadow-soft mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors duration-200">
          
          {/* Active Filter Tags */}
          <div className="flex flex-wrap items-center gap-2 text-xs w-full sm:w-auto">
            <span className="font-bold text-navy-950 dark:text-white">
              {filteredProperties.length} Properties Found
            </span>

            {filters.city && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 font-bold capitalize">
                <span>City: {filters.city}</span>
                <button onClick={() => removeFilterTag('city')}><X className="w-3 h-3" /></button>
              </span>
            )}

            {filters.rentOrBuy !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-navy-100 dark:bg-navy-800 text-navy-900 dark:text-navy-100 font-bold capitalize">
                <span>For {filters.rentOrBuy}</span>
                <button onClick={() => removeFilterTag('rentOrBuy')}><X className="w-3 h-3" /></button>
              </span>
            )}

            {filters.propertyTypes.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 font-semibold">
                <span>{t}</span>
                <button onClick={() => removeFilterTag('propertyType', t)}><X className="w-3 h-3" /></button>
              </span>
            ))}

            {filters.bhks.map((b) => (
              <span key={b} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 font-semibold">
                <span>{b} BHK</span>
                <button onClick={() => removeFilterTag('bhk', b)}><X className="w-3 h-3" /></button>
              </span>
            ))}
          </div>

          {/* Right Controls: Sort & View Toggle */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            
            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileDrawerOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 text-xs font-bold text-navy-950 dark:text-white bg-slate-50 dark:bg-navy-800"
            >
              <SlidersHorizontal className="w-4 h-4 text-brand-600 dark:text-brand-400" />
              <span>Filters</span>
            </button>

            {/* Sort Select */}
            <div className="flex items-center gap-1.5 text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                className="bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 rounded-xl px-3 py-2 text-xs font-bold text-navy-950 dark:text-white focus:outline-none focus:border-brand-500 cursor-pointer"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="area-desc">Area: Largest First</option>
                <option value="newest">Newest Listed</option>
              </select>
            </div>

            {/* Grid / List View Toggle */}
            <div className="flex items-center p-1 bg-slate-100 dark:bg-navy-800 rounded-xl border border-slate-200 dark:border-navy-700">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-white dark:bg-navy-900 text-navy-950 dark:text-white shadow-xs' : 'text-slate-500 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-white dark:bg-navy-900 text-navy-950 dark:text-white shadow-xs' : 'text-slate-500 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Main Content Layout */}
        <div className="flex items-start gap-8">
          
          {/* Sidebar Filters */}
          <PropertyFilter
            filters={filters}
            setFilters={setFilters}
            onReset={handleResetFilters}
            totalResults={filteredProperties.length}
            isMobileDrawerOpen={isMobileDrawerOpen}
            setIsMobileDrawerOpen={setIsMobileDrawerOpen}
          />

          {/* Listings Container */}
          <div className="flex-1 min-w-0">
            {filteredProperties.length === 0 ? (
              <div className="bg-white dark:bg-navy-900 rounded-3xl p-12 text-center border border-slate-200/80 dark:border-navy-800 shadow-soft">
                <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-navy-950 dark:text-white">No Matching Properties Found</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-2 mb-6">
                  We couldn't find any homes matching your current filter criteria. Try adjusting the budget or removing specific property types.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  viewMode === 'grid'
                    ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                    : 'grid-cols-1'
                }`}
              >
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    viewMode={viewMode}
                  />
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
