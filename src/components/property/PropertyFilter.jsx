import React from 'react';
import { 
  RotateCcw, 
  Search, 
  MapPin, 
  SlidersHorizontal,
  X 
} from 'lucide-react';
import { citiesData } from '../../data/citiesData';

export const PropertyFilter = ({
  filters,
  setFilters,
  onReset,
  totalResults,
  isMobileDrawerOpen,
  setIsMobileDrawerOpen,
}) => {
  const propertyTypeOptions = ["Apartment", "Villa", "Independent House", "Penthouse", "Plot"];
  const bhkOptions = [1, 2, 3, 4];

  const handleTypeToggle = (type) => {
    setFilters((prev) => {
      const exists = prev.propertyTypes.includes(type);
      return {
        ...prev,
        propertyTypes: exists 
          ? prev.propertyTypes.filter(t => t !== type)
          : [...prev.propertyTypes, type]
      };
    });
  };

  const handleBhkToggle = (bhk) => {
    setFilters((prev) => {
      const exists = prev.bhks.includes(bhk);
      return {
        ...prev,
        bhks: exists 
          ? prev.bhks.filter(b => b !== bhk)
          : [...prev.bhks, bhk]
      };
    });
  };

  const filterContent = (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-navy-800">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-brand-600 dark:text-brand-400" />
          <h3 className="font-bold text-navy-950 dark:text-white text-base">Filters</h3>
          <span className="text-xs bg-slate-100 dark:bg-navy-950 text-slate-600 dark:text-slate-300 font-bold px-2 py-0.5 rounded-full">
            {totalResults} listings
          </span>
        </div>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All</span>
        </button>
      </div>

      {/* 1. Keyword / Locality Search */}
      <div>
        <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider block mb-2">
          Search Locality or Project
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
            placeholder="e.g. Whitefield, Worli, 3 BHK..."
            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs sm:text-sm bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-white focus:bg-white dark:focus:bg-navy-950 focus:outline-none focus:border-brand-500 transition-colors"
          />
        </div>
      </div>

      {/* 2. Buy vs Rent Switcher */}
      <div>
        <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider block mb-2">
          Listing Intent
        </label>
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-navy-950 rounded-xl">
          {[
            { id: 'all', label: 'All' },
            { id: 'buy', label: 'Buy' },
            { id: 'rent', label: 'Rent' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilters({ ...filters, rentOrBuy: item.id })}
              className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                filters.rentOrBuy === item.id
                  ? 'bg-white dark:bg-navy-900 text-navy-950 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-navy-950 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3. City Dropdown */}
      <div>
        <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider block mb-2">
          Metropolitan City
        </label>
        <div className="relative">
          <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <select
            value={filters.city}
            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs sm:text-sm bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-white focus:bg-white dark:focus:bg-navy-950 focus:outline-none focus:border-brand-500 cursor-pointer"
          >
            <option value="">All Indian Metros</option>
            {citiesData.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.state})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 4. Bedrooms (BHK) */}
      <div>
        <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider block mb-2">
          Bedrooms (BHK)
        </label>
        <div className="grid grid-cols-4 gap-2">
          {bhkOptions.map((bhk) => {
            const isSelected = filters.bhks.includes(bhk);
            return (
              <button
                key={bhk}
                onClick={() => handleBhkToggle(bhk)}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all text-center ${
                  isSelected
                    ? 'bg-navy-900 dark:bg-brand-600 border-navy-900 dark:border-brand-600 text-white shadow-sm'
                    : 'bg-white dark:bg-navy-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {bhk} {bhk === 4 ? '4+ BHK' : 'BHK'}
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Property Type Checkboxes */}
      <div>
        <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider block mb-2">
          Property Type
        </label>
        <div className="space-y-2">
          {propertyTypeOptions.map((type) => {
            const isChecked = filters.propertyTypes.includes(type);
            return (
              <label
                key={type}
                className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none hover:text-navy-950 dark:hover:text-white"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleTypeToggle(type)}
                  className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 border-slate-300 dark:border-slate-700 cursor-pointer accent-brand-600"
                />
                <span className={isChecked ? 'font-bold text-navy-950 dark:text-white' : 'font-medium'}>
                  {type}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 6. Budget Slider / Selector */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
            Max Budget
          </label>
          <span className="text-xs font-black text-brand-600 dark:text-brand-400 font-sans">
            {filters.maxPrice >= 200000000 
              ? 'No Limit' 
              : filters.maxPrice >= 10000000 
                ? `₹${(filters.maxPrice / 10000000).toFixed(1)} Cr`
                : filters.maxPrice >= 100000
                  ? `₹${(filters.maxPrice / 100000).toFixed(0)} Lakh`
                  : `₹${filters.maxPrice.toLocaleString('en-IN')}`}
          </span>
        </div>
        <input
          type="range"
          min={filters.rentOrBuy === 'rent' ? "10000" : "2000000"}
          max={filters.rentOrBuy === 'rent' ? "250000" : "200000000"}
          step={filters.rentOrBuy === 'rent' ? "5000" : "5000000"}
          value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
          aria-label="Max Budget"
          className="w-full accent-brand-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
          <span>{filters.rentOrBuy === 'rent' ? '₹10k' : '₹20L'}</span>
          <span>{filters.rentOrBuy === 'rent' ? '₹2.5L+' : '₹20Cr+'}</span>
        </div>
      </div>

      {/* 7. Verified Only Toggle */}
      <div className="pt-2 border-t border-slate-200 dark:border-navy-800">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Verified Owners Only</span>
          <input
            type="checkbox"
            checked={filters.verifiedOnly}
            onChange={(e) => setFilters({ ...filters, verifiedOnly: e.target.checked })}
            className="w-4 h-4 rounded text-brand-600 accent-brand-600 cursor-pointer"
          />
        </label>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-200/80 dark:border-navy-800 shadow-soft sticky top-24 self-start">
        {filterContent}
      </aside>

      {/* Mobile Filter Drawer / Modal */}
      {isMobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            onClick={() => setIsMobileDrawerOpen(false)}
            className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm"
          />
          {/* Drawer content */}
          <div className="relative ml-auto w-full max-w-xs bg-white dark:bg-navy-900 h-full shadow-2xl p-6 overflow-y-auto z-10 animate-in slide-in-from-right duration-250 border-l border-slate-200 dark:border-navy-800">
            <div className="flex justify-end mb-2">
              <button
                onClick={() => setIsMobileDrawerOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            {filterContent}
            <div className="mt-8 pt-4 border-t border-slate-200 dark:border-navy-800">
              <button
                onClick={() => setIsMobileDrawerOpen(false)}
                className="w-full py-3 rounded-xl bg-brand-600 text-white font-bold text-sm shadow-md"
              >
                Apply Filters ({totalResults} Results)
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
