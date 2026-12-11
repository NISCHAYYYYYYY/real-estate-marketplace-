import React from 'react';
import { 
  Car, 
  ShieldCheck, 
  Zap, 
  ArrowUpDown, 
  Waves, 
  Dumbbell, 
  Building2, 
  Trees, 
  Smile, 
  Footprints, 
  BatteryCharging, 
  Flame, 
  Droplets, 
  PhoneCall, 
  CloudRain, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { amenitiesList } from '../../data/amenitiesData';

const iconMap = {
  Car,
  ShieldCheck,
  Zap,
  ArrowUpDown,
  Waves,
  Dumbbell,
  Building2,
  Trees,
  Smile,
  Footprints,
  BatteryCharging,
  Flame,
  Droplets,
  PhoneCall,
  CloudRain,
  FlameKindling: Flame,
};

export const AmenitiesList = ({ propertyAmenities = [] }) => {
  return (
    <div className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-navy-800 shadow-soft">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-brand-600 dark:text-brand-400" />
        <h3 className="text-xl font-bold text-navy-950 dark:text-white">Amenities & Facilities</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {amenitiesList.map((item) => {
          const isIncluded = propertyAmenities.includes(item.id);
          const Icon = iconMap[item.icon] || CheckCircle2;

          return (
            <div
              key={item.id}
              className={`p-3.5 rounded-2xl border transition-all flex items-center gap-3 ${
                isIncluded
                  ? 'bg-slate-50/80 dark:bg-navy-950/70 border-slate-200 dark:border-navy-800 text-navy-950 dark:text-slate-200 shadow-xs'
                  : 'bg-slate-50/30 dark:bg-navy-950/30 border-slate-100/50 dark:border-navy-900/50 text-slate-300 dark:text-slate-600 opacity-40 line-through'
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                isIncluded ? 'bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400' : 'bg-slate-100 dark:bg-navy-800 text-slate-400 dark:text-slate-600'
              }`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold leading-snug">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
