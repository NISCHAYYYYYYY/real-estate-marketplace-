import React from 'react';
import { PostPropertyWizard } from '../components/post/PostPropertyWizard';
import { Sparkles, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export const PostPropertyPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 py-10 font-sans transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% Free Owner Listing</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-navy-950 dark:text-white tracking-tight">
            Sell or Rent Your Property in 4 Easy Steps
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Reach over 50,000+ active genuine buyers and renters every month across India with zero brokerage fees.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-5 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Instant WhatsApp & Call Leads</span>
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Verified Buyer Inquiries</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-brand-500" />
              <span>Go Live in 2 Minutes</span>
            </span>
          </div>
        </div>

        {/* Wizard Component */}
        <PostPropertyWizard />

      </div>
    </div>
  );
};
