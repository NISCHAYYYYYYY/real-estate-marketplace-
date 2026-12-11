import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building, Mail, Phone, MapPin, Send, ShieldCheck, Award, HeartHandshake } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    showToast('Subscribed to Backstreet Properties market insights!', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-navy-950 text-slate-300 pt-16 pb-12 border-t border-navy-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Badges / Trust bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-navy-800/80 mb-12">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-navy-900/50 border border-navy-800">
            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">100% Verified Properties</h4>
              <p className="text-xs text-slate-400">Strict legal verification & direct owner contact</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-navy-900/50 border border-navy-800">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Zero Brokerage Options</h4>
              <p className="text-xs text-slate-400">Connect directly with owners without middlemen fees</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-navy-900/50 border border-navy-800">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">India's Premier Marketplace</h4>
              <p className="text-xs text-slate-400">Serving 8+ metropolitan hubs and 25,000+ homes</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-navy-800/80">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-amber-500 flex items-center justify-center text-white shadow-md">
                <Building className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white font-sans">
                Backstreet <span className="text-brand-500">Properties</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              India's premier real estate ecosystem designed to make buying, selling, and renting properties transparent, hassle-free, and intelligent.
            </p>
            <div className="space-y-2 pt-2 text-xs text-slate-400">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-brand-400" />
                <span>Indiranagar 100ft Road, Bangalore, Karnataka 560038</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-400" />
                <span>+91 (080) 4123-9000 (Mon - Sat, 9am - 8pm)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-400" />
                <span>support@backstreetproperties.in</span>
              </div>
            </div>
          </div>

          {/* Explore Cities */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Top Cities</h4>
            <ul className="space-y-2.5 text-sm">
              {['Bangalore', 'Mumbai', 'Delhi NCR', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Coimbatore'].map((city) => (
                <li key={city}>
                  <Link
                    to={`/properties?city=${encodeURIComponent(city.toLowerCase())}`}
                    className="text-slate-400 hover:text-brand-400 transition-colors"
                  >
                    Properties in {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/properties?rentOrBuy=buy" className="text-slate-400 hover:text-brand-400 transition-colors">
                  Buy Flats & Villas
                </Link>
              </li>
              <li>
                <Link to="/properties?rentOrBuy=rent" className="text-slate-400 hover:text-brand-400 transition-colors">
                  Rental Residences
                </Link>
              </li>
              <li>
                <Link to="/post-property" className="text-slate-400 hover:text-brand-400 transition-colors">
                  Post Free Property Ad
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-slate-400 hover:text-brand-400 transition-colors">
                  Owner Dashboard
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-slate-400 hover:text-brand-400 transition-colors">
                  Agent Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Market Radar</h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Get weekly Indian property market price trends, RBI rate announcements, and new launch previews.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-navy-900 border border-navy-800 text-white rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-500 placeholder:text-slate-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-500 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Subscribe</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 Backstreet Properties India Technologies Private Limited. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-300 cursor-pointer">RERA Guidelines</span>
            <span className="hover:text-slate-300 cursor-pointer">Sitemap</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
