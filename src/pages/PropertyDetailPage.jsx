import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Heart, 
  Share2, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize2, 
  ShieldCheck, 
  Calendar, 
  Compass, 
  Layers, 
  Building2 
} from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { useToast } from '../context/ToastContext';
import { ImageGallery } from '../components/property/ImageGallery';
import { ContactOwnerCard } from '../components/property/ContactOwnerModal';
import { EmiCalculator } from '../components/property/EmiCalculator';
import { MapSection } from '../components/property/MapSection';
import { AmenitiesList } from '../components/property/AmenitiesList';
import { PropertyCard } from '../components/property/PropertyCard';

export const PropertyDetailPage = () => {
  const { id } = useParams();
  const { getPropertyById, toggleFavorite, isFavorite, properties } = useProperty();
  const { showToast } = useToast();

  const property = getPropertyById(id);

  // Scroll to top on page mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!property) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex items-center justify-center py-20 px-4">
        <div className="bg-white dark:bg-navy-900 p-10 rounded-3xl border border-slate-200 dark:border-navy-800 text-center max-w-md shadow-soft">
          <Building2 className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h2 className="text-xl font-black text-navy-950 dark:text-white">Property Not Found</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6">
            The property you are looking for may have been sold, rented out, or removed by the owner.
          </p>
          <Link
            to="/properties"
            className="px-6 py-2.5 rounded-xl bg-brand-600 text-white font-bold text-xs"
          >
            Browse Other Listings
          </Link>
        </div>
      </div>
    );
  }

  const favorited = isFavorite(property.id);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Listing URL copied to clipboard!', 'info');
  };

  const similarProperties = properties
    .filter((p) => p.id !== property.id && (p.cityId === property.cityId || p.propertyType === property.propertyType))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 py-6 sm:py-10 font-sans transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Breadcrumb & Share / Favorite actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
            <Link to="/" className="hover:text-navy-950 dark:hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/properties" className="hover:text-navy-950 dark:hover:text-white">Properties</Link>
            <span>/</span>
            <Link to={`/properties?city=${property.cityId || property.city.toLowerCase()}`} className="hover:text-navy-950 dark:hover:text-white font-semibold text-brand-600 dark:text-brand-400">
              {property.city}
            </Link>
            <span>/</span>
            <span className="text-slate-800 dark:text-slate-200 font-bold truncate max-w-[200px]">{property.title}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2.5 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Share2 className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              <span>Share</span>
            </button>
            <button
              onClick={() => toggleFavorite(property.id)}
              className="p-2.5 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 text-slate-700 dark:text-slate-300 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Heart className={`w-4 h-4 ${favorited ? 'fill-red-500 text-red-500' : ''}`} />
              <span>{favorited ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* 1. Large Image Gallery */}
        <ImageGallery images={property.images} title={property.title} />

        {/* 2. Main Title, Price Header & Highlights Bar */}
        <div className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-navy-800 shadow-soft transition-colors duration-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-navy-800">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                  property.rentOrBuy === 'buy' ? 'bg-navy-950 dark:bg-slate-800 text-white' : 'bg-brand-600 text-white'
                }`}>
                  For {property.rentOrBuy}
                </span>
                <span className="bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                  {property.propertyType}
                </span>
                {property.verified && (
                  <span className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Verified Owner Listing</span>
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 dark:text-white tracking-tight">
                {property.title}
              </h1>

              <p className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
                <MapPin className="w-4 h-4 text-brand-500 shrink-0" />
                <span>{property.address}</span>
              </p>
            </div>

            {/* Price block */}
            <div className="lg:text-right shrink-0">
              <span className="text-3xl sm:text-4xl font-black text-brand-600 dark:text-brand-400 tracking-tight block">
                {property.priceDisplay}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {property.rentOrBuy === 'buy' 
                  ? `~₹${Math.round(property.price / property.areaSqFt).toLocaleString('en-IN')} / sq.ft • Est. EMI from ₹${Math.round((property.price * 0.8 * (0.085/12) * Math.pow(1 + 0.085/12, 240)) / (Math.pow(1 + 0.085/12, 240) - 1)).toLocaleString('en-IN')}/mo` 
                  : 'Deposit: 2 Months Rent • Ready to move'}
              </span>
            </div>
          </div>

          {/* Key Specs Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-6 text-center">
            <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-2xl">
              <Bed className="w-5 h-5 text-brand-600 dark:text-brand-400 mx-auto mb-1" />
              <span className="text-xs text-slate-500 dark:text-slate-400 block">Bedrooms</span>
              <span className="text-sm font-bold text-navy-950 dark:text-white">{property.bhk} BHK</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-2xl">
              <Bath className="w-5 h-5 text-brand-600 dark:text-brand-400 mx-auto mb-1" />
              <span className="text-xs text-slate-500 dark:text-slate-400 block">Bathrooms</span>
              <span className="text-sm font-bold text-navy-950 dark:text-white">{property.bathrooms} Baths</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-2xl">
              <Maximize2 className="w-5 h-5 text-brand-600 dark:text-brand-400 mx-auto mb-1" />
              <span className="text-xs text-slate-500 dark:text-slate-400 block">Super Built-up</span>
              <span className="text-sm font-bold text-navy-950 dark:text-white">{property.areaSqFt} sq.ft</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-2xl">
              <Layers className="w-5 h-5 text-brand-600 dark:text-brand-400 mx-auto mb-1" />
              <span className="text-xs text-slate-500 dark:text-slate-400 block">Floor</span>
              <span className="text-sm font-bold text-navy-950 dark:text-white">{property.floor || "High Floor"}</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-2xl">
              <Compass className="w-5 h-5 text-brand-600 dark:text-brand-400 mx-auto mb-1" />
              <span className="text-xs text-slate-500 dark:text-slate-400 block">Facing</span>
              <span className="text-sm font-bold text-navy-950 dark:text-white">{property.facing || "East Facing"}</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-2xl">
              <Calendar className="w-5 h-5 text-brand-600 dark:text-brand-400 mx-auto mb-1" />
              <span className="text-xs text-slate-500 dark:text-slate-400 block">Possession</span>
              <span className="text-sm font-bold text-navy-950 dark:text-white">{property.possession || "Immediate"}</span>
            </div>
          </div>
        </div>

        {/* 3. Main Two-Column Layout (Details & Sticky Contact Owner) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Column (2 Cols): Description, Specs Table, Amenities, Map, EMI */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Description Card */}
            <div className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-navy-800 shadow-soft transition-colors duration-200">
              <h3 className="text-xl font-bold text-navy-950 dark:text-white mb-4">Property Description</h3>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-normal whitespace-pre-line">
                {property.description}
              </p>

              {/* Property Details Spec Table */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-navy-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                  Overview & Legal Details
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-navy-800">
                    <span className="text-slate-500 dark:text-slate-400">Property ID</span>
                    <span className="font-bold text-navy-950 dark:text-white">{property.id.toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-navy-800">
                    <span className="text-slate-500 dark:text-slate-400">Furnishing Status</span>
                    <span className="font-bold text-navy-950 dark:text-white">{property.furnishing}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-navy-800">
                    <span className="text-slate-500 dark:text-slate-400">Balconies</span>
                    <span className="font-bold text-navy-950 dark:text-white">{property.balconies || 2} Balconies</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-navy-800">
                    <span className="text-slate-500 dark:text-slate-400">Carpet Area</span>
                    <span className="font-bold text-navy-950 dark:text-white">{property.carpetAreaSqFt || Math.round(property.areaSqFt * 0.78)} sq.ft</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-navy-800">
                    <span className="text-slate-500 dark:text-slate-400">Maintenance Charges</span>
                    <span className="font-bold text-navy-950 dark:text-white">{property.maintenanceFee || "₹3,500/mo"}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100 dark:border-navy-800">
                    <span className="text-slate-500 dark:text-slate-400">RERA Approved</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">Yes (PRM/KA/RERA/2024)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Amenities Section */}
            <AmenitiesList propertyAmenities={property.amenities} />

            {/* Map & Neighborhood Connectivity */}
            <MapSection property={property} />

            {/* Interactive EMI Calculator (Only for Buy) */}
            {property.rentOrBuy === 'buy' && (
              <EmiCalculator propertyPrice={property.price} />
            )}

          </div>

          {/* Right Column (1 Col): Sticky Contact Owner Card */}
          <div className="lg:col-span-1">
            <ContactOwnerCard property={property} />
          </div>

        </div>

        {/* 4. Similar Properties Recommendation */}
        {similarProperties.length > 0 && (
          <div className="pt-8 border-t border-slate-200 dark:border-navy-800">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-black text-navy-950 dark:text-white">Similar Homes in {property.city}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Other recommended listings matching this property's configuration</p>
              </div>
              <Link
                to={`/properties?city=${property.cityId || property.city.toLowerCase()}`}
                className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300"
              >
                View all in {property.city}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarProperties.map((sim) => (
                <PropertyCard key={sim.id} property={sim} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
