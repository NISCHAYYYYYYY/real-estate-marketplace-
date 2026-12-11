import React from 'react';
import { ShieldCheck, Percent, Headphones, FileCheck2, Calculator, Users2 } from 'lucide-react';

export const WhyChooseUs = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: "100% Verified Owners & Titles",
      desc: "Every property goes through a multi-tier documentation audit to prevent fraud and ensure clear titles."
    },
    {
      icon: Percent,
      title: "Zero Brokerage Options",
      desc: "Connect directly with authentic property owners without spending hard-earned money on brokerage commissions."
    },
    {
      icon: Calculator,
      title: "Smart EMI & Home Loan Guidance",
      desc: "Compare pre-approved loan interest rates across SBI, HDFC, ICICI, and Axis Bank with instant online calculation."
    },
    {
      icon: Headphones,
      title: "Dedicated Relationship Managers",
      desc: "Our real estate concierge guides you through site visits, legal stamp duty verification, and registration."
    },
    {
      icon: FileCheck2,
      title: "Instant Digital Rent Agreements",
      desc: "Biometric e-stamping and online rental agreement drafts delivered right to your doorstep."
    },
    {
      icon: Users2,
      title: "Trusted by 18,500+ Homeowners",
      desc: "Over ₹4,500 Crores in transaction value completed transparently across India's premier metro hubs."
    }
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-navy-950/70 border-t border-slate-200/60 dark:border-navy-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/40 px-3 py-1 rounded-md">
            The Backstreet Properties Advantage
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white tracking-tight">
            Why Discerning Buyers Choose Backstreet Properties
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            We’ve eliminated the noise, fake listings, and high broker markups to build India’s most trustworthy property discovery platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-navy-900 p-7 rounded-3xl border border-slate-100 dark:border-navy-800 shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-navy-950 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
