import React, { useEffect, useState } from 'react';
import { Building2, Users, MapPin, Award } from 'lucide-react';

const CounterItem = ({ target, suffix = '', label, icon: Icon }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-100 dark:border-navy-800 shadow-soft">
      <div className="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <div className="text-2xl sm:text-3xl font-black text-navy-950 dark:text-white font-sans tracking-tight">
          {count.toLocaleString('en-IN')}{suffix}
        </div>
        <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 mt-0.5">{label}</p>
      </div>
    </div>
  );
};

export const StatsCounter = () => {
  return (
    <section className="relative -mt-10 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <CounterItem
          target={25000}
          suffix="+"
          label="Verified Properties"
          icon={Building2}
        />
        <CounterItem
          target={8}
          suffix=" Metros"
          label="Top Indian Cities"
          icon={MapPin}
        />
        <CounterItem
          target={18500}
          suffix="+"
          label="Happy Families"
          icon={Users}
        />
        <CounterItem
          target={99}
          suffix="%"
          label="Satisfaction Rate"
          icon={Award}
        />
      </div>
    </section>
  );
};
