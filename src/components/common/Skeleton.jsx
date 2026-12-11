import React from 'react';

export const PropertyCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm animate-shimmer">
      <div className="w-full h-56 bg-slate-200" />
      <div className="p-5 space-y-3">
        <div className="h-6 w-1/3 bg-slate-200 rounded" />
        <div className="h-5 w-3/4 bg-slate-200 rounded" />
        <div className="h-4 w-1/2 bg-slate-100 rounded" />
        <div className="pt-3 border-t border-slate-100 flex justify-between">
          <div className="h-4 w-16 bg-slate-100 rounded" />
          <div className="h-4 w-16 bg-slate-100 rounded" />
          <div className="h-4 w-16 bg-slate-100 rounded" />
        </div>
      </div>
    </div>
  );
};

export const DetailSkeleton = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-shimmer">
      <div className="h-96 w-full bg-slate-200 rounded-3xl" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="h-8 w-2/3 bg-slate-200 rounded" />
          <div className="h-6 w-1/3 bg-slate-200 rounded" />
          <div className="h-32 bg-slate-100 rounded-2xl" />
        </div>
        <div className="h-80 bg-slate-100 rounded-2xl" />
      </div>
    </div>
  );
};
