import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Home, IndianRupee, ArrowRight, Sparkles } from 'lucide-react';

export const HeroSection = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('buy'); // 'buy', 'rent', 'sell'
  const [selectedCity, setSelectedCity] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [budgetRange, setBudgetRange] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (activeTab === 'sell') {
      navigate('/post-property');
      return;
    }

    const params = new URLSearchParams();
    if (activeTab) params.set('rentOrBuy', activeTab);
    if (selectedCity) params.set('city', selectedCity.toLowerCase());
    if (propertyType) params.set('type', propertyType);
    if (budgetRange) params.set('budget', budgetRange);

    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative min-h-[640px] lg:min-h-[720px] flex items-center justify-center overflow-hidden bg-navy-950 text-white">
      {/* Background Image with subtle parallax */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40 scale-105 transition-transform duration-1000 ease-out"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85')`
        }}
      />

      {/* Modern Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-500/10 via-transparent to-transparent" />

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center z-10 w-full">
        
        {/* Top Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-brand-300 mb-6 shadow-inner"
        >
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span>Over 25,000+ Verified Homes Ready for You</span>
        </motion.div>

        {/* Headlines */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight"
        >
          Find Your Perfect Place to <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-amber-400 to-brand-500">Call Home.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal"
        >
          Buy, Sell or Rent Properties Across India. Connect directly with owners, top builders, and verified agents.
        </motion.p>

        {/* Interactive Search Box Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 max-w-4xl mx-auto"
        >
          {/* Buy / Rent / Sell Tabs */}
          <div className="inline-flex p-1.5 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/15 mb-4 shadow-lg">
            {[
              { id: 'buy', label: 'Buy' },
              { id: 'rent', label: 'Rent' },
              { id: 'sell', label: 'Sell / Post Property' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-navy-950 bg-white shadow-md'
                    : 'text-white hover:text-brand-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Form Box */}
          {activeTab === 'sell' ? (
            <div className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-800 dark:text-slate-100 text-left flex flex-col sm:flex-row items-center justify-between gap-6 border border-slate-100 dark:border-navy-800 transition-colors">
              <div className="space-y-1">
                <span className="inline-block bg-brand-100 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                  Zero Brokerage Listing
                </span>
                <h3 className="text-xl font-bold text-navy-900 dark:text-white">Sell or Rent Your House Faster</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  List your property for FREE in under 2 minutes and get instant inquiries from verified genuine buyers.
                </p>
              </div>
              <button
                onClick={() => navigate('/post-property')}
                className="shrink-0 w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-amber-600 hover:from-brand-500 hover:to-amber-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-500/30 transition-all hover:scale-105"
              >
                <span>Post Your Property Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSearch}
              className="bg-white dark:bg-navy-900 rounded-3xl p-3 sm:p-4 shadow-2xl border border-slate-100 dark:border-navy-800 text-slate-800 dark:text-slate-100 text-left transition-colors"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                
                {/* 1. Location Selector */}
                <div className="p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-navy-800/60 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-navy-700">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-500" />
                    <span>Select City</span>
                  </label>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full text-sm font-bold text-navy-950 dark:text-white bg-transparent focus:outline-none cursor-pointer"
                  >
                    <option value="" className="dark:bg-navy-900 dark:text-white">All Top Metros</option>
                    <option value="bangalore" className="dark:bg-navy-900 dark:text-white">Bangalore</option>
                    <option value="mumbai" className="dark:bg-navy-900 dark:text-white">Mumbai</option>
                    <option value="delhi" className="dark:bg-navy-900 dark:text-white">Delhi NCR</option>
                    <option value="hyderabad" className="dark:bg-navy-900 dark:text-white">Hyderabad</option>
                    <option value="chennai" className="dark:bg-navy-900 dark:text-white">Chennai</option>
                    <option value="pune" className="dark:bg-navy-900 dark:text-white">Pune</option>
                    <option value="kolkata" className="dark:bg-navy-900 dark:text-white">Kolkata</option>
                    <option value="coimbatore" className="dark:bg-navy-900 dark:text-white">Coimbatore</option>
                  </select>
                </div>

                {/* 2. Property Type */}
                <div className="p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-navy-800/60 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-navy-700 sm:border-t-0 border-t border-slate-100 dark:border-navy-800">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1 mb-1">
                    <Home className="w-3.5 h-3.5 text-brand-500" />
                    <span>Property Type</span>
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full text-sm font-bold text-navy-950 dark:text-white bg-transparent focus:outline-none cursor-pointer"
                  >
                    <option value="" className="dark:bg-navy-900 dark:text-white">All Types</option>
                    <option value="Apartment" className="dark:bg-navy-900 dark:text-white">Apartment / Flat</option>
                    <option value="Villa" className="dark:bg-navy-900 dark:text-white">Luxury Villa</option>
                    <option value="Independent House" className="dark:bg-navy-900 dark:text-white">Independent House</option>
                    <option value="Penthouse" className="dark:bg-navy-900 dark:text-white">Sky Penthouse</option>
                    <option value="Plot" className="dark:bg-navy-900 dark:text-white">Residential Plot</option>
                  </select>
                </div>

                {/* 3. Budget Selector */}
                <div className="p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-navy-800/60 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-navy-700 lg:border-t-0 border-t border-slate-100 dark:border-navy-800">
                  <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1 mb-1">
                    <IndianRupee className="w-3.5 h-3.5 text-brand-500" />
                    <span>Budget</span>
                  </label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full text-sm font-bold text-navy-950 dark:text-white bg-transparent focus:outline-none cursor-pointer"
                  >
                    <option value="" className="dark:bg-navy-900 dark:text-white">Any Budget</option>
                    {activeTab === 'buy' ? (
                      <>
                        <option value="0-5000000" className="dark:bg-navy-900 dark:text-white">Under ₹50 Lakh</option>
                        <option value="5000000-10000000" className="dark:bg-navy-900 dark:text-white">₹50 Lakh - ₹1 Cr</option>
                        <option value="10000000-25000000" className="dark:bg-navy-900 dark:text-white">₹1 Cr - ₹2.5 Cr</option>
                        <option value="25000000-50000000" className="dark:bg-navy-900 dark:text-white">₹2.5 Cr - ₹5 Cr</option>
                        <option value="50000000-200000000" className="dark:bg-navy-900 dark:text-white">₹5 Cr & Above</option>
                      </>
                    ) : (
                      <>
                        <option value="0-25000" className="dark:bg-navy-900 dark:text-white">Under ₹25,000 / mo</option>
                        <option value="25000-50000" className="dark:bg-navy-900 dark:text-white">₹25,000 - ₹50,000 / mo</option>
                        <option value="50000-100000" className="dark:bg-navy-900 dark:text-white">₹50,000 - ₹1 Lakh / mo</option>
                        <option value="100000-500000" className="dark:bg-navy-900 dark:text-white">₹1 Lakh+ / mo</option>
                      </>
                    )}
                  </select>
                </div>

                {/* 4. Search CTA Button */}
                <div className="flex items-center justify-center p-1">
                  <button
                    type="submit"
                    className="w-full h-full min-h-[52px] bg-gradient-to-r from-brand-600 to-amber-600 hover:from-brand-500 hover:to-amber-500 text-white font-bold rounded-2xl shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-xl hover:shadow-brand-500/35 active:scale-95 text-sm"
                  >
                    <Search className="w-4 h-4" />
                    <span>Search Properties</span>
                  </button>
                </div>

              </div>
            </form>
          )}

          {/* Popular Search tags */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-300">
            <span className="font-semibold text-slate-400">Popular Searches:</span>
            {['Flats in Whitefield', 'Worli Sea View', 'Gurgaon Golf Course', 'Gachibowli Hitec', 'Ready to Move', 'No Brokerage'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => navigate(`/properties?q=${encodeURIComponent(tag)}`)}
                className="bg-white/10 hover:bg-white/20 border border-white/10 px-3 py-1 rounded-full text-slate-200 hover:text-white transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>

        </motion.div>

      </div>
    </section>
  );
};
