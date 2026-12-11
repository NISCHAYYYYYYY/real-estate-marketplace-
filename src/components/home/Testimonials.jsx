import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';

export const Testimonials = () => {
  const reviews = [
    {
      name: "Siddharth Sen",
      role: "Buyer in Bangalore (Sobha Dream Acres)",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      content: "Found my dream 3 BHK flat in Panathur without dealing with endless pesky agent phone calls. The direct owner contact and online legal paperwork support made the registration seamless.",
      rating: 5,
      city: "Bangalore"
    },
    {
      name: "Aarti Mehra",
      role: "Property Owner in Mumbai (Powai)",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      content: "Posted my apartment on Backstreet Properties on a Tuesday, and by Friday I had 6 verified tenants visit. Rented it out at my asking price of ₹75,000/mo without paying a single rupee in commission!",
      rating: 5,
      city: "Mumbai"
    },
    {
      name: "Rohit Malhotra",
      role: "Investor in Gurgaon (DLF Phase 5)",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
      content: "The market insights, price trend metrics, and photo galleries are miles ahead of traditional listing portals. Truly feels like a modern luxury real estate platform.",
      rating: 5,
      city: "Delhi NCR"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-navy-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/40 px-3 py-1 rounded-md">
            Customer Stories
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white tracking-tight">
            Loved by Buyers, Tenants & Property Owners
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            See how real families found their dream addresses through Backstreet Properties.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="relative p-8 rounded-3xl bg-slate-50 dark:bg-navy-900 border border-slate-100 dark:border-navy-800 flex flex-col justify-between shadow-soft hover:shadow-elevated transition-shadow"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic mb-6">
                  "{rev.content}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-200 dark:border-navy-800">
                <img
                  src={rev.image}
                  alt={rev.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-brand-500/20"
                />
                <div>
                  <h4 className="text-sm font-bold text-navy-950 dark:text-white flex items-center gap-1">
                    <span>{rev.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
