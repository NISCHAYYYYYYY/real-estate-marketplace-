import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { 
  Building, 
  Heart, 
  PlusCircle, 
  Menu, 
  X, 
  ChevronDown, 
  LogOut, 
  LayoutDashboard, 
  Home as HomeIcon,
  Tag,
  Key,
  MapPin
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useProperty } from '../../context/PropertyContext';
import { ThemeToggle } from './ThemeToggle';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  
  const { user, isAuthenticated, logout } = useAuth();
  const { favorites } = useProperty();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors duration-200 py-1.5 px-3 rounded-lg flex items-center gap-1.5 ${
      isActive 
        ? 'text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-navy-900/80' 
        : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800'
    }`;

  return (
    <header 
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 dark:bg-navy-950/90 backdrop-blur-md shadow-sm border-b border-slate-200/80 dark:border-navy-900 py-3' 
          : 'bg-white dark:bg-navy-950 border-b border-slate-100 dark:border-navy-900 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-brand-500/25 group-hover:scale-105 transition-transform duration-200">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-navy-950 dark:text-white font-sans">
                Backstreet <span className="text-brand-600 dark:text-brand-500">Properties</span>
              </span>
              <span className="hidden sm:block text-[10px] tracking-wider uppercase font-semibold text-slate-500 dark:text-slate-400 -mt-1">
                India's Trusted Real Estate
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <NavLink to="/" className={navLinkClass}>
              <HomeIcon className="w-4 h-4" />
              <span>Home</span>
            </NavLink>
            <NavLink to="/properties?rentOrBuy=buy" className={navLinkClass}>
              <Tag className="w-4 h-4" />
              <span>Buy</span>
            </NavLink>
            <NavLink to="/properties?rentOrBuy=rent" className={navLinkClass}>
              <Key className="w-4 h-4" />
              <span>Rent</span>
            </NavLink>
            <NavLink to="/properties" className={navLinkClass}>
              <MapPin className="w-4 h-4" />
              <span>Explore Cities</span>
            </NavLink>
            <NavLink to="/post-property" className={navLinkClass}>
              <span>Sell Property</span>
            </NavLink>
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            
            {/* Theme Toggle Button (Adaptive) */}
            <ThemeToggle />

            {/* Favorites Icon */}
            <Link 
              to="/dashboard?tab=favorites" 
              className="relative p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-slate-800 transition-colors"
              title="Saved Properties"
            >
              <Heart className="w-4 h-4" />
              {favorites.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Post Property CTA Button */}
            <Link
              to="/post-property"
              className="relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-brand-600 to-amber-600 text-white shadow-md shadow-brand-500/20 hover:from-brand-500 hover:to-amber-500 hover:shadow-lg hover:shadow-brand-500/30 active:scale-95 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post Property</span>
              <span className="bg-white/20 text-[10px] uppercase font-extrabold px-1.5 py-0.5 rounded tracking-wide">
                FREE
              </span>
            </Link>

            {/* Auth Dropdown / Login Button */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pl-2.5 pr-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-left"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-lg object-cover ring-2 ring-brand-500/30"
                  />
                  <div className="hidden lg:block text-xs">
                    <p className="font-bold text-navy-900 dark:text-white leading-tight truncate max-w-[100px]">{user.name}</p>
                    <p className="text-slate-500 dark:text-slate-400 capitalize text-[10px]">{user.role}</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-navy-900 rounded-2xl shadow-xl border border-slate-100 dark:border-navy-800 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-4 py-2 border-b border-slate-100 dark:border-navy-800">
                      <p className="text-xs text-slate-500 dark:text-slate-400">Signed in as</p>
                      <p className="text-sm font-bold text-navy-950 dark:text-white truncate">{user.email}</p>
                    </div>

                    <Link
                      to="/dashboard"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      <span>User Dashboard</span>
                    </Link>

                    <Link
                      to="/dashboard?tab=properties"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                    >
                      <Building className="w-4 h-4" />
                      <span>My Listed Properties</span>
                    </Link>

                    <Link
                      to="/dashboard?tab=favorites"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      <span>Saved Favorites ({favorites.length})</span>
                    </Link>

                    <div className="border-t border-slate-100 dark:border-navy-800 my-1" />

                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-navy-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-semibold bg-navy-900 dark:bg-slate-800 text-white hover:bg-navy-800 dark:hover:bg-slate-700 rounded-xl transition-all shadow-sm"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu & Theme Button */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />

            <Link 
              to="/dashboard?tab=favorites" 
              className="relative p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-red-500"
            >
              <Heart className="w-5 h-5" />
              {favorites.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-navy-900 bg-white dark:bg-navy-950 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-1">
            <Link
              to="/"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900"
            >
              <HomeIcon className="w-5 h-5 text-brand-500" />
              <span>Home</span>
            </Link>
            <Link
              to="/properties?rentOrBuy=buy"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900"
            >
              <Tag className="w-5 h-5 text-brand-500" />
              <span>Buy Properties</span>
            </Link>
            <Link
              to="/properties?rentOrBuy=rent"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900"
            >
              <Key className="w-5 h-5 text-brand-500" />
              <span>Rent Properties</span>
            </Link>
            <Link
              to="/properties"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900"
            >
              <MapPin className="w-5 h-5 text-brand-500" />
              <span>Explore Cities</span>
            </Link>
            <Link
              to="/post-property"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-semibold text-brand-600 dark:text-brand-400 bg-brand-50/70 dark:bg-navy-900"
            >
              <PlusCircle className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              <span>Post Property (FREE)</span>
            </Link>
          </nav>

          <div className="pt-3 border-t border-slate-100 dark:border-navy-900">
            {isAuthenticated ? (
              <div className="space-y-2">
                <div className="flex items-center gap-3 px-3 py-2">
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="font-bold text-navy-900 dark:text-white">{user.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                  </div>
                </div>
                <Link
                  to="/dashboard"
                  className="block w-full text-center py-2.5 px-4 rounded-xl font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="block w-full text-center py-2.5 px-4 rounded-xl font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  className="text-center py-2.5 px-4 rounded-xl font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="text-center py-2.5 px-4 rounded-xl font-semibold bg-brand-600 text-white hover:bg-brand-500"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
