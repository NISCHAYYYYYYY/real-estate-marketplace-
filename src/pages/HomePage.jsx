import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { StatsCounter } from '../components/home/StatsCounter';
import { CitySection } from '../components/home/CitySection';
import { FeaturedSection } from '../components/home/FeaturedSection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { Testimonials } from '../components/home/Testimonials';

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 font-sans transition-colors duration-200">
      <HeroSection />
      <StatsCounter />
      <CitySection />
      <FeaturedSection />
      <WhyChooseUs />
      <Testimonials />
    </div>
  );
};
