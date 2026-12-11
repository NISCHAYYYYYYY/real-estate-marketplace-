import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { citiesData } from '../../data/citiesData';

export const CitySection = () => {
  const navigate = useNavigate();

  const handleCityClick = (city) => {
    navigate(`/properties?city=${city.id}`);
  };

  return (
    <section id="cities" className="py-20 bg-slate-50 dark:bg-navy-950/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 text-xs font-bold uppercase tracking-wider mb-2">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Metropolitan Marketplaces</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white tracking-tight">
              Explore Properties in Top Cities
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl">
              Discover verified apartments, villas, and independent houses across India's fastest-growing metropolitan hubs.
            </p>
          </div>

          <button
            onClick={() => navigate('/properties')}
            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors group"
          >
            <span>View All Cities</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* City Cards Grid (8 Cities) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {citiesData.map((city, index) => (
            <motion.div
              key={city.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => handleCityClick(city)}
              className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-soft hover:shadow-elevated transition-all duration-300"
            >
              {/* City Image */}
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Gradient Backdrop */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />

              {/* Trending Pill */}
              {city.trending && (
                <div className="absolute top-4 left-4 bg-brand-500/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                  Trending Hub
                </div>
              )}

              {/* City Card Info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <span className="text-xs text-brand-300 font-semibold tracking-wide uppercase">
                  {city.state}
                </span>
                <h3 className="text-2xl font-black text-white group-hover:text-brand-300 transition-colors">
                  {city.name}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">
                  {city.tagline}
                </p>

                <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white block">
                      {city.propertyCount.toLocaleString('en-IN')}+ Properties
                    </span>
                    <span className="text-[10px] text-slate-300">
                      Avg. {city.avgPrice}
                    </span>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-white/20 group-hover:bg-brand-500 group-hover:text-white flex items-center justify-center transition-all duration-200 backdrop-blur-sm">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
