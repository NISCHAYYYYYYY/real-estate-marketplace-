import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Bed, 
  Bath, 
  Maximize2, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useProperty } from '../../context/PropertyContext';

export const PropertyCard = ({ property, viewMode = 'grid' }) => {
  const { toggleFavorite, isFavorite } = useProperty();
  const favorited = isFavorite(property.id);

  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 15 }}
        className="group bg-white dark:bg-navy-900 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-navy-800 shadow-soft hover:shadow-elevated transition-all duration-300 flex flex-col md:flex-row"
      >
        {/* Image Container */}
        <div className="relative md:w-72 lg:w-80 h-56 md:h-auto shrink-0 overflow-hidden bg-slate-100 dark:bg-navy-950">
          <img
            src={property.images?.[0] || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm ${
              property.rentOrBuy === 'buy' 
                ? 'bg-navy-900 dark:bg-navy-950 text-white' 
                : 'bg-brand-600 text-white'
            }`}>
              For {property.rentOrBuy}
            </span>
            {property.verified && (
              <span className="bg-emerald-600 text-white px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified</span>
              </span>
            )}
          </div>

          {/* Favorite button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(property.id);
            }}
            className="absolute top-3 right-3 p-2 rounded-xl bg-white/90 dark:bg-navy-950/80 backdrop-blur-sm text-slate-700 dark:text-slate-200 hover:text-red-500 hover:bg-white shadow-sm transition-all"
            aria-label="Add to favorites"
          >
            <Heart className={`w-4 h-4 ${favorited ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <span className="inline-block text-xs font-semibold uppercase text-brand-600 dark:text-brand-400 tracking-wider">
                  {property.propertyType}
                </span>
                <Link to={`/property/${property.id}`} className="block">
                  <h3 className="text-lg font-bold text-navy-950 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-1">
                    {property.title}
                  </h3>
                </Link>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xl font-extrabold text-navy-950 dark:text-white block">
                  {property.priceDisplay}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {property.rentOrBuy === 'buy' ? `~₹${Math.round(property.price / property.areaSqFt).toLocaleString('en-IN')}/sq.ft` : 'Govt. tax extra'}
                </span>
              </div>
            </div>

            <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-1">
              <MapPin className="w-3.5 h-3.5 text-brand-500 shrink-0" />
              <span>{property.locality}, {property.city}</span>
            </p>

            {/* Specs row */}
            <div className="flex items-center gap-4 sm:gap-6 py-3 px-4 bg-slate-50 dark:bg-navy-950/70 border border-slate-100 dark:border-navy-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 font-medium mb-4">
              <span className="flex items-center gap-1.5">
                <Bed className="w-4 h-4 text-brand-500" />
                <span>{property.bhk} BHK</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-brand-500" />
                <span>{property.bathrooms} Baths</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Maximize2 className="w-4 h-4 text-brand-500" />
                <span>{property.areaSqFt} sq.ft</span>
              </span>
            </div>
          </div>

          {/* Bottom Owner + CTA */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-navy-800">
            <div className="flex items-center gap-2">
              <img
                src={property.owner?.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"}
                alt={property.owner?.name}
                className="w-7 h-7 rounded-full object-cover"
              />
              <div className="text-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-200 block leading-tight">{property.owner?.name}</span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                  <UserCheck className="w-3 h-3" />
                  <span>Verified Owner</span>
                </span>
              </div>
            </div>

            <Link
              to={`/property/${property.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-navy-900 dark:bg-slate-800 text-white hover:bg-brand-600 dark:hover:bg-brand-500 transition-colors shadow-sm"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  // Grid Card View (Default)
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      className="group bg-white dark:bg-navy-900 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-navy-800 shadow-soft hover:shadow-elevated transition-all duration-300 flex flex-col h-full"
    >
      {/* Top Image Box */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-navy-950">
        <img
          src={property.images?.[0] || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm ${
            property.rentOrBuy === 'buy' 
              ? 'bg-navy-950 text-white' 
              : 'bg-brand-600 text-white'
          }`}>
            For {property.rentOrBuy}
          </span>
          {property.verified && (
            <span className="bg-emerald-600 text-white px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified</span>
            </span>
          )}
        </div>

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(property.id);
          }}
          className="absolute top-3 right-3 p-2 rounded-xl bg-white/90 dark:bg-navy-950/80 backdrop-blur-sm text-slate-700 dark:text-slate-200 hover:text-red-500 hover:bg-white shadow-sm transition-all active:scale-90"
          aria-label="Add to favorites"
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-red-500 text-red-500' : ''}`} />
        </button>

        {/* Price Tag Overlay on image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
          <div>
            <span className="text-2xl font-black drop-shadow-md text-white tracking-tight">
              {property.priceDisplay}
            </span>
          </div>
          <span className="text-[11px] font-semibold bg-white/20 backdrop-blur-md px-2 py-0.5 rounded text-white border border-white/20">
            {property.propertyType}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        {/* Title & Location */}
        <div>
          <Link to={`/property/${property.id}`} className="block">
            <h3 className="text-base font-bold text-navy-950 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-1 mb-1.5">
              {property.title}
            </h3>
          </Link>
          <p className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
            <MapPin className="w-3.5 h-3.5 text-brand-500 shrink-0" />
            <span>{property.locality}, {property.city}</span>
          </p>
        </div>

        {/* Key Specs Pill */}
        <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 dark:bg-navy-950/60 rounded-xl text-xs text-slate-700 dark:text-slate-300 font-semibold border border-slate-100 dark:border-navy-800">
          <div className="flex items-center gap-1.5 justify-center">
            <Bed className="w-4 h-4 text-brand-500 shrink-0" />
            <span>{property.bhk} BHK</span>
          </div>
          <div className="flex items-center gap-1.5 justify-center border-x border-slate-200 dark:border-navy-800">
            <Bath className="w-4 h-4 text-brand-500 shrink-0" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1.5 justify-center">
            <Maximize2 className="w-4 h-4 text-brand-500 shrink-0" />
            <span>{property.areaSqFt} sq.ft</span>
          </div>
        </div>

        {/* Owner Info & Details CTA */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-navy-800">
          <div className="flex items-center gap-2">
            <img
              src={property.owner?.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"}
              alt={property.owner?.name}
              className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-200 dark:ring-navy-800"
            />
            <div className="text-xs">
              <span className="font-semibold text-slate-900 dark:text-slate-100 block leading-tight truncate max-w-[100px]">
                {property.owner?.name}
              </span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-0.5">
                <CheckCircle2 className="w-3 h-3" />
                <span>Verified Owner</span>
              </span>
            </div>
          </div>

          <Link
            to={`/property/${property.id}`}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-navy-900 dark:bg-slate-800 text-white hover:bg-brand-600 dark:hover:bg-brand-500 transition-colors shadow-sm"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </motion.div>
  );
};
