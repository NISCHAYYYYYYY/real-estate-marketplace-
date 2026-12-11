import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useProperty } from '../../context/PropertyContext';
import { PropertyCard } from '../property/PropertyCard';

export const FeaturedSection = () => {
  const { properties } = useProperty();
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProperties = properties.filter((prop) => {
    if (activeFilter === 'buy') return prop.rentOrBuy === 'buy';
    if (activeFilter === 'rent') return prop.rentOrBuy === 'rent';
    if (activeFilter === 'luxury') return prop.propertyType === 'Villa' || prop.propertyType === 'Penthouse';
    return true;
  }).slice(0, 6);

  return (
    <section className="py-20 bg-white dark:bg-navy-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>Handpicked by Experts</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white tracking-tight">
              Featured Properties
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl">
              Prime residential homes with verified titles, premium lifestyle amenities, and prime connectivity.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2 p-1.5 bg-slate-100 dark:bg-navy-900 border border-transparent dark:border-navy-800 rounded-2xl">
            {[
              { id: 'all', label: 'All Featured' },
              { id: 'buy', label: 'For Sale' },
              { id: 'rent', label: 'For Rent' },
              { id: 'luxury', label: 'Luxury & Villas' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeFilter === tab.id
                    ? 'bg-white dark:bg-navy-800 text-navy-950 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-navy-950 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* View All Bottom CTA */}
        <div className="mt-14 text-center">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-navy-900 hover:bg-brand-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-95 group"
          >
            <span>Browse All {properties.length}+ Properties</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
};
