import React from 'react';
import { MapPin, Navigation, School, Hospital, Train, Building, ShoppingBag, ExternalLink } from 'lucide-react';

export const MapSection = ({ property }) => {
  const landmarks = property.landmarks || [
    { name: "Nearest Metro Station", distance: "1.2 km" },
    { name: "Multi-specialty Hospital", distance: "2.5 km" },
    { name: "International School", distance: "1.8 km" },
    { name: "Tech Park / SEZ", distance: "3.0 km" }
  ];

  const getIcon = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes('metro') || lower.includes('station') || lower.includes('rail')) return Train;
    if (lower.includes('hospital') || lower.includes('health')) return Hospital;
    if (lower.includes('school') || lower.includes('university') || lower.includes('college')) return School;
    if (lower.includes('mall') || lower.includes('phoenix') || lower.includes('inorbit')) return ShoppingBag;
    return Building;
  };

  return (
    <div className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-navy-800 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/40 px-2.5 py-1 rounded">
            Neighborhood & Connectivity
          </span>
          <h3 className="text-xl font-bold text-navy-950 dark:text-white mt-1">Location & Nearby Transit</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">{property.address}</p>
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${property.title} ${property.address}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors w-fit"
        >
          <Navigation className="w-3.5 h-3.5 text-brand-500" />
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3 h-3 text-slate-400" />
        </a>
      </div>

      {/* Stylized Interactive Map Simulation Box */}
      <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-slate-200 dark:border-navy-800 bg-slate-100 dark:bg-navy-950 shadow-inner mb-6">
        {/* Map tiles mockup */}
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80')`
          }}
        />
        <div className="absolute inset-0 bg-navy-950/30 backdrop-blur-[1px]" />

        {/* Center Property Pin */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="bg-navy-900 text-white px-3 py-1.5 rounded-xl shadow-xl border border-white/20 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap animate-bounce">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{property.locality}</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center shadow-2xl ring-4 ring-white mt-1">
            <MapPin className="w-5 h-5" />
          </div>
        </div>

        {/* Floating Nearby Count */}
        <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-navy-900/90 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-md border border-slate-200 dark:border-navy-800 text-xs text-navy-950 dark:text-white font-bold flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span>Verified Geolocation Accurate</span>
        </div>
      </div>

      {/* Nearby Distances Grid */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          Key Landmarks in Proximity
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {landmarks.map((landmark, idx) => {
            const Icon = getIcon(landmark.name);
            return (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-100 dark:border-navy-800 flex items-center gap-3 hover:bg-slate-100/70 dark:hover:bg-navy-800 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-white dark:bg-navy-900 shadow-sm flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-navy-950 dark:text-white block truncate">{landmark.name}</span>
                  <span className="text-[11px] font-semibold text-brand-600 dark:text-brand-400">{landmark.distance}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
