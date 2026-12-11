import React, { useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ImageGallery = ({ images, title }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const displayImages = images && images.length > 0 ? images : [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
  ];

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === 0 ? displayImages.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === displayImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      {/* Grid Layout on Detail Page */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 shadow-elevated">
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2 h-[340px] sm:h-[440px] lg:h-[500px]">
          
          {/* Main Large Image */}
          <div 
            onClick={() => { setActiveIdx(0); setLightboxOpen(true); }}
            className="md:col-span-2 md:row-span-2 relative overflow-hidden cursor-pointer group"
          >
            <img
              src={displayImages[0]}
              alt={`${title} - Main Photo`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
          </div>

          {/* 4 Thumbnails */}
          {displayImages.slice(1, 5).map((img, idx) => (
            <div
              key={idx}
              onClick={() => { setActiveIdx(idx + 1); setLightboxOpen(true); }}
              className="hidden md:block relative overflow-hidden cursor-pointer group"
            >
              <img
                src={img}
                alt={`${title} - Photo ${idx + 2}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
            </div>
          ))}

          {/* Fallback if fewer than 5 images */}
          {displayImages.length < 5 && [...Array(Math.max(0, 5 - displayImages.length))].map((_, i) => (
            <div key={`fill-${i}`} className="hidden md:block bg-slate-800" />
          ))}

        </div>

        {/* View All Photos Button */}
        <button
          onClick={() => { setActiveIdx(0); setLightboxOpen(true); }}
          className="absolute bottom-5 right-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/95 dark:bg-navy-900/95 backdrop-blur-md hover:bg-white dark:hover:bg-navy-900 text-navy-950 dark:text-white font-bold text-xs sm:text-sm shadow-lg transition-transform active:scale-95 border border-white/20 dark:border-navy-700"
        >
          <Camera className="w-4 h-4 text-brand-600 dark:text-brand-400" />
          <span>View All {displayImages.length} Photographs</span>
        </button>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8">
            {/* Close Button */}
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50"
              aria-label="Close photo gallery"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Counter */}
            <div className="absolute top-6 left-6 text-white text-sm font-semibold bg-white/10 px-4 py-2 rounded-full">
              {activeIdx + 1} / {displayImages.length}
            </div>

            {/* Main Preview with animation */}
            <div className="relative max-w-5xl max-h-[80vh] flex items-center justify-center">
              <motion.img
                key={activeIdx}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                src={displayImages[activeIdx]}
                alt={`${title} - Photo ${activeIdx + 1}`}
                className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
              />

              {/* Prev / Next controls */}
              <button
                onClick={handlePrev}
                className="absolute left-[-20px] sm:left-[-40px] p-3 rounded-full bg-white/20 hover:bg-white text-navy-950 transition-colors shadow-lg"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6 text-white hover:text-navy-950" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-[-20px] sm:right-[-40px] p-3 rounded-full bg-white/20 hover:bg-white text-navy-950 transition-colors shadow-lg"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6 text-white hover:text-navy-950" />
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
